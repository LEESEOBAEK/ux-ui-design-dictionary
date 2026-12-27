#!/usr/bin/env python3
"""Read one job's work order markdown and its evidence table (ADR-0005).

``docs/jobs/<id>.md`` holds the job, ``docs/jobs/<id>-evidence.csv`` the claims it may cite.

- ``- 이름: 값`` lines before the first step describe the job (``JOB_FIELDS``).
- ``## N. 단계 이름`` opens a step, ``### 소제목`` one part of it (``PARTS`` and the outline parts).
- ``#### 제목`` opens an entry inside the parts that hold several (``GROUPED_PARTS``). In ``AI에게 시키는 말``
  an entry is one question to settle before asking, with ``- 답:`` lines and their ``- 용어:`` lines.

A step with only the outline parts is an unwritten step. Once any other part appears, all eight
``PARTS`` are required. Every line of content must say where it comes from with a trailing mark:
``[근거: 용어, 용어]`` (terms of the evidence table), ``[사이트 제안]`` or ``[확인 못 함]``.
A line holding nothing but marks covers every unmarked line of its part (or entry).

``## 조건`` before the first step declares what the reader may choose, one ``### 이름`` each. The tools
are a condition too. A line (or ``####`` title) that starts with ``{조건=값}`` is shown only for that
choice: ``{도구=유니티/고도, 화면!=2D}`` needs both, and ``/`` accepts either value. Every combination
must leave something to read, so a reader's choice never empties a part.
"""

from __future__ import annotations

import csv
import re
from collections.abc import Iterator, Mapping, Sequence
from dataclasses import dataclass, field
from itertools import product
from pathlib import Path
from urllib.parse import urlparse

TITLE = "제목"
NCS = "NCS"
INTRO = "소개"
ORDER_NOTE = "순서 안내"
TOOLS = "도구"
TRIED = "해 본 기록"
EXPERT_CHECK = "전문가 확인"
SAFETY_CHECK = "안전 확인"
JOB_FIELDS = (TITLE, NCS, INTRO, ORDER_NOTE, TOOLS, TRIED)
OPTIONAL_JOB_FIELDS = (EXPERT_CHECK, SAFETY_CHECK)
NONE = "없음"

# 4번 차례(전문가 확인 102개)와 안전 확인(269개)에 해당하는 NCS 중분류 코드
EXPERT_MID_CODES = frozenset({"0301", "0302", "0501", "0502", "0601", "0701", "0702", "0703", "2302", "2306"})
SAFETY_MID_CODES = frozenset({
    "0901", "0902", "0903", "0904", "1101", "1301", "1407", "1408", "1505",
    "1506", "1701", "1702", "1703", "1901", "2101", "2102", "2301", "2305",
})
NCS_CODE_RE = re.compile(r"^(\d{8})\b")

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
EFFECTS = "내 상황 때문에 달라지는 것"
OTHER_TITLE = "바뀌는 이름"
FIELD_NOTES = "해 본 사람 후기"

# The eight parts every written step answers.
PARTS = (TASK, NEEDS, PROMPT, REVIEW, RESULT, GATE, NAMES, STUCK)
OUTLINE_PARTS = (SUMMARY, RESULT, ORDER)
# Parts that say how the reader's situation changes a step. Any step may have them.
SITUATION_PARTS = (OTHER_TITLE, EFFECTS)
KNOWN_PARTS = {*OUTLINE_PARTS, *PARTS, *SITUATION_PARTS, WALKTHROUGH, FIELD_NOTES}
GROUPED_PARTS = (PROMPT, NAMES, STUCK, WALKTHROUGH)
CODE_PARTS = (PROMPT, STUCK)
LIST_PARTS = (NEEDS, REVIEW, RESULT, ORDER, *SITUATION_PARTS, FIELD_NOTES)

CONDITIONS = "조건"
# Labels of the lines that describe one condition. Any other label is a value of the condition.
DEFAULT_VALUE = "기본"
FIXED_VALUE = "고정"

