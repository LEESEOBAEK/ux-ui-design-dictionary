"""Each card's own situation sentences find that card, tried on the built page through tests/own_situations.js."""

import json
import subprocess
import tempfile
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]


def run(*args: object) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        ["node", str(REPO_ROOT / "tests/own_situations.js"), *map(str, args)], capture_output=True, text=True, encoding="utf-8"
    )


class TestOwnSituations(unittest.TestCase):
    def test_every_card_is_found_by_its_own_sentences(self) -> None:
        result = run()
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_a_sentence_that_leads_elsewhere_is_named(self) -> None:
        # Four cards share one sentence and only three are shown, so one of them must be missed.
        cards = [
            {"id": f"t:{name}", "dictionary": "t", "term": name, "description": name, "chapter": 1,
             "fields": {"상황 문장": ["결제 버튼을 눌렀는데 멈췄어"]}}
            for name in ("가", "나", "다", "라")
        ]
        data = json.dumps({"dictionaries": [{"id": "t", "entries": cards}]}, ensure_ascii=False)
        with tempfile.TemporaryDirectory() as folder:
            page = Path(folder, "page.html")
            page.write_text(f'<script id="ux-dictionary-data" type="application/json">{data}</script>', encoding="utf-8")
            result = run("--page", page)
        self.assertEqual(result.returncode, 1, msg=result.stdout + result.stderr)
        self.assertIn("3 of 4", result.stdout)
        self.assertIn("t > 라: 결제 버튼을 눌렀는데 멈췄어", result.stdout)

    def test_a_chosen_card_shows_the_place_of_each_of_its_sentences(self) -> None:
        cards = [
            {"id": "t:가", "dictionary": "t", "term": "가 (Ga)", "description": "결제", "chapter": 1,
             "fields": {"상황 문장": ["결제 버튼을 눌렀는데 멈췄어", "이 사진의 배경을 지우고 싶어"]}},
            {"id": "t:나", "dictionary": "t", "term": "나", "description": "사진", "chapter": 1,
             "fields": {"상황 문장": ["사진 배경을 지우고 싶어"]}},
        ]
        data = json.dumps({"dictionaries": [{"id": "t", "entries": cards}]}, ensure_ascii=False)
        with tempfile.TemporaryDirectory() as folder:
            page = Path(folder, "page.html")
            page.write_text(f'<script id="ux-dictionary-data" type="application/json">{data}</script>', encoding="utf-8")
            result = run("--page", page, "--card", "t > 가")
            unknown = run("--page", page, "--card", "t > 다")
        self.assertIn("1 | 결제 버튼을 눌렀는데 멈췄어 => 가", result.stdout)
        self.assertNotIn("| 사진 배경을 지우고 싶어", result.stdout)
        self.assertEqual(unknown.returncode, 2)
        self.assertIn("t > 다", unknown.stderr)

    def test_a_tried_sentence_shows_its_cards_without_being_on_any(self) -> None:
        cards = [
            {"id": "t:가", "dictionary": "t", "term": "가", "description": "결제", "chapter": 1,
             "fields": {"상황 문장": ["결제 버튼을 눌렀는데 멈췄어"]}},
            {"id": "t:나", "dictionary": "t", "term": "나", "description": "사진", "chapter": 1,
             "fields": {"상황 문장": ["사진 배경을 지우고 싶어"]}},
        ]
        data = json.dumps({"dictionaries": [{"id": "t", "entries": cards}]}, ensure_ascii=False)
        with tempfile.TemporaryDirectory() as folder:
            page = Path(folder, "page.html")
            page.write_text(f'<script id="ux-dictionary-data" type="application/json">{data}</script>', encoding="utf-8")
            result = run("--page", page, "--try", "결제 버튼이 멈췄어", "--try", "사진 배경을 지워 줘")
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)
        self.assertRegex(result.stdout, r"(?m)^결제 버튼이 멈췄어 => 가\b")
        self.assertRegex(result.stdout, r"(?m)^사진 배경을 지워 줘 => 나\b")


if __name__ == "__main__":
    unittest.main()
