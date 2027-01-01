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
    from card_source import (
        ALIASES, CONFUSABLES, DEFINITION, PRACTICE_RULE, RELATED, DEV_DICTIONARY, RESEARCH_DICTIONARY,
        PLANNING_DICTIONARY, TEST_DICTIONARY, UX_UI_DICTIONARY, VISIBILITY_DICTIONARY, AI_USE_DICTIONARY, MARKETING_DICTIONARY, GAME_DICTIONARY, UNITY_DICTIONARY, GODOT_DICTIONARY, UNREAL_DICTIONARY, MEDIA_DICTIONARY, LOCAL_AI_DICTIONARY, COMPUTER_DICTIONARY, PRIVACY_DICTIONARY, CONTRACT_TAX_DICTIONARY, CardSourceError, DictionaryConfig, parse_dictionary,
    )
    from extract_dictionary_manifest import (
        DEFAULT_DICTIONARY_REL,
        DEFAULT_MANIFEST_REL,
        H3_HEADING_RE,
        WORKFLOW_GUIDE_ID,
        extract_workflow_guide_section,
    )
except ImportError:  # pragma: no cover
    from scripts.card_source import (
        ALIASES, CONFUSABLES, DEFINITION, PRACTICE_RULE, RELATED, DEV_DICTIONARY, RESEARCH_DICTIONARY,
        PLANNING_DICTIONARY, TEST_DICTIONARY, UX_UI_DICTIONARY, VISIBILITY_DICTIONARY, AI_USE_DICTIONARY, MARKETING_DICTIONARY, GAME_DICTIONARY, UNITY_DICTIONARY, GODOT_DICTIONARY, UNREAL_DICTIONARY, MEDIA_DICTIONARY, LOCAL_AI_DICTIONARY, COMPUTER_DICTIONARY, PRIVACY_DICTIONARY, CONTRACT_TAX_DICTIONARY, CardSourceError, DictionaryConfig, parse_dictionary,
    )
    from scripts.extract_dictionary_manifest import (
        DEFAULT_DICTIONARY_REL,
        DEFAULT_MANIFEST_REL,
        H3_HEADING_RE,
        WORKFLOW_GUIDE_ID,
        extract_workflow_guide_section,
    )

DEFAULT_WEB_DIR_REL = Path("web/ux-ui-dictionary")
DEFAULT_OUTPUT_HTML_REL = Path("docs/references/ux-ui-design-dictionary.html")
DEV_SOURCE_REL = Path("docs/references/developer-dictionary.md")
RESEARCH_SOURCE_REL = Path("docs/references/research-dictionary.md")
TEST_SOURCE_REL = Path("docs/references/test-dictionary.md")
PLANNING_SOURCE_REL = Path("docs/references/planning-dictionary.md")
VISIBILITY_SOURCE_REL = Path("docs/references/search-visibility-dictionary.md")
AI_USE_SOURCE_REL = Path("docs/references/ai-use-dictionary.md")
MARKETING_SOURCE_REL = Path("docs/references/marketing-dictionary.md")
GAME_SOURCE_REL = Path("docs/references/game-dictionary.md")
UNITY_SOURCE_REL = Path("docs/references/unity-dictionary.md")
GODOT_SOURCE_REL = Path("docs/references/godot-dictionary.md")
UNREAL_SOURCE_REL = Path("docs/references/unreal-dictionary.md")
MEDIA_SOURCE_REL = Path("docs/references/media-dictionary.md")
LOCAL_AI_SOURCE_REL = Path("docs/references/local-ai-dictionary.md")
COMPUTER_SOURCE_REL = Path("docs/references/computer-dictionary.md")
PRIVACY_SOURCE_REL = Path("docs/references/privacy-dictionary.md")
CONTRACT_TAX_SOURCE_REL = Path("docs/references/contract-tax-dictionary.md")
CLASSIFICATION_DIR_REL = Path("data/classification")
UX_ID = "ux"

