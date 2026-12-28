"""The classification check, given one planted mistake at a time in the real data."""

import copy
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import check_classification as check  # noqa: E402


class TestClassificationCheck(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.ontology, cls.card_map, cls.ncs, cls.cards = check.load_all(ROOT)

    def errors(self, plant=lambda ontology, card_map: None) -> str:
        ontology, card_map = copy.deepcopy(self.ontology), copy.deepcopy(self.card_map)
        plant(ontology, card_map)
        return "\n".join(
            check.check_links(ontology, self.ncs)
            + check.check_cards(ontology, card_map, self.cards)
            + check.find_blanks(ontology, card_map)
        )

    def test_the_real_data_has_no_errors(self) -> None:
        self.assertEqual(self.errors(), "")

    def test_each_planted_mistake_is_named(self) -> None:
        linked = next(i for i, field in enumerate(self.ontology["fields"]) if field["ncs"])
        chair = next(i for i, flow in enumerate(self.ontology["flows"]) if flow["id"] == "chair")
        plants = {
            "자리가 없는 카드": lambda o, m: m["cards"].pop(),
            "두 번 적은 카드": lambda o, m: m["cards"].append(copy.deepcopy(m["cards"][0])),
            "없는 분야: nowhere": lambda o, m: m["cards"][0].update(home="nowhere"),
            "없는 도구: hammer": lambda o, m: m["cards"][0].update(tools=["hammer"]),
            "이름이 겹침": lambda o, m: o["fields"][0].update(name=o["tools"][0]["name"]),
            "id가 겹침": lambda o, m: o["fields"][0].update(id=o["fields"][1]["id"]),
            "없는 만들 것: castle": lambda o, m: o["fields"][0].update(products=["castle"]),
            "없는 할 일: 지어낸 일": lambda o, m: o["fields"][linked]["ncs"][0]["tasks"].append("지어낸 일"),
            "앞에서 남기지 않은 산출물": lambda o, m: o["flows"][chair]["tasks"].reverse(),
            "쓰지 않는다고 적은 분야": lambda o, m: o["flows"][chair].update(product="writing"),
            "맡지 않는 분야": lambda o, m: o["flows"][chair]["tasks"][0].update(field="hr"),
            "없는 NCS 코드: 99999999": lambda o, m: o["fields"][linked]["ncs"].append({"code": "99999999", "tasks": ["일"]}),
            "만들 것을 모두 나열함": lambda o, m: o["fields"][0].update(products=[p["id"] for p in o["products"]]),
            "집 분야가 아직 초안임": lambda o, m: next(
                f for f in o["fields"] if f["id"] == m["cards"][0]["home"]
            ).update(status="draft", draftReason="아직"),
            "끝까지 이은 흐름이 없음": lambda o, m: o["flows"].clear(),
            "단계가 거꾸로 감": lambda o, m: o["flows"][chair]["tasks"][-1].update(stage=o["stages"][0]["id"]),
            "아무도 받지 않는 산출물": lambda o, m: o["flows"][chair]["artifacts"].append({"id": "lost", "name": "버려진 것"}),
            "할 일이 없는 단계": lambda o, m: o["stages"].append(
                {**o["stages"][-1], "id": "extra", "name": "덧붙인 단계", "order": len(o["stages"]) + 1}
            ),
        }
        for message, plant in plants.items():
            with self.subTest(message):
                self.assertIn(message, self.errors(plant))

    def test_a_confirmed_field_or_role_needs_a_source(self) -> None:
        def plant(ontology, card_map):
            ontology["fields"][0].update(status="confirmed", sources=[], ncs=[])
            ontology["roles"][0].update(status="confirmed", sources=[])

        found = self.errors(plant)
        self.assertIn(f"분야 {self.ontology['fields'][0]['id']}: 출처 없이 확인함", found)
        self.assertIn(f"직무 {self.ontology['roles'][0]['id']}: 출처 없이 확인함", found)

    def test_blank_text_is_reported(self) -> None:
        near = self.ontology["fields"][0]["excludes"]
        blank_source = {"title": " ", "url": "", "checkedOn": "2026-12-28"}
        cases = {
            "뜻 빈칸": {"definition": " "},
            "일 문장 빈칸": {"examples": ["", "", ""]},
            "들어가지 않는 것 빈칸": {"excludes": [{**item, "what": " "} for item in near]},
            "가까운 분야 두 개": {"excludes": near[:1]},
            "출처 빈칸": {"sources": [blank_source]},
            "NCS 할 일 빈칸": {"ncs": [{"code": next(iter(self.ncs)), "tasks": []}]},
        }
        for message, change in cases.items():
            with self.subTest(message):
                self.assertIn(message, self.errors(lambda o, m: o["fields"][0].update(change)))
        self.assertIn("까닭 빈칸", self.errors(lambda o, m: m["cards"][0].update(reason=" ")))


if __name__ == "__main__":
    unittest.main()
