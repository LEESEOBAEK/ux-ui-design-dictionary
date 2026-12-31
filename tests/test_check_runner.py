"""The check runner finishes every step and names all that failed, not only the first."""

import contextlib
import io
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import check  # noqa: E402


def step(title: str, code: int) -> check.Step:
    return check.Step(title, [sys.executable, "-c", f"print('{title} 말함'); raise SystemExit({code})"])


class TestCheckRunner(unittest.TestCase):
    def test_all_failures_are_returned_with_their_output(self) -> None:
        printed = io.StringIO()
        with contextlib.redirect_stdout(printed):
            failed = check.run_together([step("하나", 1), step("둘", 0), step("셋", 3)])
        self.assertEqual(sorted(failed), ["셋", "하나"])
        for title in ("하나", "둘", "셋"):
            self.assertIn(f"{title} 말함", printed.getvalue())

    def test_every_test_file_has_a_step(self) -> None:
        commands = [" ".join(item.command) for item in check.later_steps()]
        for path in (ROOT / "tests").glob("test_*.py"):
            self.assertEqual(sum(path.name in command for command in commands), 1, msg=path.name)


if __name__ == "__main__":
    unittest.main()
