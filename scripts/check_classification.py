#!/usr/bin/env python3
"""Check the classification (data/classification/) against the cards and the NCS task list, then count.

ontology.json holds the fields, products, roles, stages, tools and flows. card-map.json gives every card
one home field. Card text stays in docs/references/; card counts are computed here and never stored.
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import Counter
from pathlib import Path
from typing import Any

SCRIPTS = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS))
from build_dictionary_html import build_payload  # noqa: E402

KINDS = {"products": "만들 것", "groups": "큰 분야", "fields": "분야", "roles": "직무", "stages": "단계", "tools": "도구"}
LABELS = {
    "definition": "뜻", "includes": "들어가는 것", "excludes": "들어가지 않는 것", "examples": "일 문장",
    "sources": "출처", "ncs": "NCS 할 일", "done": "끝난 상태", "home": "집 분야", "reason": "까닭",
}
STATUSES = ("confirmed", "draft")


def load(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def _repeated(values: list[str]) -> list[str]:
    return [value for value, count in Counter(values).items() if count > 1]


def _is_blank(value: Any) -> bool:
    """True when the value, or anything inside it, has no visible text."""
    if isinstance(value, str):
        return not value.strip()
    if isinstance(value, dict):
        return any(_is_blank(item) for item in value.values())
    return not value or any(_is_blank(item) for item in value)


def _missing(owner: str, values: list[str], kind: str, ontology: dict[str, Any]) -> list[str]:
    known = {item["id"] for item in ontology[kind]}
    return [f"{owner}: 없는 {KINDS[kind]}: {value}" for value in values if value not in known]


def load_all(root: Path) -> tuple[dict[str, Any], dict[str, Any], dict[str, set[str]], list[tuple[str, str]]]:
    """The ontology, the card map, NCS tasks by code, and every (dictionary, term) really in the dictionaries."""
    ncs = {job["code"]: set(job["tasks"]) for job in load(root / "data/ncs-jobs.json")["jobs"]}
    payload, _ = build_payload(root)
    cards = [(d["id"], entry["term"]) for d in payload["dictionaries"] for entry in d["entries"]]
    classification = root / "data/classification"
    return load(classification / "ontology.json"), load(classification / "card-map.json"), ncs, cards


def check_links(ontology: dict[str, Any], ncs: dict[str, set[str]]) -> list[str]:
    """Names, ids and references inside ontology.json."""
    errors: list[str] = []
    for kind in KINDS:
        errors += [f"{KINDS[kind]}: id가 겹침: {value}" for value in _repeated([item["id"] for item in ontology[kind]])]
    names = [item["name"] for kind in KINDS for item in ontology[kind]]
    errors += [f"이름이 겹침: {value}" for value in _repeated(names)]

    for field in ontology["fields"]:
        owner = f"분야 {field['id']}"
        errors += _missing(owner, [field["group"]], "groups", ontology)
        if field["products"] != "all":
            errors += _missing(owner, field["products"], "products", ontology)
            if not field["products"]:
                errors.append(f"{owner}: 만들 것이 없음")
            if len(set(field["products"])) == len(ontology["products"]):
                errors.append(f'{owner}: 만들 것을 모두 나열함. "all"로 적는다')
        for exclusion in field["excludes"]:
            errors += _missing(owner, [exclusion["to"]], "fields", ontology)
            if exclusion["to"] == field["id"]:
                errors.append(f"{owner}: 들어가지 않는 것이 자기 자신을 가리킴")
        for link in field["ncs"]:
            if link["code"] not in ncs:
                errors.append(f"{owner}: 없는 NCS 코드: {link['code']}")
            known = ncs.get(link["code"], set())
            errors += [f"{owner}: NCS {link['code']}에 없는 할 일: {task}" for task in link["tasks"] if task not in known]
        if field["status"] == "confirmed" and not (field["sources"] or field["ncs"]):
            errors.append(f"{owner}: 출처 없이 확인함으로 적음")
    for kind in ("fields", "roles"):
        errors += [
            f"{KINDS[kind]} {item['id']}: 모르는 상태: {item['status']}"
            for item in ontology[kind]
            if item["status"] not in STATUSES
        ]
    for role in ontology["roles"]:
        if role["status"] == "confirmed" and not role["sources"]:
            errors.append(f"직무 {role['id']}: 출처 없이 확인함으로 적음")
        errors += _missing(f"직무 {role['id']}", role["fields"], "fields", ontology)
    if [stage["order"] for stage in ontology["stages"]] != list(range(1, len(ontology["stages"]) + 1)):
        errors.append("단계 순서가 1부터 이어지지 않음")
    if not any(flow["complete"] for flow in ontology["flows"]):
        errors.append("처음부터 끝까지 이은 흐름이 없음")
    for flow in ontology["flows"]:
        errors += check_flow(flow, ontology)
    return errors


def check_flow(flow: dict[str, Any], ontology: dict[str, Any]) -> list[str]:
    """Every task must receive artifacts that an earlier task left, and stages must not run backwards."""
    errors: list[str] = []
    errors += _missing(f"흐름 {flow['id']}", [flow["product"]], "products", ontology)
    field_products = {field["id"]: field["products"] for field in ontology["fields"]}
    role_fields = {role["id"]: role["fields"] for role in ontology["roles"]}
    stage_order = {stage["id"]: stage["order"] for stage in ontology["stages"]}
    artifacts = {artifact["id"] for artifact in flow["artifacts"]}
    made: set[str] = set()
    used: set[str] = set()
    last_order = 0
    for task in flow["tasks"]:
        owner = f"할 일 {task['id']}"
        errors += _missing(owner, [task["stage"]], "stages", ontology)
        errors += _missing(owner, [task["role"]], "roles", ontology)
        errors += _missing(owner, [task["field"]], "fields", ontology)
        if task["field"] not in role_fields.get(task["role"], []):
            errors.append(f"{owner}: {task['role']} 직무가 맡지 않는 분야: {task['field']}")
        products = field_products.get(task["field"], "all")
        if products != "all" and flow["product"] not in products:
            errors.append(f"{owner}: {flow['product']}에 쓰지 않는다고 적은 분야: {task['field']}")
        if task["output"] not in artifacts:
            errors.append(f"{owner}: 없는 산출물: {task['output']}")
        errors += [f"{owner}: 앞에서 남기지 않은 산출물을 받음: {item}" for item in task["inputs"] if item not in made]
        order = stage_order.get(task["stage"], last_order)
        if order < last_order:
            errors.append(f"{owner}: 단계가 거꾸로 감")
        last_order = max(last_order, order)
        made.add(task["output"])
        used.update(task["inputs"])
    final = {flow["tasks"][-1]["output"]} if flow["tasks"] else set()
    errors += [f"흐름 {flow['id']}: 아무도 받지 않는 산출물: {item}" for item in sorted(artifacts - used - final)]
    if flow["complete"]:
        reached = {task["stage"] for task in flow["tasks"]}
        errors += [f"흐름 {flow['id']}: 할 일이 없는 단계: {s['name']}" for s in ontology["stages"] if s["id"] not in reached]
    return errors


def check_cards(ontology: dict[str, Any], card_map: dict[str, Any], cards: list[tuple[str, str]]) -> list[str]:
    """Every card in the dictionaries has exactly one place, and the place exists."""
    errors: list[str] = []
    fields = {item["id"] for item in ontology["fields"]}
    drafts = {item["id"] for item in ontology["fields"] if item["status"] == "draft"}
    tools = {item["id"] for item in ontology["tools"]}
    placed = Counter((card["dictionary"], card["term"]) for card in card_map["cards"])
    actual = Counter(cards)
    errors += [f"자리가 없는 카드: {d} > {t}" for d, t in actual - placed]
    errors += [f"사전에 없거나 두 번 적은 카드: {d} > {t}" for d, t in placed - actual]
    for card in card_map["cards"]:
        owner = f"카드 {card['dictionary']} > {card['term']}"
        homes = [card["home"]] if card["home"] else []
        errors += [f"{owner}: 없는 분야: {value}" for value in homes + card["alsoIn"] if value not in fields]
        errors += [f"{owner}: 없는 도구: {value}" for value in card["tools"] if value not in tools]
        if card["home"] in drafts:
            errors.append(f"{owner}: 집 분야가 아직 초안임: {card['home']}")
        if card["home"] in card["alsoIn"]:
            errors.append(f"{owner}: 집 분야를 함께 쓰는 분야에도 적음")
    return errors


def find_blanks(ontology: dict[str, Any], card_map: dict[str, Any]) -> list[str]:
    """Required text that is still empty."""
    blanks: list[str] = []
    staffed = {field_id for role in ontology["roles"] for field_id in role["fields"]}
    for field in ontology["fields"]:
        for key in ("definition", "includes", "excludes", "examples"):
            if _is_blank(field[key]):
                blanks.append(f"분야 {field['id']}: {LABELS[key]} 빈칸")
        for key in ("sources", "ncs"):
            if field[key] and _is_blank(field[key]):
                blanks.append(f"분야 {field['id']}: {LABELS[key]} 빈칸")
        if len({exclusion["to"] for exclusion in field["excludes"]}) < 2:
            blanks.append(f"분야 {field['id']}: 가까운 분야 두 개와 견주지 않음")
        if len(field["examples"]) < 3:
            blanks.append(f"분야 {field['id']}: 일 문장이 세 개보다 적음")
        if field["id"] not in staffed:
            blanks.append(f"분야 {field['id']}: 맡을 직무가 없음")
        if field["status"] == "draft" and _is_blank(field["draftReason"]):
            blanks.append(f"분야 {field['id']}: 초안인 까닭 빈칸")
    for kind, key in (("products", "definition"), ("stages", "done")):
        blanks += [f"{KINDS[kind]} {item['id']}: {LABELS[key]} 빈칸" for item in ontology[kind] if _is_blank(item[key])]
    for card in card_map["cards"]:
        for key in ("home", "reason"):
            if _is_blank(card[key]):
                blanks.append(f"카드 {card['dictionary']} > {card['term']}: {LABELS[key]} 빈칸")
    return blanks


def summary(ontology: dict[str, Any], card_map: dict[str, Any]) -> list[str]:
    count = Counter(card["home"] for card in card_map["cards"])
    lines = []
    for group in ontology["groups"]:
        members = [field for field in ontology["fields"] if field["group"] == group["id"]]
        detail = ", ".join(f"{field['name']} {count[field['id']]}" for field in members)
        lines.append(f"{group['name']} {sum(count[field['id']] for field in members)}장: {detail}")
    confirmed = sum(field["status"] == "confirmed" for field in ontology["fields"])
    empty = sum(not count[field["id"]] for field in ontology["fields"])
    lines.append(f"카드 {len(card_map['cards'])}장, 분야 {len(ontology['fields'])}개(확인함 {confirmed}, 카드 없음 {empty})")
    roles_confirmed = sum(role["status"] == "confirmed" for role in ontology["roles"])
    lines.append(f"직무 {len(ontology['roles'])}개(확인함 {roles_confirmed}, 나머지는 출처를 찾지 않은 초안)")
    return lines


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo-root", type=Path, default=SCRIPTS.parent)
    parser.add_argument("--counts", action="store_true", help="분야마다 카드 장수를 보여 준다")
    args = parser.parse_args(argv)
    ontology, card_map, ncs, cards = load_all(args.repo_root.resolve())

    errors = check_links(ontology, ncs) + check_cards(ontology, card_map, cards) + find_blanks(ontology, card_map)
    lines = summary(ontology, card_map)
    print("\n".join(lines if args.counts else lines[-2:]))
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print("OK: 분류 검사 통과")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    sys.exit(main())
