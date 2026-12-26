#!/usr/bin/env python3
"""Read one job's work order markdown and its evidence table (ADR-0005).

``docs/jobs/<id>.md`` holds the job, ``docs/jobs/<id>-evidence.csv`` the claims it may cite.

- ``- 이름: 값`` lines before the first step describe the job (``JOB_FIELDS``).
- ``## N. 단계 이름`` opens a step, ``### 소제목`` one part of it (``PARTS`` and the outline parts).
- ``#### 제목`` opens an entry inside the parts that hold several (``GROUPED_PARTS``).

A step with only the outline parts is an unwritten step. Once any other part appears, all eight
``PARTS`` are required. Every line of content must say where it comes from with a trailing mark:
``[근거: 용어, 용어]`` (terms of the evidence table), ``[사이트 제안]`` or ``[확인 못 함]``.
A line holding nothing but marks covers every unmarked line of its part (or entry).
"""

from __future__ import annotations

import csv
import re
from dataclasses import dataclass, field
from pathlib import Path
from urllib.parse import urlparse

TITLE = "제목"
NCS = "NCS"
INTRO = "소개"
ORDER_NOTE = "순서 안내"
TOOLS = "도구"
TRIED = "해 본 기록"
JOB_FIELDS = (TITLE, NCS, INTRO, ORDER_NOTE, TOOLS, TRIED)
NONE = "없음"

SUMMARY = "요약"
ORDER = "차례"
TASK = "할 일과 지금 하는 까닭"
NEEDS = "시작 전에 있어야 할 것"
PROMPT = "AI에게 시키는 말"
REVIEW = "사람이 확인하고 정할 것"
RESULT = "끝나면 남는 것"
GATE = "넘어가는 기준과 돌아가는 때"
NAMES = "용어와 도구별 이름"
STUCK = "막히는 곳"
WALKTHROUGH = "해 보기"

# The eight parts every written step answers.
PARTS = (TASK, NEEDS, PROMPT, REVIEW, RESULT, GATE, NAMES, STUCK)
OUTLINE_PARTS = (SUMMARY, RESULT, ORDER)
KNOWN_PARTS = {*OUTLINE_PARTS, *PARTS, WALKTHROUGH}
GROUPED_PARTS = (NAMES, STUCK, WALKTHROUGH)
LIST_PARTS = (NEEDS, REVIEW, RESULT, ORDER)

# Labels of the ``- 이름: 값`` lines inside single parts.
GO_ON = "넘어가기"
GO_BACK = "돌아가기"
FIRST_TIME = "처음"
EXPERIENCED = "익숙함"
NAME_NOTE = "덧붙임"
CHECK = "확인"
MORE = "더 보기"
MORE_FIRST_TIME = "처음이라면"
# Lines that describe a walkthrough itself, so they need no mark.
WALKTHROUGH_TOOL = "도구"
WALKTHROUGH_NOTE = "안내"

EVIDENCE_COLUMNS = ("단계", "용어", "주장", "출처", "주소", "원문문장", "버전", "확인한날", "판정")
VERDICTS = ("확인됨", "고침")
# Evidence rows of step 0 belong to the whole job, so every step may cite them.
WHOLE_JOB = 0
MIN_ORDER_SOURCES = 2
# Evidence terms every step shows as folded reference records, with the heading they get.
CASE_TERMS = {"AI 사례": "AI와 함께 실제로 만든 기록", "사례": "다른 제작 기록"}

STEP_RE = re.compile(r"^##\s+(\d+)\.\s+(.+)$")
PART_RE = re.compile(r"^###\s+(.+)$")
ENTRY_RE = re.compile(r"^####\s+(.+)$")
FIELD_RE = re.compile(r"^-\s+([^:]+):\s*(.*)$")
MARK_RE = re.compile(r"\s*\[(?:근거:\s*([^\]]+)|(사이트 제안)|(확인 못 함))\]\s*$")
STRAY_MARK_RE = re.compile(r"\[(?:근거:|사이트 제안\]|확인 못 함\])")
OTHER_STEP_TERM_RE = re.compile(r"^(\d+)번\s+(.+)$")
ISO_DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")

RawPart = tuple[str, list[str]]
RawStep = tuple[int, str, list[RawPart]]


