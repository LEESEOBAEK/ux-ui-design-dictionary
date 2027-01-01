#!/usr/bin/env python3
"""Single contract validator for the self-contained UX/UI design dictionary HTML app."""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import tempfile
from collections import Counter
from pathlib import Path
from typing import Any

try:
    from card_source import RELATED
    from extract_dictionary_manifest import DEFAULT_MANIFEST_REL, WORKFLOW_GUIDE_ID
    from build_dictionary_html import DEFAULT_OUTPUT_HTML_REL
except ImportError:  # pragma: no cover
    from scripts.card_source import RELATED
    from scripts.extract_dictionary_manifest import DEFAULT_MANIFEST_REL, WORKFLOW_GUIDE_ID
    from scripts.build_dictionary_html import DEFAULT_OUTPUT_HTML_REL

DATA_SCRIPT_RE = re.compile(
    r'<script\b[^>]*\bid=["\']ux-dictionary-data["\'][^>]*>(.*?)</script>',
    re.IGNORECASE | re.DOTALL,
)
ANY_SCRIPT_RE = re.compile(
    r"<script\b([^>]*)>(.*?)</script>",
    re.IGNORECASE | re.DOTALL,
)
STYLE_BLOCK_RE = re.compile(
    r"<style\b[^>]*>(.*?)</style>",
    re.IGNORECASE | re.DOTALL,
)

EXTERNAL_SCRIPT_RE = re.compile(
    r'<script\b[^>]*\bsrc=["\']\s*(?:https?:)?//',
    re.IGNORECASE,
)
EXTERNAL_LINK_RE = re.compile(
    r'<link\b[^>]*\bhref=["\']\s*(?:https?:)?//',
    re.IGNORECASE,
)
EXTERNAL_CSS_IMPORT_RE = re.compile(
    r'@import\s+(?:url\(\s*)?["\']?\s*(?:https?:)?//',
    re.IGNORECASE,
)
EXTERNAL_CSS_URL_RE = re.compile(
    r'url\(\s*["\']?\s*(?:https?:)?//',
    re.IGNORECASE,
)

REQUIRED_A11Y_TOKENS: tuple[str, ...] = (
    'role="dialog"',
    'aria-modal="true"',
    'aria-live="polite"',
    ":focus-visible",
    "prefers-reduced-motion",
    "safe-area-inset",
)

REQUIRED_FEATURE_HOOKS: tuple[str, ...] = (
    "data-browse-bar",
    "data-filter-panel",
    "data-field-picker",
    "data-empty-state",
    "data-inspector-drawer",
    "data-prompt-tray",
    "data-toast-region",
)

REQUIRED_VISUAL_HOOKS: tuple[str, ...] = (
    "UXDictVisuals",
    "UXDictLab",
    "data-visual-stage",
    "data-live-playground",
    "data-live-spec-strip",
    "0.25x",
    "data-lab-filter",
    "data-motion-preview",
)

REQUIRED_CATEGORY_TOKENS: tuple[str, ...] = (
    'data-category="ux"',
    'data-category="ui"',
    'data-category="style"',
    'data-category="sys"',
)

REQUIRED_ON_TOKENS: tuple[str, ...] = (
    "--on-danger",
    "--on-success",
    "--on-warning",
)

CSS_RULE_BLOCK_RE = re.compile(r"\{([^{}]*)\}")
DANGER_SUCCESS_BG_RE = re.compile(
    r"background(?:-color)?\s*:\s*[^;]*var\(--(?:danger|success|warning)\b",
    re.IGNORECASE,
)
HARDCODED_WHITE_COLOR_RE = re.compile(
    r"(?<![a-zA-Z0-9_-])color\s*:\s*#(?:fff|ffffff)\b",
    re.IGNORECASE,
)

MIN_LIVE_DEMO_COUNT = 75
REQUIRE_ZERO_FALLBACK = True
ENFORCE_POLISH_CONTRACTS = True
MAX_HTML_BYTES = 4_194_304  # 4 MiB upper bound per ADR-0001
CSS_COMMENT_RE = re.compile(r"/\*.*?\*/", re.DOTALL)
FORBIDDEN_VH_RE = re.compile(r"(?<![a-zA-Z0-9_-])\d+(?:\.\d+)?d?vh\b", re.IGNORECASE)
FORBIDDEN_TRANSITION_ALL_RE = re.compile(
    r"\btransition(?:-property)?\s*:\s*[^;{}]*(?<![a-zA-Z0-9_-])all(?![a-zA-Z0-9_-])",
    re.IGNORECASE,
)
TIERED_REDUCED_MOTION_RE = re.compile(r"0\.01ms", re.IGNORECASE)
STARTING_STYLE_RE = re.compile(r"@starting-style\b", re.IGNORECASE)
PATH_LENGTH_RE = re.compile(r'pathLength\s*=\s*["\']1["\']', re.IGNORECASE)
MOTION_PREVIEW_CSS_RE = re.compile(
    r"prefers-reduced-motion\s*:\s*no-preference",
    re.IGNORECASE,
)
MOTION_PREVIEW_HOVER_RE = re.compile(
    r"data-motion-preview",
    re.IGNORECASE,
)


