"""Job pages, observed only through the build command and the HTML it writes."""

import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from html.parser import HTMLParser
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
BUILD_SCRIPT = REPO_ROOT / "scripts" / "build_job_pages.py"
VALIDATE_SCRIPT = REPO_ROOT / "scripts" / "validate_job_pages.py"
GAME_HTML = REPO_ROOT / "_site" / "game.html"

EIGHT_PARTS = (
    "할 일과 지금 하는 까닭",
    "시작 전에 있어야 할 것",
    "AI에게 시키는 말",
    "사람이 확인하고 정할 것",
    "끝나면 남는 것",
    "넘어가는 기준과 돌아가는 때",
    "용어와 도구별 이름",
    "막히는 곳",
)
VOID_TAGS = {"meta", "link", "br", "input", "img", "hr"}


class Element:
    def __init__(self, tag: str, attrs: dict[str, str | None]) -> None:
        self.tag, self.attrs, self.children = tag, attrs, []

    def text(self) -> str:
        parts = [child if isinstance(child, str) else child.text() for child in self.children]
        return re.sub(r"\s+", " ", "".join(parts)).strip()

    def find_all(self, attr: str, value: str | None = None) -> list["Element"]:
        found = []
        for child in self.children:
            if isinstance(child, Element):
                if attr in child.attrs and value in (None, child.attrs[attr]):
                    found.append(child)
                found.extend(child.find_all(attr, value))
        return found


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.root = Element("root", {})
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs) -> None:
        element = Element(tag, dict(attrs))
        self.stack[-1].children.append(element)
        if tag not in VOID_TAGS:
            self.stack.append(element)

    def handle_endtag(self, tag) -> None:
        if tag not in VOID_TAGS:
            assert self.stack[-1].tag == tag, f"unbalanced </{tag}>, open: {self.stack[-1].tag}"
            self.stack.pop()

    def handle_data(self, data) -> None:
        self.stack[-1].children.append(data)


def parse_page(html_text: str) -> Element:
    parser = PageParser()
    parser.feed(html_text)
    return parser.root


def run_script(script: Path, repo_root: Path) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [sys.executable, "-X", "utf8", str(script), "--repo-root", str(repo_root)],
        capture_output=True, text=True, encoding="utf-8", errors="replace",
    )


SAMPLE_JOB = """# 요리

- 제목: 요리하는 순서
- NCS: 13010101 한식조리
- 소개: 1번부터 합니다.
- 순서 안내: 이 사이트의 제안입니다. [사이트 제안]
- 도구: 냄비, 오븐
- 해 본 기록: 없음

## 1. 재료 고르기

### 요약
무엇을 살지 정하기

### 할 일과 지금 하는 까닭
재료를 먼저 정합니다. [근거: 재료]

### 시작 전에 있어야 할 것
- 장바구니 [사이트 제안]

### AI에게 시키는 말
```
재료를 알려 줘.
```

[사이트 제안]

### 사람이 확인하고 정할 것
- 신선한지 봅니다 [사이트 제안]

### 끝나면 남는 것
- 재료 [사이트 제안]

### 넘어가는 기준과 돌아가는 때
- 넘어가기: 재료가 다 있다 [사이트 제안]

### 용어와 도구별 이름

#### 끓이기
- 냄비: 끓이기
- 오븐: 없음

[근거: 재료]

### 막히는 곳
- 처음: 파는 곳을 찾습니다 [사이트 제안]
- 익숙함: 철을 봅니다 [사이트 제안]

### 차례
- 두 책이 모두 재료부터 고릅니다. [근거: 재료]
"""
SAMPLE_EVIDENCE = """단계,용어,주장,출처,주소,원문문장,버전,확인한날,판정
1,재료,재료부터 고른다,첫 책,https://a.example/1,choose first,1판,2026-12-26,확인됨
1,재료,재료부터 산다,둘째 책,https://b.example/2,buy first,1판,2026-12-26,확인됨
"""
UNWRITTEN_STEP = """
## 2. 끓이기

### 요약
끓이기

### 끝나면 남는 것
- 국 [사이트 제안]

### 차례
- 재료 다음에 끓입니다. [근거: 1번 재료]
"""