# Labels of the ``- 이름: 값`` lines inside single parts.
GO_ON = "넘어가기"
GO_BACK = "돌아가기"
FIRST_TIME = "처음"
EXPERIENCED = "익숙함"
NAME_NOTE = "덧붙임"
CHECK = "확인"
MORE = "더 보기"
MORE_FIRST_TIME = "처음이라면"
# Lines of a question to settle before asking the AI: an answer, and the terms that name it.
ANSWER = "답"
TERM = "용어"
MIN_ANSWERS = 2
MIN_QUESTIONS, MAX_QUESTIONS = 2, 4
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
WHEN_RE = re.compile(r"^\{([^{}]*)\}\s*")
WHEN_TERM_RE = re.compile(r"^([^=!]+?)\s*(!?=)\s*(.+)$")
# Characters the condition syntax uses, so names and values may not hold them.
RESERVED_RE = re.compile(r"[{}=!/,|]")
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


@dataclass(frozen=True)
class Choice:
    """One value of a condition. The default value has no label: it is what an unchecked box means."""

    value: str
    label: str = ""
    sentence: str = ""


@dataclass
class Condition:
    """Values run from the default up. Choosing one includes the ones between, as 판매 includes 공개."""

    name: str
    choices: list[Choice] = field(default_factory=list)
    fixed: dict[str, tuple[str, str]] = field(default_factory=dict)  # tool -> (value, reason)

    @property
    def values(self) -> list[str]:
        return [choice.value for choice in self.choices]


@dataclass(frozen=True)
class When:
    """The choices a piece of content is for: every condition must have one of its values."""

    terms: tuple[tuple[str, tuple[str, ...]], ...]
    by_default: bool  # shown when nothing is chosen

    def matches(self, chosen: Mapping[str, str]) -> bool:
        return all(chosen[name] in values for name, values in self.terms)

    def __str__(self) -> str:
        return ", ".join(f"{name}={'/'.join(values)}" for name, values in self.terms)


@dataclass
class Line:
    text: str
    marks: Marks = field(default_factory=Marks)
    bullet: bool = False
    code: bool = False
    when: When | None = None
    rows: list[tuple[When | None, str]] = field(default_factory=list)  # the lines of a code text


@dataclass
class Block:
    """The lines of one part or entry. ``marks`` covers the lines without marks of their own."""

    title: str = ""
    when: When | None = None
    lines: list[Line] = field(default_factory=list)
    marks: Marks = field(default_factory=Marks)
    entries: list[Block] = field(default_factory=list)

    def named(self, name: str) -> list[Line]:
        """The ``- 이름: 값`` bullets called ``name``, holding only their value."""
        prefix = f"{name}:"
        return [
            Line(line.text[len(prefix):].strip(), line.marks, bullet=True, when=line.when)
            for line in self.lines
            if line.bullet and line.text.startswith(prefix)
        ]

    def values(self, name: str) -> list[str]:
        return [line.text for line in self.named(name) if line.text]


@dataclass(frozen=True)
class Answer:
    """One answer to a question: what the reader picks, and what the request then says."""

    label: str
    request: str
    marks: Marks
    terms: list[Line] = field(default_factory=list)


def read_answers(question: Block) -> list[Answer]:
    """A ``- 용어:`` line belongs to the answer above it."""
    answers: list[Answer] = []
    for line in question.lines:
        name, _, value = (piece.strip() for piece in line.text.partition(":"))
        if name == ANSWER:
            label, _, request = (piece.strip() for piece in value.partition("|"))
            answers.append(Answer(label, request, line.marks))
        elif name == TERM and answers:
            answers[-1].terms.append(Line(value, line.marks, when=line.when))
    return answers


