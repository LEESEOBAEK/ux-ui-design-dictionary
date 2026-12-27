#!/usr/bin/env python3
"""Build the self-contained all-jobs list page: data/ncs-jobs.json + docs/jobs/*.md -> _site/jobs.html."""

from __future__ import annotations

import argparse
import json
import re
import sys
from html import escape
from pathlib import Path

try:
    from build_dictionary_html import compact_css, compact_js
    from build_job_pages import TOKENS_CSS_REL, job_page_paths
    from job_source import EXPERT_MID_CODES, SAFETY_MID_CODES, Job, JobSourceError, load_job
except ImportError:  # pragma: no cover
    from scripts.build_dictionary_html import compact_css, compact_js
    from scripts.build_job_pages import TOKENS_CSS_REL, job_page_paths
    from scripts.job_source import EXPERT_MID_CODES, SAFETY_MID_CODES, Job, JobSourceError, load_job

NCS_DATA_REL = Path("data/ncs-jobs.json")
WEB_DIR_REL = Path("web/job-list")
OUTPUT_HTML_REL = Path("_site/jobs.html")
PLACEHOLDER_RE = re.compile(r"\{\{(\w+)\}\}")


def _load_built_jobs(repo_root: Path) -> dict[str, Job]:
    """Load every job source under docs/jobs/ keyed by its 8-digit NCS code."""
    jobs_by_code: dict[str, Job] = {}
    errors: list[str] = []
    for source, _ in job_page_paths(repo_root):
        try:
            job = load_job(source)
        except JobSourceError as exc:
            errors.extend(exc.errors)
            continue
        if job.ncs_code:
            jobs_by_code[job.ncs_code] = job
    if errors:
        raise JobSourceError(errors)
    return jobs_by_code


def _expected_gate(code: str) -> str:
    mid = code[:4]
    if mid in EXPERT_MID_CODES:
        return "expert"
    if mid in SAFETY_MID_CODES:
        return "safety"
    return ""


def compute_job_catalog(repo_root: Path) -> dict:
    """Compute status for every NCS job from docs/jobs/ and linked dictionaries."""
    raw = json.loads((repo_root / NCS_DATA_REL).read_text(encoding="utf-8"))
    loaded_jobs = _load_built_jobs(repo_root)
    linked = raw.get("linked_dictionaries", {})

    computed_jobs = []
    counts = {"순서 준비됨": 0, "용어만 있음": 0, "준비 중": 0}
    for entry in raw["jobs"]:
        code = entry["code"]
        gate = _expected_gate(code)
        job = loaded_jobs.get(code)
        linked_dict = linked.get(code)

        if job is not None and job.status == "순서 준비됨":
            status = "순서 준비됨"
        elif linked_dict is not None:
            status = "용어만 있음"
        else:
            status = "준비 중"

        counts[status] += 1
        item = {
            "code": code,
            "ncsName": entry["ncs_name"],
            "shortName": entry.get("short_name", ""),
            "status": status,
            "description": entry.get("description", ""),
            "tasks": entry.get("tasks", []),
            "related": entry.get("related", []),
            "group": entry.get("group", ""),
            "gate": gate,
        }
        if job is not None:
            item["page"] = f"{job.name}.html"
        if linked_dict is not None:
            item["dictionary"] = {"id": linked_dict["id"], "label": linked_dict["label"]}
        computed_jobs.append(item)

    return {
        "sources": raw["sources"],
        "groups": raw["groups"],
        "taxonomy": raw["taxonomy"],
        "counts": counts,
        "jobs": computed_jobs,
    }


def _sources_html(sources: list[dict]) -> str:
    items = []
    for src in sources:
        items.append(
            f"<li>{escape(src['provider'])} · {escape(src['portal'])} {escape(src['id'])} "
            f"({escape(src['name'])}) · 받은 날 {escape(src['downloaded_on'])} · {escape(src['license'])}</li>"
        )
    return f"<ul>{''.join(items)}</ul>"


def render_job_list(catalog: dict, repo_root: Path) -> str:
    web_dir = repo_root / WEB_DIR_REL
    styles = (repo_root / TOKENS_CSS_REL, web_dir / "jobs.css")
    counts = catalog["counts"]
    summary = (
        f"전체 {len(catalog['jobs']):,}개 · "
        f"순서 준비됨 {counts['순서 준비됨']} · "
        f"용어만 있음 {counts['용어만 있음']} · "
        f"준비 중 {counts['준비 중']:,}"
    )
    payload = {
        "taxonomy": catalog["taxonomy"],
        "groups": catalog["groups"],
        "jobs": catalog["jobs"],
    }
    data_json = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    values = {
        "STYLES": "\n".join(compact_css(path.read_text(encoding="utf-8")) for path in styles),
        "STATUS_SUMMARY": escape(summary),
        "SOURCES_HTML": _sources_html(catalog["sources"]),
        "DATA_JSON": data_json,
        "SCRIPT": compact_js((web_dir / "jobs.js").read_text(encoding="utf-8")),
    }
    template = (web_dir / "template.html").read_text(encoding="utf-8")
    return PLACEHOLDER_RE.sub(lambda match: values[match.group(1)], template)


def build_job_list(repo_root: Path) -> tuple[Path, dict]:
    catalog = compute_job_catalog(repo_root)
    output_path = repo_root / OUTPUT_HTML_REL
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(render_job_list(catalog, repo_root), encoding="utf-8", newline="\n")
    return output_path, catalog


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Build the self-contained all-jobs list HTML page.")
    parser.add_argument(
        "--repo-root", type=Path, default=Path(__file__).resolve().parent.parent, help="Repository root directory."
    )
    repo_root = parser.parse_args(argv).repo_root.resolve()
    try:
        output_path, catalog = build_job_list(repo_root)
    except JobSourceError as exc:
        for message in exc.errors:
            print(f"ERROR: {message}", file=sys.stderr)
        return 1
    size = output_path.stat().st_size
    counts = catalog["counts"]
    print(
        f"OK: Built {output_path.relative_to(repo_root).as_posix()} "
        f"(jobs={len(catalog['jobs'])}, ready={counts['순서 준비됨']}, "
        f"terms={counts['용어만 있음']}, wait={counts['준비 중']}, bytes={size:,})"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
