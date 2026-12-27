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
        """What a reader without the script sees inside this element."""
        parts = [
            child if isinstance(child, str) else "" if "hidden" in child.attrs else child.text()
            for child in self.children
        ]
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
- 안전 확인: 식품위생법 조리 기준 확인 | 2026-12-26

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


SAMPLE_CONDITIONS = """
## 조건

### 먹는 사람
- 기본: 혼자
- 여럿이 함께: 여럿이 먹음 | 여럿이 함께 먹어요
- 잔치: 잔치 | 손님을 불러요

### 매운맛
- 기본: 안 매움
- 매움: 매움 | 맵게 만들어요
- 고정: 오븐 = 안 매움 | 오븐은 맵지 않은 것만 다룹니다
"""
SAMPLE_EFFECTS = """
### 내 상황 때문에 달라지는 것
- {먹는 사람!=혼자} 그릇을 더 준비합니다. [사이트 제안]
- {도구=냄비, 매운맛=매움} 고추를 고릅니다. [근거: 재료]
"""
CONDITIONED_JOB = SAMPLE_JOB.replace("\n## 1. 재료 고르기\n", SAMPLE_CONDITIONS + "\n## 1. 재료 고르기\n") + SAMPLE_EFFECTS


SAMPLE_QUESTIONS = """```

[사이트 제안]

#### 물은 언제 끓일까요?
- 답: 재료를 넣기 전에 | 물이 끓은 뒤에 재료를 넣는다.
- {도구=냄비} 용어: 끓는점 [근거: 재료]
- 답: 재료와 함께 | 찬물에 재료를 함께 넣는다.

[사이트 제안]

#### 이번에 뺄 것은 무엇인가요?
- 답: 간 맞추기 | 간은 맞추지 않는다.
- 답: 없음 | 빼는 것 없이 끝까지 한다.

[사이트 제안]
"""
QUESTIONED_JOB = SAMPLE_JOB.replace("```\n\n[사이트 제안]\n", SAMPLE_QUESTIONS)


