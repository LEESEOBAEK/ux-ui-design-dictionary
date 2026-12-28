#!/usr/bin/env python3
"""Check data/card-care.json against the cards, then say which cards are due for another look.

The table holds how fast each dictionary's facts change and the day a card's sources were last opened.
The next check is computed, never stored. A card that is due is only reported; a wrong table fails.
How to use the table: docs/agents/card-care.md.
"""

from __future__ import annotations

import argparse
import calendar
import json
import re
import sys
from collections import Counter
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any, NamedTuple

SCRIPTS = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS))
from build_dictionary_html import build_payload  # noqa: E402

TABLE_REL = Path("data/card-care.json")
# Cards older than the table. The lists may only shrink: fill a card, take it off the list, lower the number.
LEGACY_COUNTS = {"unsourced": 132, "undated": 275}
LIST_NAMES = {"unsourced": "출처 없음", "undated": "확인일 없음"}
CHECKED_IN_TEXT_RE = re.compile(r"(20\d\d)년 ?(\d{1,2})월 ?(\d{1,2})일 ?확인")
SOON = timedelta(days=30)

Key = tuple[str, str]


class Card(NamedTuple):
    sources: list[str]
    checked_in_text: date | None  # the oldest "YYYY년 M월 D일 확인" in the card's own text


class Due(NamedTuple):
    dictionary: str
    term: str
    on: date


def today_in_korea() -> date:
    """Dates in the table are written in Korea; CI runs in UTC, where that day may not have begun."""
    return datetime.now(timezone(timedelta(hours=9))).date()


def add_months(day: date, months: int) -> date:
    year, month = divmod(day.year * 12 + day.month - 1 + months, 12)
    return date(year, month + 1, min(day.day, calendar.monthrange(year, month + 1)[1]))


def load_all(root: Path) -> tuple[dict[str, Any], dict[Key, Card]]:
    table = json.loads((root / TABLE_REL).read_text(encoding="utf-8"))
    payload, _ = build_payload(root)
    cards: dict[Key, Card] = {}
    for dictionary in payload["dictionaries"]:
        for entry in dictionary["entries"]:
            text = json.dumps(entry["fields"], ensure_ascii=False)
            dates = [date(*map(int, found)) for found in CHECKED_IN_TEXT_RE.findall(text)]
            cards[(dictionary["id"], entry["term"])] = Card(entry.get("sources", []), min(dates, default=None))
    return table, cards


def _keys(by_dictionary: dict[str, Any]) -> list[Key]:
    return [(dictionary, term) for dictionary, terms in by_dictionary.items() for term in terms]


def _date(text: str) -> date | None:
    try:
        return date.fromisoformat(text)
    except ValueError:
        return None


def find_errors(table: dict[str, Any], cards: dict[Key, Card], today: date) -> list[str]:
    errors = _table_errors(table, cards, today)
    listed = {name: set(_keys(table[name])) for name in ("checkedOn", "unsourced", "undated", "lostSources")}
    for key, card in cards.items():
        owner = " > ".join(key)
        if key[0] not in table["dictionaries"]:
            errors.append(f"종류가 없는 사전: {key[0]}")
        if not card.sources:
            if key not in listed["unsourced"] | listed["lostSources"]:
                errors.append(f"{owner}: 출처가 없음")
            continue
        if key in listed["unsourced"] | listed["lostSources"]:
            errors.append(f"{owner}: 출처가 있으니 출처 없음 목록에서 뺀다")
        if key not in listed["checkedOn"]:
            if key not in listed["undated"]:
                errors.append(f"{owner}: 확인일이 없음")
            continue
        if key in listed["undated"]:
            errors.append(f"{owner}: 확인일이 있으니 확인일 없음 목록에서 뺀다")
        checked = _date(table["checkedOn"][key[0]][key[1]])
        if card.checked_in_text and checked and checked != card.checked_in_text:
            errors.append(f"{owner}: 카드 글의 확인일({card.checked_in_text})과 표의 확인일({checked})이 다름")
    return list(dict.fromkeys(errors))


