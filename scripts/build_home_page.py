#!/usr/bin/env python3
"""Build the site's home page (_site/index.html) and copy the dictionary app into _site/ for offline folder use."""

from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
import zipfile
from html import escape
from pathlib import Path

try:
    from build_dictionary_html import DEFAULT_OUTPUT_HTML_REL, compact_css, compact_js
    from build_job_list import compute_job_catalog
    from build_job_pages import JOBS_DIR_REL, TOKENS_CSS_REL
    from job_source import Job, JobSourceError, load_job
except ImportError:  # pragma: no cover
    from scripts.build_dictionary_html import DEFAULT_OUTPUT_HTML_REL, compact_css, compact_js
    from scripts.build_job_list import compute_job_catalog
    from scripts.build_job_pages import JOBS_DIR_REL, TOKENS_CSS_REL
    from scripts.job_source import Job, JobSourceError, load_job

WEB_DIR_REL = Path("web/home")
OUTPUT_HTML_REL = Path("_site/index.html")
SITE_DICT_REL = Path("_site/ux-ui-design-dictionary.html")
OFFLINE_ZIP_NAME = "ai-work-order-dictionary-offline.zip"
OFFLINE_ZIP_REL = Path("_site") / OFFLINE_ZIP_NAME
OFFLINE_FOLDER = "ai-work-order-dictionary"
GAME_CODE = "08030205"
PLACEHOLDER_RE = re.compile(r"\{\{(\w+)\}\}")


def _featured_card(job: dict) -> str:
    display = job["shortName"] or job["ncsName"]
    status = job["status"]
    if status == "순서 준비됨" and job.get("page"):
        tag = '<span class="tag tag-ready" data-featured-status>순서 준비됨</span>'
        desc = "기획하기부터 확인하고 내보내기·운영까지 모든 단계가 근거와 함께 채워져 있습니다."
        actions = (
            f'<div class="actions">'
            f'<a class="button button-primary" href="{escape(job["page"])}">{escape(display)} 작업 순서 시작하기</a>'
            f'<a class="button" href="{escape(job["page"])}#step-1">1번 단계부터 바로 보기</a>'
            f"</div>"
        )
    else:
        tag = '<span class="tag tag-wait" data-featured-status>준비 중</span>'
        desc = "모든 단계가 채워지고 필요한 확인이 끝나면 작업 순서가 열립니다."
        links = [f'<a class="button" href="jobs.html#job={escape(job["code"])}">직무 정보 보기</a>']
        if job.get("page"):
            links.append(f'<a class="button" href="{escape(job["page"])}">작성 중인 초안 보기</a>')
        actions = f'<div class="actions">{"".join(links)}</div>'
    return (
        f'<article class="featured-card" data-featured-job="{escape(job["code"])}">'
        f'<div class="card-head"><strong>{escape(display)}</strong>{tag}</div>'
        f'<p class="muted">NCS {escape(job["code"])} {escape(job["ncsName"])}</p>'
        f"<p>{escape(desc)}</p>"
        f"{actions}"
        "</article>"
    )


def _render_featured(catalog: dict) -> str:
    by_code = {j["code"]: j for j in catalog["jobs"]}
    featured: list[dict] = []
    if GAME_CODE in by_code:
        featured.append(by_code[GAME_CODE])
    for job in catalog["jobs"]:
        if job["status"] == "순서 준비됨" and job["code"] != GAME_CODE:
            featured.append(job)
    return "".join(_featured_card(job) for job in featured)


def _load_game_job(repo_root: Path) -> Job | None:
    game_md = repo_root / JOBS_DIR_REL / "game.md"
    if not game_md.is_file():
        return None
    return load_job(game_md)