# Every dictionary in the order the page lists them. Field dictionaries come after the activity dictionaries (ADR-0006).
DICTIONARY_SOURCES: tuple[tuple[Path, str, str, DictionaryConfig], ...] = (
    (RESEARCH_SOURCE_REL, "research", "리서치 사전", RESEARCH_DICTIONARY),
    (PLANNING_SOURCE_REL, "planning", "기획 사전", PLANNING_DICTIONARY),
    (DEFAULT_DICTIONARY_REL, "ux", "UX/UI 사전", UX_UI_DICTIONARY),
    (DEV_SOURCE_REL, "dev", "개발 사전", DEV_DICTIONARY),
    (TEST_SOURCE_REL, "test", "테스트 사전", TEST_DICTIONARY),
    (VISIBILITY_SOURCE_REL, "visibility", "검색 노출 사전", VISIBILITY_DICTIONARY),
    (AI_USE_SOURCE_REL, "ai", "AI 활용 사전", AI_USE_DICTIONARY),
    (MARKETING_SOURCE_REL, "marketing", "광고·마케팅 사전", MARKETING_DICTIONARY),
    (GAME_SOURCE_REL, "game", "게임 제작 사전", GAME_DICTIONARY),
    (UNITY_SOURCE_REL, "unity", "유니티 사전", UNITY_DICTIONARY),
    (GODOT_SOURCE_REL, "godot", "고도 사전", GODOT_DICTIONARY),
    (UNREAL_SOURCE_REL, "unreal", "언리얼 사전", UNREAL_DICTIONARY),
    (MEDIA_SOURCE_REL, "media", "이미지·영상 만들기 사전", MEDIA_DICTIONARY),
    (LOCAL_AI_SOURCE_REL, "local-ai", "로컬 AI 모델 사전", LOCAL_AI_DICTIONARY),
    (COMPUTER_SOURCE_REL, "computer", "내 컴퓨터·기기 사전", COMPUTER_DICTIONARY),
    (PRIVACY_SOURCE_REL, "privacy", "개인정보·프라이버시 사전", PRIVACY_DICTIONARY),
    (CONTRACT_TAX_SOURCE_REL, "contract-tax", "계약·세금 사전", CONTRACT_TAX_DICTIONARY),
)

STAGE_NUM_RE = re.compile(r"^(\d+)단계\.")
CHAPTER_REF_RE = re.compile(r"(\d+)장")
TRAILING_CHAPTER_PARENS_RE = re.compile(r"\s*\*\([^)]*장[^)]*\)\*\s*$")
SCRIPT_CLOSE_RE = re.compile(r"</script", re.IGNORECASE)
BACKTICK_RE = re.compile(r"`([^`]+)`")
PAREN_NOTE_RE = re.compile(r"\s*\([^)]*\)")
CONFUSABLE_DICTIONARY_RE = re.compile(r"^(.+)\s+\[([^\]]+ 사전)\]$")
REFERENCE_URL_RE = re.compile(r"\]\((https?://[^)\s]+)\)", re.IGNORECASE)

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
    "designtokens.org": "W3C Design Tokens DTCG",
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


