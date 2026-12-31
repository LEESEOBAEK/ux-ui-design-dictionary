#!/usr/bin/env python3
"""Add the UX/UI dictionary's new cards to the audit manifest.

Entries already in the manifest stay as they are: `original_description` is the text from before the audit, and
audit records and pictures refer to the ids. Without a manifest it writes a full one."""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

try:
    from card_source import DEFINITION, UX_UI_DICTIONARY, CardSourceError, parse_dictionary
except ImportError:  # pragma: no cover
    from scripts.card_source import DEFINITION, UX_UI_DICTIONARY, CardSourceError, parse_dictionary

DEFAULT_DICTIONARY_REL = Path("docs/references/ux-ui-design-dictionary.md")
DEFAULT_REPORT_REL = Path("docs/references/ux-ui-design-dictionary-audit-report.md")
DEFAULT_MANIFEST_REL = Path("data/audit/manifest.json")

WORKFLOW_GUIDE_ID = "ch00-workflow-guide"
WORKFLOW_GUIDE_TERM = "개발 단계별 사전 활용 가이드 (6단계 매핑)"

DOMAIN_SPECS: list[dict[str, Any]] = [
    {
        "id": "ux-ia-psychology",
        "title": "UX 방법론·구조·심리학",
        "chapters": [1, 2, 11],
        "audit_file": "data/audit/domain-01-ux-ia-psychology.json",
    },
    {
        "id": "hud-components-states",
        "title": "HUD/게임 UI·컴포넌트·화면 상태",
        "chapters": [3, 4, 5],
        "audit_file": "data/audit/domain-02-hud-components-states.json",
    },
    {
        "id": "layout-visual-motion-ds",
        "title": "레이아웃·타이포/컬러·모션·디자인 시스템",
        "chapters": [6, 7, 8, 9],
        "audit_file": "data/audit/domain-03-layout-visual-motion-ds.json",
    },
    {
        "id": "a11y-i18n-performance",
        "title": "접근성(A11y)·국제화(i18n)·체감 성능(CWV) 및 6단계 매핑",
        "chapters": [0, 10, 12],
        "audit_file": "data/audit/domain-04-a11y-i18n-performance.json",
    },
]

H3_HEADING_RE = re.compile(r"^###\s+(.+)$")
ASCII_SLUG_RE = re.compile(r"[a-z0-9]+")


def make_slug(text: str, max_len: int = 40) -> str:
    tokens = ASCII_SLUG_RE.findall(text.lower())
    if not tokens:
        return ""
    slug = "-".join(tokens)
    if len(slug) > max_len:
        slug = slug[:max_len].rstrip("-")
    return slug


def extract_workflow_guide_section(markdown_text: str) -> str:
    """Return the raw markdown body text of the 6-step workflow guide section."""
    in_guide = False
    lines: list[str] = []

    for raw_line in markdown_text.splitlines():
        stripped = raw_line.strip()
        if stripped.startswith("## "):
            if "개발 단계별 사전 활용 가이드" in stripped:
                in_guide = True
                continue
            if in_guide:
                break
        if in_guide:
            lines.append(raw_line)

    return "\n".join(lines)


def extract_workflow_guide_description(markdown_text: str) -> str:
    """Extract a concise description of the 6-step workflow guide section."""
    stages: list[str] = []
    intro_lines: list[str] = []

    for raw_line in extract_workflow_guide_section(markdown_text).splitlines():
        stripped = raw_line.strip()
        h3_match = H3_HEADING_RE.match(stripped)
        if h3_match:
            stages.append(h3_match.group(1).strip())
        elif stripped and not stripped.startswith("-") and stripped != "---" and not stages:
            intro_lines.append(stripped)

    if stages:
        return " / ".join(stages)
    if intro_lines:
        return " ".join(intro_lines)
    return "개발 단계별 사전 활용 가이드 (6단계 매핑)"


