#!/usr/bin/env python3
"""Run every dictionary check in order: build the offline HTML, validate its contract, check the classification, run the tests.

The integration tests read the built HTML, so building first keeps them from testing a stale file.
Stops at the first failing step and exits with its code.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]

STEPS = (
    ("Build single-file dictionary HTML", ["scripts/build_dictionary_html.py"]),
    ("Validate HTML contracts", ["scripts/validate_dictionary_html.py", "--mode", "all"]),
    ("Check the classification of fields and cards", ["scripts/check_classification.py"]),
    ("Run unit tests", ["-m", "unittest", "discover", "-s", "tests", "-q"]),
)


def main() -> int:
    for title, args in STEPS:
        print(f"== {title}", flush=True)
        code = subprocess.run([sys.executable, *args], cwd=REPO_ROOT).returncode
        if code != 0:
            print(f"FAILED: {title} (exit {code})", file=sys.stderr)
            return code
    print("OK: build, contract check, classification check and tests all passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
