"""The classification check, given one planted mistake at a time in the real data."""

import copy
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import check_classification as check  # noqa: E402


class TestClassificationCheck(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        data = ROOT / "data"
        cls.ontology = check.load(data / "classification/ontology.json")
        cls.card_map = check.load(data / "classification/card-map.json")
        cls.ncs = {job["code"]: set(job["tasks"]) for job in check.load(data / "ncs-jobs.json")["jobs"]}
        cls.cards = [(card["dictionary"], card["term"]) for card in cls.card_map["cards"]]

    def errors(self, plant=lambda ontology, card_map: None) -> str:
        ontology, card_map = copy.deepcopy(self.ontology), copy.deepcopy(self.card_map)
        plant(ontology, card_map)
        return "\n".join(check.check_links(ontology, self.ncs) + check.check_cards(ontology, card_map, self.cards))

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
            "없는 products: castle": lambda o, m: o["fields"][0].update(products=["castle"]),
            "없는 할 일: 지어낸 일": lambda o, m: o["fields"][linked]["ncs"][0]["tasks"].append("지어낸 일"),
            "앞에서 남기지 않은 산출물": lambda o, m: o["flows"][chair]["tasks"].reverse(),
            "쓰지 않는다고 적은 분야": lambda o, m: o["flows"][chair].update(product="writing"),
            "맡지 않는 분야": lambda o, m: o["flows"][chair]["tasks"][0].update(field="hr"),
        }
        self.assertEqual(len(plants), 11)
        for message, plant in plants.items():
            with self.subTest(message):
                self.assertIn(message, self.errors(plant))

    def test_a_confirmed_field_needs_a_source(self) -> None:
        def plant(ontology, card_map):
            ontology["fields"][0].update(status="confirmed", sources=[], ncs=[])

        self.assertIn("출처 없이 확인함", self.errors(plant))

    def test_blank_text_is_reported(self) -> None:
        ontology, card_map = json.loads(json.dumps(self.ontology)), copy.deepcopy(self.card_map)
        ontology["fields"][0]["definition"] = ""
        ontology["fields"][1]["excludes"] = ontology["fields"][1]["excludes"][:1]
        card_map["cards"][0]["reason"] = ""
        blanks = "\n".join(check.find_blanks(ontology, card_map))
        self.assertIn(f"분야 {ontology['fields'][0]['id']}: definition 빈칸", blanks)
        self.assertIn(f"분야 {ontology['fields'][1]['id']}: 가까운 분야 두 개", blanks)
        self.assertIn(f"{card_map['cards'][0]['term']}: reason 빈칸", blanks)


if __name__ == "__main__":
    unittest.main()