def write_sample_repo(root: Path, job: str = SAMPLE_JOB, evidence: str = SAMPLE_EVIDENCE) -> Path:
    """A repo holding one made-up job, so the rules are seen working on something other than the game."""
    jobs_dir = root / "docs" / "jobs"
    jobs_dir.mkdir(parents=True)
    (jobs_dir / "cooking.md").write_text(job, encoding="utf-8")
    (jobs_dir / "cooking-evidence.csv").write_text(evidence, encoding="utf-8")
    for rel in ("web/job-page", "web/ux-ui-dictionary/styles"):
        shutil.copytree(REPO_ROOT / rel, root / rel)
    site_dir = root / "_site"
    site_dir.mkdir(parents=True, exist_ok=True)
    for sibling in ("index.html", "jobs.html", "ux-ui-design-dictionary.html"):
        (site_dir / sibling).write_text("<!doctype html><html><body></body></html>", encoding="utf-8")
    return site_dir / "cooking.html"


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

    def test_every_step_shows_all_eight_parts_in_the_order_of_the_work(self) -> None:
        for step in self.steps:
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

    def test_steps_five_and_six_say_that_sources_disagree_on_their_order(self) -> None:
        for step in self.steps[4:6]:
            self.assertRegex(step.text(), r"언리얼 공식 과정은.*고도 공식 과정은")

    def test_walkthroughs_say_an_ai_not_a_person_tried_them(self) -> None:
        for step in self.steps[3:8]:
            text = step.find_all("data-part", "해 보기")[0].text()
            self.assertIn("AI가 5.8에서", text)
            self.assertIn("사람이 마우스로 따라 해 본 기록은 아직 없습니다", text)

    def test_steps_that_are_not_written_yet_say_so(self) -> None:
        self.assertFalse(self.steps[2].find_all("data-unwritten"))
        for step, link in zip(self.steps, self.page.find_all("data-step-link")):
            answered = {part.attrs["data-part"] for part in step.find_all("data-part")} >= set(EIGHT_PARTS)
            self.assertEqual(bool(step.find_all("data-unwritten")), not answered, link.text())
            self.assertEqual("요약만 있음" in link.text(), not answered, link.text())

    def test_page_says_it_is_ready_and_nobody_has_tried_it(self) -> None:
        status = self.page.find_all("data-job-status")[0].text()
        self.assertIn("순서 준비됨", status)
        self.assertNotIn("준비 중", status)
        self.assertIn("자료로 확인함, 직접 해 본 기록 없음", status)

    def test_step_eight_balances_the_game_and_step_nine_tells_people(self) -> None:
        self.assertRegex(self.steps[7].text(), r"난이도를 낮춘 기록")
        self.assertRegex(self.steps[8].text(), r"알리는 일이 더 어려웠다")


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

    def test_conditional_content_is_built_and_only_the_default_is_shown(self) -> None:
        page, errors = self.build(CONDITIONED_JOB.replace(
            "- 재료 [사이트 제안]", "- {먹는 사람=혼자} 한 명 재료 [사이트 제안]\n- {먹는 사람!=혼자} 여러 명 재료 [사이트 제안]"
        ))
        self.assertEqual(errors, "")
        step = parse_page(page).find_all("data-step", "1")[0]
        lines = {line.text(): "hidden" in line.attrs for line in step.find_all("data-when")}
        self.assertFalse(lines["한 명 재료 사이트 제안"])
        self.assertTrue(lines["여러 명 재료 사이트 제안"])
        self.assertTrue(lines["그릇을 더 준비합니다. 사이트 제안"])

    def test_broken_conditions_fail_and_name_the_job_and_step(self) -> None:
        step = "요리 1번 「재료 고르기」"
        bowl = "- {먹는 사람!=혼자} 그릇을 더 준비합니다. [사이트 제안]"
        cases = {
            "unknown condition": ("{먹는 사람!=혼자}", "{먹는 이!=혼자}", (step, "먹는 이")),
            "unknown value": ("{먹는 사람!=혼자}", "{먹는 사람=셋}", (step, "셋")),
            "no value": ("{먹는 사람!=혼자}", "{먹는 사람}", (step, "먹는 사람")),
            "same condition twice": ("{먹는 사람!=혼자}", "{먹는 사람=잔치, 먹는 사람=여럿이 함께}", (step, "먹는 사람")),
            "bracket not closed": ("{먹는 사람!=혼자}", "{먹는 사람!=혼자", (step, "맨 앞")),
            "condition in the middle": (bowl, "- 그릇을 {먹는 사람!=혼자} 준비합니다. [사이트 제안]", (step, "맨 앞")),
            "condition in the middle of a request": ("재료를 알려 줘.", "재료를 {매운맛=매움} 알려 줘.", (step, "맨 앞")),
            "condition with nothing after it": (bowl, bowl + "\n- {먹는 사람=잔치} [사이트 제안]", (step, "먹는 사람=잔치")),
            "never possible": ("{도구=냄비, 매운맛=매움}", "{도구=오븐, 매운맛=매움}", (step, "도구=오븐, 매운맛=매움")),
            "nothing left for some choice": ("- 재료 [사이트 제안]", "- {먹는 사람!=잔치} 재료 [사이트 제안]",
                                             (step, "끝나면 남는 것", "먹는 사람=잔치")),
            "request empty for some choice": ("재료를 알려 줘.", "{매운맛=매움} 재료를 알려 줘.",
                                              (step, "AI에게 시키는 말", "매운맛=안 매움")),
            "effect without a condition": (bowl, "- 그릇을 더 준비합니다. [사이트 제안]", (step, "그릇을 더")),
            "effect of the default": ("{먹는 사람!=혼자}", "{먹는 사람=혼자}", (step, "기본값", "그릇을 더")),
            "effect without a mark": (bowl, bowl.replace(" [사이트 제안]", "") + "\n\n[사이트 제안]", (step, "그릇을 더")),
            "condition on one tool's name": ("- 냄비: 끓이기", "- {매운맛=매움} 냄비: 끓이기", (step, "용어와 도구별 이름")),
            "second changed name": (bowl, bowl + "\n\n### 바뀌는 이름\n- {매운맛=매움} 고추 고르기\n- {먹는 사람=잔치} 장보기",
                                    (step, "바뀌는 이름")),
            "changed name without a condition": (bowl, bowl + "\n\n### 바뀌는 이름\n- 고추 고르기", (step, "바뀌는 이름")),
            "condition in the job's own lines": ("- 소개: 1번부터", "- 소개: {매운맛=매움} 1번부터", ("요리", "소개")),
            "conditions after a step": (bowl, bowl + "\n\n## 조건\n### 양\n- 기본: 적음", ("요리", "조건")),
            "misspelled condition line": ("- 고정: 오븐", "- 고정 오븐", ("요리", "매운맛", "고정 오븐")),
            "condition without a default": ("- 기본: 안 매움\n", "", ("요리", "매운맛", "기본")),
            "condition with nothing to choose": ("- 매움: 매움 | 맵게 만들어요\n", "", ("요리", "매운맛")),
            "choice without a sentence": (" | 맵게 만들어요", "", ("요리", "매운맛", "매움")),
            "fixed for an unknown tool": ("고정: 오븐", "고정: 화로", ("요리", "매운맛", "화로")),
            "fixed to an unknown value": ("오븐 = 안 매움", "오븐 = 달콤", ("요리", "매운맛", "달콤")),
            "same condition declared twice": ("### 매운맛", "### 먹는 사람", ("요리", "먹는 사람")),
            "mark in a condition": ("맵게 만들어요", "맵게 만들어요 [근거: 재료]", ("요리", "매움", "[근거: 재료]")),
            "reserved character in a value": ("- 매움: 매움", "- 아주/매움: 매움", ("요리", "매운맛", "아주/매움")),
            "same value twice": ("- 매움: 매움 |", "- 안 매움: 매움 |", ("요리", "매운맛", "두 번")),
            "second default": ("- 매움: 매움 | 맵게 만들어요", "- 기본: 매움", ("요리", "매운맛", "맨 앞에 한 번만")),
            "second list of conditions": ("### 매운맛", "## 조건\n### 매운맛", ("요리", "한 번만")),
            "fixed twice": ("- 고정: 오븐 = 안 매움 |", "- 고정: 오븐 = 매움 | 가\n- 고정: 오븐 = 안 매움 |", ("요리", "매운맛", "고정")),
            "fixed without a reason": (" | 오븐은 맵지 않은 것만 다룹니다", "", ("요리", "매운맛", "고정")),
            "condition in a step's name": ("## 1. 재료 고르기", "## 1. {매운맛=매움} 재료 고르기", ("요리", "바뀌는 이름")),
            "entry without a title": ("#### 끓이기", "#### {매운맛=매움}", (step, "제목")),
            "empty conditional request line": ("재료를 알려 줘.", "재료를 알려 줘.\n{매운맛=매움}", (step, "매운맛=매움")),
            "request text in an ordinary part": ("재료를 먼저 정합니다.", "재료를 먼저 정합니다. [사이트 제안]\n```\n글\n```\n끝.",
                                                 (step, "할 일과", "```")),
            "marks for all effects": (bowl, bowl + "\n\n[확인 못 함]", (step, "내 상황 때문에", "줄마다")),
            "mark on a changed name": (bowl, bowl + "\n\n### 바뀌는 이름\n- {매운맛=매움} 고추 고르기 [사이트 제안]", (step, "바뀌는 이름")),
            "gate empty for some choice": ("- 넘어가기:", "- {매운맛=매움} 넘어가기:", (step, "넘어가기", "매운맛=안 매움")),
            "stuck empty for some choice": ("- 익숙함:", "- {매운맛=매움} 익숙함:", (step, "익숙함", "매운맛=안 매움")),
            "names empty for some choice": ("#### 끓이기", "#### {매운맛=매움} 끓이기", (step, "용어와 도구별 이름", "매운맛=안 매움")),
            "line its entry never shows": ("- 익숙함: 철을 봅니다 [사이트 제안]", """- 익숙함: 철을 봅니다 [사이트 제안]

#### {도구=냄비} 시키는 말
```
도와 줘.
{도구=오븐} 오븐이야.
```

[사이트 제안]""", (step, "시키는 말", "도구=오븐")),
            "stuck request empty for some choice": ("- 익숙함: 철을 봅니다 [사이트 제안]", """- 익숙함: 철을 봅니다 [사이트 제안]

#### 시키는 말
```
{매운맛=매움} 도와 줘.
```

[사이트 제안]""", (step, "막히는 곳", "매운맛=안 매움")),
            "text outside a condition": ("## 조건\n", "## 조건\n고르세요\n", ("요리", "고르세요")),
        }
        for name, (old, new, expected) in cases.items():
            with self.subTest(name):
                self.assertIn(old, CONDITIONED_JOB)
                page, errors = self.build(CONDITIONED_JOB.replace(old, new))
                self.assertEqual(page, "")
                for text in expected:
                    self.assertIn(text, errors)
                self.assertNotIn("Traceback", errors)

    def test_broken_walkthrough_conditions_fail(self) -> None:
        step = "요리 1번 「재료 고르기」"
        cases = {
            "condition on the note": ("- 도구: 냄비\n", "- 도구: 냄비\n- {매운맛=매움} 안내: 맵습니다\n", "안내"),
            "condition on an entry": ("#### 물 끓이기", "#### {매운맛=매움} 물 끓이기", "물 끓이기"),
            "check missing for some choice": ("- 확인:", "- {매운맛=매움} 확인:", "매운맛=안 매움"),
            "line the walkthrough never shows": ("- 도구: 냄비\n\n#### 물 끓이기\n", "- {도구=냄비} 도구: 냄비\n\n#### 물 끓이기\n{도구=오븐} 데웁니다.\n", "도구=오븐"),
            "request text": ("물을 붓습니다.", "```\n물을 부어 줘.\n```", "```"),
        }
        for name, (old, new, expected) in cases.items():
            with self.subTest(name):
                self.assertIn(old, SAMPLE_WALKTHROUGH)
                page, errors = self.build(CONDITIONED_JOB + SAMPLE_WALKTHROUGH.replace(old, new))
                self.assertEqual(page, "")
                self.assertIn(step, errors)
                self.assertIn(expected, errors)

    def test_questions_to_settle_show_their_answers_terms_and_evidence(self) -> None:
        page, errors = self.build(QUESTIONED_JOB)
        self.assertEqual(errors, "")
        questions = parse_page(page).find_all("data-question")
        self.assertEqual(len(questions), 2)
        for word in ("물은 언제 끓일까요?", "재료를 넣기 전에", "(끓는점)", "재료부터 고른다", "사이트 제안"):
            self.assertIn(word, questions[0].text())
        self.assertNotIn("(", questions[1].text())
        request = parse_page(page).find_all("id", "prompt-1-1")[0].text()
        self.assertIn("물은 언제 끓일까요? 아직 못 정했어", request)
        self.assertNotIn("물이 끓은 뒤에", request)

    def test_broken_questions_fail_and_name_the_job_and_step(self) -> None:
        step = "요리 1번 「재료 고르기」"
        second = QUESTIONED_JOB[QUESTIONED_JOB.index("#### 이번에"):QUESTIONED_JOB.index("### 사람이 확인하고")]
        cases = {
            "only one question": (QUESTIONED_JOB.replace(second, ""), "2~4개"),
            "too many questions": (QUESTIONED_JOB.replace(second, second + second * 3), "2~4개"),
            "too few for one tool": (QUESTIONED_JOB.replace("#### 이번에", "#### {도구=냄비} 이번에"), "도구=오븐"),
            "only one answer": (QUESTIONED_JOB.replace("- 답: 없음 | 빼는 것 없이 끝까지 한다.\n", ""), "'- 답:"),
            "answer without what to say": (QUESTIONED_JOB.replace("없음 | 빼는 것 없이 끝까지 한다.", "없음"), "'짧은 답 | AI에게 할 말'"),
            "same answer twice": (QUESTIONED_JOB.replace("- 답: 없음 |", "- 답: 간 맞추기 |"), "두 번"),
            "answer for one situation": (QUESTIONED_JOB.replace("- 답: 없음 |", "- {도구=냄비} 답: 없음 |"), "조건을 쓰지 않습니다"),
            "term without evidence": (QUESTIONED_JOB.replace("끓는점 [근거: 재료]", "끓는점"), "용어에는 근거"),
            "suggested term": (QUESTIONED_JOB.replace("끓는점 [근거: 재료]", "끓는점 [사이트 제안]"), "용어에는 근거"),
            "term before any answer": (QUESTIONED_JOB.replace("- 답: 간 맞추기", "- 용어: 간 [근거: 재료]\n- 답: 간 맞추기"), "답 아래"),
            "unknown line": (QUESTIONED_JOB.replace("- 답: 없음 |", "- 대답: 없음 |"), "대답"),
            "request inside a question": (QUESTIONED_JOB.replace("- 답: 없음 |", "```\n글\n```\n- 답: 없음 |"), "첫 물음 앞"),
        }
        for name, (job, expected) in cases.items():
            with self.subTest(name):
                self.assertNotEqual(job, QUESTIONED_JOB)
                page, errors = self.build(job)
                self.assertEqual(page, "")
                self.assertIn(step, errors)
                self.assertIn(expected, errors)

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
  get value() { return this.attrs.value ?? ""; }
  set value(v) { this.attrs.value = String(v); }
  get href() { return this.attrs.href ?? ""; }
  set href(v) { this.attrs.href = String(v); }
  get parentNode() { return this.parent; }
  get textContent() { return this.own + this.children.map((c) => c.textContent).join(""); }
  set textContent(text) { this.children = []; this.own = text; }
  getAttribute(name) { return this.attrs[name] ?? null; }
  setAttribute(name, value) { this.attrs[name] = String(value); }
  removeAttribute(name) { delete this.attrs[name]; }
  matches(selector) { if (/^[a-z0-9]+$/i.test(selector)) return this.tag === selector.toLowerCase();
    const m = /^\[([\w-]+)(?:="(.*)")?\]$/.exec(selector); assert(m, selector);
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
    const el = new Element(tag, found); el.parent = node; node.children.push(el); if (!["br", "input"].includes(tag)) node = el; }
  if (text) { const t = new Element("#text", {}); t.own = plain(text); t.parent = node; node.children.push(t); }
}
const stored = {}, blocked = process.argv[3] === "blocked", copied = [], windowListeners = {};
const location = { hash: process.argv[2] ?? "" };
const window = { document, location, addEventListener: (type, fn) => (windowListeners[type] ??= []).push(fn),
  innerWidth: 1100,
  localStorage: { getItem: (k) => { if (blocked) throw new Error("blocked"); return stored[k] ?? null; },
    setItem: (k, v) => { if (blocked) throw new Error("blocked"); stored[k] = String(v); } },
  navigator: { clipboard: { writeText: async (t) => { copied.push(t); } } } };
