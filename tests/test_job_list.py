"""All-jobs list page, observed through the build command and the built _site/jobs.html."""

import json
import re
import shutil
import subprocess
import sys
import tempfile
import textwrap
import unittest
from pathlib import Path

from tests.test_job_pages import SAMPLE_EVIDENCE, SAMPLE_JOB

REPO_ROOT = Path(__file__).resolve().parent.parent
BUILD_LIST_SCRIPT = REPO_ROOT / "scripts" / "build_job_list.py"
JOBS_HTML = REPO_ROOT / "_site" / "jobs.html"

DATA_BLOCK_RE = re.compile(
    r'<script[^>]*id="ncs-jobs-data"[^>]*>(.*?)</script>', re.DOTALL
)
INLINE_SCRIPT_RE = re.compile(r"<script>\s*(.*?)\s*</script>", re.DOTALL)


def _extract_payload(html_text: str) -> dict:
    match = DATA_BLOCK_RE.search(html_text)
    assert match is not None, "Missing #ncs-jobs-data JSON payload in built jobs.html"
    return json.loads(match.group(1))


def _run_list_build(repo_root: Path) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [sys.executable, "-X", "utf8", str(BUILD_LIST_SCRIPT), "--repo-root", str(repo_root)],
        capture_output=True, text=True, encoding="utf-8", errors="replace",
    )


def _write_fake_list_repo(root: Path, jobs: dict[str, tuple[str, str]]) -> Path:
    (root / "data").mkdir(parents=True)
    shutil.copy2(REPO_ROOT / "data" / "ncs-jobs.json", root / "data" / "ncs-jobs.json")
    for rel in ("web/job-list", "web/ux-ui-dictionary/styles"):
        shutil.copytree(REPO_ROOT / rel, root / rel)
    jobs_dir = root / "docs" / "jobs"
    jobs_dir.mkdir(parents=True)
    for stem, (md_text, csv_text) in jobs.items():
        (jobs_dir / f"{stem}.md").write_text(md_text, encoding="utf-8")
        (jobs_dir / f"{stem}-evidence.csv").write_text(csv_text, encoding="utf-8")
    return root / "_site" / "jobs.html"


