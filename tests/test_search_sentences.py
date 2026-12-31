"""Sentences the search has found before, tried again on the built page through tests/search_sentences.js."""

import json
import re
import subprocess
import tempfile
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
RUNNER = REPO_ROOT / "tests/search_sentences.js"
SENTENCES = REPO_ROOT / "tests/search_sentences.json"
PAGE = REPO_ROOT / "docs/references/ux-ui-design-dictionary.html"
DATA = re.compile(r'(<script id="ux-dictionary-data" type="application/json">)([\s\S]*?)(</script>)')


def run(*args: object) -> subprocess.CompletedProcess[str]:
    return subprocess.run(["node", str(RUNNER), *map(str, args)], capture_output=True, text=True, encoding="utf-8")


class TestSearchSentences(unittest.TestCase):
    def setUp(self) -> None:
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.page = Path(folder.name, "page.html")
        self.sentences = Path(folder.name, "sentences.json")
        # Only the sentences these tests are about: emptying one card shifts word weights enough to flip unrelated near ties.
        sentences = json.loads(SENTENCES.read_text(encoding="utf-8"))
        about_inpainting = [sentence for sentence in sentences if sentence["answers"] == ["인페인팅"]]
        self.sentences.write_text(json.dumps(about_inpainting, ensure_ascii=False), encoding="utf-8")

    def write_page(self, change) -> None:
        """Save a copy of the built page after `change` edits the list of cards of each dictionary."""
        def edit(match: re.Match[str]) -> str:
            data = json.loads(match[2])
            for dictionary in data["dictionaries"]:
                dictionary["entries"] = change(dictionary["entries"])
            return match[1] + json.dumps(data, ensure_ascii=False).replace("<", "\\u003c") + match[3]

        self.page.write_text(DATA.sub(edit, PAGE.read_text(encoding="utf-8")), encoding="utf-8")

    @staticmethod
    def without_inpainting_text(entries: list[dict]) -> list[dict]:
        return [{**entry, "fields": {}, "description": ""} if entry["term"].startswith("인페인팅") else entry
                for entry in entries]

    def test_the_built_page_still_finds_every_sentence_it_found_before(self) -> None:
        result = run()
        print("\n" + result.stdout.strip())
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_a_lost_sentence_fails_and_is_named_with_its_card(self) -> None:
        self.write_page(self.without_inpainting_text)
        result = run("--page", self.page)
        self.assertEqual(result.returncode, 1, msg=result.stdout + result.stderr)
        self.assertIn("간판 글씨 하나 바꿔달랬더니 그림 전체가 새로 그려져버림", result.stdout)
        self.assertIn("인페인팅", result.stdout)

    def test_an_expected_card_that_is_gone_fails_even_when_recording(self) -> None:
        self.write_page(lambda entries: [entry for entry in entries if not entry["term"].startswith("인페인팅")])
        before = self.sentences.read_bytes()
        result = run("--page", self.page, "--sentences", self.sentences, "--record")
        self.assertEqual(result.returncode, 1, msg=result.stdout + result.stderr)
        self.assertIn("인페인팅", result.stdout)
        self.assertIn("간판 글씨 하나 바꿔달랬더니 그림 전체가 새로 그려져버림", result.stdout)
        self.assertEqual(self.sentences.read_bytes(), before)

    def test_recording_accepts_the_loss_and_then_reports_the_gain(self) -> None:
        run("--sentences", self.sentences, "--record")
        before = self.sentences.read_bytes()
        self.write_page(self.without_inpainting_text)
        self.assertEqual(run("--page", self.page, "--sentences", self.sentences, "--record").returncode, 0)
        self.assertEqual(run("--page", self.page, "--sentences", self.sentences).returncode, 0)

        gained = run("--sentences", self.sentences)
        self.assertEqual(gained.returncode, 0, msg=gained.stdout + gained.stderr)
        self.assertIn("간판 글씨 하나 바꿔달랬더니 그림 전체가 새로 그려져버림", gained.stdout)

        self.assertEqual(run("--sentences", self.sentences, "--record").returncode, 0)
        self.assertEqual(self.sentences.read_bytes(), before)


if __name__ == "__main__":
    unittest.main()