@dataclass(frozen=True)
class Evidence:
    step: int
    term: str
    claim: str
    source: str
    url: str  # empty when the source has no address (e.g. an installed file)
    quote: str
    version: str
    checked_on: str


@dataclass
class Marks:
    """Where a piece of content comes from."""

    evidence: list[Evidence] = field(default_factory=list)
    suggestion: bool = False
    unverified: bool = False

    def __bool__(self) -> bool:
        return bool(self.evidence or self.suggestion or self.unverified)

    def add(self, other: Marks) -> None:
        self.evidence += other.evidence
        self.suggestion |= other.suggestion
        self.unverified |= other.unverified


@dataclass
class Line:
    text: str
    marks: Marks = field(default_factory=Marks)
    bullet: bool = False
    code: bool = False


@dataclass
class Block:
    """The lines of one part or entry. ``marks`` covers the lines without marks of their own."""

    title: str = ""
    lines: list[Line] = field(default_factory=list)
    marks: Marks = field(default_factory=Marks)
    entries: list[Block] = field(default_factory=list)

    def named(self, name: str) -> list[Line]:
        """The ``- 이름: 값`` bullets called ``name``, holding only their value."""
        prefix = f"{name}:"
        return [
            Line(line.text[len(prefix):].strip(), line.marks, bullet=True)
            for line in self.lines
            if line.bullet and line.text.startswith(prefix)
        ]

    def values(self, name: str) -> list[str]:
        return [line.text for line in self.named(name) if line.text]


@dataclass(frozen=True)
class GoBack:
    target: int
    reason: str
    marks: Marks


@dataclass
class Step:
    number: int
    title: str
    parts: dict[str, Block] = field(default_factory=dict)
    go_back: list[GoBack] = field(default_factory=list)

    @property
    def written(self) -> bool:
        return all(name in self.parts for name in PARTS)


@dataclass
class Job:
    fields: dict[str, str]
    order_note: Line
    tools: list[str]
    steps: list[Step]
    evidence: list[Evidence]

    @property
    def written_count(self) -> int:
        return sum(step.written for step in self.steps)

    @property
    def status(self) -> str:
        """순서 준비됨 means every step is written. It says nothing about anyone having tried it."""
        return "순서 준비됨" if self.written_count == len(self.steps) else "준비 중"


class JobSourceError(ValueError):
    """The job source broke a rule. ``errors`` names each job and step at fault."""

    def __init__(self, errors: list[str]) -> None:
        super().__init__("\n".join(errors))
        self.errors = errors


def load_job(source_path: Path) -> Job:
    return _JobReader(source_path).read()