window.window = window;
const JOB_KEY = "uxdict.job.game.v1";
if (process.argv[3]) stored["uxdict.theme.v1"] = process.argv[3];
if (process.argv[4]) stored[JOB_KEY] = process.argv[4];
if (process.argv[5]) window.innerWidth = Number(process.argv[5]);
vm.runInNewContext([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("\n"), window);
const visit = (hash) => { location.hash = hash; for (const fn of windowListeners.hashchange ?? []) fn(); };
const click = async (el) => { for (let e = el; e; e = e.parent) for (const fn of e.listeners.click ?? []) await fn({ target: el }); };
const fire = (el, type) => { for (let e = el; e; e = e.parent) for (const fn of e.listeners[type] ?? []) fn({ target: el }); };
const input = (label) => document.querySelectorAll("[data-condition]").find((e) => e.parent.textContent.trim() === label);
const pick = (...labels) => { for (const label of labels) { const el = input(label); assert(el, label); assert(!el.disabled, label + " is disabled");
  el.checked = el.attrs.type === "radio" || !el.checked; fire(el, "change"); } };
const picked = () => document.querySelectorAll("[data-condition]").filter((e) => e.checked).map((e) => e.parent.textContent.trim());
const seen = (el) => el.hidden ? "" : el.own + el.children.map(seen).join("");
const status = () => seen(document.querySelector("[data-picker-status]"));
const changed = () => document.querySelectorAll("[data-changed]").filter((t) => !t.hidden).map((t) => t.closest("[data-step-link]").dataset.stepLink);
const effects = (n) => seen(step(n).querySelector('[data-part="내 상황 때문에 달라지는 것"]'));
const request = async () => { await click(step(3).querySelector('[data-way-panel="ai"]').querySelector("[data-copy]")); return copied.at(-1); };
const questions = () => step(3).querySelectorAll("[data-question]").filter((q) => !q.hidden);
const answer = (question, label) => { const q = questions().find((e) => e.textContent.includes(question)); assert(q, question);
  const el = q.querySelectorAll("[data-answer]").find((e) => e.parent.textContent.includes(label)); assert(el, label); el.checked = true; fire(el, "change"); };
const openSteps = () => document.querySelectorAll("[data-step]").filter((s) => !s.hidden).map((s) => s.dataset.step);
const current = () => document.querySelectorAll('[aria-current="step"]').map((a) => a.dataset.stepLink);
const step = (n) => document.querySelector(`[data-step="${n}"]`);
"""


class TestGamePageInUse(unittest.TestCase):
    """Runs the built page's own script against the elements of the built page."""

    def use(self, code: str, *args: str) -> str:
        program = BROWSER + "(async () => {" + code + "})().catch((e) => { console.error(e); process.exit(1); });"
        result = subprocess.run(
            ["node", "-e", program, str(GAME_HTML), *args],
            capture_output=True, text=True, encoding="utf-8", errors="replace",
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        return result.stdout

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

    def test_without_a_choice_everything_shows_for_the_default(self) -> None:
        self.use("""
assert.equal(document.querySelector("[data-picker]").hidden, false);
assert.deepEqual(picked(), ["언리얼"]); assert.deepEqual(changed(), []);
assert.match(status(), /체크하지 않으면.*화면: 3D.*내 경험: 처음/);
for (const s of document.querySelectorAll("[data-step]")) assert.equal(effects(s.dataset.step), "");
assert.match(seen(step(3)), /움직임과 충돌/); assert.doesNotMatch(seen(step(3)), /핵심 조작 하나 만들기/);
assert.match(await request(), /^언리얼 엔진 5\\.8에서 삼인칭\\(Third Person\\) 템플릿으로 3D 게임을/);
assert.equal(document.querySelector("[data-clear]").hidden, true);
""", "#step-3")

    def test_a_choice_marks_the_steps_shows_the_effects_and_changes_the_request(self) -> None:
        self.use("""
pick("고도", "2D", "휴대폰", "AI가 직접 고침");
assert.deepEqual(changed(), ["1", "2", "3", "4", "5", "6", "7", "8", "9"]); assert.match(status(), /1, 2, 3, 4, 5, 6, 7, 8, 9번 단계가 달라집니다/);
assert.match(effects(1), /휴대폰판은 기획할 때부터.*근거 3개 보기/s); assert.match(effects(3), /사이트 제안/);
const text = await request();
assert.match(text, /^고도 \\[버전 적기\\]에서 2D 게임을 만들고 있어\\.\\n코드는 GDScript로 써 줘/);
assert.match(text, /휴대폰에서 할 게임이야/); assert.match(text, /작업 기록 파일/); assert.doesNotMatch(text, /언리얼|한 번에 한 단계만/);
assert.match(seen(step(3).querySelector('[data-part="용어와 도구별 이름"]')), /고도에서는 이렇게 부릅니다/);
""", "#step-3")

    def test_a_game_without_a_walking_character_renames_steps_two_and_three(self) -> None:
        self.use("""
pick("걷는 캐릭터 없음");
assert.match(seen(step(2).querySelector("[data-step-heading]")), /^2\\. 임시 판 만들기$/);
const link = document.querySelector('[data-step-link="3"]').querySelector("[data-step-title]"); assert.match(seen(link), /^3\\. 핵심 조작 하나 만들기$/);
assert.match(seen(step(3)), /한 번만 반응한다/); assert.doesNotMatch(seen(step(3)), /벽마다 달려가도/);
assert.match(await request(), /가장 많이 하는 조작 적기/); assert.doesNotMatch(copied.at(-1), /벽에 막힌다/);
""", "#step-3")

    def test_the_walkthrough_is_offered_only_where_it_applies(self) -> None:
        self.use("""
const panel = (way) => step(3).querySelector(`[data-way-panel="${way}"]`), choice = step(3).querySelector("[data-way-choice]");
await click(step(3).querySelector('[data-way="self"]')); assert.equal(panel("ai").hidden, true);
pick("유니티"); assert.equal(choice.hidden, true); assert.equal(panel("self").hidden, true); assert.equal(panel("ai").hidden, false);
assert.match(seen(step(3)), /해 보기는 아직 없습니다/);
pick("언리얼"); assert.equal(choice.hidden, false); assert.equal(panel("self").hidden, false); assert.equal(panel("ai").hidden, true);
""", "#step-3")

    def test_an_experienced_reader_gets_the_beginner_questions_folded(self) -> None:
        self.use("""
const why = () => step(3).querySelectorAll("[data-when]").filter((e) => e.tag === "details" && !e.hidden && /왜 움직임을 만들지 않나요/.test(e.textContent));
assert.deepEqual(why().map((e) => "open" in e.attrs), [true]);
pick("경험 있음"); assert.deepEqual(why().map((e) => "open" in e.attrs), [false]);
""", "#step-3")

    def test_following_choices_and_fixed_screens(self) -> None:
        self.use("""
pick("판매"); assert.deepEqual(picked(), ["언리얼", "공개", "판매"]);
pick("공개"); assert.deepEqual(picked(), ["언리얼"]);
pick("플레이 중 AI", "플레이 중 AI"); assert.deepEqual(picked(), ["언리얼", "AI 그림·소리"]);
for (const tool of ["쯔꾸르 MZ", "웹게임"]) { pick(tool); assert(input("2D").checked); assert(input("2D").disabled); assert.match(seen(document.querySelector("[data-picker]")), /2D만 다룹니다/); }
pick("유니티"); assert(!input("2D").checked); assert(!input("2D").disabled);
await click(document.querySelector("[data-clear]"));
assert.deepEqual(picked(), ["유니티"]); assert.equal(document.activeElement, input("유니티"));
""")

    def test_combinations_nobody_confirmed_say_so(self) -> None:
        self.use("""
pick("쯔꾸르 MZ"); assert.doesNotMatch(status(), /확인하지 못한/);
pick("여럿이 플레이"); assert.match(effects(1), /확인하지 못했습니다.*확인 못 함/s); assert.match(status(), /확인하지 못한 것이 있습니다: 1번/);
pick("걷는 캐릭터 없음"); assert.match(effects(3), /확인하지 못했습니다.*확인 못 함/s); assert.match(status(), /1, 2, 3번/);
""")

    def test_step_one_tells_how_to_install_only_the_chosen_tool(self) -> None:
        self.use("""
const starts = {"언리얼": "에픽게임즈 런처를 내려받아", "유니티": "유니티 허브를 내려받아", "고도": "압축을 풀고 실행", "쯔꾸르 MZ": "무료 체험판으로 먼저", "웹게임": "설치할 것이 없습니다"};
for (const tool of Object.keys(starts)) {
  pick(tool); const task = seen(step(1).querySelector('[data-part="할 일과 지금 하는 까닭"]'));
  for (const [other, words] of Object.entries(starts)) assert.equal(task.includes(words), other === tool, `${tool}: ${words}`);
}
""")

    def test_step_two_makes_a_character_first_when_there_is_none_to_walk_with(self) -> None:
        self.use("""
visit("#step-2"); const first = () => /네모 하나가 방향키로 움직이게만 먼저/.test(seen(step(2)));
assert(!first()); pick("2D"); assert(first()); pick("걷는 캐릭터 없음"); assert(!first());
await click(document.querySelector("[data-clear]"));
for (const [tool, needed] of [["유니티", true], ["고도", true], ["웹게임", true], ["쯔꾸르 MZ", false]]) { pick(tool); assert.equal(first(), needed, tool); }
""")

    def test_every_choice_explains_each_step_it_changes(self) -> None:
        self.use("""
for (const el of document.querySelectorAll("[data-condition]")) {
  const label = el.parent.textContent.trim(); if (label === "언리얼") continue;
  pick(label); assert.notDeepEqual(changed(), [], label);
  for (const n of changed()) assert.match(effects(n), /사이트 제안|확인 못 함|근거 \\d+개/, `${label}: ${n}`);
  pick("언리얼"); if (!document.querySelector("[data-clear]").hidden) await click(document.querySelector("[data-clear]"));
}
""")

    def test_the_request_reads_whole_for_every_choice(self) -> None:
        self.use("""
for (const tool of ["언리얼", "유니티", "고도", "쯔꾸르 MZ", "웹게임"]) for (let bits = 0; bits < 16; bits += 1) {
  if (!document.querySelector("[data-clear]").hidden) await click(document.querySelector("[data-clear]"));
  pick(tool); ["2D", "경험 있음", "걷는 캐릭터 없음", "AI가 직접 고침"].forEach((label, i) => { if (bits & (1 << i) && !input(label).disabled) pick(label); });
  const text = await request(), where = `${tool} ${bits}`;
  assert.equal(text.match(/게임을 만들고 있어/g).length, 1, where); assert.match(text, input("2D").checked ? / 2D / : / 3D /, where);
  assert.match(text, /만들 것\\n1\\. .+\\n2\\. .+\\n\\n지킬 것\\n- /, where); assert.doesNotMatch(text, /[{}]|\\n\\n\\n/, where);
  assert.equal(/나는 처음이니/.test(text), !input("경험 있음").checked, where);
}
""", "#step-3")

    def test_steps_four_to_nine_fit_every_tool_and_situation(self) -> None:
        self.use("""
const ask = async (n) => { await click(step(n).querySelector('[data-way-panel="ai"]').querySelector("[data-copy]")); return copied.at(-1); };
for (const tool of ["언리얼", "유니티", "고도", "쯔꾸르 MZ", "웹게임"]) for (const bits of [0, 1, 4, 5, 10, 48, 52, 63]) {
  if (!document.querySelector("[data-clear]").hidden) await click(document.querySelector("[data-clear]"));
  pick(tool); ["2D", "경험 있음", "걷는 캐릭터 없음", "AI가 직접 고침", "휴대폰", "여럿이 플레이"].forEach((label, i) => { if (bits & (1 << i) && !input(label).disabled) pick(label); });
  for (const n of [4, 5, 6, 7, 8, 9]) { visit(`#step-${n}`);
    const text = await ask(n), where = `${n} ${tool} ${bits}`, walks = !input("걷는 캐릭터 없음").checked;
    assert.equal(text.match(/게임을 만들고 있어/g).length, 1, where); assert.match(text, input("2D").checked ? / 2D / : / 3D /, where);
    assert.match(text, /만들 것\\n1\\. .+\\n2\\. .+\\n(3\\. .+\\n)?\\n지킬 것\\n- /, where); assert.doesNotMatch(text, /[{}]|\\n\\n\\n/, where);
    const asked = step(n).querySelectorAll("[data-question]").filter((q) => !q.hidden).length; assert(asked >= 2 && asked <= 4, `${where}: ${asked}`);
    if (!walks) assert.doesNotMatch(text, /아이템|체력(?!과 점수를 화면)|적 하나/, where);
    if (n < 9) assert.equal(step(n).querySelector("[data-way-choice]").hidden, !(tool === "언리얼" && walks && !input("2D").checked), where);
  }
}
""")

    def test_choices_stay_after_reopening(self) -> None:
        saved = self.use("""pick("유니티", "2D", "판매"); console.log(stored[JOB_KEY]);""").strip()
        self.use("""assert.deepEqual(picked(), ["유니티", "2D", "공개", "판매"]); assert(changed().includes("9"));""", "", "", saved)

    def test_choosing_keeps_other_things_saved_for_the_job(self) -> None:
        self.use("""pick("2D"); assert.deepEqual(JSON.parse(stored[JOB_KEY]).notes, { 3: "됐다" });""", "", "", '{"notes":{"3":"됐다"}}')

    def test_broken_saved_choices_fall_back_to_the_default(self) -> None:
        for saved in ("{broken", "null", "7", "[]", '{"conditions":null}', '{"conditions":{"도구":"없는 도구","화면":7,"모름":"2D"}}'):
            with self.subTest(saved):
                self.use("""assert.deepEqual(picked(), ["언리얼"]); pick("2D"); assert.deepEqual(picked(), ["언리얼", "2D"]);""", "", "", saved)

    def test_blocked_storage_says_so_and_choices_still_work(self) -> None:
        self.use("""
pick("2D"); assert(changed().includes("2")); assert.match(document.querySelector("[data-storage-notice]").textContent, /저장할 수 없습니다/);
for (let e = document.querySelector("[data-storage-notice]"); e; e = e.parent) { assert(!e.hidden); assert.notEqual(e.tag, "details", "a phone folds the picker"); }
""", "", "blocked")

    def test_a_phone_starts_with_the_choices_folded(self) -> None:
        for width, is_open in (("360", "false"), ("1100", "true")):
            with self.subTest(width):
                self.use(f"""assert.equal(document.querySelector("[data-picker]").open, {is_open});
assert.match(document.querySelector("[data-picked]").textContent, /언리얼, 2D/);""", "", "", '{"conditions":{"화면":"2D"}}', width)

    def test_a_changed_request_clears_the_copied_message(self) -> None:
        self.use("""
await request(); assert.match(document.getElementById("prompt-3-2-status").textContent, /복사했습니다/);
pick("유니티"); assert.equal(document.getElementById("prompt-3-2-status").textContent, "");
""", "#step-3")

    def test_an_answer_goes_into_the_request_and_an_open_question_is_asked(self) -> None:
        self.use("""
assert.equal(questions().length, 2);
assert.match(await request(), /정한 것과 물어볼 것\\n- .*「도착」.*아직 못 정했어/); assert.doesNotMatch(copied.at(-1), /들어온 순간 한 번/);
answer("「도착」", "들어온 순간 한 번"); assert.equal(document.getElementById("prompt-3-2-status").textContent, "");
assert.match(await request(), /들어온 순간 한 번/); assert.doesNotMatch(copied.at(-1), /「도착」.*아직 못 정했어/);
assert.match(copied.at(-1), /어디까지.*아직 못 정했어/);
""", "#step-3")

    def test_questions_and_terms_follow_the_tool_and_the_situation(self) -> None:
        self.use("""
const all = () => questions().map(seen).join(" ");
answer("「도착」", "들어온 순간 한 번");
assert.match(all(), /OnComponentBeginOverlap/); assert.doesNotMatch(all(), /OnTriggerEnter|비스듬히/);
pick("유니티"); assert.match(all(), /OnTriggerEnter/); assert.match(all(), /비스듬히/); assert.doesNotMatch(all(), /OnComponentBeginOverlap|move_and_slide/);
assert.match(await request(), /들어온 순간 한 번/);
pick("고도"); assert.match(all(), /body_entered/); assert.match(all(), /move_and_slide/);
pick("휴대폰"); assert.match(all(), /손가락/);
pick("걷는 캐릭터 없음"); assert.doesNotMatch(all(), /「도착」|비스듬히/); assert.match(all(), /button_down/); assert.doesNotMatch(await request(), /「도착」|들어온 순간/);
""", "#step-3")

    def test_the_page_never_says_terms_make_the_result_better(self) -> None:
        self.use("""
const text = seen(step(3).querySelector('[data-part="AI에게 시키는 말"]')); assert.match(text, /용어는 몰라도 됩니다/);
const guide = document.getElementById("how-to-ask"); assert(step(3).querySelector('[href="#how-to-ask"]'));
for (const word of ["말로 해도", "한 번에", "개인정보", "물어봐"]) assert(guide.textContent.includes(word), word);
assert.equal(document.querySelectorAll('[id="how-to-ask"]').length, 1); visit("#how-to-ask"); assert.deepEqual(openSteps(), ["3"]);
""", "#step-3")

    def test_checks_done_button_and_last_step_stay_after_reopening(self) -> None:
        saved = self.use("""
const boxes = step(3).querySelectorAll("[data-check]").filter((b) => !b.closest("li").hidden);
assert(boxes.length >= 2);
boxes[0].checked = true; fire(boxes[0], "change");
const link3 = document.querySelector('[data-step-link="3"]');
assert.equal(link3.querySelector("[data-step-progress]").textContent, `${boxes.length}개 중 1개 함`);
await click(step(3).querySelector("[data-mark-done]"));
assert.deepEqual(openSteps(), ["4"]);
assert.equal(link3.querySelector("[data-step-state]").textContent, "됐어요");
assert.equal(document.activeElement, step(4).querySelector("[data-step-heading]"));
console.log(stored[JOB_KEY]);
""", "#step-3").strip()
        self.use("""
assert.deepEqual(openSteps(), ["4"]);
const link3 = document.querySelector('[data-step-link="3"]');
assert.equal(link3.querySelector("[data-step-state]").textContent, "됐어요");
assert.match(link3.querySelector("[data-step-progress]").textContent, /개 중 1개 함/);
""", "", "", saved)

    def test_notes_are_plain_text_persist_and_clear_without_erasing_choices(self) -> None:
        saved = self.use("""
pick("2D");
const ai = step(3).querySelector('[data-note-field="ai"]');
const text = step(3).querySelector('[data-note-field="text"]');
ai.value = "테스트 AI"; fire(ai, "input");
text.value = '<img src=x onerror=alert(1)> 벽이 잘 막힘'; fire(text, "input");
const pre = document.querySelector("[data-record-text]");
assert.equal(pre.children.length, 0, "note HTML must not become DOM elements");
assert.match(pre.textContent, /테스트 AI/);
assert.match(pre.textContent, /<img src=x onerror=alert\\(1\\)> 벽이 잘 막힘/);
const gh = document.querySelector("[data-github-send]");
assert.match(gh.href, /^https:\\/\\/github\\.com\\/LEESEOBAEK\\/ux-ui-design-dictionary\\/issues\\/new\\?title=/);
assert.match(decodeURIComponent(gh.href), /테스트 AI/);
const recordSection = document.querySelector("[data-record-section]").textContent;
assert.match(recordSection, /GitHub 계정이 필요/);
assert.match(recordSection, /누구나 볼 수 있습니다/);
console.log(stored[JOB_KEY]);
""", "#step-3").strip()
        self.use("""
assert.equal(step(3).querySelector('[data-note-field="ai"]').value, "테스트 AI");
await click(document.querySelector("[data-copy-record]"));
assert.match(copied.at(-1), /벽이 잘 막힘/);
await click(document.querySelector("[data-clear-record]"));
assert.equal(step(3).querySelector('[data-note-field="ai"]').value, "");
assert.match(document.querySelector("[data-record-text]").textContent, /아직 없음/);
assert.deepEqual(picked(), ["언리얼", "2D"]);
""", "#step-3", "", saved)

    def test_blocked_storage_keeps_checks_and_notes_working(self) -> None:
        self.use("""
const box = step(3).querySelector("[data-check]");
box.checked = true; fire(box, "change");
const text = step(3).querySelector('[data-note-field="text"]');
text.value = "막힌 저장에서도 기록됨"; fire(text, "input");
assert.match(document.querySelector("[data-storage-notice]").textContent, /저장할 수 없습니다/);
assert.match(document.querySelector("[data-record-text]").textContent, /막힌 저장에서도 기록됨/);
await click(step(3).querySelector("[data-go-stuck]"));
assert.equal(document.querySelector('[data-step-link="3"]').querySelector("[data-step-state]").textContent, "막혔어요");
""", "#step-3", "blocked")

    def test_curated_field_notes_in_source_show_on_that_step(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for rel in ("web", "scripts"):
                shutil.copytree(REPO_ROOT / rel, root / rel)
            jobs = root / "docs" / "jobs"
            jobs.mkdir(parents=True)
            note_section = "\n### 해 본 사람 후기\n- 언리얼 5.8에서 20분 만에 끝냈습니다.\n"
            (jobs / "cooking.md").write_text(SAMPLE_JOB + note_section, encoding="utf-8")
            (jobs / "cooking-evidence.csv").write_text(SAMPLE_EVIDENCE, encoding="utf-8")
            result = run_script(BUILD_SCRIPT, root)
            self.assertEqual(result.returncode, 0, result.stderr)
            page = parse_page((root / "_site" / "cooking.html").read_text(encoding="utf-8"))
            notes = page.find_all("data-field-notes")
            self.assertEqual(len(notes), 1)
            self.assertIn("언리얼 5.8에서 20분 만에 끝냈습니다.", notes[0].text())

    def test_expert_and_safety_checks_gate_ready_status(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            # Safety-check job (1301) without confirmation stays 준비 중
            no_safety = SAMPLE_JOB.replace("- 안전 확인: 식품위생법 조리 기준 확인 | 2026-12-26\n", "")
            page_path = write_sample_repo(root, no_safety)
            result = run_script(BUILD_SCRIPT, root)
            self.assertEqual(result.returncode, 0, result.stderr)
            status = parse_page(page_path.read_text(encoding="utf-8")).find_all("data-job-status")[0].text()
            self.assertIn("준비 중", status)
            self.assertIn("안전 확인 기록이 없어", status)

            # Expert-check job (0601) without confirmation stays 준비 중, with confirmation becomes 순서 준비됨
            expert_no_check = no_safety.replace("- NCS: 13010101 한식조리", "- NCS: 06010101 보건지원")
            (root / "docs" / "jobs" / "cooking.md").write_text(expert_no_check, encoding="utf-8")
            result = run_script(BUILD_SCRIPT, root)
            self.assertEqual(result.returncode, 0, result.stderr)
            status = parse_page(page_path.read_text(encoding="utf-8")).find_all("data-job-status")[0].text()
            self.assertIn("준비 중", status)
            self.assertIn("전문가 확인 기록이 없어", status)

            expert_checked = expert_no_check.replace(
                "- 해 본 기록: 없음", "- 해 본 기록: 없음\n- 전문가 확인: 김전문 | 2026-12-26"
            )
            (root / "docs" / "jobs" / "cooking.md").write_text(expert_checked, encoding="utf-8")
            result = run_script(BUILD_SCRIPT, root)
            self.assertEqual(result.returncode, 0, result.stderr)
            status = parse_page(page_path.read_text(encoding="utf-8")).find_all("data-job-status")[0].text()
            self.assertIn("순서 준비됨", status)
            self.assertIn("김전문 (2026-12-26)", status)

    def test_malformed_confirmation_fields_fail_build(self) -> None:
        bad_lines = (
            "- 전문가 확인: 김전문",
            "- 전문가 확인: 김전문 | 2026/12/26",
            "- 안전 확인: | 2026-12-26",
            "- {도구=냄비} 안전 확인: 기준 | 2026-12-26",
        )
        for bad in bad_lines:
            with self.subTest(line=bad), tempfile.TemporaryDirectory() as tmp:
                root = Path(tmp)
                broken = SAMPLE_JOB.replace("- 안전 확인: 식품위생법 조리 기준 확인 | 2026-12-26", bad)
                write_sample_repo(root, broken)
                result = run_script(BUILD_SCRIPT, root)
                self.assertNotEqual(result.returncode, 0, f"expected failure for: {bad}")


if __name__ == "__main__":
    unittest.main()