def build_payload(repo_root: Path) -> tuple[dict[str, Any], list[str]]:
    """Assemble the unified JSON payload from the card source, manifest, and 4 domain audits.

    Returns the payload and the card source's warnings (e.g. how many cards still have empty fields).
    """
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
    parsed = parse_dictionary(markdown_text, UX_UI_DICTIONARY)
    chapters_by_id = {chapter.id: chapter for chapter in parsed.chapters}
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

    cards_by_chapter = {
        ch: {card.term: card for card in parsed.cards_in_chapter(ch)}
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

        card = cards_by_chapter.get(chapter, {}).get(term)
        current_desc = (
            (card.get(DEFINITION) if card else None)
            or audit_item.get("proposed_description")
            or original_desc
        )
        chapter_counts[chapter] = chapter_counts.get(chapter, 0) + 1
        entries.append(
            {
                "id": entry_id,
                "dictionary": "ux",
                "fields": {key: value for key, value in card.fields.items() if key != DEFINITION} if card else {},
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
        parsed_chapter = chapters_by_id.get(ch)
        chapters.append(
            {
                "id": ch,
                "title": parsed_chapter.title if parsed_chapter else f"Chapter {ch}",
                "domain_id": chapter_to_domain.get(ch, ""),
                "count": chapter_counts.get(ch, 0),
                "sources": list(parsed_chapter.sources) if parsed_chapter else [],
            }
        )

    payload = {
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
        "dictionaries": [
            {"id": dictionary_id, "name": name, "stages": stages, "chapters": chapters, "entries": entries}
            if dictionary_id == UX_ID
            else build_markdown_dictionary(repo_root / rel, dictionary_id, name, config)
            for rel, dictionary_id, name, config in DICTIONARY_SOURCES
        ],
    }
    # Gather every kind before stopping, so one build names all the cross-card mistakes.
    errors = [error for check in (resolve_confusables, resolve_related, check_source_dates) for error in check(payload["dictionaries"])]
    if errors:
        raise CardSourceError(errors)
    return payload, parsed.warnings


def build_markdown_dictionary(path: Path, dictionary_id: str, name: str, config: DictionaryConfig) -> dict[str, Any]:
    parsed = parse_dictionary(path.read_text(encoding="utf-8"), config)
    if not parsed.cards:
        raise ValueError(f"{name}에 챕터 아래 작성된 카드가 없습니다")
    entries = [
        {
            "id": f"{dictionary_id}:{card.term}",
            "dictionary": dictionary_id,
            "term": card.term,
            "chapter": card.chapter,
            "description": card.get(DEFINITION),
            "fields": {key: value for key, value in card.fields.items() if key != DEFINITION},
        }
        for card in parsed.cards
    ]
    if len({entry["id"] for entry in entries}) != len(entries):
        raise ValueError(f"{name}에 중복 표제어가 있습니다")
    for entry in entries:
        notes = entry["fields"].get(PRACTICE_RULE, "")
        entry["sources"] = list(dict.fromkeys(REFERENCE_URL_RE.findall(notes)))
        entry["source_orgs"] = derive_source_orgs(entry["sources"])
    return {
        "id": dictionary_id,
        "name": name,
        "stages": [],
        "chapters": [
            {"id": ch.id, "title": ch.title, "count": len(parsed.cards_in_chapter(ch.id)), "sources": ch.sources}
            for ch in parsed.chapters
        ],
        "entries": entries,
    }


def resolve_confusables(dictionaries: list[dict[str, Any]]) -> list[str]:
    entries = [entry for dictionary in dictionaries for entry in dictionary["entries"]]
    dictionary_ids = {dictionary["name"]: dictionary["id"] for dictionary in dictionaries}
    by_term: dict[str, list[dict[str, Any]]] = {}
    by_short_name: dict[str, list[dict[str, Any]]] = {}
    for entry in entries:
        term = entry["term"]
        by_term.setdefault(term.casefold(), []).append(entry)
        names = {PAREN_NOTE_RE.sub("", term).strip(), *entry["fields"].get(ALIASES, [])}
        for name in {name.casefold() for name in names}:
            by_short_name.setdefault(name, []).append(entry)

    links: list[tuple[dict[str, Any], dict[str, Any], dict[str, Any]]] = []
    errors: list[str] = []
    for entry in entries:
        for item in entry["fields"].get(CONFUSABLES, []):
            term = item["term"]
            qualifier = CONFUSABLE_DICTIONARY_RE.fullmatch(term)
            if qualifier:
                term, dictionary_name = qualifier.groups()
                destination = dictionary_ids.get(dictionary_name)
                if destination is None:
                    errors.append(f"'{entry['term']}' 카드의 헷갈리는 말 '{item['term']}': 없는 사전입니다: {dictionary_name}")
                    continue
                item["term"] = term
            else:
                destination = None
            key = term.casefold()
            matches = by_term.get(key) or by_short_name.get(key, [])
            if destination:
                matches = [match for match in matches if match["dictionary"] == destination]
            if len(matches) > 1:
                errors.append(f"'{entry['term']}' 카드의 헷갈리는 말 '{item['term']}'에 해당하는 카드가 여러 개입니다")
            elif matches:
                links.append((entry, matches[0], item))

    pairs = {(source["id"], target["id"]) for source, target, _ in links}
    for source, target, item in links:
        if (target["id"], source["id"]) not in pairs:
            errors.append(f"헷갈리는 말 '{source['term']}' ↔ '{target['term']}': 양쪽 카드에 서로를 적어야 합니다")
        item["targetId"] = target["id"]
    return errors


def resolve_related(dictionaries: list[dict[str, Any]]) -> list[str]:
    dictionary_names = {dictionary["name"]: dictionary["id"] for dictionary in dictionaries}
    entries = [entry for dictionary in dictionaries for entry in dictionary["entries"]]
    entry_ids = {(entry["dictionary"], entry["term"]): entry["id"] for entry in entries}
    errors: list[str] = []
    for entry in entries:
        for item in entry["fields"].get(RELATED, []):
            name = item["dictionary"]
            dictionary_id = dictionary_names.get(name) if name else entry["dictionary"]
            target_id = entry_ids.get((dictionary_id, item["term"]))
            if target_id is None or target_id == entry["id"]:
                destination = f"{name} > {item['term']}" if name else item["term"]
                errors.append(f"'{entry['term']}' 카드의 '{RELATED}'에 유효하지 않은 대상이 있습니다: {destination}")
            else:
                item["targetId"] = target_id
    return errors


CITED_LINK_RE = re.compile(r"\]\((https?://[^)\s]+)\)\(([^)]*)\)")
KOREAN_DATE_RE = re.compile(r"\d{4}년 \d{1,2}월(?: \d{1,2}일)?")


def check_source_dates(dictionaries: list[dict[str, Any]]) -> list[str]:
    """A source cited as `[글](url)(… 날짜 …)` carries one date across every card, so readers see one edition."""
    dates: dict[str, dict[str, list[str]]] = {}
    for dictionary in dictionaries:
        for entry in dictionary["entries"]:
            for url, note in CITED_LINK_RE.findall(entry["fields"].get(PRACTICE_RULE, "") or ""):
                date = KOREAN_DATE_RE.search(note)
                if date:
                    dates.setdefault(url, {}).setdefault(date.group(0), []).append(entry["term"])
    return [
        f"출처 {url}의 날짜가 카드마다 다릅니다: "
        + "; ".join(f"{date} ({', '.join(dict.fromkeys(terms))})" for date, terms in by_date.items())
        for url, by_date in dates.items()
        if len(by_date) > 1
    ]


def attach_classification(repo_root: Path, payload: dict[str, Any]) -> None:
    """Add what browsing needs from the classification: the axes once, and each card's fields and tools.

    `areas` lists the card's home field first, then the fields that also use it (ADR-0007). Reasons, sources and
    draft notes stay in data/classification/ and never reach the page.
    """
    folder = repo_root / CLASSIFICATION_DIR_REL
    ontology = json.loads((folder / "ontology.json").read_text(encoding="utf-8"))
    card_map = json.loads((folder / "card-map.json").read_text(encoding="utf-8"))["cards"]
    placed = {(card["dictionary"], card["term"]): card for card in card_map}
    entries = {(e["dictionary"], e["term"]): e for d in payload["dictionaries"] for e in d["entries"]}

    errors = [f"분류에 두 번 적힌 카드가 있습니다: {len(card_map) - len(placed)}건"] if len(placed) != len(card_map) else []
    errors += [f"집 분야가 없는 카드: {dictionary} > {term}" for dictionary, term in entries if (dictionary, term) not in placed]
    errors += [f"사전에 없는 카드가 분류에 있습니다: {dictionary} > {term}" for dictionary, term in placed if (dictionary, term) not in entries]
    if errors:
        raise CardSourceError(errors)
    for key, entry in entries.items():
        entry["areas"] = [placed[key]["home"], *placed[key]["alsoIn"]]
        entry["tools"] = placed[key]["tools"]

    def pick(kind: str, *keys: str) -> list[dict[str, Any]]:
        return [{key: item[key] for key in keys} for item in ontology[kind]]

    payload["browse"] = {
        "products": pick("products", "id", "name"),
        "groups": pick("groups", "id", "name"),
        "areas": pick("fields", "id", "name", "group", "products", "definition"),
        "steps": pick("stages", "id", "name"),
        "tools": pick("tools", "id", "name"),
        # Only a complete flow is shown as a making order; the partial ones are examples inside one stage.
        "tasks": [
            {"product": flow["product"], "step": task["stage"], "area": task["field"], "name": task["name"]}
            for flow in ontology["flows"] if flow["complete"] for task in flow["tasks"]
        ],
    }


def escape_json_for_script_tag(json_text: str) -> str:
    """Prevent premature </script> closing inside inline JSON."""
    return SCRIPT_CLOSE_RE.sub(r"<\/script", json_text)


CSS_COMMENT_RE = re.compile(r"/\*[\s\S]*?\*/")


def compact_css(css_text: str) -> str:
    """Strip CSS block comments and leading/trailing line indentation for bundle headroom."""
    without_comments = CSS_COMMENT_RE.sub("", css_text)
    return "\n".join(line.strip() for line in without_comments.splitlines() if line.strip())


def compact_js(js_text: str) -> str:
    """Strip full-line comments and leading/trailing line indentation without altering code tokens."""
    lines = []
    for raw_line in js_text.splitlines():
        stripped = raw_line.strip()
        if not stripped or stripped.startswith("//"):
            continue
        lines.append(stripped)
    return "\n".join(lines)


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
            css_parts.append(compact_css(css_file.read_text(encoding="utf-8")))
    styles_bundle = "\n".join(part for part in css_parts if part)

    js_dir = web_dir / "js"
    js_parts: list[str] = []
    if js_dir.exists():
        for js_file in sorted(js_dir.glob("*.js")):
            js_parts.append(compact_js(js_file.read_text(encoding="utf-8")))
    scripts_bundle = "\n".join(part for part in js_parts if part)

    data_json = escape_json_for_script_tag(json.dumps(payload, ensure_ascii=False, separators=(",", ":")))

    output = template_text
    output = output.replace("{{STYLES}}", styles_bundle)
    output = output.replace("{{DATA_JSON}}", data_json)
    output = output.replace("{{SCRIPTS}}", scripts_bundle)
    return output


def build_dictionary_html(repo_root: Path) -> tuple[Path, dict[str, Any], list[str]]:
    payload, warnings = build_payload(repo_root)
    attach_classification(repo_root, payload)
    html_text = assemble_html(repo_root, payload)
    out_path = repo_root / DEFAULT_OUTPUT_HTML_REL
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(html_text, encoding="utf-8", newline="\n")
    return out_path, payload, warnings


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
        out_path, payload, warnings = build_dictionary_html(repo_root)
    except CardSourceError as exc:
        for message in exc.errors:
            print(f"ERROR: {message}", file=sys.stderr)
        return 1
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    for warning in warnings:
        print(f"WARNING: {warning}", file=sys.stderr)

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
