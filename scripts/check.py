#!/usr/bin/env python3
"""Run every dictionary check in order: build the offline HTML, validate its contract, check the classification, check the card care table, run the tests, measure the screens.

The integration tests read the built HTML, so building first keeps them from testing a stale file.
Stops at the first failing step and exits with its code.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]

STEPS = (
    ("Build single-file dictionary HTML", [sys.executable, "scripts/build_dictionary_html.py"]),
    ("Validate HTML contracts", [sys.executable, "scripts/validate_dictionary_html.py", "--mode", "all"]),
    ("Check the classification of fields and cards", [sys.executable, "scripts/check_classification.py"]),
    ("Check when cards need another look", [sys.executable, "scripts/check_card_care.py"]),
    ("Run unit tests", [sys.executable, "-m", "unittest", "discover", "-s", "tests", "-q"]),
    ("Measure the screens in Chrome", ["node", "scripts/check_layout.mjs"]),
)


def main() -> int:
    for title, command in STEPS:
        print(f"== {title}", flush=True)
        code = subprocess.run(command, cwd=REPO_ROOT).returncode
        if code != 0:
            print(f"FAILED: {title} (exit {code})", file=sys.stderr)
            return code
    print("OK: every step finished")
    return 0


if __name__ == "__main__":
    sys.exit(main())