def _is_non_empty_str(value: Any) -> bool:
    return isinstance(value, str) and bool(value.strip())


def _load_expected_sources(repo_root: Path) -> tuple[list[str], dict[str, Any] | None, dict[str, dict[str, Any]]]:
    errors: list[str] = []
    manifest_path = repo_root / DEFAULT_MANIFEST_REL
    if not manifest_path.exists():
        errors.append(f"[{DEFAULT_MANIFEST_REL.as_posix()}] Missing manifest.json")
        return errors, None, {}

    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    except Exception as exc:
        errors.append(f"[{DEFAULT_MANIFEST_REL.as_posix()}] Invalid JSON: {exc}")
        return errors, None, {}

    all_audits: dict[str, dict[str, Any]] = {}
    for domain in manifest.get("domains", []):
        audit_rel = domain.get("audit_file", "")
        audit_path = repo_root / audit_rel
        if not audit_path.exists():
            errors.append(f"[{audit_rel}] Missing domain audit file")
            continue
        try:
            domain_payload = json.loads(audit_path.read_text(encoding="utf-8"))
        except Exception as exc:
            errors.append(f"[{audit_rel}] Invalid JSON: {exc}")
            continue
        for item in domain_payload.get("entries", []):
            all_audits[item["id"]] = item

    return errors, manifest, all_audits


def _check_external_dependencies(html_text: str, html_label: str) -> list[str]:
    errors: list[str] = []
    if EXTERNAL_SCRIPT_RE.search(html_text):
        errors.append(f"[{html_label}] Forbidden external <script src=...> dependency detected")
    if EXTERNAL_LINK_RE.search(html_text):
        errors.append(f"[{html_label}] Forbidden external <link href=...> dependency detected")
    for style_match in STYLE_BLOCK_RE.finditer(html_text):
        css_body = style_match.group(1)
        if EXTERNAL_CSS_IMPORT_RE.search(css_body):
            errors.append(f"[{html_label}] Forbidden external CSS @import dependency detected")
        if EXTERNAL_CSS_URL_RE.search(css_body):
            errors.append(f"[{html_label}] Forbidden external CSS url(...) dependency detected")
    return errors


def _check_inline_js_syntax(html_text: str, html_label: str) -> list[str]:
    errors: list[str] = []
    js_blocks: list[str] = []
    for match in ANY_SCRIPT_RE.finditer(html_text):
        attrs = match.group(1) or ""
        body = match.group(2) or ""
        if re.search(r'type=["\']application/json["\']', attrs, re.IGNORECASE):
            continue
        if body.strip():
            js_blocks.append(body)

    if not js_blocks:
        errors.append(f"[{html_label}] No inline JavaScript blocks found")
        return errors

    with tempfile.TemporaryDirectory() as tmp_dir:
        for idx, code in enumerate(js_blocks, start=1):
            tmp_js = Path(tmp_dir) / f"inline_script_{idx}.js"
            tmp_js.write_text(code, encoding="utf-8")
            try:
                res = subprocess.run(
                    ["node", "--check", str(tmp_js)],
                    capture_output=True,
                    text=True,
                    encoding="utf-8",
                    errors="replace",
                )
            except FileNotFoundError:
                errors.append(f"[{html_label}] 'node' executable not found for JS syntax check")
                return errors
            if res.returncode != 0:
                detail = (res.stderr or res.stdout).strip().splitlines()
                summary = detail[0] if detail else "unknown syntax error"
                errors.append(f"[{html_label}] Inline JS syntax error in script block #{idx}: {summary}")

    return errors


