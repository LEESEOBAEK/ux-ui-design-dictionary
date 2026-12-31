#!/usr/bin/env python3
"""Run every dictionary check: what cards lack and the build first, then the rest side by side on the built HTML.

The later checks read the built HTML, so a failed build stops the run. After that every check finishes and
all failures are listed together. Exits 1 when anything failed.
"""

from __future__ import annotations

import os
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import NamedTuple

REPO_ROOT = Path(__file__).resolve().parents[1]
SCREEN_PARTS = 3
# The screen parts mostly wait on Chrome. More than six at once gains nothing.
WORKERS = min(6, max(2, os.cpu_count() or 2))


class Step(NamedTuple):
    title: str
    command: list[str]


PARTS = Step("Find what cards still lack", [sys.executable, "scripts/check_card_parts.py"])
BUILD = Step("Build single-file dictionary HTML", [sys.executable, "scripts/build_dictionary_html.py"])


def later_steps() -> list[Step]:
    """Longest first, so the short ones fill the gaps."""
    screens = [
        Step(f"Measure the screens in Chrome {part}/{SCREEN_PARTS}", ["node", "scripts/check_layout.mjs", "--part", f"{part}/{SCREEN_PARTS}"])
        for part in range(1, SCREEN_PARTS + 1)
    ]
    test_files = sorted((REPO_ROOT / "tests").glob("test_*.py"), key=lambda path: -path.stat().st_size)
    tests = [
        Step(f"Test {path.stem}", [sys.executable, "-m", "unittest", "discover", "-s", "tests", "-p", path.name, "-q"])
        for path in test_files
    ]
    return [
        *screens,
        *tests,
        Step("Validate HTML contracts", [sys.executable, "scripts/validate_dictionary_html.py", "--mode", "all"]),
        Step("Check the classification of fields and cards", [sys.executable, "scripts/check_classification.py"]),
        Step("Check when cards need another look", [sys.executable, "scripts/check_card_care.py"]),
    ]


def run(step: Step) -> tuple[int, str, float]:
    start = time.monotonic()
    result = subprocess.run(
        step.command, cwd=REPO_ROOT, env={**os.environ, "PYTHONUTF8": "1"},
        stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace",
    )
    return result.returncode, result.stdout, time.monotonic() - start


def report(step: Step, outcome: tuple[int, str, float]) -> bool:
    code, output, seconds = outcome
    print(f"== {'ok' if code == 0 else 'FAILED'}: {step.title} ({seconds:.0f}s)\n{output.strip()}", flush=True)
    return code == 0


def run_together(steps: list[Step]) -> list[str]:
    """Run the steps side by side and return the titles of those that failed."""
    with ThreadPoolExecutor(WORKERS) as pool:
        running = {pool.submit(run, step): step for step in steps}
        return [running[done].title for done in as_completed(running) if not report(running[done], done.result())]


def main() -> int:
    sys.stdout.reconfigure(errors="replace")
    failed = [] if report(PARTS, run(PARTS)) else [PARTS.title]
    if report(BUILD, run(BUILD)):
        failed += run_together(later_steps())
    else:
        failed.append(f"{BUILD.title} (the checks after it did not run)")
    if failed:
        print("\nFAILED:\n" + "\n".join(f"  - {title}" for title in failed))
        return 1
    print("\nOK: every step finished")
    return 0


if __name__ == "__main__":
    sys.exit(main())