@dataclass(frozen=True)
class GoBack:
    target: int
    reason: str
    marks: Marks
    when: When | None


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
    name: str  # the file name, which is also the page's
    fields: dict[str, str]
    order_note: Line
    tools: list[str]
    conditions: list[Condition]  # the tools come first
    steps: list[Step]
    evidence: list[Evidence]
    expert_check: tuple[str, str] | None = None
    safety_check: tuple[str, str] | None = None

    @property
    def ncs_code(self) -> str:
        match = NCS_CODE_RE.match(self.fields.get(NCS, "").strip())
        return match.group(1) if match else ""

    @property
    def required_gate(self) -> str:
        mid = self.ncs_code[:4]
        if mid in EXPERT_MID_CODES:
            return "expert"
        if mid in SAFETY_MID_CODES:
            return "safety"
        return ""

    @property
    def has_required_confirmation(self) -> bool:
        gate = self.required_gate
        if gate == "expert":
            return self.expert_check is not None
        if gate == "safety":
            return self.safety_check is not None
        return True

    @property
    def written_count(self) -> int:
        return sum(step.written for step in self.steps)

    @property
    def status(self) -> str:
        """순서 준비됨 means every step is written and any required expert/safety check is recorded."""
        if self.written_count == len(self.steps) and self.has_required_confirmation:
            return "순서 준비됨"
        return "준비 중"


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
        self.conditions: dict[str, Condition] = {}
        self.condition_lines: list[str] | None = None

    def read(self) -> Job:
        head, raw_steps = self._split(self.path.read_text(encoding="utf-8"))
        self.evidence = self._read_evidence()
        fields = self._read_job_fields(head)
        expert_check = self._parse_confirmation(fields, EXPERT_CHECK)
        safety_check = self._parse_confirmation(fields, SAFETY_CHECK)
        tools = [tool.strip() for tool in fields.get(TOOLS, "").split(",") if tool.strip()]
        self._read_conditions(tools)
        order_note = self._read_line(fields.get(ORDER_NOTE, ""), self.job_name, WHOLE_JOB)
        if order_note.text and not order_note.marks:
            self._unmarked(self.job_name, ORDER_NOTE, order_note.text)
        steps = [self._read_step(raw_step, tools) for raw_step in raw_steps]
        if not steps or [step.number for step in steps] != list(range(1, len(steps) + 1)):
            self.errors.append(f"{self.job_name}: 단계 번호는 1번부터 빠짐없이 이어져야 합니다")
        if self.errors:
            raise JobSourceError(self.errors)
        return Job(
            self.path.stem, fields, order_note, tools, list(self.conditions.values()), steps, self.evidence,
            expert_check=expert_check, safety_check=safety_check,
        )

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
                if line == f"## {CONDITIONS}":
                    if steps or self.condition_lines is not None:
                        self.errors.append(f"{self.job_name}: '{line}'은 첫 단계 앞에 한 번만 적습니다")
                    target = self.condition_lines = []
                    continue
                if line.startswith("## "):
                    match = STEP_RE.match(line)
                    if match is None:
                        self.errors.append(f"{self.job_name}: 단계 제목은 '## 번호. 이름'으로 적습니다: {line!r}")
                    elif re.search(r"[{}]", line):
                        self.errors.append(f"{self.job_name}: 단계 제목의 조건은 '### {OTHER_TITLE}'에 적습니다: {line!r}")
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
        allowed = (*JOB_FIELDS, *OPTIONAL_JOB_FIELDS)
        for line in filter(str.strip, head):
            match = FIELD_RE.match(line)
            if match is None or match.group(1).strip() not in allowed:
                self.errors.append(f"{self.job_name}: 알 수 없는 줄입니다: {line!r}")
                continue
            key = match.group(1).strip()
            if re.search(r"[{}]", line):
                self.errors.append(f"{self.job_name}: '{key}' 줄에는 조건을 쓰지 않습니다: {line!r}")
            if key in fields:
                self.errors.append(f"{self.job_name}: '{key}' 줄이 두 번 나옵니다")
            fields[key] = match.group(2).strip()
        for name in JOB_FIELDS:
            if not fields.get(name):
                self.errors.append(f"{self.job_name}: '{name}' 줄이 필요합니다")
        return fields

    def _parse_confirmation(self, fields: dict[str, str], field_name: str) -> tuple[str, str] | None:
        raw = fields.get(field_name)
        if raw is None or raw == NONE:
            return None
        who, sep, checked_on = (piece.strip() for piece in raw.partition("|"))
        if not sep or not who or not ISO_DATE_RE.match(checked_on):
            self.errors.append(
                f"{self.job_name}: '{field_name}'은 '{NONE}' 또는 '확인한 사람·기준 | YYYY-MM-DD' 형식으로 적습니다: {raw!r}"
            )
            return None
        return (who, checked_on)

    # --- conditions --------------------------------------------------------------------

    def _read_conditions(self, tools: list[str]) -> None:
        self.conditions[TOOLS] = Condition(TOOLS, [Choice(tool, tool) for tool in tools])
        condition: Condition | None = None
        for line in filter(str.strip, self.condition_lines or []):
            heading, labelled = PART_RE.match(line), FIELD_RE.match(line)
            if STRAY_MARK_RE.search(line):
                self.errors.append(f"{self.job_name}: '## {CONDITIONS}'에는 근거와 「사이트 제안」 표시를 쓰지 않습니다: {line!r}")
            if heading:
                condition = Condition(heading.group(1).strip())
                if condition.name in self.conditions:
                    self.errors.append(f"{self.job_name}: 조건 '{condition.name}'이 두 번 나옵니다")
                self.conditions[condition.name] = condition
            elif condition is None or labelled is None:
                where = f"조건 '{condition.name}'" if condition else CONDITIONS
                self.errors.append(f"{self.job_name}: {where}에 알 수 없는 줄입니다: {line!r}")
            else:
                self._read_choice(condition, labelled.group(1).strip(), labelled.group(2).strip(), tools)
        for condition in self.conditions.values():
            self._check_condition(condition)

    def _read_choice(self, condition: Condition, label: str, text: str, tools: list[str]) -> None:
        where = f"{self.job_name}: 조건 '{condition.name}'"
        first, _, second = (piece.strip() for piece in text.partition("|"))
        if label == DEFAULT_VALUE:
            if condition.choices or not text:
                self.errors.append(f"{where}의 '- {DEFAULT_VALUE}: 값'은 맨 앞에 한 번만 적습니다")
            condition.choices.append(Choice(text))
        elif label == FIXED_VALUE:
            tool, _, value = (piece.strip() for piece in first.partition("="))
            if tool not in tools or value not in condition.values or not second or tool in condition.fixed:
                self.errors.append(f"{where}: '- {FIXED_VALUE}: 도구 = 값 | 까닭' 형식이 아닙니다: {text!r}")
            condition.fixed[tool] = (value, second)
        else:
            if not first or not second:
                self.errors.append(f"{where}: '- 값: 짧은 말 | 풀어 쓴 말' 형식이 아닙니다: '{label}: {text}'")
            condition.choices.append(Choice(label, first, second))

    def _check_condition(self, condition: Condition) -> None:
        where = f"{self.job_name}: 조건 '{condition.name}'"
        if condition.name != TOOLS and (len(condition.choices) < 2 or condition.choices[0].label):
            self.errors.append(f"{where}에는 '- {DEFAULT_VALUE}: 값'과 고를 값이 하나 이상 필요합니다")
        if len(set(condition.values)) < len(condition.choices):
            self.errors.append(f"{where}에 같은 값이 두 번 나옵니다")
        for name in (condition.name, *condition.values):
            if RESERVED_RE.search(name):
                self.errors.append(f"{where}: 이름과 값에는 {{ }} = ! / , | 를 쓰지 않습니다: {name!r}")

    def _combinations(self, whens: Sequence[When]) -> Iterator[dict[str, str]]:
        """Every choice a reader can make about the conditions these mention."""
        names = list(dict.fromkeys((TOOLS, *(name for when in whens for name, _ in when.terms))))
        for values in product(*(self.conditions[name].values for name in names)):
            chosen = dict(zip(names, values))
            fixed = {name: self.conditions[name].fixed.get(chosen[TOOLS]) for name in names}
            if all(fix is None or fix[0] == chosen[name] for name, fix in fixed.items()):
                yield chosen

    def _read_when(self, text: str, where: str) -> tuple[When | None, str]:
        """Take the leading ``{조건=값}`` off a line."""
        match = WHEN_RE.match(text)
        rest = text[match.end():] if match else text
        if re.search(r"[{}]", rest):
            self.errors.append(f"{where}: 조건은 줄 맨 앞에 '{{조건=값}}' 하나로 적습니다: {text!r}")
            return None, rest
        if match is None:
            return None, rest
        terms: dict[str, tuple[str, ...]] = {}
        for piece in match.group(1).split(","):
            term = WHEN_TERM_RE.match(piece.strip())
            condition = self.conditions.get(term.group(1)) if term else None
            values = {value.strip() for value in term.group(3).split("/")} if term else set()
            if term is None or condition is None or term.group(1) in terms or not values <= set(condition.values):
                self.errors.append(f"{where}: 조건 이름이나 값이 틀렸거나 두 번 나옵니다: '{piece.strip()}'")
                return None, rest
            wanted = term.group(2) == "="
            terms[condition.name] = tuple(value for value in condition.values if (value in values) == wanted)
        when = When(tuple(terms.items()), by_default=False)
        if not any(when.matches(chosen) for chosen in self._combinations([when])):
            self.errors.append(f"{where}: 고를 수 없는 조건이라 보이지 않습니다: '{when}'")
            return None, rest
        return When(when.terms, by_default=when.matches(self._defaults())), rest

    def _defaults(self) -> dict[str, str]:
        tool = self.conditions[TOOLS].values[0]
        return {
            name: condition.fixed[tool][0] if tool in condition.fixed else condition.values[0]
            for name, condition in self.conditions.items() if condition.values
        }

    def _check_reachable(self, block: Block, outer: When | None, where: str) -> None:
        """A line inside a conditional entry or walkthrough needs a choice that shows both."""
        inner = [line.when for line in block.lines] + [when for line in block.lines for when, _ in line.rows]
        for when in filter(None, inner if outer else ()):
            if not any(when.matches(chosen) and outer.matches(chosen) for chosen in self._combinations([outer, when])):
                self.errors.append(f"{where}: '{outer}'일 때만 보이는 「{block.title}」 안에서 보일 수 없는 조건입니다: '{when}'")

    def _check_shown(self, whens: Sequence[When | None], where: str, what: str) -> None:
        """Content that is there must be there for every reader, whatever they choose."""
        conditional = [when for when in whens if when is not None]
        if not whens or len(conditional) < len(whens):
            return
        for chosen in self._combinations(conditional):
            if not any(when.matches(chosen) for when in conditional):
                shown = ", ".join(f"{name}={value}" for name, value in chosen.items())
                self.errors.append(f"{where}: {what}에 보일 내용이 없는 조건이 있습니다: {shown}")
                return

    # --- steps -------------------------------------------------------------------------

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

        outline_only = set(step.parts) <= {*OUTLINE_PARTS, *SITUATION_PARTS}
        for name in dict.fromkeys(OUTLINE_PARTS if outline_only else (*OUTLINE_PARTS, *PARTS)):
            block = step.parts.get(name)
            if block is None or not (block.lines or block.entries):
                self.errors.append(f"{where}: '{name}' 내용이 필요합니다")
        for name, block in step.parts.items():
            if name not in (SUMMARY, OTHER_TITLE, FIELD_NOTES):
                self._check_marks(block, where, name)
            if name in LIST_PARTS:
                self._check_lines(block, where, name)
            if name in (SUMMARY, TASK, NEEDS, REVIEW, RESULT, ORDER):
                self._check_shown([line.when for line in block.lines], where, f"'{name}'")

        checks = {
            ORDER: self._check_order, PROMPT: self._check_prompt, STUCK: self._check_stuck,
            WALKTHROUGH: self._check_walkthrough, EFFECTS: self._check_effects, OTHER_TITLE: self._check_other_title,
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
                    if part not in CODE_PARTS:
                        self.errors.append(f"{where}: '{part}'에는 ``` 로 감싼 글을 쓰지 않습니다")
                else:
                    rows = [self._read_when(row, where) for row in code]
                    for when, text in rows:
                        if when and not text.strip():
                            self.errors.append(f"{where}: 조건 뒤에 내용이 없습니다: '{when}'")
                    block.lines.append(Line("\n".join(text for _, text in rows), code=True, rows=rows))
                    code = None
            elif code is not None:
                code.append(line)
            elif entry := ENTRY_RE.match(line):
                if part not in GROUPED_PARTS:
                    self.errors.append(f"{where}: '{part}'에는 '####' 제목을 쓰지 않습니다")
                when, title = self._read_when(entry.group(1).strip(), where)
                if not title:
                    self.errors.append(f"{where}: '{part}'의 '####' 뒤에 제목이 없습니다: {line!r}")
                block = Block(title, when)
                root.entries.append(block)
            elif line.strip():
                parsed = self._read_line(line, where, step)
                if parsed.text:
                    block.lines.append(parsed)
                elif parsed.when:
                    self.errors.append(f"{where}: 조건 뒤에 내용이 없습니다: '{parsed.when}'")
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
        when, text = self._read_when(text[2:].strip() if bullet else text, where)
        return Line(text, marks, bullet, when=when)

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
        always = [line.marks for line in block.lines if line.when is None]
        cited = [row for marks in (block.marks, *always) for row in marks.evidence]
        if len({urlparse(row.url).netloc or row.source for row in cited}) < MIN_ORDER_SOURCES:
            self.errors.append(f"{where}: '{ORDER}'에는 서로 다른 출처가 {MIN_ORDER_SOURCES}개 이상 필요합니다")

    def _check_prompt(self, block: Block, where: str) -> None:
        if not any(line.code and line.text.strip() for line in block.lines):
            self.errors.append(f"{where}: '{PROMPT}'에 ``` 로 감싼 글이 필요합니다")
        self._check_code_shown(block, where, PROMPT)
        for question in block.entries:
            self._check_question(question, where)
        whens = [question.when for question in block.entries]
        for chosen in self._combinations([when for when in whens if when]) if whens else ():
            count = sum(when is None or when.matches(chosen) for when in whens)
            if not MIN_QUESTIONS <= count <= MAX_QUESTIONS:
                shown = ", ".join(f"{name}={value}" for name, value in chosen.items())
                self.errors.append(
                    f"{where}: '{PROMPT}'의 물음은 언제나 {MIN_QUESTIONS}~{MAX_QUESTIONS}개가 보여야 합니다. {count}개인 조건: {shown}"
                )
                break

    def _check_question(self, question: Block, where: str) -> None:
        what = f"'{PROMPT}'의 물음 「{question.title}」"
        if any(line.code for line in question.lines):
            self.errors.append(f"{where}: ``` 로 감싼 글은 첫 물음 앞에 적습니다: 「{question.title}」")
            return
        self._check_lines(question, where, PROMPT, (ANSWER, TERM))
        self._check_reachable(question, question.when, where)
        for line in question.named(ANSWER):
            self._reject_condition(line.when, where, f"{what}의 답")
        for line in question.named(TERM):
            if not line.text or not line.marks.evidence:
                self.errors.append(f"{where}: {what}의 용어에는 근거가 필요합니다: {line.text!r}")
        if question.lines and question.lines[0].text.startswith(f"{TERM}:"):
            self.errors.append(f"{where}: {what}의 '- {TERM}: …'은 답 아래에 적습니다")
        answers = read_answers(question)
        if len(answers) < MIN_ANSWERS:
            self.errors.append(f"{where}: {what}에는 '- {ANSWER}: 짧은 답 | AI에게 할 말'이 {MIN_ANSWERS}개 이상 필요합니다")
        if not all(answer.label and answer.request for answer in answers):
            self.errors.append(f"{where}: {what}의 답은 '짧은 답 | AI에게 할 말'로 적습니다")
        if len({answer.label for answer in answers}) < len(answers):
            self.errors.append(f"{where}: {what}에 같은 답이 두 번 나옵니다")

    def _check_code_shown(self, block: Block, where: str, part: str) -> None:
        for line in block.lines:
            self._check_shown([when for when, text in line.rows if text.strip()], where, f"'{part}'의 요청문")

    def _check_effects(self, block: Block, where: str) -> None:
        if block.marks:
            self.errors.append(f"{where}: '{EFFECTS}'의 표시는 줄마다 적습니다")
        for line in block.lines:
            if line.when is None or line.when.by_default:
                self.errors.append(f"{where}: '{EFFECTS}'의 줄은 기본값이 아닌 '{{조건=값}}'으로 시작합니다: {line.text!r}")
            if not line.marks:
                self._unmarked(where, EFFECTS, line.text)

    def _check_other_title(self, block: Block, where: str) -> None:
        line = block.lines[0] if len(block.lines) == 1 else None
        if line is None or line.when is None or line.when.by_default or line.marks or block.marks:
            self.errors.append(f"{where}: '{OTHER_TITLE}'에는 기본값이 아닌 '- {{조건=값}} 이름' 한 줄만 표시 없이 적습니다")

    def _check_stuck(self, block: Block, where: str) -> None:
        readers = (FIRST_TIME, EXPERIENCED)
        self._check_lines(block, where, STUCK, readers)
        for reader in readers:
            if not block.values(reader):
                self.errors.append(f"{where}: '{STUCK}'에 '- {reader}: …' 줄이 필요합니다")
            self._check_shown([line.when for line in block.named(reader)], where, f"'{STUCK}'의 '{reader}'")
        for entry in block.entries:
            self._check_code_shown(entry, where, STUCK)
            self._check_reachable(entry, entry.when, where)

    def _check_walkthrough(self, block: Block, where: str) -> None:
        if len(block.values(WALKTHROUGH_TOOL)) != 1 or not block.entries:
            self.errors.append(f"{where}: '{WALKTHROUGH}'에 '- {WALKTHROUGH_TOOL}: …' 한 줄과 '#### 제목'이 필요합니다")
        self._check_lines(block, where, WALKTHROUGH, (WALKTHROUGH_TOOL, WALKTHROUGH_NOTE))
        condition = next((line.when for line in block.named(WALKTHROUGH_TOOL)), None)
        for line in block.named(WALKTHROUGH_NOTE):
            self._reject_condition(line.when, where, f"'{WALKTHROUGH}'의 '{WALKTHROUGH_NOTE}'")
        for entry in block.entries:
            self._reject_condition(entry.when, where, f"'{WALKTHROUGH}'의 「{entry.title}」")
            self._check_reachable(entry, condition, where)
            self._check_shown([line.when for line in entry.named(CHECK)], where, f"'{WALKTHROUGH}'의 「{entry.title}」 {CHECK}")
            self._check_lines(entry, where, WALKTHROUGH, (CHECK, MORE, MORE_FIRST_TIME), text_allowed=True)
            if not entry.values(CHECK):
                self.errors.append(f"{where}: '{WALKTHROUGH}'의 「{entry.title}」에 '- {CHECK}: …' 줄이 필요합니다")
            for value in entry.values(MORE) + entry.values(MORE_FIRST_TIME):
                question, _, answer = value.partition("|")
                if not question.strip() or not answer.strip():
                    self.errors.append(f"{where}: '물음 | 답' 형식이 아닙니다: {value!r}")

    def _reject_condition(self, when: When | None, where: str, what: str) -> None:
        if when is not None:
            self.errors.append(f"{where}: {what}에는 조건을 쓰지 않습니다: '{when}'")

    def _check_names(self, block: Block, tools: list[str], where: str) -> None:
        if not block.entries:
            self.errors.append(f"{where}: '{NAMES}'에 '#### 하는 일'이 필요합니다")
        for line in block.lines:
            self.errors.append(f"{where}: '{NAMES}'의 줄은 '#### 하는 일' 아래에 적습니다: {line.text!r}")
        self._check_shown([entry.when for entry in block.entries], where, f"'{NAMES}'")
        for entry in block.entries:
            for line in entry.lines:
                self._reject_condition(line.when, where, f"'{NAMES}'의 「{entry.title}」 아래 줄")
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
        for name in (GO_ON, GO_BACK):
            self._check_shown([line.when for line in block.named(name)], where, f"'{GATE}'의 '{name}'")
        for line in block.named(GO_BACK):
            target, _, reason = (piece.strip() for piece in line.text.partition("|"))
            if reason and target.isdigit() and 1 <= int(target) < number:
                go_back.append(GoBack(int(target), reason, line.marks, line.when))
            else:
                self.errors.append(f"{where}: '- {GO_BACK}: 앞 단계 번호 | 까닭' 형식이 아닙니다: {line.text!r}")
        if number > 1 and not go_back:
            self.errors.append(f"{where}: '{GATE}'에 '- {GO_BACK}: 앞 단계 번호 | 까닭' 줄이 필요합니다")
        return go_back