def check_related_dictionary_data(
    dictionary: dict[str, Any], dictionaries: list[dict[str, Any]], html_label: str
) -> list[str]:
    chapters = dictionary.get("chapters")
    entries = dictionary.get("entries")
    dictionary_id = dictionary["id"]
    invalid_data = f"[{html_label}] Invalid {dictionary_id} dictionary data"
    if (
        dictionary.get("stages") != []
        or not isinstance(chapters, list) or not chapters
        or not isinstance(entries, list) or not entries
        or any(not isinstance(ch, dict) or type(ch.get("id")) is not int for ch in chapters)
        or any(not isinstance(entry, dict) or type(entry.get("chapter")) is not int
               or not _is_non_empty_str(entry.get("id")) or entry.get("dictionary") != dictionary_id for entry in entries)
    ):
        return [invalid_data]
    counts = Counter(entry["chapter"] for entry in entries)
    chapter_ids = [ch["id"] for ch in chapters]
    if (
        len(set(chapter_ids)) != len(chapter_ids)
        or counts.keys() - set(chapter_ids)
        or any(ch["id"] not in counts or ch.get("count") != counts[ch["id"]] for ch in chapters)
    ):
        return [invalid_data]

    entries_by_id = {
        entry["id"]: (target_dictionary["name"], entry["term"])
        for target_dictionary in dictionaries if isinstance(target_dictionary.get("entries"), list)
        for entry in target_dictionary["entries"]
        if isinstance(entry, dict) and _is_non_empty_str(entry.get("id"))
        and _is_non_empty_str(entry.get("term")) and _is_non_empty_str(target_dictionary.get("name"))
    }
    errors = []
    for entry in entries:
        fields = entry.get("fields")
        related = fields.get(RELATED) if isinstance(fields, dict) else None
        term = entry.get("term")
        if not isinstance(related, list) or not 3 <= len(related) <= 5:
            errors.append(f"[{html_label}] '{term}' must have 3–5 '{RELATED}' links")
            continue
        for item in related:
            target_id = item.get("targetId") if isinstance(item, dict) else None
            if (
                not _is_non_empty_str(target_id)
                or target_id == entry["id"]
                or entries_by_id.get(target_id) != (item.get("dictionary") or dictionary.get("name"), item.get("term"))
                or not _is_non_empty_str(item.get("reason"))
            ):
                errors.append(f"[{html_label}] '{term}' has an invalid '{RELATED}' link")
    return errors


def check_browse_data(payload: dict[str, Any], dictionaries: list[dict[str, Any]], html_label: str) -> list[str]:
    """Every card has one id of its own and at least one known field, or a reader could not browse to it."""
    known = {area.get("id") for area in (payload.get("browse") or {}).get("areas", [])}
    entries = [entry for dictionary in dictionaries for entry in dictionary.get("entries") or []]
    ids = [entry.get("id") for entry in entries]
    errors = [f"[{html_label}] Card id used twice: {card_id}" for card_id in sorted({i for i in ids if ids.count(i) > 1}, key=str)]
    errors += [
        f"[{html_label}] Card '{entry.get('id')}' has no known field: {entry.get('areas')}"
        for entry in entries if not entry.get("areas") or not set(entry["areas"]) <= known
    ]
    return errors


