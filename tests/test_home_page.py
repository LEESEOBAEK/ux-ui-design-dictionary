"""Home page, old link redirects, and cross-page linking, tested through built HTML."""

import re
import shutil
import subprocess
import sys
import tempfile
import textwrap
import unittest
import zipfile
from pathlib import Path

from tests.test_job_pages import SAMPLE_EVIDENCE, SAMPLE_JOB, UNWRITTEN_STEP

REPO_ROOT = Path(__file__).resolve().parent.parent
BUILD_HOME_SCRIPT = REPO_ROOT / "scripts" / "build_home_page.py"
VALIDATE_SCRIPT = REPO_ROOT / "scripts" / "validate_job_pages.py"
SITE_DIR = REPO_ROOT / "_site"
HOME_HTML = SITE_DIR / "index.html"
DICT_SITE_HTML = SITE_DIR / "ux-ui-design-dictionary.html"

REDIRECT_NODE_TEST = textwrap.dedent(
    r"""
    const assert = require("node:assert/strict");
    const fs = require("node:fs");
    const vm = require("node:vm");

    const html = fs.readFileSync(process.argv[1], "utf8");
    const scripts = [...html.matchAll(/<script>\s*([\s\S]*?)\s*<\/script>/g)].map(m => m[1]);
    assert(scripts.length >= 2, "Expected redirect script and home search script");
    const redirectScript = scripts[0];

    function runRedirect(hash) {
      let replacedWith = null;
      let assigned = false;
      const location = {
        hash,
        replace(url) { replacedWith = url; },
        assign() { assigned = true; },
      };
      vm.runInNewContext(redirectScript, { window: { location }, URLSearchParams });
      assert.equal(assigned, false, "Must use location.replace so Back does not bounce");
      return replacedWith;
    }

    assert.equal(
      runRedirect("#dictionary=dev&card=rollback"),
      "ux-ui-design-dictionary.html#dictionary=dev&card=rollback"
    );
    assert.equal(
      runRedirect("#dictionary=ux"),
      "ux-ui-design-dictionary.html#dictionary=ux"
    );
    assert.equal(
      runRedirect("#card=affordance"),
      "ux-ui-design-dictionary.html#card=affordance"
    );
    assert.equal(runRedirect("#dictionaries"), null);
    assert.equal(runRedirect(""), null);

    // Home quick search test
    const indexMatch = html.match(/<script[^>]*id="home-jobs-index"[^>]*>([\s\S]*?)<\/script>/);
    assert(indexMatch, "Missing #home-jobs-index");
    const searchScript = scripts[1];
    const listeners = {};
    const input = { value: "", addEventListener(t, fn) { (listeners[t] ||= []).push(fn); } };
    const results = { hidden: true, innerHTML: "" };
    const indexEl = { textContent: indexMatch[1] };
    const document = {
      documentElement: { setAttribute() {} },
      getElementById(id) { return id === "home-jobs-index" ? indexEl : null; },
      querySelector(sel) {
        if (sel === "[data-home-search]") return input;
        if (sel === "[data-home-results]") return results;
        return null;
      },
    };
    const window = { localStorage: { getItem() { return null; } } };
    vm.runInNewContext(searchScript, { window, document, JSON, String });

    input.value = "게임";
    listeners.input.forEach(fn => fn());
    assert.equal(results.hidden, false);
    assert.match(results.innerHTML, /href="game\.html"/);
    assert.match(results.innerHTML, /순서 준비됨/);

    input.value = "개발";
    listeners.input.forEach(fn => fn());
    assert.match(results.innerHTML, /ux-ui-design-dictionary\.html#dictionary=dev/);
    assert.match(results.innerHTML, /용어만 있음/);

    input.value = "없는직무xyz999";
    listeners.input.forEach(fn => fn());
    assert.match(results.innerHTML, /찾지 못했습니다/);
    assert.match(results.innerHTML, /href="jobs\.html"/);

    console.log("NODE_HOME_OK");
    """
)


