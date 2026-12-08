#!/usr/bin/env python3
"""Build the self-contained interactive UX/UI design dictionary HTML app."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

try:
    from extract_dictionary_manifest import (
        CHAPTER_HEADING_RE,
        DEFAULT_DICTIONARY_REL,
        DEFAULT_MANIFEST_REL,
        H3_HEADING_RE,
        WORKFLOW_GUIDE_ID,
        extract_chapter_sections,
        extract_workflow_guide_section,
        parse_dictionary_chapters,
    )
except ImportError:  # pragma: no cover
    from scripts.extract_dictionary_manifest import (
        CHAPTER_HEADING_RE,
        DEFAULT_DICTIONARY_REL,
        DEFAULT_MANIFEST_REL,
        H3_HEADING_RE,
        WORKFLOW_GUIDE_ID,
        extract_chapter_sections,
        extract_workflow_guide_section,
        parse_dictionary_chapters,
    )

DEFAULT_WEB_DIR_REL = Path("web/ux-ui-dictionary")
DEFAULT_OUTPUT_HTML_REL = Path("docs/references/ux-ui-design-dictionary.html")

STAGE_NUM_RE = re.compile(r"^(\d+)단계\.")
CHAPTER_REF_RE = re.compile(r"(\d+)장")
TRAILING_CHAPTER_PARENS_RE = re.compile(r"\s*\*\([^)]*장[^)]*\)\*\s*$")
MD_LINK_RE = re.compile(r"(?<!!)\[([^\]]+)\]\((https://[^)\s]+)\)")
SCRIPT_CLOSE_RE = re.compile(r"</script", re.IGNORECASE)
BACKTICK_RE = re.compile(r"`([^`]+)`")
PAREN_NOTE_RE = re.compile(r"\s*\([^)]*\)")

SOURCE_ORG_MAP: dict[str, str] = {
    "developer.apple.com": "Apple HIG",
    "m3.material.io": "Material Design 3",
    "m2.material.io": "Material Design 2",
    "w3.org": "W3C WCAG WAI-ARIA",
    "nngroup.com": "NN/g Nielsen Norman Group",
    "developer.mozilla.org": "MDN Web Docs",
    "web.dev": "web.dev Core Web Vitals",
    "developer.chrome.com": "Chrome Developers",
    "lawsofux.com": "Laws of UX",
    "help.figma.com": "Figma",
    "primer.style": "GitHub Primer",
    "storybook.js.org": "Storybook",
    "tr.designtokens.org": "W3C Design Tokens DTCG",
    "atomicdesign.bradfrost.com": "Atomic Design Brad Frost",
    "baymard.com": "Baymard Institute",
    "code.visualstudio.com": "VS Code",
    "hbr.org": "Harvard Business Review HBR",
    "react.dev": "React",
    "deceptive.design": "Deceptive Design",
    "scotthurff.com": "Scott Hurff",
    "uxmatters.com": "UXmatters",
    "publications.lib.chalmers.se": "Chalmers Research",
}


def derive_source_orgs(sources: list[str]) -> list[str]:
    """Derive deduplicated human-readable organization/standard labels from source URLs."""
    orgs: list[str] = []
    seen: set[str] = set()
    for raw_url in sources:
        if not isinstance(raw_url, str) or not raw_url.strip():
            continue
        host = (urlparse(raw_url.strip()).hostname or "").lower()
        if host.startswith("www."):
            host = host[4:]
        if not host:
            continue
        label = SOURCE_ORG_MAP.get(host, host)
        if label not in seen:
            seen.add(label)
            orgs.append(label)
    return orgs


def _extract_stage_bullet_tokens(bullets: list[str]) -> list[str]:
    """Extract normalized searchable term tokens from backticked spans in stage bullets."""
    tokens: list[str] = []
    seen: set[str] = set()

    def _add(tok: str) -> None:
        cleaned = re.sub(r"\s+", " ", tok).strip()
        if len(cleaned) >= 2 and cleaned.lower() not in seen:
            seen.add(cleaned.lower())
            tokens.append(cleaned)

    for bullet in bullets:
        for raw_span in BACKTICK_RE.findall(bullet):
            # Split on middle-dot or slash (handling "A / B" and "A·B")
            parts = [p.strip() for p in re.split(r"[·/]", raw_span) if p.strip()]
            # If the last part ends with "State" and there are multiple parts (e.g. Empty·Loading·Skeleton·Error State),
            # also add "<part> State" variants so they match "Empty State", "Loading State", etc.
            has_trailing_state = len(parts) > 1 and parts[-1].lower().endswith(" state")
            for part in parts:
                base = PAREN_NOTE_RE.sub("", part).strip()
                if not base:
                    continue
                _add(base)
                if has_trailing_state and not base.lower().endswith("state"):
                    _add(f"{base} State")
    return tokens


def attach_stage_core_terms(stages: list[dict[str, Any]], entries: list[dict[str, Any]]) -> None:
    """Match backticked terms in each stage's bullets to entry IDs in that stage's chapters."""
    for stage in stages:
        stage_chapters = set(stage.get("chapters", []))
        candidate_entries = [e for e in entries if e["chapter"] in stage_chapters]
        tokens = _extract_stage_bullet_tokens(stage.get("bullets", []))

        matched_ids: list[str] = []
        matched_set: set[str] = set()

        for entry in candidate_entries:
            term_lower = entry["term"].lower()
            term_head = PAREN_NOTE_RE.sub("", entry["term"]).strip().lower()
            for tok in tokens:
                tok_lower = tok.lower()
                # Exact or word-boundary match against the term string
                pattern = r"(?<![a-z0-9])" + re.escape(tok_lower) + r"(?![a-z0-9])"
                if tok_lower == term_head or re.search(pattern, term_lower):
                    if entry["id"] not in matched_set:
                        matched_set.add(entry["id"])
                        matched_ids.append(entry["id"])
                    break

        stage["core_term_ids"] = matched_ids


def parse_chapter_titles(markdown_text: str) -> dict[int, str]:
    """Return {chapter_num: title} for numbered chapters 1..12."""
    titles: dict[int, str] = {}
    in_code_fence = False
    for raw_line in markdown_text.splitlines():
        stripped = raw_line.strip()
        if stripped.startswith("```"):
            in_code_fence = not in_code_fence
            continue
        if in_code_fence:
            continue
        match = CHAPTER_HEADING_RE.match(stripped)
        if match:
            ch_num = int(match.group(1))
            if 1 <= ch_num <= 12:
                titles[ch_num] = match.group(2).strip()
    return titles


def parse_chapter_sources(section_text: str) -> list[dict[str, str]]:
    """Extract [{title, url}] primary-source markdown links from a chapter section."""
    sources: list[dict[str, str]] = []
    seen_urls: set[str] = set()
    for title, url in MD_LINK_RE.findall(section_text):
        cleaned_url = url.rstrip(".,;:")
        if cleaned_url not in seen_urls:
            seen_urls.add(cleaned_url)
            sources.append({"title": title.strip(), "url": cleaned_url})
    return sources


def parse_workflow_stages(markdown_text: str) -> list[dict[str, Any]]:
    """Parse the 6 workflow stages from '## 개발 단계별 사전 활용 가이드'."""
    guide_text = extract_workflow_guide_section(markdown_text)
    stages: list[dict[str, Any]] = []
    current: dict[str, Any] | None = None

    for raw_line in guide_text.splitlines():
        stripped = raw_line.strip()
        h3_match = H3_HEADING_RE.match(stripped)
        if h3_match:
            raw_heading = h3_match.group(1).strip()
            stage_num_match = STAGE_NUM_RE.match(raw_heading)
            stage_id = int(stage_num_match.group(1)) if stage_num_match else len(stages) + 1
            chapters = sorted({int(ch) for ch in CHAPTER_REF_RE.findall(raw_heading) if 1 <= int(ch) <= 12})
            clean_title = TRAILING_CHAPTER_PARENS_RE.sub("", raw_heading).strip()
            current = {
                "id": stage_id,
                "title": clean_title,
                "raw_heading": raw_heading,
                "chapters": chapters,
                "bullets": [],
                "summary": "",
                "playbook_tip": "",
            }
            stages.append(current)
            continue

        if current is not None and stripped.startswith("- "):
            current["bullets"].append(stripped[2:].strip())
        elif current is not None and stripped.startswith("> "):
            tip_part = stripped[2:].strip()
            if tip_part:
                current["playbook_tip"] = (
                    f"{current['playbook_tip']} {tip_part}".strip()
                    if current["playbook_tip"]
                    else tip_part
                )

    for stage in stages:
        stage["summary"] = " ".join(stage["bullets"]) if stage["bullets"] else stage["title"]

    stages.sort(key=lambda s: s["id"])
    return stages


def load_domain_audits(repo_root: Path, manifest: dict[str, Any]) -> dict[str, dict[str, Any]]:
    """Load all 4 domain audit JSON files into {entry_id: audit_entry}."""
    all_audits: dict[str, dict[str, Any]] = {}
    for domain in manifest["domains"]:
        audit_path = repo_root / domain["audit_file"]
        if not audit_path.exists():
            raise FileNotFoundError(f"Domain audit file not found: {audit_path}")
        payload = json.loads(audit_path.read_text(encoding="utf-8"))
        for item in payload.get("entries", []):
            all_audits[item["id"]] = item
    return all_audits


def build_payload(repo_root: Path) -> dict[str, Any]:
    """Assemble the unified JSON payload from markdown dictionary, manifest, and 4 domain audits."""
    manifest_path = repo_root / DEFAULT_MANIFEST_REL
    if not manifest_path.exists():
        raise FileNotFoundError(f"Manifest file not found: {manifest_path}")
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

    dict_rel = manifest.get("dictionary_file", DEFAULT_DICTIONARY_REL.as_posix())
    dict_path = repo_root / dict_rel
    if not dict_path.exists():
        raise FileNotFoundError(f"Dictionary file not found: {dict_path}")
    markdown_text = dict_path.read_text(encoding="utf-8")

    all_audits = load_domain_audits(repo_root, manifest)
    chapter_titles = parse_chapter_titles(markdown_text)
    chapter_sections = extract_chapter_sections(markdown_text)
    parsed_chapters = parse_dictionary_chapters(markdown_text)
    stages = parse_workflow_stages(markdown_text)

    chapter_to_stages: dict[int, list[int]] = {ch: [] for ch in range(1, 13)}
    for stage in stages:
        for ch in stage["chapters"]:
            if ch in chapter_to_stages and stage["id"] not in chapter_to_stages[ch]:
                chapter_to_stages[ch].append(stage["id"])

    chapter_to_domain: dict[int, str] = {}
    for domain in manifest["domains"]:
        for ch in domain["chapters"]:
            chapter_to_domain[ch] = domain["id"]

    current_desc_by_chapter: dict[int, dict[str, str]] = {
        ch: {row["term"]: row["original_description"] for row in parsed_chapters.get(ch, [])}
        for ch in range(1, 13)
    }

    counts = {"Total": 0, "Verified": 0, "Corrected": 0, "Removed": 0}
    unique_sources: set[str] = set()
    entries: list[dict[str, Any]] = []
    workflow_guide_record: dict[str, Any] | None = None
    chapter_counts: dict[int, int] = {ch: 0 for ch in range(1, 13)}

    for m_entry in manifest["entries"]:
        entry_id = m_entry["id"]
        audit_item = all_audits.get(entry_id)
        if audit_item is None:
            raise ValueError(f"Missing audit record for manifest entry: {entry_id}")

        status = audit_item["status"]
        counts["Total"] += 1
        if status in counts:
            counts[status] += 1

        sources = list(audit_item.get("sources", []))
        for url in sources:
            unique_sources.add(url)

        notes = audit_item.get("notes", "")
        original_desc = m_entry["original_description"]
        chapter = m_entry["chapter"]
        domain_id = m_entry["domain_id"]
        term = m_entry["term"]

        if chapter == 0 and entry_id == WORKFLOW_GUIDE_ID:
            guide_desc = audit_item.get("proposed_description") or original_desc
            workflow_guide_record = {
                "id": entry_id,
                "chapter": 0,
                "domain_id": domain_id,
                "term": term,
                "description": guide_desc,
                "original_description": original_desc,
                "status": status,
                "notes": notes,
                "sources": sources,
            }
            continue

        if status == "Removed":
            continue

        current_desc = (
            current_desc_by_chapter.get(chapter, {}).get(term)
            or audit_item.get("proposed_description")
            or original_desc
        )
        chapter_counts[chapter] = chapter_counts.get(chapter, 0) + 1
        entries.append(
            {
                "id": entry_id,
                "chapter": chapter,
                "domain_id": domain_id,
                "term": term,
                "description": current_desc,
                "original_description": original_desc,
                "status": status,
                "notes": notes,
                "sources": sources,
                "source_orgs": derive_source_orgs(sources),
                "stages": list(chapter_to_stages.get(chapter, [])),
            }
        )

    attach_stage_core_terms(stages, entries)

    chapters: list[dict[str, Any]] = []
    for ch in range(1, 13):
        chapters.append(
            {
                "id": ch,
                "title": chapter_titles.get(ch, f"Chapter {ch}"),
                "domain_id": chapter_to_domain.get(ch, ""),
                "count": chapter_counts.get(ch, 0),
                "sources": parse_chapter_sources(chapter_sections.get(ch, "")),
            }
        )

    return {
        "meta": {
            "title": "UX/UI 및 디자인 실무 용어 사전",
            "term_count": len(entries),
            "audited_count": counts["Total"],
            "chapter_count": len(chapters),
            "stage_count": len(stages),
            "audit_stats": {
                "Total": counts["Total"],
                "Verified": counts["Verified"],
                "Corrected": counts["Corrected"],
                "Removed": counts["Removed"],
                "unique_sources": len(unique_sources),
            },
            "workflow_guide": workflow_guide_record,
        },
        "stages": stages,
        "chapters": chapters,
        "entries": entries,
    }


def escape_json_for_script_tag(json_text: str) -> str:
    """Prevent premature </script> closing inside inline JSON."""
    return SCRIPT_CLOSE_RE.sub(r"<\/script", json_text)


def assemble_html(repo_root: Path, payload: dict[str, Any]) -> str:
    """Concatenate template, sorted CSS, sorted JS, and inline JSON into one self-contained HTML string."""
    web_dir = repo_root / DEFAULT_WEB_DIR_REL
    template_path = web_dir / "template.html"
    if not template_path.exists():
        raise FileNotFoundError(f"HTML template not found: {template_path}")

    template_text = template_path.read_text(encoding="utf-8")

    styles_dir = web_dir / "styles"
    css_parts: list[str] = []
    if styles_dir.exists():
        for css_file in sorted(styles_dir.glob("*.css")):
            css_parts.append(f"/* === {css_file.name} === */\n" + css_file.read_text(encoding="utf-8").strip())
    styles_bundle = "\n\n".join(css_parts)

    js_dir = web_dir / "js"
    js_parts: list[str] = []
    if js_dir.exists():
        for js_file in sorted(js_dir.glob("*.js")):
            js_parts.append(f"// === {js_file.name} ===\n" + js_file.read_text(encoding="utf-8").strip())
    scripts_bundle = "\n\n".join(js_parts)

    data_json = escape_json_for_script_tag(json.dumps(payload, ensure_ascii=False, separators=(",", ":")))

    output = template_text
    output = output.replace("{{STYLES}}", styles_bundle)
    output = output.replace("{{DATA_JSON}}", data_json)
    output = output.replace("{{SCRIPTS}}", scripts_bundle)
    return output


def build_dictionary_html(repo_root: Path) -> tuple[Path, dict[str, Any]]:
    payload = build_payload(repo_root)
    html_text = assemble_html(repo_root, payload)
    out_path = repo_root / DEFAULT_OUTPUT_HTML_REL
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(html_text, encoding="utf-8")
    return out_path, payload


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Build the self-contained UX/UI design dictionary HTML app."
    )
    parser.add_argument(
        "--repo-root",
        type=Path,
        default=Path(__file__).resolve().parent.parent,
        help="Repository root directory.",
    )
    args = parser.parse_args(argv)
    repo_root = args.repo_root.resolve()

    try:
        out_path, payload = build_dictionary_html(repo_root)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    meta = payload["meta"]
    stats = meta["audit_stats"]
    print(
        f"OK: Built {out_path.relative_to(repo_root).as_posix()} "
        f"(terms={meta['term_count']}, audited={meta['audited_count']}, "
        f"chapters={meta['chapter_count']}, stages={meta['stage_count']}, "
        f"Verified={stats['Verified']}, Corrected={stats['Corrected']}, "
        f"Removed={stats['Removed']}, unique_sources={stats['unique_sources']})"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