def validate_data_mode(repo_root: Path) -> tuple[list[str], dict[str, Any] | None, str]:
    errors: list[str] = []
    html_label = DEFAULT_OUTPUT_HTML_REL.as_posix()
    html_path = repo_root / DEFAULT_OUTPUT_HTML_REL

    if not html_path.exists():
        return [f"[{html_label}] Output HTML file not found"], None, ""

    html_text = html_path.read_text(encoding="utf-8")
    if not html_text.strip():
        return [f"[{html_label}] Output HTML file is empty"], None, ""

    src_errors, manifest, all_audits = _load_expected_sources(repo_root)
    errors.extend(src_errors)
    if errors or manifest is None:
        return errors, None, html_text

    data_match = DATA_SCRIPT_RE.search(html_text)
    if not data_match:
        errors.append(f"[{html_label}] Missing <script id=\"ux-dictionary-data\" type=\"application/json\"> block")
        return errors, None, html_text

    tag_open = html_text[data_match.start() : data_match.start(1)]
    if not re.search(r'type=["\']application/json["\']', tag_open, re.IGNORECASE):
        errors.append(f"[{html_label}] #ux-dictionary-data script must declare type=\"application/json\"")

    try:
        payload = json.loads(data_match.group(1))
    except Exception as exc:
        errors.append(f"[{html_label}] Invalid JSON in #ux-dictionary-data: {exc}")
        return errors, None, html_text

    if not isinstance(payload, dict):
        errors.append(f"[{html_label}] #ux-dictionary-data payload must be a JSON object")
        return errors, None, html_text

    dictionaries = payload.get("dictionaries")
    if (
        not isinstance(dictionaries, list)
        or any(not isinstance(item, dict) for item in dictionaries)
        or [item.get("id") for item in dictionaries] != ["research", "planning", "ux", "dev", "test", "visibility", "ai", "marketing", "game", "unity", "godot", "unreal", "media", "local-ai", "computer", "privacy", "contract-tax"]
    ):
        errors.append(f"[{html_label}] Expected research, planning, UX/UI, developer, testing, search visibility, AI use, marketing, game making, Unity, Godot, Unreal, image and video making, local AI model, computer, privacy, and contract and tax dictionaries")
        return errors, None, html_text
    research, planning, ux, dev, testing, visibility, ai_use, marketing, game, unity, godot, unreal, media, local_ai, computer, privacy, contract_tax = dictionaries
    if dev.get("stages") != [] or not dev.get("chapters") or not dev.get("entries"):
        errors.append(f"[{html_label}] Invalid developer dictionary data")
    for dictionary in (research, planning, testing, visibility, ai_use, marketing, game, unity, godot, unreal, media, local_ai, computer, privacy, contract_tax):
        errors.extend(check_related_dictionary_data(dictionary, dictionaries, html_label))
    errors.extend(check_browse_data(payload, dictionaries, html_label))
    payload.update({key: ux.get(key) for key in ("entries", "chapters", "stages")})

    # 1. Validate chapters (1..12)
    chapters = payload.get("chapters")
    if not isinstance(chapters, list) or len(chapters) != 12:
        errors.append(f"[{html_label}] Expected exactly 12 chapters, got {len(chapters) if isinstance(chapters, list) else type(chapters).__name__}")
    else:
        chapter_ids = sorted(c.get("id") for c in chapters if isinstance(c, dict))
        if chapter_ids != list(range(1, 13)):
            errors.append(f"[{html_label}] Chapters must cover IDs 1..12, got {chapter_ids}")

    # 2. Validate workflow stages (1..6)
    stages = payload.get("stages")
    if not isinstance(stages, list) or len(stages) != 6:
        errors.append(f"[{html_label}] Expected exactly 6 workflow stages, got {len(stages) if isinstance(stages, list) else type(stages).__name__}")
    else:
        stage_ids = sorted(s.get("id") for s in stages if isinstance(s, dict))
        if stage_ids != list(range(1, 7)):
            errors.append(f"[{html_label}] Stages must cover IDs 1..6, got {stage_ids}")
        for st in stages:
            if not isinstance(st, dict) or not _is_non_empty_str(st.get("title")):
                errors.append(f"[{html_label}] Stage missing valid 'title': {st!r}")
            if not isinstance(st.get("chapters"), list) or not st["chapters"]:
                errors.append(f"[{html_label}] Stage {st.get('id')} missing non-empty 'chapters' list")

    # 3. Validate entries + workflow_guide against manifest + 4 domain JSONs
    entries = payload.get("entries")
    if not isinstance(entries, list):
        errors.append(f"[{html_label}] Payload 'entries' must be a list")
        entries_by_id: dict[str, dict[str, Any]] = {}
    else:
        entries_by_id = {}
        for item in entries:
            if isinstance(item, dict) and _is_non_empty_str(item.get("id")):
                entries_by_id[item["id"]] = item

    meta = payload.get("meta") if isinstance(payload.get("meta"), dict) else {}
    workflow_guide = meta.get("workflow_guide") if isinstance(meta.get("workflow_guide"), dict) else None

    expected_urls: set[str] = set()
    actual_urls: set[str] = set()
    expected_term_count = 0

    for m_entry in manifest["entries"]:
        entry_id = m_entry["id"]
        audit_item = all_audits.get(entry_id)
        if audit_item is None:
            errors.append(f"[{html_label}] Missing domain audit entry for '{entry_id}'")
            continue

        status = audit_item["status"]
        for url in audit_item.get("sources", []):
            expected_urls.add(url)

        if m_entry["chapter"] == 0 and entry_id == WORKFLOW_GUIDE_ID:
            if workflow_guide is None or workflow_guide.get("id") != WORKFLOW_GUIDE_ID:
                errors.append(f"[{html_label}] Missing meta.workflow_guide record for '{WORKFLOW_GUIDE_ID}'")
                continue
            for url in workflow_guide.get("sources", []):
                actual_urls.add(url)
            if workflow_guide.get("status") != status:
                errors.append(
                    f"[{html_label}] Workflow guide status mismatch: expected '{status}', got {workflow_guide.get('status')!r}"
                )
            if status == "Corrected":
                if not _is_non_empty_str(workflow_guide.get("original_description")):
                    errors.append(f"[{html_label}] Corrected workflow guide missing 'original_description'")
                if not _is_non_empty_str(workflow_guide.get("notes")):
                    errors.append(f"[{html_label}] Corrected workflow guide missing 'notes'")
            continue

        if status == "Removed":
            if entry_id in entries_by_id:
                errors.append(f"[{html_label}] Removed entry should not appear in payload entries: '{entry_id}'")
            continue

        expected_term_count += 1
        actual = entries_by_id.get(entry_id)
        if actual is None:
            errors.append(f"[{html_label}] Missing term entry in inline JSON: '{entry_id}'")
            continue

        for url in actual.get("sources", []):
            actual_urls.add(url)

        if actual.get("term") != m_entry["term"]:
            errors.append(f"[{html_label}] Term mismatch for '{entry_id}'")
        if actual.get("chapter") != m_entry["chapter"]:
            errors.append(f"[{html_label}] Chapter mismatch for '{entry_id}'")
        if actual.get("status") != status:
            errors.append(f"[{html_label}] Status mismatch for '{entry_id}': expected '{status}', got {actual.get('status')!r}")
        if not _is_non_empty_str(actual.get("description")):
            errors.append(f"[{html_label}] Entry '{entry_id}' missing non-empty 'description'")
        if status == "Corrected":
            if not _is_non_empty_str(actual.get("original_description")):
                errors.append(f"[{html_label}] Corrected entry '{entry_id}' missing non-empty 'original_description'")
            if not _is_non_empty_str(actual.get("notes")):
                errors.append(f"[{html_label}] Corrected entry '{entry_id}' missing non-empty 'notes'")

    if isinstance(entries, list) and len(entries) != expected_term_count:
        errors.append(
            f"[{html_label}] Term entry count mismatch: expected {expected_term_count}, got {len(entries)}"
        )

    missing_urls = sorted(expected_urls - actual_urls)
    if missing_urls:
        sample = ", ".join(missing_urls[:5])
        errors.append(
            f"[{html_label}] Missing {len(missing_urls)} expected https:// source URL(s) in inline JSON (e.g. {sample})"
        )

    # 4. External network dependency check
    errors.extend(_check_external_dependencies(html_text, html_label))

    # 5. Inline JS syntax check via node --check
    errors.extend(_check_inline_js_syntax(html_text, html_label))

    return errors, payload, html_text


