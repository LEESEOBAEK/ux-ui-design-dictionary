"""One card can be opened by name and its picture saved, through scripts/check_layout.mjs."""

import subprocess
import tempfile
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
CARD = "planning > 디스커버리"  # the English part in brackets may be left out


def run(*args: object) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        ["node", str(REPO_ROOT / "scripts/check_layout.mjs"), *map(str, args)], capture_output=True, text=True, encoding="utf-8"
    )


class TestCardPicture(unittest.TestCase):
    def test_a_card_gets_a_picture_beside_the_chosen_states(self) -> None:
        with tempfile.TemporaryDirectory() as folder:
            result = run("--card", CARD, "--state", "home", "--width", 1280, "--shots", folder)
            self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)
            if "크롬을 찾지 못해" in result.stdout:
                self.skipTest("no Chrome on this computer")
            pictures = sorted(path.name for path in Path(folder).iterdir())
        self.assertEqual(pictures, ["home-1280.png", "planning-디스커버리-Discovery--1280.png"])

    def test_an_unknown_card_is_named(self) -> None:
        for name in ("planning > 없음", "nope > x"):
            result = run("--card", name)
            self.assertEqual(result.returncode, 2, msg=result.stdout + result.stderr)
            self.assertIn(f"없는 카드: {name}", result.stderr)
            self.assertNotIn("at ", result.stderr)


if __name__ == "__main__":
    unittest.main()
