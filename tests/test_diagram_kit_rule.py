"""Enforces the "One diagram kit" rule in CODING_STANDARDS.md.

A per-dictionary visuals file (`js/*visuals*.js`) holds only its `register(...)` wrapper and anonymous
draw callbacks. Any other named function is a drawing helper and belongs in `js/06a-diagram-kit.js`.
This is a lint on source, not a behaviour test: it exists to stop the next file from copying a local helper.
"""

import re
import unittest
from pathlib import Path

JS_DIR = Path(__file__).resolve().parents[1] / "web" / "ux-ui-dictionary" / "js"
ALLOWED = {"register"}
NAMED_FUNCTION = re.compile(
    r"\bfunction\s+([A-Za-z_$][\w$]*)\s*\("
    r"|\b(?:var|let|const)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:function\b|\([^)]*\)\s*=>|[A-Za-z_$][\w$]*\s*=>)"
)


def local_helpers(source: str) -> list[str]:
    names = (a or b for a, b in NAMED_FUNCTION.findall(source))
    return sorted({name for name in names if name not in ALLOWED})


class DiagramKitRuleTest(unittest.TestCase):
    def test_lint_spots_named_helpers_but_allows_register_and_anonymous_callbacks(self) -> None:
        source = (
            "function register(t, d, draw) {}\n"
            "register('a', 'b', function () { return ''; });\n"
            "var path = kit.path;\n"
            "function wrap(x) {}\n"
            "var pad = function (x) {};\n"
            "const pill = (x) => x;\n"
        )
        self.assertEqual(local_helpers(source), ["pad", "pill", "wrap"])

    def test_visuals_files_declare_no_local_drawing_helpers(self) -> None:
        files = sorted(JS_DIR.glob("*visuals*.js"))
        self.assertTrue(files, msg=f"No visuals files found under {JS_DIR}")
        offenders = {
            f.name: helpers
            for f in files
            if (helpers := local_helpers(f.read_text(encoding="utf-8")))
        }
        self.assertEqual(
            offenders, {},
            msg="Move these helpers into js/06a-diagram-kit.js (CODING_STANDARDS.md, 'One diagram kit'): "
            f"{offenders}",
        )

    def test_chapter_10_to_12_card_visuals_end_with_the_kit_caption(self) -> None:
        # Captions sit on the kit's fixed baseline; a hand-drawn label near y=98 drifts from its siblings.
        source = (JS_DIR / "09-visuals-ch10-12.js").read_text(encoding="utf-8")
        blocks = re.split(r"V\.registerCardVisual\(", source)[1:]
        self.assertTrue(blocks, msg="No card visuals found in 09-visuals-ch10-12.js")
        missing = [
            block.split('"')[1]
            for block in blocks
            if not re.search(r"kit\.uxCaption\([^\n]*\)\s*\);\s*\}\);", block)
        ]
        self.assertEqual(missing, [], msg=f"End these diagrams with kit.uxCaption(...): {missing}")


if __name__ == "__main__":
    unittest.main()
