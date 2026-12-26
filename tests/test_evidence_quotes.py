"""The quote checker, observed through its command on a made-up source folder."""

import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent.parent / "scripts" / "check_evidence_quotes.py"
HEADER = "단계,용어,주장,출처,주소,원문문장,버전,확인한날,판정\n"


class TestEvidenceQuotes(unittest.TestCase):
    def check(self, row: str) -> subprocess.CompletedProcess[str]:
        with tempfile.TemporaryDirectory() as tmp:
            jobs, sources = Path(tmp, "docs/jobs"), Path(tmp, "downloads")
            jobs.mkdir(parents=True)
            sources.mkdir()
            (jobs / "cooking-evidence.csv").write_text(HEADER + row + "\n", encoding="utf-8")
            (sources / "index.csv").write_text(
                "주소,파일\nhttps://a.example/1,book.html\n집에 있는 책,home.txt\nhttps://a.example/gone,gone.html\n",
                encoding="utf-8",
            )
            (sources / "book.html").write_text("<p>Salt &amp; <b>pepper</b>\n first</p>", encoding="utf-8")
            (sources / "home.txt").write_text("boil the water", encoding="utf-8")
            return subprocess.run(
                [sys.executable, "-X", "utf8", str(SCRIPT), "--repo-root", tmp, "--sources", str(sources)],
                capture_output=True, text=True, encoding="utf-8",
            )

    def test_quotes_in_the_source_pass_despite_markup(self) -> None:
        for row in (
            "1,간,간부터 한다,책,https://a.example/1,Salt & pepper first,1판,2026-12-26,확인됨",
            "1,물,물을 끓인다,집에 있는 책,없음,boil the water,1판,2026-12-26,확인됨",
        ):
            with self.subTest(row):
                result = self.check(row)
                self.assertEqual(result.returncode, 0, result.stderr)

    def test_a_quote_that_cannot_be_confirmed_fails_and_names_the_row(self) -> None:
        for row, reason in (
            ("1,간,간부터 한다,책,https://a.example/1,sugar first,1판,2026-12-26,확인됨", "원문에 없는 문장"),
            ("1,간,간부터 한다,책,https://b.example/2,Salt,1판,2026-12-26,확인됨", "내려받은 원문이 없습니다"),
            ("1,간,간부터 한다,책,https://a.example/gone,Salt,1판,2026-12-26,확인됨", "내려받은 원문이 없습니다"),
        ):
            with self.subTest(row):
                result = self.check(row)
                self.assertEqual(result.returncode, 1)
                self.assertIn(reason, result.stderr)
                self.assertIn("1번 「간」", result.stderr)


if __name__ == "__main__":
    unittest.main()
