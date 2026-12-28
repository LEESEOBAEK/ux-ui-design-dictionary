"""The card care check: real data passes, each planted mistake is named, and due dates are computed."""

import copy
import sys
import unittest
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import check_card_care as care  # noqa: E402

TODAY = date(2026, 12, 29)


class TestCardCare(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.table, cls.cards = care.load_all(ROOT)

    def errors(self, plant=lambda table, cards: None) -> str:
        table, cards = copy.deepcopy(self.table), copy.deepcopy(self.cards)
        plant(table, cards)
        return "\n".join(care.find_errors(table, cards, TODAY))

    def test_the_real_data_has_no_errors(self) -> None:
        self.assertEqual("\n".join(care.find_errors(self.table, self.cards, care.today_in_korea())), "")

    def test_each_planted_mistake_is_named(self) -> None:
        checked = next(iter(self.table["checkedOn"]["ai"]))
        undated = self.table["undated"]["research"][0]
        unsourced = self.table["unsourced"]["dev"][0]

        def new_card(sources):
            return lambda t, c: c.update({("ai", "새 카드"): care.Card(sources, None)})

        plants = {
            "없는 카드: ai > 유령": lambda t, c: t["checkedOn"]["ai"].update({"유령": "2026-12-28"}),
            "없는 카드: dev > 유령": lambda t, c: t["unsourced"]["dev"].append("유령"),
            "앞날로 적은 확인일": lambda t, c: t["checkedOn"]["ai"].update({checked: "2026-12-30"}),
            "날짜가 아님": lambda t, c: t["checkedOn"]["ai"].update({checked: "12월 28일"}),
            "모르는 종류: soon": lambda t, c: t["dictionaries"].update(ai="soon"),
            "모르는 종류: later": lambda t, c: t["kindOverrides"].update({"ai": {checked: "later"}}),
            "종류가 없는 사전: ai": lambda t, c: t["dictionaries"].pop("ai"),
            "ai > 새 카드: 출처가 없음": new_card([]),
            "ai > 새 카드: 확인일이 없음": new_card(["https://example.com"]),
            "카드 글의 확인일": lambda t, c: t["checkedOn"]["ai"].update({checked: "2026-12-01"}),
            "출처가 있으니 출처 없음 목록에서": lambda t, c: c.update({("dev", unsourced): care.Card(["https://a.b"], None)}),
            "확인일이 있으니 확인일 없음 목록에서": lambda t, c: t["checkedOn"].setdefault("research", {}).update(
                {undated: "2026-12-28"}
            ),
            f"출처 없음 목록은 {care.LEGACY_COUNTS['unsourced']}장이어야 함": lambda t, c: (
                c.update({("dev", "새 카드"): care.Card([], None)}), t["unsourced"]["dev"].append("새 카드")
            ),
            f"확인일 없음 목록은 {care.LEGACY_COUNTS['undated']}장이어야 함": lambda t, c: (
                c.update({("ai", "새 카드"): care.Card(["https://a.b"], None)}),
                t["undated"].setdefault("ai", []).append("새 카드"),
            ),
            "까닭이나 날짜가 없음": lambda t, c: (
                c.update({("ai", checked): care.Card([], None)}),
                t["checkedOn"]["ai"].pop(checked),
                t["lostSources"].update({"ai": {checked: {"on": "2026-12-28", "reason": ""}}}),
            ),
            "대신 볼 카드가 없음": lambda t, c: t["outdated"].update(
                {"ai": {checked: {"on": "2026-12-28", "instead": "ai > 유령"}}}
            ),
        }
        for message, plant in plants.items():
            with self.subTest(message):
                self.assertIn(message, self.errors(plant))

    def test_a_lost_source_with_a_reason_is_allowed(self) -> None:
        term = next(iter(self.table["checkedOn"]["ai"]))

        def lose(table, cards):
            cards[("ai", term)] = care.Card([], None)
            del table["checkedOn"]["ai"][term]
            table["lostSources"]["ai"] = {term: {"on": "2026-12-28", "reason": "원문이 없어짐"}}

        self.assertEqual(self.errors(lose), "")

    def test_next_check_counts_calendar_months(self) -> None:
        self.assertEqual(care.add_months(date(2026, 12, 28), 3), date(2027, 3, 28))
        self.assertEqual(care.add_months(date(2026, 11, 30), 3), date(2027, 2, 28))
        self.assertEqual(care.add_months(date(2028, 2, 29), 12), date(2029, 2, 28))

    def test_due_cards_follow_each_kind(self) -> None:
        table = {**self.table, "checkedOn": {d: {"카드": "2026-12-28"} for d in ("ai", "unity", "game")}}

        def due(day):
            return [item.dictionary for item in care.due_cards(table, day)]

        self.assertEqual(due(date(2027, 3, 27)), [])
        self.assertEqual(due(date(2027, 3, 28)), ["ai"])
        self.assertEqual(due(date(2027, 6, 28)), ["ai", "unity"])
        self.assertEqual(due(date(2027, 12, 27)), ["ai", "unity"])
        self.assertEqual(due(date(2027, 12, 28)), ["ai", "unity", "game"])

    def test_an_outdated_card_is_not_due(self) -> None:
        table = copy.deepcopy(self.table)
        term, other = list(table["checkedOn"]["ai"])[:2]
        table["checkedOn"]["ai"][term] = "2020-01-01"
        self.assertIn(term, [item.term for item in care.due_cards(table, TODAY)])
        table["outdated"]["ai"] = {term: {"on": "2026-12-28", "instead": f"ai > {other}"}}
        self.assertNotIn(term, [item.term for item in care.due_cards(table, TODAY)])


if __name__ == "__main__":
    unittest.main()
