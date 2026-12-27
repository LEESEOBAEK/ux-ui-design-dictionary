#!/usr/bin/env python3
"""Check that every built job page keeps the per-file contract: offline, within 3 MiB, valid script, live links."""

from __future__ import annotations

import argparse
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs

try:
    from build_home_page import OUTPUT_HTML_REL as HOME_HTML_REL, WEB_DIR_REL as HOME_WEB_REL
    from build_job_list import NCS_DATA_REL, OUTPUT_HTML_REL as JOBS_HTML_REL
    from build_job_pages import job_page_paths
    from validate_dictionary_html import (
        FORBIDDEN_TRANSITION_ALL_RE, FORBIDDEN_VH_RE, MAX_HTML_BYTES, STYLE_BLOCK_RE,
        check_external_dependencies, check_inline_js_syntax, extract_inline_js_blocks,
    )
except ImportError:  # pragma: no cover
    from scripts.build_home_page import OUTPUT_HTML_REL as HOME_HTML_REL, WEB_DIR_REL as HOME_WEB_REL
    from scripts.build_job_list import NCS_DATA_REL, OUTPUT_HTML_REL as JOBS_HTML_REL
    from scripts.build_job_pages import job_page_paths
    from scripts.validate_dictionary_html import (
        FORBIDDEN_TRANSITION_ALL_RE, FORBIDDEN_VH_RE, MAX_HTML_BYTES, STYLE_BLOCK_RE,
        check_external_dependencies, check_inline_js_syntax, extract_inline_js_blocks,
    )

KNOWN_DICTIONARIES = frozenset({"ux", "dev", "research", "test"})

# Attributes that make the page load or open something without a click. On <a>, href waits for one.
LOADING_ATTRIBUTES = ("src", "srcset", "poster", "data", "style", "href", "xlink:href")
EXTERNAL_URL_RE = re.compile(r"(?:^|[\s\"'(,=]|https?:)//", re.IGNORECASE)
NETWORK_CALL_RE = re.compile(r"\b(?:fetch\s*\(|XMLHttpRequest\b|sendBeacon\b|WebSocket\b|EventSource\b|import\s*\(|new\s+Image\b)")


class _PageLinks(HTMLParser):
    """Collects what the page loads by itself, where it links to, and the ids it offers."""

    def __init__(self) -> None:
        super().__init__()
        self.loads: list[str] = []
        self.links: list[str] = []
        self.ids: set[str] = set()

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "meta" and dict(attrs).get("http-equiv", "").lower() == "refresh":
            self.loads.append(dict(attrs).get("content") or "")
        for name, value in attrs:
            if name == "href" and tag == "a":
                self.links.append(value or "")
            elif name in LOADING_ATTRIBUTES:
                self.loads.append(value or "")
            elif name == "id":
                self.ids.add(value or "")


def _resolve_target(page: Path, target: str, repo_root: Path | None) -> Path | None:
    candidate = page.parent / target
    if candidate.is_file():
        return candidate
    if repo_root is not None and target == "ux-ui-design-dictionary.html":
        fallback = repo_root / "docs" / "references" / target
        if fallback.is_file():
            return fallback
    return None


def _page_ids(path: Path, cache: dict[Path, set[str]]) -> set[str]:
    if path not in cache:
        parsed = _PageLinks()
        parsed.feed(path.read_text(encoding="utf-8"))
        cache[path] = parsed.ids
    return cache[path]


def _ncs_codes(repo_root: Path | None, cache: dict[Path, set[str]]) -> set[str]:
    if repo_root is None:
        return set()
    ncs_path = repo_root / NCS_DATA_REL
    if ncs_path not in cache:
        if ncs_path.is_file():
            data = json.loads(ncs_path.read_text(encoding="utf-8"))
            cache[ncs_path] = {j["code"] for j in data.get("jobs", [])}
        else:
            cache[ncs_path] = set()
    return cache[ncs_path]


def check_job_page(
    page: Path,
    label: str,
    repo_root: Path | None = None,
    id_cache: dict[Path, set[str]] | None = None,
) -> list[str]:
    if not page.exists():
        return [f"[{label}] Job page is not built"]
    html_text = page.read_text(encoding="utf-8")
    errors = check_external_dependencies(html_text, label) + check_inline_js_syntax(html_text, label)

    found = _PageLinks()
    found.feed(html_text)
    cache = id_cache if id_cache is not None else {}
    cache[page] = found.ids

    for url in found.loads:
        if EXTERNAL_URL_RE.search(url):
            errors.append(f"[{label}] Forbidden external resource loaded: {url}")
    for link in found.links:
        if link.startswith("https://"):
            continue
        target, _, fragment = link.partition("#")
        if target:
            resolved = _resolve_target(page, target, repo_root)
            if resolved is None:
                errors.append(f"[{label}] Link to a page that does not exist: {link}")
                continue
            if fragment:
                if target == "ux-ui-design-dictionary.html":
                    params = parse_qs(fragment)
                    dict_ids = params.get("dictionary", [])
                    if dict_ids and dict_ids[0] not in KNOWN_DICTIONARIES:
                        errors.append(f"[{label}] Link to an unknown dictionary: {link}")
                elif target == "jobs.html" and fragment.startswith("job="):
                    code = fragment[4:]
                    codes = _ncs_codes(repo_root, cache)
                    if codes and code not in codes:
                        errors.append(f"[{label}] Link to an unknown job code: {link}")
                elif fragment not in _page_ids(resolved, cache):
                    errors.append(f"[{label}] Link to a place that does not exist in {target}: {link}")
        elif fragment not in found.ids:
            errors.append(f"[{label}] Link to a place that does not exist: {link}")

    for script in extract_inline_js_blocks(html_text):
        call = NETWORK_CALL_RE.search(script)
        if call:
            errors.append(f"[{label}] Forbidden network call in script: {call.group(0)}")
    css = "\n".join(STYLE_BLOCK_RE.findall(html_text))
    for rule, name in ((FORBIDDEN_VH_RE, "vh/dvh unit"), (FORBIDDEN_TRANSITION_ALL_RE, "transition: all")):
        if rule.search(css):
            errors.append(f"[{label}] Forbidden CSS: {name}")

    size = len(html_text.encode("utf-8"))
    if size > MAX_HTML_BYTES:
        errors.append(f"[{label}] HTML size {size:,} bytes exceeds the {MAX_HTML_BYTES:,} byte (3 MiB) budget")
    return errors


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Contract validator for the built job pages.")
    parser.add_argument(
        "--repo-root", type=Path, default=Path(__file__).resolve().parent.parent, help="Repository root directory."
    )
    repo_root = parser.parse_args(argv).repo_root.resolve()
    pages = [page for _, page in job_page_paths(repo_root)]
    if (repo_root / NCS_DATA_REL).is_file():
        pages.append(repo_root / JOBS_HTML_REL)
    if (repo_root / HOME_WEB_REL).is_dir() and (repo_root / NCS_DATA_REL).is_file():
        pages.append(repo_root / HOME_HTML_REL)
    id_cache: dict[Path, set[str]] = {}
    errors = [
        error
        for page in pages
        for error in check_job_page(page, page.relative_to(repo_root).as_posix(), repo_root, id_cache)
    ]
    for error in errors:
        print(f"ERROR: {error}", file=sys.stderr)
    if errors:
        return 1
    print(f"OK: {len(pages)} job page(s) keep the contract")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
