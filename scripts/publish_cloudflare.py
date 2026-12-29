#!/usr/bin/env python3
"""Put the files GitHub Pages serves for main on the Cloudflare site too, then compare both sites.

Run it after a pull request is merged. It waits for the Pages run of the newest commit on main,
downloads what that run built, uploads exactly those files and checks every file on both sites.
Needs a logged-in ``gh`` and ``wrangler`` (through ``npx``). ``--compare-only`` uploads nothing.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import shutil
import subprocess
import sys
import tarfile
import tempfile
import time
import urllib.parse
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
PROJECT = "ux-ui-design-dictionary"
SITES = ("https://leeseobaek.github.io/ux-ui-design-dictionary/", "https://ux-ui-design-dictionary.pages.dev/")
BUILT_HTML = "docs/references/ux-ui-design-dictionary.html"
TRIES, PAUSE = 10, 15  # seconds; a new upload takes a while to reach every server


def run(*command: str, cwd: Path = REPO_ROOT) -> bytes:
    program = shutil.which(command[0])
    if not program:
        raise SystemExit(f"ERROR: {command[0]}이(가) 없습니다")
    done = subprocess.run([program, *command[1:]], cwd=cwd, stdout=subprocess.PIPE)
    if done.returncode:
        raise SystemExit(f"ERROR: 실패한 명령: {' '.join(command)}")
    return done.stdout


def pages_run(commit: str) -> str:
    for _ in range(TRIES):
        found = json.loads(run("gh", "run", "list", "--workflow", "pages.yml", "--branch", "main", "--commit", commit,
                               "--limit", "1", "--json", "databaseId"))
        if found:
            return str(found[0]["databaseId"])
        time.sleep(PAUSE)
    raise SystemExit(f"ERROR: {commit[:7]}의 배포 실행을 찾지 못했습니다")


def differing_files(site: str, folder: Path) -> list[str]:
    wrong = []
    for path in filter(Path.is_file, folder.rglob("*")):
        name = path.relative_to(folder).as_posix()
        address = site + urllib.parse.quote(name.removesuffix("index.html"))
        request = urllib.request.Request(address, headers={"User-Agent": "Mozilla/5.0", "Cache-Control": "no-cache"})
        try:
            with urllib.request.urlopen(request, timeout=60) as answer:
                same = hashlib.sha256(answer.read()).digest() == hashlib.sha256(path.read_bytes()).digest()
        except OSError:
            same = False
        if not same:
            wrong.append(name)
    return wrong


def compare(site: str, folder: Path) -> bool:
    total = sum(path.is_file() for path in folder.rglob("*"))
    for attempt in range(TRIES):
        if attempt:
            time.sleep(PAUSE)
        wrong = differing_files(site, folder)
        if not wrong:
            break
    print(f"{site} {total - len(wrong)}/{total} 같음" + "".join(f"\n  다름: {name}" for name in wrong))
    return not wrong


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--compare-only", action="store_true", help="올리지 않고 두 사이트를 견주기만 한다")
    args = parser.parse_args(argv)

    run("git", "fetch", "-q", "origin", "main")
    commit = run("git", "rev-parse", "origin/main").decode().strip()
    print(run("git", "log", "-1", "--format=%h %s", commit).decode("utf-8").strip(), flush=True)
    number = pages_run(commit)
    run("gh", "run", "watch", number, "--exit-status")

    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as temporary:
        download, site = Path(temporary, "download"), Path(temporary, "site")
        run("gh", "run", "download", number, "-n", "github-pages", "-D", str(download))
        with tarfile.open(download / "artifact.tar") as archive:
            archive.extractall(site, filter="data")
        if (site / "index.html").read_bytes() != run("git", "show", f"{commit}:{BUILT_HTML}"):
            raise SystemExit("ERROR: 배포본의 index.html이 main의 파일과 다릅니다")
        if not args.compare_only:
            run("npx", "--yes", "wrangler", "pages", "deploy", str(site), "--project-name", PROJECT, "--branch", "main",
                "--commit-hash", commit, "--commit-message", f"main {commit[:7]}", "--commit-dirty=true", cwd=Path(temporary))
        results = [compare(address, site) for address in SITES]
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    sys.exit(main())