class HomePageAndLinksTest(unittest.TestCase):
    def test_built_home_page_and_four_page_cross_links(self) -> None:
        home_text = HOME_HTML.read_text(encoding="utf-8")
        self.assertIn("AI와 일하는 순서 사전", home_text)
        for href in (
            'href="game.html"',
            'href="game.html#step-1"',
            'href="jobs.html"',
            'href="ux-ui-design-dictionary.html#dictionary=dev"',
            'href="ux-ui-design-dictionary.html#dictionary=ux"',
            'href="ux-ui-design-dictionary.html#dictionary=test"',
            'href="ux-ui-design-dictionary.html#dictionary=research"',
        ):
            self.assertIn(href, home_text)
        self.assertLessEqual(len(home_text.encode("utf-8")), 3 * 1024 * 1024)

        # All four page types exist in _site/ and link back to index.html for file:// folder navigation
        self.assertTrue(DICT_SITE_HTML.is_file(), "_site/ux-ui-design-dictionary.html should be copied for offline folder use")
        dict_text = DICT_SITE_HTML.read_text(encoding="utf-8")
        self.assertIn('href="index.html"', dict_text)
        self.assertIn('href="index.html"', (SITE_DIR / "jobs.html").read_text(encoding="utf-8"))
        self.assertIn('href="index.html"', (SITE_DIR / "game.html").read_text(encoding="utf-8"))

        # Offline zip archive contains all four HTML pages in one folder
        zip_path = SITE_DIR / "ai-work-order-dictionary-offline.zip"
        self.assertTrue(zip_path.is_file(), "Offline zip archive should be built in _site/")
        self.assertIn('href="ai-work-order-dictionary-offline.zip"', home_text)
        with zipfile.ZipFile(zip_path) as archive:
            names = set(archive.namelist())
            for expected in (
                "ai-work-order-dictionary/index.html",
                "ai-work-order-dictionary/jobs.html",
                "ai-work-order-dictionary/game.html",
                "ai-work-order-dictionary/ux-ui-design-dictionary.html",
            ):
                self.assertIn(expected, names)

    def test_old_links_redirect_with_replace_and_home_search_works(self) -> None:
        result = subprocess.run(
            ["node", "-e", REDIRECT_NODE_TEST, str(HOME_HTML)],
            capture_output=True, text=True, encoding="utf-8", errors="replace",
        )
        self.assertEqual(result.returncode, 0, result.stderr + result.stdout)
        self.assertIn("NODE_HOME_OK", result.stdout)

    def test_incomplete_game_is_not_shown_as_ready_on_home_page(self) -> None:
        incomplete_game = (
            SAMPLE_JOB.replace("- NCS: 13010101 한식조리", "- NCS: 08030205 게임콘텐츠제작")
            .replace("- 안전 확인: 식품위생법 조리 기준 확인 | 2026-12-26\n", "")
            + UNWRITTEN_STEP
        )
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "data").mkdir(parents=True)
            shutil.copy2(REPO_ROOT / "data" / "ncs-jobs.json", root / "data" / "ncs-jobs.json")
            for rel in ("web/home", "web/ux-ui-dictionary/styles"):
                shutil.copytree(REPO_ROOT / rel, root / rel)
            jobs_dir = root / "docs" / "jobs"
            jobs_dir.mkdir(parents=True)
            (jobs_dir / "game.md").write_text(incomplete_game, encoding="utf-8")
            (jobs_dir / "game-evidence.csv").write_text(SAMPLE_EVIDENCE, encoding="utf-8")

            res = subprocess.run(
                [sys.executable, "-X", "utf8", str(BUILD_HOME_SCRIPT), "--repo-root", str(root)],
                capture_output=True, text=True, encoding="utf-8", errors="replace",
            )
            self.assertEqual(res.returncode, 0, res.stderr)
            built = (root / "_site" / "index.html").read_text(encoding="utf-8")
            card = re.search(r'<article[^>]*data-featured-job="08030205"[\s\S]*?</article>', built)
            self.assertIsNotNone(card)
            self.assertIn('data-featured-status>준비 중<', card.group(0))
            self.assertNotIn("순서 준비됨", card.group(0))

    def test_validator_rejects_broken_cross_file_step_fragment(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "data").mkdir(parents=True)
            shutil.copy2(REPO_ROOT / "data" / "ncs-jobs.json", root / "data" / "ncs-jobs.json")
            for rel in ("web/home", "web/job-list", "web/job-page", "web/ux-ui-dictionary/styles"):
                shutil.copytree(REPO_ROOT / rel, root / rel)
            jobs_dir = root / "docs" / "jobs"
            jobs_dir.mkdir(parents=True)
            game_ready = (
                SAMPLE_JOB.replace("- NCS: 13010101 한식조리", "- NCS: 08030205 게임콘텐츠제작")
                .replace("- 안전 확인: 식품위생법 조리 기준 확인 | 2026-12-26\n", "")
            )
            (jobs_dir / "game.md").write_text(game_ready, encoding="utf-8")
            (jobs_dir / "game-evidence.csv").write_text(SAMPLE_EVIDENCE, encoding="utf-8")
            site_dir = root / "_site"
            site_dir.mkdir(parents=True)
            (site_dir / "ux-ui-design-dictionary.html").write_text("<!doctype html><html><body></body></html>", encoding="utf-8")

            for script in ("scripts/build_job_pages.py", "scripts/build_job_list.py", "scripts/build_home_page.py"):
                r = subprocess.run(
                    [sys.executable, "-X", "utf8", str(REPO_ROOT / script), "--repo-root", str(root)],
                    capture_output=True, text=True, encoding="utf-8", errors="replace",
                )
                self.assertEqual(r.returncode, 0, r.stderr)

            # Corrupt home link to point to a non-existent step fragment
            home = site_dir / "index.html"
            home.write_text(home.read_text(encoding="utf-8").replace("game.html#step-1", "game.html#step-99"), encoding="utf-8")
            val = subprocess.run(
                [sys.executable, "-X", "utf8", str(VALIDATE_SCRIPT), "--repo-root", str(root)],
                capture_output=True, text=True, encoding="utf-8", errors="replace",
            )
            self.assertNotEqual(val.returncode, 0)
            self.assertIn("game.html#step-99", val.stderr)


if __name__ == "__main__":
    unittest.main()