class _JobReader:
    """Reads one source file, collecting every broken rule before failing."""

    def __init__(self, source_path: Path) -> None:
        self.path = source_path
        self.job_name = source_path.stem
        self.errors: list[str] = []
        self.evidence: list[Evidence] = []

    def read(self) -> Job:
        head, raw_steps = self._split(self.path.read_text(encoding="utf-8"))
        self.evidence = self._read_evidence()
        fields = self._read_job_fields(head)
        order_note = self._read_line(fields.get(ORDER_NOTE, ""), self.job_name, WHOLE_JOB)
        if order_note.text and not order_note.marks:
            self._unmarked(self.job_name, ORDER_NOTE, order_note.text)
        tools = [tool.strip() for tool in fields.get(TOOLS, "").split(",") if tool.strip()]
        steps = [self._read_step(raw_step, tools) for raw_step in raw_steps]
        if not steps or [step.number for step in steps] != list(range(1, len(steps) + 1)):
            self.errors.append(f"{self.job_name}: 단계 번호는 1번부터 빠짐없이 이어져야 합니다")
        if self.errors:
            raise JobSourceError(self.errors)
        return Job(fields, order_note, tools, steps, self.evidence)

    # --- structure ---------------------------------------------------------------

    def _split(self, text: str) -> tuple[list[str], list[RawStep]]:
        head: list[str] = []
        steps: list[RawStep] = []
        target: list[str] | None = head  # None between a step heading and its first part
        in_fence = False
        for raw_line in text.splitlines():
            line = raw_line.rstrip()
            if line.startswith("```"):
                in_fence = not in_fence
            elif not in_fence:
                if line.startswith("# "):
                    self.job_name = line[2:].strip()
                    continue
                if line.startswith("## "):
                    match = STEP_RE.match(line)
                    if match is None:
                        self.errors.append(f"{self.job_name}: 단계 제목은 '## 번호. 이름'으로 적습니다: {line!r}")
                    number, title = (int(match.group(1)), match.group(2).strip()) if match else (0, line)
                    steps.append((number, title, []))
                    target = None
                    continue
                part = PART_RE.match(line)
                if part and steps:
                    target = []
                    steps[-1][2].append((part.group(1).strip(), target))
                    continue
            if target is not None:
                target.append(line)
            elif line.strip():
                number, title, _ = steps[-1]
                self.errors.append(f"{self._where(number, title)}: '### 소제목' 아래에 적어야 합니다: {line!r}")
        if in_fence:
            self.errors.append(f"{self.job_name}: 닫히지 않은 ``` 가 있습니다")
        return head, steps

    def _where(self, number: int, title: str) -> str:
        return f"{self.job_name} {number}번 「{title}」"

    def _read_job_fields(self, head: list[str]) -> dict[str, str]:
        fields: dict[str, str] = {}
        for line in filter(str.strip, head):
            match = FIELD_RE.match(line)
            if match is None or match.group(1).strip() not in JOB_FIELDS:
                self.errors.append(f"{self.job_name}: 알 수 없는 줄입니다: {line!r}")
                continue
            fields[match.group(1).strip()] = match.group(2).strip()
        for name in JOB_FIELDS:
            if not fields.get(name):
                self.errors.append(f"{self.job_name}: '{name}' 줄이 필요합니다")
        return fields

    def _read_step(self, raw_step: RawStep, tools: list[str]) -> Step:
        number, title, raw_parts = raw_step
        where = self._where(number, title)
        step = Step(number, title)
        for name, lines in raw_parts:
            if name not in KNOWN_PARTS:
                self.errors.append(f"{where}: 알 수 없는 소제목 '{name}'")
            elif name in step.parts:
                self.errors.append(f"{where}: 소제목 '{name}'이 두 번 나옵니다")
            else:
                step.parts[name] = self._read_block(name, lines, number, where)

        outline_only = set(step.parts) <= set(OUTLINE_PARTS)
        for name in dict.fromkeys(OUTLINE_PARTS if outline_only else (*OUTLINE_PARTS, *PARTS)):
            block = step.parts.get(name)
            if block is None or not (block.lines or block.entries):
                self.errors.append(f"{where}: '{name}' 내용이 필요합니다")
        for name, block in step.parts.items():
            if name != SUMMARY:
                self._check_marks(block, where, name)
            if name in LIST_PARTS:
                self._check_lines(block, where, name)

        checks = {
            ORDER: self._check_order, PROMPT: self._check_prompt, STUCK: self._check_stuck,
            WALKTHROUGH: self._check_walkthrough,
        }
        for name, check in checks.items():
            if name in step.parts:
                check(step.parts[name], where)
        if NAMES in step.parts:
            self._check_names(step.parts[NAMES], tools, where)
        if GATE in step.parts:
            step.go_back = self._read_gate(step.parts[GATE], number, where)
        return step

    def _read_block(self, part: str, lines: list[str], step: int, where: str) -> Block:
        root = Block()
        block = root
        code: list[str] | None = None
        for line in lines:
            if line.startswith("```"):
                if code is None:
                    code = []
                else:
                    block.lines.append(Line("\n".join(code), code=True))
                    code = None
            elif code is not None:
                code.append(line)
            elif entry := ENTRY_RE.match(line):
                if part not in GROUPED_PARTS:
                    self.errors.append(f"{where}: '{part}'에는 '####' 제목을 쓰지 않습니다")
                block = Block(entry.group(1).strip())
                root.entries.append(block)
            elif line.strip():
                parsed = self._read_line(line, where, step)
                if parsed.text:
                    block.lines.append(parsed)
                else:
                    block.marks.add(parsed.marks)
        return root

    # --- marks and evidence --------------------------------------------------------

    def _read_line(self, raw: str, where: str, step: int) -> Line:
        text, marks = raw.strip(), Marks()
        while match := MARK_RE.search(text):
            text = text[: match.start()]
            if match.group(1):
                for term in match.group(1).split(","):
                    marks.evidence.extend(self._cited(term.strip(), step, where))
            marks.suggestion |= bool(match.group(2))
            marks.unverified |= bool(match.group(3))
        if STRAY_MARK_RE.search(text):
            self.errors.append(f"{where}: 근거와 「사이트 제안」 표시는 줄 끝에 적습니다: {text!r}")
        bullet = text.startswith("- ")
        return Line(text[2:].strip() if bullet else text, marks, bullet)

    def _cited(self, term: str, step: int, where: str) -> list[Evidence]:
        """Rows for a term of this step or the whole job. ``6번 화면 UI`` cites another step's term."""
        other = OTHER_STEP_TERM_RE.match(term)
        steps, name = ((int(other.group(1)),), other.group(2)) if other else ((step, WHOLE_JOB), term)
        rows = [row for row in self.evidence if row.step in steps and row.term == name]
        if not rows:
            self.errors.append(f"{where}: 근거표에 없는 용어입니다: '{term}'")
        return rows

    def _check_marks(self, block: Block, where: str, part: str) -> None:
        exempt = (f"{WALKTHROUGH_TOOL}:", f"{WALKTHROUGH_NOTE}:") if part == WALKTHROUGH and not block.title else ()
        for line in block.lines:
            if not (block.marks or line.marks or line.text.startswith(exempt)):
                self._unmarked(where, part, line.text)
        for entry in block.entries:
            if not entry.lines:
                self.errors.append(f"{where}: '{part}'의 「{entry.title}」 내용이 필요합니다")
            self._check_marks(entry, where, part)

    def _unmarked(self, where: str, part: str, text: str) -> None:
        shown = text.partition("\n")[0][:40]
        self.errors.append(f"{where}: '{part}'에 근거도 「사이트 제안」 표시도 없습니다: {shown!r}")

    def _read_evidence(self) -> list[Evidence]:
        path = self.path.with_name(f"{self.path.stem}-evidence.csv")
        if not path.exists():
            self.errors.append(f"{self.job_name}: 근거표 {path.name} 파일이 필요합니다")
            return []
        rows: list[Evidence] = []
        with path.open(encoding="utf-8-sig", newline="") as handle:
            reader = csv.DictReader(handle)
            if tuple(reader.fieldnames or ()) != EVIDENCE_COLUMNS:
                self.errors.append(f"{self.job_name}: 근거표의 칸은 {', '.join(EVIDENCE_COLUMNS)} 차례여야 합니다")
                return []
            for row in reader:
                where = f"{self.job_name} {row['단계']}번 「{row['용어']}」 (근거표 {reader.line_num}번째 줄)"
                if None in row or not all((row[name] or "").strip() for name in EVIDENCE_COLUMNS):
                    self.errors.append(f"{where}: 빈칸이 있거나 칸 수가 다릅니다")
                    continue
                url = row["주소"]
                valid = {
                    "단계": row["단계"].isdigit(),
                    "주소": url == NONE or url.startswith("https://"),
                    "확인한날": bool(ISO_DATE_RE.match(row["확인한날"])),
                    "판정": row["판정"] in VERDICTS,
                }
                wrong = [name for name, ok in valid.items() if not ok]
                if wrong:
                    self.errors.append(f"{where}: 형식이 틀린 칸이 있습니다: {', '.join(wrong)}")
                    continue
                rows.append(
                    Evidence(
                        int(row["단계"]), row["용어"], row["주장"], row["출처"], "" if url == NONE else url,
                        row["원문문장"], row["버전"], row["확인한날"],
                    )
                )
        return rows

    # --- rules of single parts -------------------------------------------------------

    def _check_lines(
        self, block: Block, where: str, part: str, labels: tuple[str, ...] = (), *, text_allowed: bool = False
    ) -> None:
        """Reject lines the page would not show: text where a list belongs, or a label nobody reads."""
        for line in block.lines:
            if not line.bullet:
                if not text_allowed:
                    self.errors.append(f"{where}: '{part}'에는 '- '로 시작하는 줄만 적습니다: {line.text!r}")
            elif labels and not line.text.startswith(tuple(f"{label}:" for label in labels)):
                self.errors.append(f"{where}: '{part}'에 쓸 수 있는 줄은 {', '.join(labels)}입니다: {line.text!r}")

    def _check_order(self, block: Block, where: str) -> None:
        """Pages of one publisher count as one source, so sources are told apart by site."""
        cited = [row for marks in (block.marks, *(line.marks for line in block.lines)) for row in marks.evidence]
        if len({urlparse(row.url).netloc or row.source for row in cited}) < MIN_ORDER_SOURCES:
            self.errors.append(f"{where}: '{ORDER}'에는 서로 다른 출처가 {MIN_ORDER_SOURCES}개 이상 필요합니다")

    def _check_prompt(self, block: Block, where: str) -> None:
        if not any(line.code and line.text.strip() for line in block.lines):
            self.errors.append(f"{where}: '{PROMPT}'에 ``` 로 감싼 글이 필요합니다")

    def _check_stuck(self, block: Block, where: str) -> None:
        readers = (FIRST_TIME, EXPERIENCED)
        self._check_lines(block, where, STUCK, readers)
        for reader in readers:
            if not block.values(reader):
                self.errors.append(f"{where}: '{STUCK}'에 '- {reader}: …' 줄이 필요합니다")

    def _check_walkthrough(self, block: Block, where: str) -> None:
        if len(block.values(WALKTHROUGH_TOOL)) != 1 or not block.entries:
            self.errors.append(f"{where}: '{WALKTHROUGH}'에 '- {WALKTHROUGH_TOOL}: …' 한 줄과 '#### 제목'이 필요합니다")
        self._check_lines(block, where, WALKTHROUGH, (WALKTHROUGH_TOOL, WALKTHROUGH_NOTE))
        for entry in block.entries:
            self._check_lines(entry, where, WALKTHROUGH, (CHECK, MORE, MORE_FIRST_TIME), text_allowed=True)
            if not entry.values(CHECK):
                self.errors.append(f"{where}: '{WALKTHROUGH}'의 「{entry.title}」에 '- {CHECK}: …' 줄이 필요합니다")
            for value in entry.values(MORE) + entry.values(MORE_FIRST_TIME):
                question, _, answer = value.partition("|")
                if not question.strip() or not answer.strip():
                    self.errors.append(f"{where}: '물음 | 답' 형식이 아닙니다: {value!r}")

    def _check_names(self, block: Block, tools: list[str], where: str) -> None:
        if not block.entries:
            self.errors.append(f"{where}: '{NAMES}'에 '#### 하는 일'이 필요합니다")
        for line in block.lines:
            self.errors.append(f"{where}: '{NAMES}'의 줄은 '#### 하는 일' 아래에 적습니다: {line.text!r}")
        for entry in block.entries:
            self._check_lines(entry, where, NAMES, (*tools, NAME_NOTE))
            for tool in tools:
                if len(entry.values(tool)) != 1:
                    self.errors.append(
                        f"{where}: '{NAMES}'의 「{entry.title}」에 '- {tool}: …' 한 줄이 필요합니다. 없으면 없다고 적습니다"
                    )

    def _read_gate(self, block: Block, number: int, where: str) -> list[GoBack]:
        go_back: list[GoBack] = []
        self._check_lines(block, where, GATE, (GO_ON, GO_BACK))
        if not block.values(GO_ON):
            self.errors.append(f"{where}: '{GATE}'에 '- {GO_ON}: …' 줄이 필요합니다")
        for line in block.named(GO_BACK):
            target, _, reason = (piece.strip() for piece in line.text.partition("|"))
            if reason and target.isdigit() and 1 <= int(target) < number:
                go_back.append(GoBack(int(target), reason, line.marks))
            else:
                self.errors.append(f"{where}: '- {GO_BACK}: 앞 단계 번호 | 까닭' 형식이 아닙니다: {line.text!r}")
        if number > 1 and not go_back:
            self.errors.append(f"{where}: '{GATE}'에 '- {GO_BACK}: 앞 단계 번호 | 까닭' 줄이 필요합니다")
        return go_back