def _render_sidebar_steps(game_job: Job | None) -> str:
    if game_job is None:
        return '<ul class="snb-list"><li><a class="snb-link" href="jobs.html"><span>전체 직무 보기</span></a></li></ul>'
    items = "".join(
        f'<li><a class="snb-link" href="game.html#step-{step.number}">'
        f'<span class="snb-step-num">{step.number}</span>'
        f'<span class="snb-step-label">{escape(step.title)}</span></a></li>'
        for step in game_job.steps
    )
    return f'<ul class="snb-list">{items}</ul>'


def _render_hud_steps(game_job: Job | None) -> str:
    if game_job is None:
        return ""
    items = "".join(
        f'<li><a class="hud-step-link" href="game.html#step-{step.number}">'
        f'<span>{step.number}단계</span><strong>{escape(step.title)}</strong></a></li>'
        for step in game_job.steps
    )
    return f'<ol class="hud-steps" aria-label="게임 제작 단계">{items}</ol>'


def render_home_page(catalog: dict, repo_root: Path) -> str:
    web_dir = repo_root / WEB_DIR_REL
    styles = (repo_root / TOKENS_CSS_REL, web_dir / "home.css")
    game_job = _load_game_job(repo_root)
    counts = catalog["counts"]
    summary = (
        f"전체 {len(catalog['jobs']):,}개 · "
        f"순서 준비됨 {counts['순서 준비됨']} · "
        f"용어만 있음 {counts['용어만 있음']} · "
        f"준비 중 {counts['준비 중']:,}"
    )
    compact_index = [
        {
            "code": j["code"],
            "ncsName": j["ncsName"],
            "shortName": j["shortName"],
            "status": j["status"],
            **({"page": j["page"]} if "page" in j else {}),
            **({"dictId": j["dictionary"]["id"]} if "dictionary" in j else {}),
        }
        for j in catalog["jobs"]
    ]
    index_json = json.dumps(compact_index, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    values = {
        "STYLES": "\n".join(compact_css(path.read_text(encoding="utf-8")) for path in styles),
        "SIDEBAR_STEPS_HTML": _render_sidebar_steps(game_job),
        "HUD_STEPS_HTML": _render_hud_steps(game_job),
        "FEATURED_HTML": _render_featured(catalog),
        "STATUS_SUMMARY": escape(summary),
        "INDEX_JSON": index_json,
        "SCRIPT": compact_js((web_dir / "home.js").read_text(encoding="utf-8")),
    }
    template = (web_dir / "template.html").read_text(encoding="utf-8")
    return PLACEHOLDER_RE.sub(lambda match: values[match.group(1)], template)


def _build_offline_zip(repo_root: Path) -> Path:
    """Pack every built HTML page in _site/ into one offline folder archive."""
    site_dir = repo_root / "_site"
    zip_path = repo_root / OFFLINE_ZIP_REL
    html_files = sorted(site_dir.glob("*.html"))
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for html_file in html_files:
            archive.write(html_file, arcname=f"{OFFLINE_FOLDER}/{html_file.name}")
    return zip_path


def build_home_page(repo_root: Path) -> tuple[Path, dict]:
    catalog = compute_job_catalog(repo_root)
    output_path = repo_root / OUTPUT_HTML_REL
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(render_home_page(catalog, repo_root), encoding="utf-8", newline="\n")

    dict_src = repo_root / DEFAULT_OUTPUT_HTML_REL
    if dict_src.is_file():
        shutil.copy2(dict_src, repo_root / SITE_DICT_REL)
    _build_offline_zip(repo_root)
    return output_path, catalog


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Build the self-contained home page (_site/index.html).")
    parser.add_argument(
        "--repo-root", type=Path, default=Path(__file__).resolve().parent.parent, help="Repository root directory."
    )
    repo_root = parser.parse_args(argv).repo_root.resolve()
    try:
        output_path, catalog = build_home_page(repo_root)
    except JobSourceError as exc:
        for message in exc.errors:
            print(f"ERROR: {message}", file=sys.stderr)
        return 1
    size = output_path.stat().st_size
    print(f"OK: Built {output_path.relative_to(repo_root).as_posix()} (bytes={size:,})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
