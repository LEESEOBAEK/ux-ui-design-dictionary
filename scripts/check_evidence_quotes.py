#!/usr/bin/env python3
"""Check that every quote in the job evidence tables really appears in its downloaded source.

The downloads are not in the repository, so this runs by hand on the machine that has them and is
not part of ``check.py``. The sources folder holds ``index.csv`` (``주소,파일``): the page address,
or the 출처 name for a source without an address, and the file it was saved to.

It finds words, not meaning: whether the quote supports the claim is a review question.
"""

from __future__ import annotations

import argparse
import csv
import html
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SOURCES_REL = Path(".scratch/job-dictionary/sources")
NO_ADDRESS = "없음"


def normalize(text: str) -> str:
    """Drop tags, entities, bold and code marks of downloaded markup, and whitespace, even in embedded JSON."""
    text = re.sub(r"\\u003e", ">", re.sub(r"\\u003c", "<", text, flags=re.IGNORECASE), flags=re.IGNORECASE)
    return re.sub(r"\s+|\*\*|``", "", html.unescape(re.sub(r"<[^<>]*>", "", text)))


def read_rows(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def check_table(rows: list[dict[str, str]], label: str, sources: Path, index: dict[str, str]) -> list[str]:
    errors: list[str] = []
    texts: dict[str, str] = {}
    for number, row in enumerate(rows, start=2):
        where = f"{label} {number}번째 줄 ({row['단계']}번 「{row['용어']}」, {row['출처']})"
        key = row["출처"] if row["주소"] == NO_ADDRESS else row["주소"]
        if key not in index or not (sources / index[key]).is_file():
            errors.append(f"{where}: 내려받은 원문이 없습니다. index.csv에 적을 이름: {key}")
            continue
        if key not in texts:
            texts[key] = normalize((sources / index[key]).read_text(encoding="utf-8", errors="replace"))
        quote = normalize(row["원문문장"])
        if not quote or quote not in texts[key]:
            errors.append(f"{where}: 원문에 없는 문장입니다: {row['원문문장']!r}")
    return errors


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Check the evidence quotes against the downloaded sources.")
    parser.add_argument("--repo-root", type=Path, default=REPO_ROOT, help="Repository root directory.")
    parser.add_argument(
        "--sources", type=Path, help=f"Folder with the downloads and index.csv (default: {DEFAULT_SOURCES_REL.as_posix()})."
    )
    args = parser.parse_args(argv)
    sources = args.sources or args.repo_root / DEFAULT_SOURCES_REL
    index_path = sources / "index.csv"
    if not index_path.is_file():
        print(f"ERROR: {index_path} 파일이 없습니다. 원문 폴더를 --sources로 알려 주세요.", file=sys.stderr)
        return 1
    index = {row["주소"]: row["파일"] for row in read_rows(index_path)}
    count = 0
    errors: list[str] = []
    for table in sorted((args.repo_root / "docs/jobs").glob("*-evidence.csv")):
        rows = read_rows(table)
        count += len(rows)
        errors.extend(check_table(rows, table.name, sources, index))
    for error in errors:
        print(f"ERROR: {error}", file=sys.stderr)
    if errors:
        return 1
    print(f"OK: {count} quotes found in their sources")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