NODE_HARNESS = textwrap.dedent(
    r"""
    const assert = require("node:assert/strict");
    const fs = require("node:fs");
    const vm = require("node:vm");

    const html = fs.readFileSync(process.argv[1], "utf8");
    const dataMatch = html.match(/<script[^>]*id="ncs-jobs-data"[^>]*>([\s\S]*?)<\/script>/);
    const scriptMatch = html.match(/<script>\s*([\s\S]*?)\s*<\/script>/);
    assert(dataMatch && scriptMatch, "Built jobs.html must have JSON payload and inline script");

    function makeEl(tag, attrs = {}) {
      const el = {
        tagName: tag.toUpperCase(),
        attributes: { ...attrs },
        dataset: {},
        hidden: "hidden" in attrs,
        disabled: "disabled" in attrs,
        value: "",
        textContent: "",
        _innerHTML: "",
        listeners: {},
        focused: false,
        setAttribute(k, v) {
          this.attributes[k] = String(v);
          if (k.startsWith("data-")) {
            const camel = k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
            this.dataset[camel] = String(v);
          }
        },
        getAttribute(k) { return k in this.attributes ? this.attributes[k] : null; },
        addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); },
        dispatch(type, event = {}) {
          (this.listeners[type] || []).forEach(fn => fn(event));
        },
        focus() { this.focused = true; },
        querySelector(sel) {
          if (sel === "[data-detail-heading]") return { focus() { el.headingFocused = true; } };
          return null;
        },
      };
      Object.defineProperty(el, "innerHTML", {
        get() { return this._innerHTML; },
        set(v) { this._innerHTML = String(v); },
      });
      for (const [k, v] of Object.entries(attrs)) {
        el.setAttribute(k, v);
      }
      return el;
    }

    const elements = {
      "[data-search-input]": makeEl("input"),
      "[data-clear-search]": makeEl("button", { hidden: "" }),
      "[data-taxonomy-row]": makeEl("div"),
      "[data-filter-big]": makeEl("select"),
      "[data-filter-mid]": makeEl("select", { disabled: "" }),
      "[data-filter-small]": makeEl("select", { disabled: "" }),
      "[data-reset-filters]": makeEl("button", { hidden: "" }),
      "[data-research-banner]": makeEl("section", { hidden: "" }),
      "[data-workspace]": makeEl("div"),
      "[data-result-count]": makeEl("p"),
      "[data-empty-state]": makeEl("div", { hidden: "" }),
      "[data-empty-message]": makeEl("p"),
      "[data-reset-all]": makeEl("button"),
      "[data-job-list]": makeEl("ul"),
      "[data-list-more]": makeEl("div", { hidden: "" }),
      "[data-load-more]": makeEl("button"),
      "[data-job-detail]": makeEl("section"),
      "[data-detail-empty]": makeEl("div"),
      "[data-detail-content]": makeEl("div", { hidden: "" }),
      "[data-quick-links]": makeEl("div"),
    };
    const tabs = ["research", "it", "content", "design", "all"].map(t =>
      makeEl("button", { "data-tab": t, "aria-pressed": t === "all" ? "true" : "false" })
    );
    const dataNode = makeEl("script", { id: "ncs-jobs-data" });
    dataNode.textContent = dataMatch[1];

    const docListeners = {};
    const winListeners = {};
    const location = { hash: "" };
    const document = {
      documentElement: makeEl("html"),
      getElementById(id) { return id === "ncs-jobs-data" ? dataNode : null; },
      querySelector(sel) { return elements[sel] || null; },
      querySelectorAll(sel) { return sel === "[data-tab]" ? tabs : []; },
      addEventListener(type, fn) { (docListeners[type] ||= []).push(fn); },
    };
    const window = {
      location,
      localStorage: { getItem() { return null; }, setItem() {} },
      addEventListener(type, fn) { (winListeners[type] ||= []).push(fn); },
    };

    vm.runInNewContext(scriptMatch[1], { window, document, JSON, String, Object, Boolean });

    // 1. Initial load: all 1,096 jobs
    assert.equal(elements["[data-result-count]"].textContent, "전체 직무 1096개");
    assert.equal(elements["[data-empty-state]"].hidden, true);
    assert.equal(elements["[data-list-more]"].hidden, false);

    // 2. Search by short name (게임)
    const search = elements["[data-search-input]"];
    search.value = "게임";
    search.dispatch("input");
    assert.match(elements["[data-job-list]"].innerHTML, /#job=08030205/);
    assert.match(elements["[data-job-list]"].innerHTML, /순서 준비됨/);

    // 3. Search by NCS name (응용SW엔지니어링)
    search.value = "응용SW엔지니어링";
    search.dispatch("input");
    assert.match(elements["[data-job-list]"].innerHTML, /#job=20010202/);
    assert.match(elements["[data-job-list]"].innerHTML, /용어만 있음/);

    // 4. Search by task (능력단위 이름)
    const payload = JSON.parse(dataMatch[1]);
    const sampleWithTask = payload.jobs.find(j => j.tasks.length > 0 && j.code === "01010101");
    search.value = sampleWithTask.tasks[0];
    search.dispatch("input");
    assert.match(elements["[data-job-list]"].innerHTML, /#job=01010101/);

    // 5. Empty search result shows guidance
    search.value = "존재하지않는직무xyz999";
    search.dispatch("input");
    assert.equal(elements["[data-empty-state]"].hidden, false);
    assert.match(elements["[data-empty-message]"].textContent, /찾지 못했습니다/);

    // Clear search
    elements["[data-clear-search]"].dispatch("click");
    assert.equal(search.value, "");
    assert.equal(elements["[data-empty-state]"].hidden, true);

    // 6. Group tabs: 리서치 공용, 정보기술(53), 콘텐츠 제작(29), 디자인(12), 전체(1096)
    tabs[0].dispatch("click"); // research
    assert.equal(elements["[data-research-banner]"].hidden, false);
    assert.equal(elements["[data-workspace]"].hidden, true);

    tabs[1].dispatch("click"); // it
    assert.equal(elements["[data-research-banner]"].hidden, true);
    assert.equal(elements["[data-result-count]"].textContent, "찾은 직무 53개");

    tabs[2].dispatch("click"); // content
    assert.equal(elements["[data-result-count]"].textContent, "찾은 직무 29개");

    tabs[3].dispatch("click"); // design
    assert.equal(elements["[data-result-count]"].textContent, "찾은 직무 12개");

    tabs[4].dispatch("click"); // all
    assert.equal(elements["[data-result-count]"].textContent, "전체 직무 1096개");

    // 7. Cascading 대·중·소분류 filters
    const big = elements["[data-filter-big]"];
    const mid = elements["[data-filter-mid]"];
    const small = elements["[data-filter-small]"];
    big.value = "01";
    big.dispatch("change");
    assert.equal(mid.disabled, false);
    assert.equal(elements["[data-result-count]"].textContent, "찾은 직무 5개");
    mid.value = "0101";
    mid.dispatch("change");
    assert.equal(small.disabled, false);
    small.value = "010101";
    small.dispatch("change");
    assert.equal(elements["[data-result-count]"].textContent, "찾은 직무 3개");
    elements["[data-reset-filters]"].dispatch("click");
    assert.equal(elements["[data-result-count]"].textContent, "전체 직무 1096개");

    // 8. Hash navigation to 순서 준비됨 (게임), 용어만 있음 (개발), 준비 중 with empty description (38개 중 하나)
    function openHash(hash) {
      location.hash = hash;
      (winListeners["hashchange"] || []).forEach(fn => fn());
    }
    openHash("#job=08030205");
    assert.equal(elements["[data-detail-content]"].hidden, false);
    assert.match(elements["[data-detail-content]"].innerHTML, /href="game\.html"/);
    assert.match(elements["[data-detail-content]"].innerHTML, /작업 순서 열기/);

    openHash("#job=20010202");
    assert.match(elements["[data-detail-content]"].innerHTML, /ux-ui-design-dictionary\.html#dictionary=developer/);
    assert.match(elements["[data-detail-content]"].innerHTML, /용어만 있음/);

    const emptyDescJob = payload.jobs.find(j => !j.description);
    openHash("#job=" + emptyDescJob.code);
    assert.match(elements["[data-detail-content]"].innerHTML, /data-no-description/);
    assert.match(elements["[data-detail-content]"].innerHTML, /설명이 없습니다/);
    assert.match(elements["[data-detail-content]"].innerHTML, /작업 순서가 아닙니다/);

    console.log("NODE_JOB_LIST_OK");
    """
)


