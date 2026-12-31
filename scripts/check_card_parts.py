#!/usr/bin/env python3
"""Say everything a card still lacks outside its Markdown, all cards and all parts at once.

The build and the later checks each stop at their own missing part. This runs before them, on the sources alone,
so a new card's whole list is known from the start. Steps for each part: docs/agents/classification.md.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path
from typing import Any, NamedTuple

SCRIPTS = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS))
from build_dictionary_html import DEFAULT_WEB_DIR_REL, DICTIONARY_SOURCES, UX_ID  # noqa: E402
from card_source import CardSourceError, parse_dictionary  # noqa: E402
from extract_dictionary_manifest import DEFAULT_MANIFEST_REL  # noqa: E402

# Every card of these dictionaries has its own picture; in the others a picture is optional.
DRAWN = (UX_ID, "dev", "research")

HOME = "집 분야 (data/classification/card-map.json)"
CHECKED = "확인일 (data/card-care.json의 checkedOn)"
MANIFEST = "매니페스트 항목 (python scripts/extract_dictionary_manifest.py가 더함)"
AUDIT = "검수 항목 (data/audit/domain-*.json, id는 매니페스트와 같게)"
PICTURE = "그림 (web/ux-ui-dictionary/js/의 *visuals*.js, 16*.js)"

# Load the real registry and the files that draw, then print the ids that have a picture.
PICTURES_JS = r"""
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const folder = process.argv[1];
const window = {};
const context = vm.createContext({ window, document: { addEventListener() {} } });
const ids = new Set();
for (const file of fs.readdirSync(folder).sort().filter(name => /visual|diagram-kit|mini-ui|scene/.test(name))) {
  vm.runInContext(fs.readFileSync(path.join(folder, file), "utf8"), context, { filename: file });
  if (file !== "06-visual-registry.js") continue;
  const register = window.UXDictVisuals.registerCardVisual;
  window.UXDictVisuals.registerCardVisual = (names, draw) => { [].concat(names).forEach(id => ids.add(id)); register(names, draw); };
}
process.stdout.write(JSON.stringify([...ids]));
"""

Key = tuple[str, str]


class Records(NamedTuple):
    homes: set[Key]
    checked: set[Key]
    ux_ids: dict[str, str]  # term -> manifest id
    audited: set[str]
    pictures: set[str]


def _load(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def load_cards(root: Path) -> list[Key]:
    cards: list[Key] = []
    errors: list[str] = []
    for rel, dictionary_id, _, config in DICTIONARY_SOURCES:
        try:
            parsed = parse_dictionary((root / rel).read_text(encoding="utf-8"), config)
        except CardSourceError as exc:
            errors += exc.errors
            continue
        cards += [(dictionary_id, card.term) for card in parsed.cards]
    if errors:
        raise CardSourceError(errors)
    return cards


def load_records(root: Path) -> Records:
    manifest = _load(root / DEFAULT_MANIFEST_REL)
    drawn = subprocess.run(
        ["node", "-e", PICTURES_JS, str(root / DEFAULT_WEB_DIR_REL / "js")],
        capture_output=True, text=True, encoding="utf-8", check=True,
    )
    return Records(
        homes={(card["dictionary"], card["term"]) for card in _load(root / "data/classification/card-map.json")["cards"]},
        checked={(name, term) for name, terms in _load(root / "data/card-care.json")["checkedOn"].items() for term in terms},
        ux_ids={entry["term"]: entry["id"] for entry in manifest["entries"]},
        audited={item["id"] for domain in manifest["domains"] for item in _load(root / domain["audit_file"])["entries"]},
        pictures=set(json.loads(drawn.stdout)),
    )


def missing_parts(card: Key, records: Records) -> list[str]:
    dictionary, term = card
    card_id = records.ux_ids.get(term) if dictionary == UX_ID else f"{dictionary}:{term}"
    parts = [(HOME, card in records.homes), (CHECKED, card in records.checked)]
    if dictionary == UX_ID:
        parts += [(MANIFEST, card_id is not None), (AUDIT, card_id in records.audited)]
    if dictionary in DRAWN:
        parts.append((PICTURE, card_id in records.pictures))
    return [name for name, present in parts if not present]


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Say what each card still lacks outside its Markdown.")
    parser.add_argument("--repo-root", type=Path, default=SCRIPTS.parent)
    root = parser.parse_args(argv).repo_root.resolve()
    try:
        cards = load_cards(root)
    except CardSourceError as exc:
        for message in exc.errors:
            print(f"ERROR: {message}", file=sys.stderr)
        return 1
    records = load_records(root)
    lacking = [(card, parts) for card in cards if (parts := missing_parts(card, records))]
    for card, parts in lacking:
        print(f"ERROR: {' > '.join(card)}: 아직 없는 것", file=sys.stderr)
        for part in parts:
            print(f"  - {part}", file=sys.stderr)
    if lacking:
        return 1
    print(f"OK: 카드 {len(cards)}장에 딸린 것이 모두 있음")
    return 0


if __name__ == "__main__":
    sys.exit(main())
