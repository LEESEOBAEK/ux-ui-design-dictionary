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

KINDS = ("products", "groups", "fields", "roles", "stages", "tools")
STATUSES = ("confirmed", "draft")
# 빈칸도 오류로 본다. 많은 분야를 한꺼번에 새로 적는 동안에만 잠시 끈다.
REQUIRE_FILLED = True


def load(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def _repeated(values: list[str]) -> list[str]:
    return [value for value, count in Counter(values).items() if count > 1]


def check_links(ontology: dict[str, Any], ncs: dict[str, set[str]]) -> list[str]:
    """Names, ids and references inside ontology.json."""
    errors: list[str] = []
    ids = {kind: {item["id"] for item in ontology[kind]} for kind in KINDS}
    for kind in KINDS:
        errors += [f"{kind}: id가 겹침: {value}" for value in _repeated([item["id"] for item in ontology[kind]])]
    names = [item["name"] for kind in KINDS for item in ontology[kind]]
    errors += [f"이름이 겹침: {value}" for value in _repeated(names)]

    def missing(owner: str, values: list[str], kind: str) -> None:
        errors.extend(f"{owner}: 없는 {kind}: {value}" for value in values if value not in ids[kind])

    for field in ontology["fields"]:
        owner = f"분야 {field['id']}"
        missing(owner, [field["group"]], "groups")
        if field["products"] != "all":
            missing(owner, field["products"], "products")
            if not field["products"]:
                errors.append(f"{owner}: 만들 것이 없음")
        for exclusion in field["excludes"]:
            missing(owner, [exclusion["to"]], "fields")
            if exclusion["to"] == field["id"]:
                errors.append(f"{owner}: 들어가지 않는 것이 자기 자신을 가리킴")
        for link in field["ncs"]:
            known = ncs.get(link["code"], set())
            errors += [f"{owner}: NCS {link['code']}에 없는 할 일: {task}" for task in link["tasks"] if task not in known]
        if field["status"] not in STATUSES:
            errors.append(f"{owner}: 모르는 상태: {field['status']}")
        if field["status"] == "confirmed" and not (field["sources"] or field["ncs"]):
            errors.append(f"{owner}: 출처 없이 확인함으로 적음")
    for role in ontology["roles"]:
        missing(f"직무 {role['id']}", role["fields"], "fields")
    if [stage["order"] for stage in ontology["stages"]] != list(range(1, len(ontology["stages"]) + 1)):
        errors.append("단계 순서가 1부터 이어지지 않음")
    for flow in ontology["flows"]:
        errors += check_flow(flow, ontology, missing)
    return errors


def check_flow(flow: dict[str, Any], ontology: dict[str, Any], missing: Any) -> list[str]:
    """Every task must receive artifacts that an earlier task left, and stages must not run backwards."""
    errors: list[str] = []
    missing(f"흐름 {flow['id']}", [flow["product"]], "products")
    field_products = {field["id"]: field["products"] for field in ontology["fields"]}
    role_fields = {role["id"]: role["fields"] for role in ontology["roles"]}
    stage_order = {stage["id"]: stage["order"] for stage in ontology["stages"]}
    artifacts = {artifact["id"] for artifact in flow["artifacts"]}
    made: set[str] = set()
    used: set[str] = set()
    last_order = 0
    for task in flow["tasks"]:
        owner = f"할 일 {task['id']}"
        missing(owner, [task["stage"]], "stages")
        missing(owner, [task["role"]], "roles")
        missing(owner, [task["field"]], "fields")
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
        if card["home"] in card["alsoIn"]:
            errors.append(f"{owner}: 집 분야를 함께 쓰는 분야에도 적음")
    return errors


def find_blanks(ontology: dict[str, Any], card_map: dict[str, Any]) -> list[str]:
    """Required text that is still empty."""
    blanks: list[str] = []
    staffed = {field_id for role in ontology["roles"] for field_id in role["fields"]}
    for field in ontology["fields"]:
        for key in ("definition", "includes", "excludes", "examples"):
            if not field[key]:
                blanks.append(f"분야 {field['id']}: {key} 빈칸")
        if len({exclusion["to"] for exclusion in field["excludes"]}) < 2:
            blanks.append(f"분야 {field['id']}: 가까운 분야 두 개와 견주지 않음")
        if len(field["examples"]) < 3:
            blanks.append(f"분야 {field['id']}: 일 문장이 세 개보다 적음")
        if field["id"] not in staffed:
            blanks.append(f"분야 {field['id']}: 맡을 직무가 없음")
        if field["status"] == "draft" and not field["draftReason"]:
            blanks.append(f"분야 {field['id']}: 초안인 까닭 빈칸")
    for kind, key in (("products", "definition"), ("stages", "done")):
        blanks += [f"{kind} {item['id']}: {key} 빈칸" for item in ontology[kind] if not item[key]]
    for card in card_map["cards"]:
        for key in ("home", "reason"):
            if not card[key]:
                blanks.append(f"카드 {card['dictionary']} > {card['term']}: {key} 빈칸")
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
    return lines


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo-root", type=Path, default=SCRIPTS.parent)
    parser.add_argument("--counts", action="store_true", help="분야마다 카드 장수를 보여 준다")
    args = parser.parse_args(argv)
    root = args.repo_root.resolve()
    ontology = load(root / "data/classification/ontology.json")
    card_map = load(root / "data/classification/card-map.json")
    ncs = {job["code"]: set(job["tasks"]) for job in load(root / "data/ncs-jobs.json")["jobs"]}
    payload, _ = build_payload(root)
    cards = [(d["id"], entry["term"]) for d in payload["dictionaries"] for entry in d["entries"]]

    errors = check_links(ontology, ncs) + check_cards(ontology, card_map, cards)
    blanks = find_blanks(ontology, card_map)
    if REQUIRE_FILLED:
        errors += blanks
    lines = summary(ontology, card_map)
    print("\n".join(lines if args.counts else lines[-1:]))
    if blanks and not REQUIRE_FILLED:
        print(f"아직 빈칸 {len(blanks)}개")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print("OK: 분류 검사 통과")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    sys.exit(main())