class BuiltJobListTest(unittest.TestCase):
    def test_built_job_list_contains_all_1096_jobs_and_computed_statuses(self) -> None:
        html_text = JOBS_HTML.read_text(encoding="utf-8")
        payload = _extract_payload(html_text)
        jobs = payload["jobs"]
        self.assertEqual(len(jobs), 1096)
        self.assertEqual(len({j["code"] for j in jobs}), 1096)

        by_code = {j["code"]: j for j in jobs}
        # Computed statuses: game is ready, dev/ux/test are 용어만 있음
        self.assertEqual(by_code["08030205"]["status"], "순서 준비됨")
        self.assertEqual(by_code["08030205"]["page"], "game.html")
        for code, dict_id in (("20010202", "developer"), ("20010207", "ux"), ("20010403", "test")):
            self.assertEqual(by_code[code]["status"], "용어만 있음")
            self.assertEqual(by_code[code]["dictionary"]["id"], dict_id)

        # Counts for gates and empty descriptions
        self.assertEqual(sum(1 for j in jobs if j["gate"] == "expert"), 102)
        self.assertEqual(sum(1 for j in jobs if j["gate"] == "safety"), 269)
        self.assertEqual(sum(1 for j in jobs if not j["description"]), 38)

        # Public data sources (3건 + 받은 날)
        for token in ("15175388", "15175390", "15083321", "2026-12-26"):
            self.assertIn(token, html_text)

        # Size under 3 MiB
        self.assertLessEqual(len(html_text.encode("utf-8")), 3 * 1024 * 1024)

    def test_built_job_list_interactive_behavior_in_node(self) -> None:
        result = subprocess.run(
            ["node", "-e", NODE_HARNESS, str(JOBS_HTML)],
            capture_output=True, text=True, encoding="utf-8", errors="replace",
        )
        self.assertEqual(result.returncode, 0, result.stderr + result.stdout)
        self.assertIn("NODE_JOB_LIST_OK", result.stdout)

    def test_expert_102_and_safety_269_require_confirmation_in_fake_sources(self) -> None:
        base_without_safety = SAMPLE_JOB.replace("- 안전 확인: 식품위생법 조리 기준 확인 | 2026-12-26\n", "")

        # 1. Fake expert-gate job (06010101) & safety-gate job (19010101) WITHOUT confirmation -> 준비 중
        expert_unconfirmed = base_without_safety.replace("- NCS: 13010101 한식조리", "- NCS: 06010101 보건지원")
        safety_unconfirmed = base_without_safety.replace("- NCS: 13010101 한식조리", "- NCS: 19010101 발전설비설계")
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            out_path = _write_fake_list_repo(
                root,
                {
                    "health": (expert_unconfirmed, SAMPLE_EVIDENCE),
                    "power": (safety_unconfirmed, SAMPLE_EVIDENCE),
                },
            )
            res = _run_list_build(root)
            self.assertEqual(res.returncode, 0, res.stderr)
            by_code = {j["code"]: j for j in _extract_payload(out_path.read_text(encoding="utf-8"))["jobs"]}
            self.assertEqual(by_code["06010101"]["status"], "준비 중")
            self.assertEqual(by_code["19010101"]["status"], "준비 중")

            # 2. Add confirmation records -> both become 순서 준비됨
            expert_confirmed = expert_unconfirmed.replace(
                "- 해 본 기록: 없음", "- 해 본 기록: 없음\n- 전문가 확인: 김보건 전문의 | 2026-12-26"
            )
            safety_confirmed = safety_unconfirmed.replace(
                "- 해 본 기록: 없음", "- 해 본 기록: 없음\n- 안전 확인: KEC 전기설비규정 확인 | 2026-12-26"
            )
            (root / "docs" / "jobs" / "health.md").write_text(expert_confirmed, encoding="utf-8")
            (root / "docs" / "jobs" / "power.md").write_text(safety_confirmed, encoding="utf-8")
            res = _run_list_build(root)
            self.assertEqual(res.returncode, 0, res.stderr)
            by_code = {j["code"]: j for j in _extract_payload(out_path.read_text(encoding="utf-8"))["jobs"]}
            self.assertEqual(by_code["06010101"]["status"], "순서 준비됨")
            self.assertEqual(by_code["19010101"]["status"], "순서 준비됨")


if __name__ == "__main__":
    unittest.main()