def _table_errors(table: dict[str, Any], cards: dict[Key, Card], today: date) -> list[str]:
    """Mistakes inside the table: names, kinds, dates and the two lists that may only shrink."""
    errors: list[str] = []
    for name in ("kindOverrides", "checkedOn", "unsourced", "undated", "lostSources", "outdated"):
        keys = _keys(table[name])
        errors += [f"없는 카드: {' > '.join(key)} ({name})" for key in keys if key not in cards]
        errors += [f"두 번 적은 카드: {' > '.join(key)} ({name})" for key, count in Counter(keys).items() if count > 1]
    kinds = list(table["dictionaries"].values())
    kinds += [kind for terms in table["kindOverrides"].values() for kind in terms.values()]
    errors += [f"모르는 종류: {kind}" for kind in kinds if kind not in table["kinds"]]

    dated = [(key, table["checkedOn"][key[0]][key[1]]) for key in _keys(table["checkedOn"])]
    for name, needed in (("lostSources", "reason"), ("outdated", "instead")):
        for key in _keys(table[name]):
            record = table[name][key[0]][key[1]]
            dated.append((key, record["on"]))
            if not record[needed]:
                errors.append(f"{' > '.join(key)}: 까닭이나 날짜가 없음 ({name}.{needed})")
            elif name == "outdated" and tuple(record["instead"].split(" > ", 1)) not in cards:
                errors.append(f"{' > '.join(key)}: 대신 볼 카드가 없음: {record['instead']}")
    for key, text in dated:
        day = _date(text)
        if day is None:
            errors.append(f"{' > '.join(key)}: 날짜가 아님: {text}")
        elif day > today:
            errors.append(f"{' > '.join(key)}: 앞날로 적은 확인일: {text}")
    for name, allowed in LEGACY_COUNTS.items():
        count = len(_keys(table[name]))
        if count != allowed:
            errors.append(
                f"{LIST_NAMES[name]} 목록은 {allowed}장이어야 함(지금 {count}장). "
                "채워서 줄었으면 LEGACY_COUNTS를 낮추고, 늘었으면 새 카드에 출처와 확인일을 적는다"
            )
    return errors


def due_cards(table: dict[str, Any], day: date) -> list[Due]:
    """Cards whose next check falls on or before the day, oldest first."""
    outdated = set(_keys(table["outdated"]))
    found = []
    for dictionary, term in _keys(table["checkedOn"]):
        kind = table["kindOverrides"].get(dictionary, {}).get(term, table["dictionaries"][dictionary])
        checked = date.fromisoformat(table["checkedOn"][dictionary][term])
        due = add_months(checked, table["kinds"][kind]["months"])
        if due <= day and (dictionary, term) not in outdated:
            found.append(Due(dictionary, term, due))
    return sorted(found, key=lambda item: (item.on, item.dictionary, item.term))


def summary(table: dict[str, Any], today: date) -> list[str]:
    now = due_cards(table, today)
    soon = due_cards(table, today + SOON)[len(now):]

    def line(title: str, found: list[Due]) -> str:
        counts = Counter(item.dictionary for item in found)
        detail = ", ".join(f"{dictionary} {count}" for dictionary, count in counts.items())
        return f"{title}: {len(found)}장" + (f" ({detail})" if detail else "")

    return [
        line("다시 볼 때가 된 카드", now),
        line("30일 안에 때가 되는 카드", soon),
        f"출처는 있고 확인일 없음: {len(_keys(table['undated']))}장",
        f"출처 없음: {len(_keys(table['unsourced'])) + len(_keys(table['lostSources']))}장",
    ]


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo-root", type=Path, default=SCRIPTS.parent)
    parser.add_argument("--list", action="store_true", help="때가 된 카드의 이름과 출처를 모두 보여 준다")
    parser.add_argument("--on", type=date.fromisoformat, help="이 날짜(YYYY-MM-DD)에 때가 되는 카드를 본다")
    args = parser.parse_args(argv)
    table, cards = load_all(args.repo_root.resolve())

    errors = find_errors(table, cards, today_in_korea())
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    day = args.on or today_in_korea()
    print("\n".join(summary(table, day)))
    if args.list:
        for item in due_cards(table, day):
            print(f"\n{item.on} {item.dictionary} > {item.term}")
            print("\n".join(f"  {url}" for url in cards[(item.dictionary, item.term)].sources))
    print("OK: 카드 관리 검사 통과")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    sys.exit(main())