SAMPLE_WALKTHROUGH = """
### 해 보기
- 도구: 냄비

#### 물 끓이기
물을 붓습니다.

- 확인: 김이 납니다. [근거: 재료]
- 더 보기: 넘친다면 | 불을 줄입니다. [확인 못 함]

[사이트 제안]
"""


def write_sample_repo(root: Path, job: str = SAMPLE_JOB, evidence: str = SAMPLE_EVIDENCE) -> Path:
    """A repo holding one made-up job, so the rules are seen working on something other than the game."""
    jobs_dir = root / "docs" / "jobs"
    jobs_dir.mkdir(parents=True)
    (jobs_dir / "cooking.md").write_text(job, encoding="utf-8")
    (jobs_dir / "cooking-evidence.csv").write_text(evidence, encoding="utf-8")
    for rel in ("web/job-page", "web/ux-ui-dictionary/styles"):
        shutil.copytree(REPO_ROOT / rel, root / rel)
    return root / "_site" / "cooking.html"


class TestGamePage(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.page = parse_page(GAME_HTML.read_text(encoding="utf-8"))
        cls.steps = cls.page.find_all("data-step")

    def test_whole_order_is_visible_and_links_to_every_step(self) -> None:
        self.assertEqual(
            [link.find_all("data-step-title")[0].text() for link in self.page.find_all("data-step-link")],
            ["1. 기획하기", "2. 임시 맵 만들기", "3. 움직임과 충돌", "4. 규칙 만들기", "5. 적과 전투",
             "6. 화면 UI", "7. 그림과 소리 입히기", "8. 확인하고 내보내기", "9. 운영하고 고치기"],
        )
        self.assertEqual(
            [link.attrs["href"] for link in self.page.find_all("data-step-link")],
            ["#" + step.attrs["id"] for step in self.steps],
        )

    def test_step_three_shows_all_eight_parts_in_the_order_of_the_work(self) -> None:
        step = self.steps[2]
        parts = [part.attrs["data-part"] for part in step.find_all("data-part")]
        for name in EIGHT_PARTS:
            self.assertIn(name, parts)
        self.assertLess(parts.index("사람이 확인하고 정할 것"), parts.index("넘어가는 기준과 돌아가는 때"))

    def test_step_three_names_five_tools_the_walkthrough_and_its_sources(self) -> None:
        step = self.steps[2]
        names = step.find_all("data-part", "용어와 도구별 이름")[0].text()
        for word in ("언리얼", "유니티", "고도", "쯔꾸르 MZ", "웹게임", "오버랩", "트리거", "에어리어", "확인 못 함"):
            self.assertIn(word, names)
        walkthrough = step.find_all("data-part", "해 보기")[0].text()
        self.assertIn("언리얼 5.8", walkthrough)
        self.assertIn("OnComponentBeginOverlap", walkthrough)
        self.assertIn("두 물체가 서로 「블록」이어야 막힌다", walkthrough)
        self.assertIn("확인한 날 2026-12-26", walkthrough)

    def test_steps_that_are_not_written_yet_say_so(self) -> None:
        self.assertFalse(self.steps[2].find_all("data-unwritten"))
        for step, link in zip(self.steps, self.page.find_all("data-step-link")):
            answered = {part.attrs["data-part"] for part in step.find_all("data-part")} >= set(EIGHT_PARTS)
            self.assertEqual(bool(step.find_all("data-unwritten")), not answered, link.text())
            self.assertEqual("요약만 있음" in link.text(), not answered, link.text())

    def test_page_says_it_is_not_ready_and_nobody_has_tried_it(self) -> None:
        status = self.page.find_all("data-job-status")[0].text()
        self.assertIn("준비 중", status)
        self.assertNotIn("순서 준비됨", status)
        self.assertRegex(status, r"9단계 가운데 \d단계")
        self.assertIn("자료로 확인함, 직접 해 본 기록 없음", status)


class TestJobSourceRules(unittest.TestCase):
    def build(self, job: str = SAMPLE_JOB, evidence: str = SAMPLE_EVIDENCE) -> tuple[str, str]:
        """Return (page html or "", build errors)."""
        with tempfile.TemporaryDirectory() as tmp:
            page = write_sample_repo(Path(tmp), job, evidence)
            result = run_script(BUILD_SCRIPT, Path(tmp))
            self.assertEqual(result.returncode == 0, page.exists(), result.stderr)
            return page.read_text(encoding="utf-8") if page.exists() else "", result.stderr

    def test_changing_the_source_changes_the_page(self) -> None:
        page, _ = self.build(SAMPLE_JOB.replace("장바구니", "큰 <바구니>"))
        needs = parse_page(page).find_all("data-part", "시작 전에 있어야 할 것")[0].text()
        self.assertIn("큰 <바구니>", needs)
        self.assertIn("사이트 제안", needs)

    def test_a_job_is_ready_only_when_every_step_is_written(self) -> None:
        for job, status in ((SAMPLE_JOB, "순서 준비됨"), (SAMPLE_JOB + UNWRITTEN_STEP, "준비 중")):
            page, errors = self.build(job)
            self.assertEqual(errors, "")
            shown = parse_page(page).find_all("data-job-status")[0].text()
            self.assertTrue(shown.startswith(status), shown)
            self.assertIn("직접 해 본 기록 없음", shown)

    def test_a_recorded_try_replaces_the_no_record_notice(self) -> None:
        page, _ = self.build(SAMPLE_JOB.replace("해 본 기록: 없음", "해 본 기록: 2027-01-02 처음인 사람 1명"))
        shown = parse_page(page).find_all("data-job-status")[0].text()
        self.assertIn("직접 해 본 기록: 2027-01-02 처음인 사람 1명", shown)
        self.assertNotIn("기록 없음", shown)

    def test_marks_of_a_single_line_are_shown_wherever_the_line_is(self) -> None:
        page, errors = self.build(
            SAMPLE_JOB.replace("- 오븐: 없음\n", "- 오븐: 굽기 [확인 못 함]\n").replace(
                "[근거: 재료]\n\n### 막히는 곳", "[근거: 재료]\n[사이트 제안]\n\n### 막히는 곳"
            )
            + SAMPLE_WALKTHROUGH
            + UNWRITTEN_STEP
        )
        self.assertEqual(errors, "")
        step = parse_page(page).find_all("data-step", "1")[0]
        names = step.find_all("data-part", "용어와 도구별 이름")[0].text()
        self.assertIn("굽기 확인 못 함", names)
        self.assertIn("끓이기 사이트 제안", names)
        self.assertIn("재료부터 고른다", names)
        walkthrough = step.find_all("data-part", "해 보기")[0].text()
        self.assertIn("재료부터 고른다", walkthrough)
        self.assertIn("불을 줄입니다. 확인 못 함", walkthrough)

    def test_broken_sources_fail_and_name_the_job_and_step(self) -> None:
        step = "요리 1번 「재료 고르기」"
        cases = {
            "part missing": (SAMPLE_JOB.replace("### 시작 전에 있어야 할 것\n- 장바구니 [사이트 제안]\n", ""),
                             SAMPLE_EVIDENCE, (step, "시작 전에 있어야 할 것")),
            "no mark": (SAMPLE_JOB.replace("신선한지 봅니다 [사이트 제안]", "신선한지 봅니다"),
                        SAMPLE_EVIDENCE, (step, "사이트 제안", "신선한지 봅니다")),
            "unmarked prompt": (SAMPLE_JOB.replace("```\n\n[사이트 제안]", "```"),
                                SAMPLE_EVIDENCE, (step, "AI에게 시키는 말")),
            "unknown evidence": (SAMPLE_JOB.replace("정합니다. [근거: 재료]", "정합니다. [근거: 양념]"),
                                 SAMPLE_EVIDENCE, (step, "양념")),
            "tool without a name": (SAMPLE_JOB.replace("- 오븐: 없음\n", ""), SAMPLE_EVIDENCE, (step, "오븐")),
            "unknown heading": (SAMPLE_JOB.replace("### 요약", "### 줄거리"), SAMPLE_EVIDENCE, (step, "줄거리")),
            "order from one publisher": (SAMPLE_JOB, SAMPLE_EVIDENCE.replace("b.example", "a.example"),
                                         (step, "차례", "2개 이상")),
            "empty evidence cell": (SAMPLE_JOB, SAMPLE_EVIDENCE.replace("buy first", ""), ("요리 1번 「재료」", "빈칸")),
            "misspelled gate line": (SAMPLE_JOB.replace("- 넘어가기: 재료가 다 있다", "- 넘어가기: 다 있다 [사이트 제안]\n- 참고: 냉장고"),
                                     SAMPLE_EVIDENCE, (step, "참고")),
            "name for an undeclared tool": (SAMPLE_JOB.replace("- 오븐: 없음", "- 오븐: 없음\n- 화로: 굽기"),
                                            SAMPLE_EVIDENCE, (step, "화로")),
            "misspelled walkthrough line": (SAMPLE_JOB + SAMPLE_WALKTHROUGH.replace("- 더 보기:", "- 주의:"),
                                            SAMPLE_EVIDENCE, (step, "주의")),
            "question without an answer": (SAMPLE_JOB + SAMPLE_WALKTHROUGH.replace(" | 불을 줄입니다.", ""),
                                           SAMPLE_EVIDENCE, (step, "넘친다면")),
            "text where a list belongs": (SAMPLE_JOB.replace("- 장바구니", "장바구니"), SAMPLE_EVIDENCE, (step, "장바구니")),
            "mark in the middle of a line": (SAMPLE_JOB.replace("- 신선한지 봅니다", "- 신선한지 [근거: 없는 말] 봅니다"),
                                             SAMPLE_EVIDENCE, (step, "신선한지")),
            "going back to a later step": (
                SAMPLE_JOB.replace("다 있다 [사이트 제안]", "다 있다 [사이트 제안]\n- 돌아가기: 3 | 짜다 [사이트 제안]"),
                SAMPLE_EVIDENCE, (step, "돌아가기")),
        }
        for name, (job, evidence, expected) in cases.items():
            with self.subTest(name):
                self.assertNotEqual((job, evidence), (SAMPLE_JOB, SAMPLE_EVIDENCE))
                page, errors = self.build(job, evidence)
                self.assertEqual(page, "")
                for text in expected:
                    self.assertIn(text, errors)


class TestJobPageContract(unittest.TestCase):
    def validate(self, change=lambda html: html) -> subprocess.CompletedProcess[str]:
        with tempfile.TemporaryDirectory() as tmp:
            page = write_sample_repo(Path(tmp))
            built = run_script(BUILD_SCRIPT, Path(tmp))
            self.assertEqual(built.returncode, 0, built.stderr)
            html = change(page.read_text(encoding="utf-8"))
            page.unlink()
            if html:
                page.write_text(html, encoding="utf-8")
            return run_script(VALIDATE_SCRIPT, Path(tmp))

    def test_a_built_page_passes(self) -> None:
        result = self.validate()
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_a_page_that_breaks_the_contract_fails(self) -> None:
        def add(markup: str):
            return lambda html: html.replace("</main>", markup + "</main>")

        cases = {
            "page not built": (lambda html: "", "not built"),
            "outside script": (add('<script src="https://cdn.example/a.js"></script>'), "external"),
            "outside image": (add('<img alt="" src="https://cdn.example/a.png">'), "external"),
            "outside image in a drawing": (add('<svg><image href="https://cdn.example/a.png"/></svg>'), "external"),
            "outside image in a style": (add('<p style="background:url(https://cdn.example/a.png)">x</p>'), "external"),
            "sending the reader away": (add('<meta http-equiv="refresh" content="0;url=https://x.example">'), "external"),
            "image made by script": (add('<script>new Image().src = "https://x.example"</script>'), "network"),
            "request from script": (add('<script>fetch("https://api.example")</script>'), "network"),
            "broken script": (add("<script>function (</script>"), "syntax"),
            "too large": (add("<p>" + "a" * 3_145_728 + "</p>"), "3 MiB"),
            "link to no step": (add('<a href="#step-9">9</a>'), "#step-9"),
            "link to no file": (add('<a href="nowhere.html">x</a>'), "nowhere.html"),
        }
        for name, (change, expected) in cases.items():
            with self.subTest(name):
                result = self.validate(change)
                self.assertEqual(result.returncode, 1, result.stdout)
                self.assertIn(expected, result.stderr)
                self.assertIn("_site/cooking.html", result.stderr)


BROWSER = r"""
const fs = require("node:fs"), vm = require("node:vm"), assert = require("node:assert/strict");
const html = fs.readFileSync(process.argv[1], "utf8");
const tags = [], open = [];
class Element {
  constructor(tag, attrs) { this.tag = tag; this.attrs = attrs; this.children = []; this.listeners = {}; this.own = ""; this.scrolls = 0;
    this.dataset = {}; for (const k in attrs) if (k.startsWith("data-")) this.dataset[k.slice(5).replace(/-(.)/g, (_, c) => c.toUpperCase())] = attrs[k]; }
  get hidden() { return "hidden" in this.attrs; }
  set hidden(on) { if (on) this.attrs.hidden = ""; else delete this.attrs.hidden; }
  get id() { return this.attrs.id; }
  get textContent() { return this.own + this.children.map((c) => c.textContent).join(""); }
  set textContent(text) { this.children = []; this.own = text; }
  getAttribute(name) { return this.attrs[name] ?? null; }
  setAttribute(name, value) { this.attrs[name] = String(value); }
  removeAttribute(name) { delete this.attrs[name]; }
  matches(selector) { const m = /^\[([\w-]+)(?:="(.*)")?\]$/.exec(selector); assert(m, selector);
    return m[1] in this.attrs && (m[2] === undefined || this.attrs[m[1]] === m[2]); }
  closest(selector) { for (let e = this; e; e = e.parent) if (e.matches(selector)) return e; return null; }
  get descendants() { return this.children.flatMap((c) => [c, ...c.descendants]); }
  querySelectorAll(selector) { return this.descendants.filter((e) => e.matches(selector)); }
  querySelector(selector) { return this.querySelectorAll(selector)[0] ?? null; }
  addEventListener(type, fn) { (this.listeners[type] ??= []).push(fn); }
  focus() { for (let e = this; e; e = e.parent) assert(!e.hidden, "focus on a hidden element"); document.activeElement = this; }
  scrollIntoView() { this.scrolls += 1; }
}
const document = new Element("document", {}); document.documentElement = new Element("html", {});
document.getElementById = (id) => document.descendants.find((e) => e.id === id) ?? null;
let node = document; const body = html.slice(html.indexOf("<main"), html.indexOf("</main>") + 7);
const plain = (t) => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
for (const [, close, tag, attrs, text] of body.matchAll(/<(\/?)([a-z0-9]+)([^>]*)>([^<]*)/g)) {
  if (close) node = node.parent;
  else { const e = new Element(tag, {}); const found = {};
    for (const [, k, v] of attrs.matchAll(/([\w-]+)(?:="([^"]*)")?/g)) found[k] = plain(v ?? "");
    const el = new Element(tag, found); el.parent = node; node.children.push(el); if (tag !== "br") node = el; }
  if (text) { const t = new Element("#text", {}); t.own = plain(text); t.parent = node; node.children.push(t); }
}
const stored = {}, copied = [], windowListeners = {};
const location = { hash: process.argv[2] ?? "" };
const window = { document, location, addEventListener: (type, fn) => (windowListeners[type] ??= []).push(fn),
  localStorage: { getItem: (k) => { if (process.argv[3] === "blocked") throw new Error("blocked"); return process.argv[3] ?? null; } },
  navigator: { clipboard: { writeText: async (t) => { copied.push(t); } } } };
window.window = window;
vm.runInNewContext([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("\n"), window);
const visit = (hash) => { location.hash = hash; for (const fn of windowListeners.hashchange ?? []) fn(); };
const click = async (el) => { for (let e = el; e; e = e.parent) for (const fn of e.listeners.click ?? []) await fn({ target: el }); };
const openSteps = () => document.querySelectorAll("[data-step]").filter((s) => !s.hidden).map((s) => s.dataset.step);
const current = () => document.querySelectorAll('[aria-current="step"]').map((a) => a.dataset.stepLink);
const step = (n) => document.querySelector(`[data-step="${n}"]`);
"""


class TestGamePageInUse(unittest.TestCase):
    """Runs the built page's own script against the elements of the built page."""

    def use(self, code: str, *args: str) -> None:
        program = BROWSER + "(async () => {" + code + "})().catch((e) => { console.error(e); process.exit(1); });"
        result = subprocess.run(
            ["node", "-e", program, str(GAME_HTML), *args],
            capture_output=True, text=True, encoding="utf-8", errors="replace",
        )
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_first_visit_opens_step_one_without_moving_focus(self) -> None:
        self.use("""
assert.deepEqual(openSteps(), ["1"]); assert.deepEqual(current(), ["1"]);
assert.equal(document.activeElement, undefined);
""")

    def test_each_step_has_an_address_and_back_returns(self) -> None:
        self.use("""
assert.deepEqual(openSteps(), ["3"]);
visit("#step-4"); assert.deepEqual(openSteps(), ["4"]); assert.deepEqual(current(), ["4"]);
assert.equal(document.activeElement, step(4).querySelector("[data-step-heading]"));
assert.equal(document.activeElement.scrolls, 1);
visit("#step-3"); assert.deepEqual(openSteps(), ["3"]);
visit(""); assert.deepEqual(openSteps(), ["1"]);
""", "#step-3")

    def test_an_address_that_is_not_a_step_keeps_the_open_step(self) -> None:
        self.use("""
visit("#main-content"); assert.deepEqual(openSteps(), ["3"]);
visit("#step-99"); assert.deepEqual(openSteps(), ["3"]);
""", "#step-3")

    def test_choosing_a_way_shows_one_of_the_two(self) -> None:
        self.use("""
const ways = () => step(3).querySelectorAll("[data-way-panel]").filter((p) => !p.hidden).map((p) => p.dataset.wayPanel);
const button = (way) => step(3).querySelector(`[data-way="${way}"]`);
assert.equal(step(3).querySelector("[data-way-choice]").hidden, false);
assert.deepEqual(ways(), ["ai"]);
await click(button("self")); assert.deepEqual(ways(), ["self"]);
assert.equal(button("self").getAttribute("aria-pressed"), "true"); assert.equal(button("ai").getAttribute("aria-pressed"), "false");
""", "#step-3")

    def test_copying_a_request_names_the_blanks_to_fill(self) -> None:
        self.use(r"""
const copy = (id) => document.querySelector(`[data-copy="${id}"]`), said = (id) => document.getElementById(id + "-status").textContent;
const [prompt] = step(3).querySelector('[data-way-panel="ai"]').querySelectorAll("[data-copy]");
await click(prompt); assert.match(copied[0], /^언리얼 엔진 5\.8에서/); assert.match(copied[0], /"도착"이 나온다/);
assert.equal(said(prompt.dataset.copy), "복사했습니다.");
await click(copy("stuck-3-1-1")); assert.match(said("stuck-3-1-1"), /빈칸 4곳.*\[벽 이름\]/);
window.navigator.clipboard.writeText = async () => { throw new Error("denied"); };
let selected; window.getSelection = () => ({ selectAllChildren: (e) => { selected = e; } });
await click(copy("stuck-3-2-1")); assert.equal(selected.id, "stuck-3-2-1"); assert.match(said("stuck-3-2-1"), /Ctrl\+C/);
""", "#step-3")

    def test_stuck_and_whole_order_buttons_take_the_reader_there(self) -> None:
        self.use("""
await click(step(3).querySelector("[data-go-stuck]"));
assert.equal(document.activeElement, step(3).querySelector("[data-stuck-heading]"));
await click(step(3).querySelector("[data-go-order]"));
assert.equal(document.activeElement.dataset.stepLink, "3");
""", "#step-3")

    def test_theme_follows_the_dictionary_app_and_survives_blocked_storage(self) -> None:
        self.use('assert.equal(document.documentElement.getAttribute("data-theme"), "dark");', "", '"dark"')
        for stored in ('"system"', "{broken", "blocked"):
            with self.subTest(stored):
                self.use('assert.equal(document.documentElement.getAttribute("data-theme"), null); assert.deepEqual(openSteps(), ["1"]);', "", stored)


if __name__ == "__main__":
    unittest.main()