def build_manifest(markdown_text: str) -> dict[str, Any]:
    chapter_to_domain: dict[int, str] = {}
    for domain in DOMAIN_SPECS:
        for ch in domain["chapters"]:
            chapter_to_domain[ch] = domain["id"]

    entries: list[dict[str, Any]] = [
        {
            "id": WORKFLOW_GUIDE_ID,
            "chapter": 0,
            "domain_id": chapter_to_domain[0],
            "term": WORKFLOW_GUIDE_TERM,
            "original_description": extract_workflow_guide_description(markdown_text),
        }
    ]

    parsed = parse_dictionary(markdown_text, UX_UI_DICTIONARY)
    for chapter_num in range(1, 13):
        domain_id = chapter_to_domain[chapter_num]
        for idx, card in enumerate(parsed.cards_in_chapter(chapter_num), start=1):
            slug = make_slug(card.term)
            entry_id = f"ch{chapter_num:02d}-{idx:02d}-{slug}" if slug else f"ch{chapter_num:02d}-{idx:02d}"
            entries.append(
                {
                    "id": entry_id,
                    "chapter": chapter_num,
                    "domain_id": domain_id,
                    "term": card.term,
                    "original_description": card.get(DEFINITION, ""),
                }
            )

    return {
        "dictionary_file": DEFAULT_DICTIONARY_REL.as_posix(),
        "report_file": DEFAULT_REPORT_REL.as_posix(),
        "domains": DOMAIN_SPECS,
        "entries": entries,
    }


def removed_ids(repo_root: Path, manifest: dict[str, Any]) -> set[str]:
    """Entries the audit took out of the dictionary; they have no card any more."""
    paths = [repo_root / domain["audit_file"] for domain in manifest["domains"]]
    audits = [json.loads(path.read_text(encoding="utf-8")) for path in paths if path.exists()]
    return {item["id"] for audit in audits for item in audit["entries"] if item["status"] == "Removed"}


def add_new_cards(manifest: dict[str, Any], fresh: dict[str, Any], removed: set[str]) -> list[dict[str, Any]]:
    """Put cards the manifest lacks after the card before them in the source, and return their entries."""
    def key(entry: dict[str, Any]) -> tuple[int, str]:
        return entry["chapter"], entry["term"]

    in_source = {key(entry) for entry in fresh["entries"]}
    gone = [entry for entry in manifest["entries"] if key(entry) not in in_source and entry["id"] not in removed]
    if gone:
        raise CardSourceError(
            [
                f"매니페스트의 '{entry['term']}'({entry['id']})이(가) {entry['chapter']}장 원본에 없습니다. "
                "이름이나 장을 바꿨으면 매니페스트의 그 항목을 직접 고칩니다"
                for entry in gone
            ]
        )

    entries = manifest["entries"]
    known = {key(entry) for entry in entries}
    added: list[dict[str, Any]] = []
    previous: tuple[int, str] | None = None
    for entry in fresh["entries"]:
        if key(entry) not in known:
            # Numbers are never reused, so an id keeps meaning one card even when cards are out of order.
            used = [int(item["id"].split("-")[1]) for item in entries if item["chapter"] == entry["chapter"]]
            slug = make_slug(entry["term"])
            entry_id = f"ch{entry['chapter']:02d}-{max(used, default=0) + 1:02d}" + (f"-{slug}" if slug else "")
            entry = {**entry, "id": entry_id}
            at = next(index for index, item in enumerate(entries) if key(item) == previous)
            entries.insert(at + 1, entry)
            added.append(entry)
        previous = key(entry)
    return added


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Add new UX/UI dictionary cards to the audit manifest.")
    parser.add_argument(
        "--repo-root",
        type=Path,
        default=Path(__file__).resolve().parent.parent,
        help="Repository root directory.",
    )
    args = parser.parse_args(argv)
    repo_root = args.repo_root.resolve()

    dict_path = repo_root / DEFAULT_DICTIONARY_REL
    if not dict_path.exists():
        print(f"ERROR: Dictionary file not found: {dict_path}", file=sys.stderr)
        return 1

    markdown_text = dict_path.read_text(encoding="utf-8")
    manifest_path = repo_root / DEFAULT_MANIFEST_REL
    try:
        fresh = build_manifest(markdown_text)
        if manifest_path.exists():
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            added = add_new_cards(manifest, fresh, removed_ids(repo_root, manifest))
        else:
            manifest, added = fresh, fresh["entries"]
    except CardSourceError as exc:
        for message in exc.errors:
            print(f"ERROR: {message}", file=sys.stderr)
        return 1

    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
        newline="\n",
    )

    counts_by_domain: dict[str, int] = {d["id"]: 0 for d in manifest["domains"]}
    for entry in manifest["entries"]:
        counts_by_domain[entry["domain_id"]] += 1

    print(
        f"OK: Added {len(added)}, {len(manifest['entries'])} entries in {DEFAULT_MANIFEST_REL.as_posix()} "
        f"({', '.join(f'{k}={v}' for k, v in counts_by_domain.items())})"
    )
    if len(added) < len(manifest["entries"]):
        for entry in added:
            print(f"  {entry['id']}  {entry['term']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