def _extract_inline_js_blocks(html_text: str) -> list[str]:
    js_blocks: list[str] = []
    for match in ANY_SCRIPT_RE.finditer(html_text):
        attrs = match.group(1) or ""
        body = match.group(2) or ""
        if re.search(r'type=["\']application/json["\']', attrs, re.IGNORECASE):
            continue
        if body.strip():
            js_blocks.append(body)
    return js_blocks


def _check_visual_contracts(
    html_text: str,
    payload: dict[str, Any] | None,
    html_label: str,
    *,
    min_demos: int = MIN_LIVE_DEMO_COUNT,
    require_zero_fallback: bool = REQUIRE_ZERO_FALLBACK,
    enforce_polish_contracts: bool = ENFORCE_POLISH_CONTRACTS,
) -> list[str]:
    errors: list[str] = []

    for hook in REQUIRED_VISUAL_HOOKS:
        if hook not in html_text:
            errors.append(f"[{html_label}] Missing required visual contract hook: '{hook}'")

    combined_css = "\n".join(m.group(1) for m in STYLE_BLOCK_RE.finditer(html_text))
    for token in REQUIRED_CATEGORY_TOKENS:
        if token not in combined_css:
            errors.append(f"[{html_label}] Missing required CSS category token selector: '{token}'")

    css_no_comments = CSS_COMMENT_RE.sub("", combined_css)
    if not MOTION_PREVIEW_CSS_RE.search(css_no_comments) or not MOTION_PREVIEW_HOVER_RE.search(css_no_comments):
        errors.append(
            f"[{html_label}] Missing hover motion preview CSS gated by '@media (prefers-reduced-motion: no-preference)' and '[data-motion-preview]'"
        )

    vh_match = FORBIDDEN_VH_RE.search(css_no_comments)
    if vh_match:
        errors.append(
            f"[{html_label}] Forbidden viewport-height CSS unit detected: '{vh_match.group(0)}' (do not use vh/dvh)"
        )

    if enforce_polish_contracts:
        transition_all_match = FORBIDDEN_TRANSITION_ALL_RE.search(css_no_comments)
        if transition_all_match:
            errors.append(
                f"[{html_label}] Forbidden 'transition: all' detected in CSS: '{transition_all_match.group(0).strip()}' (specify explicit compositor properties)"
            )
        if not TIERED_REDUCED_MOTION_RE.search(css_no_comments):
            errors.append(
                f"[{html_label}] Missing tiered reduced-motion safety net ('0.01ms') in CSS"
            )
        if not STARTING_STYLE_RE.search(css_no_comments):
            errors.append(
                f"[{html_label}] Missing discrete entry transition rule '@starting-style' in CSS"
            )
        if not PATH_LENGTH_RE.search(html_text):
            errors.append(
                f"[{html_label}] Missing SVG stroke draw-on attribute 'pathLength=\"1\"' in HTML/SVG/JS"
            )
        for on_token in REQUIRED_ON_TOKENS:
            if on_token not in css_no_comments:
                errors.append(
                    f"[{html_label}] Missing required semantic foreground contrast token: '{on_token}'"
                )
        for block_match in CSS_RULE_BLOCK_RE.finditer(css_no_comments):
            decl = block_match.group(1)
            if DANGER_SUCCESS_BG_RE.search(decl) and HARDCODED_WHITE_COLOR_RE.search(decl):
                errors.append(
                    f"[{html_label}] Hardcoded '#fff/#ffffff' text color on var(--danger/--success/--warning) background in CSS (use var(--on-danger/--on-success/--on-warning))"
                )
                break

    js_blocks = _extract_inline_js_blocks(html_text)
    if not js_blocks or "UXDictVisuals" not in html_text:
        return errors

    entries = payload.get("entries", []) if isinstance(payload, dict) else []
    harness_js = r"""
const fs = require("fs");
const vm = require("vm");

const bundlePath = process.argv[2];
const entriesPath = process.argv[3];
const minDemos = parseInt(process.argv[4], 10);
const requireZeroFallback = process.argv[5] === "1";

const code = fs.readFileSync(bundlePath, "utf8");
const entries = JSON.parse(fs.readFileSync(entriesPath, "utf8"));

const noop = () => {};
const docStub = {
  readyState: "loading",
  addEventListener: noop,
  removeEventListener: noop,
  documentElement: { setAttribute: noop, removeAttribute: noop },
  getElementById: () => null,
  querySelector: () => null,
  querySelectorAll: () => [],
};

const sandbox = {
  console,
  setTimeout: () => 0,
  clearTimeout: noop,
  setInterval: () => 0,
  clearInterval: noop,
  requestAnimationFrame: () => 0,
  cancelAnimationFrame: noop,
  document: docStub,
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  matchMedia: () => ({ matches: false, addEventListener: noop, addListener: noop }),
  innerWidth: 1280,
  innerHeight: 800,
  addEventListener: noop,
  removeEventListener: noop,
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.self = sandbox;

const errors = [];
const demoRegCounts = {};
const duplicateDemos = [];
let _uxDictVisuals = undefined;
Object.defineProperty(sandbox, "UXDictVisuals", {
  configurable: true,
  enumerable: true,
  get() { return _uxDictVisuals; },
  set(val) {
    if (val && typeof val === "object" && typeof val.registerLiveDemo === "function") {
      const origReg = val.registerLiveDemo;
      val.registerLiveDemo = function (ids, spec) {
        const list = Array.isArray(ids) ? ids : [ids];
        for (let idx = 0; idx < list.length; idx += 1) {
          const id = list[idx];
          if (typeof id === "string" && id.trim()) {
            demoRegCounts[id] = (demoRegCounts[id] || 0) + 1;
            if (demoRegCounts[id] === 2) duplicateDemos.push(id);
          }
        }
        return origReg.apply(this, arguments);
      };
    }
    _uxDictVisuals = val;
  },
});

try {
  vm.runInNewContext(code, sandbox, { filename: "inline-bundle.js" });
} catch (err) {
  errors.push("Runtime error while evaluating inline JS bundle: " + (err && err.message ? err.message : String(err)));
  process.stdout.write(JSON.stringify({ errors }));
  process.exit(0);
}

if (duplicateDemos.length > 0) {
  errors.push(
    "Duplicate registerLiveDemo override detected for " +
      duplicateDemos.length +
      " term(s) (dead legacy demo): " +
      duplicateDemos.slice(0, 5).join(", ")
  );
}

const visuals = sandbox.window.UXDictVisuals;
if (!visuals || typeof visuals !== "object") {
  errors.push("window.UXDictVisuals registry is missing after script execution");
  process.stdout.write(JSON.stringify({ errors }));
  process.exit(0);
}

const lab = sandbox.window.UXDictLab;
const requiredLabFns = [
  "createLab",
  "createDoDont",
  "createSlider",
  "attachDrag",
  "simulateSpring",
  "cubicBezier",
  "buildCurveSvg",
  "onReducedMotionChange",
];
if (!lab || typeof lab !== "object") {
  errors.push("window.UXDictLab toolkit is missing after script execution");
} else {
  for (let l = 0; l < requiredLabFns.length; l += 1) {
    const fnName = requiredLabFns[l];
    if (typeof lab[fnName] !== "function") {
      errors.push("window.UXDictLab." + fnName + " must be a function");
    }
  }
}

const chapterMeta = visuals.CHAPTER_META;
const validCategories = new Set(["ux", "ui", "style", "sys"]);
if (!chapterMeta || typeof chapterMeta !== "object") {
  errors.push("UXDictVisuals.CHAPTER_META is missing");
} else {
  for (let ch = 1; ch <= 12; ch += 1) {
    const item = chapterMeta[ch] || chapterMeta[String(ch)];
    if (!item || typeof item !== "object") {
      errors.push("Missing chapter " + ch + " in UXDictVisuals.CHAPTER_META");
      continue;
    }
    if (!validCategories.has(item.category)) {
      errors.push("Invalid category for chapter " + ch + ": " + String(item.category));
    }
    if (typeof item.iconSvg !== "string" || item.iconSvg.indexOf("<svg") === -1) {
      errors.push("Missing inline <svg icon for chapter " + ch + " in UXDictVisuals.CHAPTER_META");
    }
  }
}

if (typeof visuals.renderCardVisual !== "function") {
  errors.push("UXDictVisuals.renderCardVisual must be a function");
} else if (Array.isArray(entries)) {
  let missingVisuals = 0;
  let firstMissing = "";
  let miniUiCount = 0;
  const tinyFontTerms = [];
  const hardcodedWhiteSvgTerms = [];
  const fontRe = /font-size\s*=\s*["']([0-9.]+)(?:px)?["']/gi;
  const whiteFillRe = /fill\s*=\s*["']#(?:fff|ffffff)["']/i;
  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i];
    const visual = visuals.renderCardVisual(entry);
    const hasSvg = typeof visual === "string" && visual.indexOf("<svg") !== -1;
    const hasMiniUi = typeof visual === "string" && visual.indexOf("data-mini-ui") !== -1;
    if (!hasSvg && !hasMiniUi) {
      missingVisuals += 1;
      if (!firstMissing) firstMissing = entry && entry.id ? entry.id : String(i);
      continue;
    }
    if (hasMiniUi) {
      miniUiCount += 1;
    }
    if (!hasSvg) {
      continue;
    }
    const termId = entry && entry.id ? entry.id : String(i);
    fontRe.lastIndex = 0;
    let m;
    while ((m = fontRe.exec(visual)) !== null) {
      const sz = parseFloat(m[1]);
      if (!Number.isNaN(sz) && sz <= 7) {
        tinyFontTerms.push(termId + "(" + sz + ")");
        break;
      }
    }
    if (whiteFillRe.test(visual)) {
      hardcodedWhiteSvgTerms.push(termId);
    }
  }
  if (missingVisuals > 0) {
    errors.push(
      "Card visual coverage incomplete: " + missingVisuals + " term(s) returned neither inline <svg nor data-mini-ui (e.g. " + firstMissing + ")"
    );
  }
  if (entries.length >= 100 && miniUiCount < 50) {
    errors.push(
      "Expected at least 50 live HTML/CSS mini UI cards (data-mini-ui) in full dictionary, got " + miniUiCount
    );
  }
  if (tinyFontTerms.length > 0) {
    errors.push(
      "Card diagram SVG font-size <= 7px detected in " +
        tinyFontTerms.length +
        " term(s): " +
        tinyFontTerms.slice(0, 5).join(", ")
    );
  }
  if (hardcodedWhiteSvgTerms.length > 0) {
    errors.push(
      "Card diagram SVG hardcoded fill='#fff/#ffffff' detected in " +
        hardcodedWhiteSvgTerms.length +
        " term(s): " +
        hardcodedWhiteSvgTerms.slice(0, 5).join(", ")
    );
  }
}

let bespokeCount = 0;
let fallbackIds = [];
if (Array.isArray(entries)) {
  const registeredCardIds = new Set(
    typeof visuals.getCardVisualIds === "function" ? visuals.getCardVisualIds() : []
  );
  for (let k = 0; k < entries.length; k += 1) {
    const entry = entries[k];
    if (entry && registeredCardIds.has(entry.id)) {
      bespokeCount += 1;
    } else if (entry && entry.id) {
      fallbackIds.push(entry.id);
    }
  }
  if (requireZeroFallback && fallbackIds.length > 0) {
    errors.push(
      "Zero-fallback card visual contract violated: " +
        fallbackIds.length +
        " term(s) still depend on chapter fallback (e.g. " +
        fallbackIds.slice(0, 5).join(", ") +
        ")"
    );
  }
}

let demoIds = [];
if (typeof visuals.getLiveDemoIds === "function") {
  const raw = visuals.getLiveDemoIds();
  if (Array.isArray(raw)) {
    demoIds = Array.from(new Set(raw.filter((id) => typeof id === "string" && id.trim())));
  }
} else if (typeof visuals.hasLiveDemo === "function" && Array.isArray(entries)) {
  for (let j = 0; j < entries.length; j += 1) {
    if (entries[j] && visuals.hasLiveDemo(entries[j].id)) {
      demoIds.push(entries[j].id);
    }
  }
}

if (demoIds.length < minDemos) {
  errors.push(
    "Expected at least " + minDemos + " distinct registered live interactive demos, got " + demoIds.length
  );
}

process.stdout.write(JSON.stringify({ errors, demoCount: demoIds.length, bespokeCount, fallbackCount: fallbackIds.length }));
"""

    with tempfile.TemporaryDirectory() as tmp_dir:
        tmp_path = Path(tmp_dir)
        bundle_file = tmp_path / "bundle.js"
        entries_file = tmp_path / "entries.json"
        harness_file = tmp_path / "inspect_visuals.js"
        bundle_file.write_text("\n;\n".join(js_blocks), encoding="utf-8")
        entries_file.write_text(json.dumps(entries, ensure_ascii=False), encoding="utf-8")
        harness_file.write_text(harness_js, encoding="utf-8")

        try:
            res = subprocess.run(
                [
                    "node",
                    str(harness_file),
                    str(bundle_file),
                    str(entries_file),
                    str(min_demos),
                    "1" if require_zero_fallback else "0",
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
            )
        except FileNotFoundError:
            errors.append(f"[{html_label}] 'node' executable not found for visual contract inspection")
            return errors

        if res.returncode != 0:
            detail = (res.stderr or res.stdout).strip().splitlines()
            summary = detail[0] if detail else "unknown inspection error"
            errors.append(f"[{html_label}] Visual contract inspection failed: {summary}")
            return errors

        try:
            report = json.loads(res.stdout or "{}")
        except Exception as exc:
            errors.append(f"[{html_label}] Visual contract inspection returned invalid JSON: {exc}")
            return errors

        for err in report.get("errors", []):
            errors.append(f"[{html_label}] {err}")

    return errors


def validate_all_mode(
    repo_root: Path,
    *,
    min_demos: int = MIN_LIVE_DEMO_COUNT,
    require_zero_fallback: bool = REQUIRE_ZERO_FALLBACK,
    enforce_polish_contracts: bool = ENFORCE_POLISH_CONTRACTS,
) -> tuple[list[str], dict[str, Any] | None]:
    errors, payload, html_text = validate_data_mode(repo_root)
    if not html_text:
        return errors, payload

    html_label = DEFAULT_OUTPUT_HTML_REL.as_posix()
    for token in REQUIRED_A11Y_TOKENS:
        if token not in html_text:
            errors.append(f"[{html_label}] Missing required accessibility contract token: '{token}'")

    for hook in REQUIRED_FEATURE_HOOKS:
        if hook not in html_text:
            errors.append(f"[{html_label}] Missing required feature hook: '{hook}'")

    html_size_bytes = len(html_text.encode("utf-8"))
    if html_size_bytes > MAX_HTML_BYTES:
        errors.append(
            f"[{html_label}] HTML bundle size {html_size_bytes:,} bytes exceeds {MAX_HTML_BYTES:,} byte (4 MiB) budget"
        )

    errors.extend(
        _check_visual_contracts(
            html_text,
            payload,
            html_label,
            min_demos=min_demos,
            require_zero_fallback=require_zero_fallback,
            enforce_polish_contracts=enforce_polish_contracts,
        )
    )

    return errors, payload


def _report_errors(errors: list[str]) -> int:
    for err in errors:
        print(f"ERROR: {err}", file=sys.stderr)
    return 1


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Contract validator for the UX/UI design dictionary HTML app."
    )
    parser.add_argument(
        "--mode",
        choices=("data", "all"),
        required=True,
        help="Validation mode: 'data' (inline payload + zero external deps + JS syntax) or 'all' (+ a11y & 5 feature hooks).",
    )
    parser.add_argument(
        "--repo-root",
        type=Path,
        default=Path(__file__).resolve().parent.parent,
        help="Repository root directory.",
    )
    parser.add_argument(
        "--min-demos",
        type=int,
        default=None,
        help=f"Minimum distinct registered live interactive demos (default: {MIN_LIVE_DEMO_COUNT}).",
    )
    parser.add_argument(
        "--zero-fallback",
        action="store_true",
        default=False,
        help="Require 100%% bespoke registered card visuals (0 chapter fallbacks).",
    )
    parser.add_argument(
        "--strict-labs",
        action="store_true",
        default=False,
        help=f"Alias for default strict lab gate (--min-demos {MIN_LIVE_DEMO_COUNT} --zero-fallback).",
    )
    parser.add_argument(
        "--polish-gate",
        action="store_true",
        default=False,
        help="Enforce motion polish contracts (zero transition: all, 0.01ms tiered reduced-motion, @starting-style, pathLength=\"1\").",
    )
    args = parser.parse_args(argv)
    repo_root = args.repo_root.resolve()

    if args.mode == "data":
        errors, payload, _ = validate_data_mode(repo_root)
        if errors or payload is None:
            return _report_errors(errors)
        meta = payload["meta"]
        stats = meta["audit_stats"]
        print(
            f"OK: HTML data contract valid (terms={meta['term_count']}, chapters={meta['chapter_count']}, "
            f"stages={meta['stage_count']}, Corrected={stats['Corrected']}, "
            f"unique_sources={stats['unique_sources']}, external_deps=0, js_syntax=ok)"
        )
        return 0

    effective_min_demos = args.min_demos if args.min_demos is not None else MIN_LIVE_DEMO_COUNT
    effective_zero_fallback = bool(args.zero_fallback or args.strict_labs or REQUIRE_ZERO_FALLBACK)
    effective_polish_gate = bool(args.polish_gate or ENFORCE_POLISH_CONTRACTS)

    errors, payload = validate_all_mode(
        repo_root,
        min_demos=effective_min_demos,
        require_zero_fallback=effective_zero_fallback,
        enforce_polish_contracts=effective_polish_gate,
    )
    if errors or payload is None:
        return _report_errors(errors)
    meta = payload["meta"]
    stats = meta["audit_stats"]
    print(
        f"OK: Full HTML app contract valid (terms={meta['term_count']}, chapters={meta['chapter_count']}, "
        f"stages={meta['stage_count']}, Corrected={stats['Corrected']}, "
        f"unique_sources={stats['unique_sources']}, a11y=ok, features=5/5)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
