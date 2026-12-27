#!/usr/bin/env python3
"""Build one self-contained work-order page per job source: docs/jobs/<id>.md -> _site/<id>.html."""

from __future__ import annotations

import argparse
import json
import re
import sys
from html import escape
from pathlib import Path

try:
    from build_dictionary_html import compact_css, compact_js
    from job_source import (
        CASE_TERMS, CHECK, EFFECTS, EXPERIENCED, FIELD_NOTES, FIRST_TIME, GATE, GO_ON, INTRO, MORE, MORE_FIRST_TIME,
        NAME_NOTE, NAMES, NCS, NEEDS, NONE, ORDER, OTHER_TITLE, PROMPT, RESULT, REVIEW, STUCK, SUMMARY, TASK, TITLE,
        TOOLS, TRIED, WALKTHROUGH, WALKTHROUGH_NOTE, WALKTHROUGH_TOOL, Block, Condition, Evidence, Job, JobSourceError,
        Line, Marks, Step, When, load_job, read_answers,
    )
except ImportError:  # pragma: no cover
    from scripts.build_dictionary_html import compact_css, compact_js
    from scripts.job_source import (
        CASE_TERMS, CHECK, EFFECTS, EXPERIENCED, FIELD_NOTES, FIRST_TIME, GATE, GO_ON, INTRO, MORE, MORE_FIRST_TIME,
        NAME_NOTE, NAMES, NCS, NEEDS, NONE, ORDER, OTHER_TITLE, PROMPT, RESULT, REVIEW, STUCK, SUMMARY, TASK, TITLE,
        TOOLS, TRIED, WALKTHROUGH, WALKTHROUGH_NOTE, WALKTHROUGH_TOOL, Block, Condition, Evidence, Job, JobSourceError,
        Line, Marks, Step, When, load_job, read_answers,
    )

JOBS_DIR_REL = Path("docs/jobs")
OUTPUT_DIR_REL = Path("_site")
WEB_DIR_REL = Path("web/job-page")
TOKENS_CSS_REL = Path("web/ux-ui-dictionary/styles/01-tokens.css")

SUGGESTION_TAG = '<span class="tag">사이트 제안</span>'
UNVERIFIED_TAG = '<span class="tag tag-warning" data-unverified>확인 못 함</span>'
KEY_RE = re.compile(r"`([^`]+)`")
PLACEHOLDER_RE = re.compile(r"\{\{(\w+)\}\}")


def job_page_paths(repo_root: Path) -> list[tuple[Path, Path]]:
    """Each job source with the page it builds."""
    return [
        (source, repo_root / OUTPUT_DIR_REL / f"{source.stem}.html")
        for source in sorted((repo_root / JOBS_DIR_REL).glob("*.md"))
    ]


# --- pieces ----------------------------------------------------------------------


def _inline(text: str) -> str:
    """Escape text and show `키` as a keyboard key."""
    return KEY_RE.sub(r"<kbd>\1</kbd>", escape(text))


def _shown_when(when: When | None) -> str:
    """Attributes for content of one condition. page.js reads them; without it the default shows."""
    return f' data-when="{escape(str(when))}"{"" if when.by_default else " hidden"}' if when else ""


def _shown_unless(when: When) -> str:
    return f' data-unless="{escape(str(when))}"{" hidden" if when.by_default else ""}'


def _tags(marks: Marks) -> str:
    return (f" {SUGGESTION_TAG}" if marks.suggestion else "") + (f" {UNVERIFIED_TAG}" if marks.unverified else "")


def _evidence(rows: list[Evidence], label: str = "근거 {count}개 보기", css_class: str = "evidence") -> str:
    rows = list(dict.fromkeys(rows))
    if not rows:
        return ""
    items = []
    for row in rows:
        source = escape(row.source)
        if row.url:
            source = f'<a href="{escape(row.url)}" target="_blank" rel="noopener">{source}</a>'
        items.append(
            f"<li>{escape(row.claim)}<br><small>{source} · {escape(row.version)} · "
            f"확인한 날 {escape(row.checked_on)} · “{escape(row.quote)}”</small></li>"
        )
    return (
        f'<details class="{css_class}"><summary>{label.format(count=len(rows))}</summary>'
        f'<ul>{"".join(items)}</ul></details>'
    )


def _marked(line: Line) -> str:
    return _inline(line.text) + _tags(line.marks)


def _list(lines: list[Line]) -> str:
    items = "".join(f"<li{_shown_when(line.when)}>{_marked(line)}{_evidence(line.marks.evidence)}</li>" for line in lines)
    return f"<ul>{items}</ul>"


def _check_list(lines: list[Line], step_number: int, kind: str) -> str:
    """Checkable items for one step; hidden items do not count toward progress."""
    items = []
    for index, line in enumerate(lines, start=1):
        check_id = f"{step_number}-{kind}-{index}"
        items.append(
            f"<li{_shown_when(line.when)}>"
            f'<label class="check-item"><input type="checkbox" data-check="{check_id}">'
            f"<span>{_marked(line)}</span></label>{_evidence(line.marks.evidence)}</li>"
        )
    return f'<ul class="checklist">{"".join(items)}</ul>'


def _paragraph(line: Line) -> str:
    body = f"<p>{_marked(line)}</p>{_evidence(line.marks.evidence)}"
    return f"<div{_shown_when(line.when)}>{body}</div>" if line.when else body


def _heading(text: str, marks: Marks, level: int = 3) -> str:
    return f"<h{level}>{escape(text)}{_tags(marks)}</h{level}>"


def _part(name: str, body: str, css_class: str = "part", extra: str = "") -> str:
    return f'<section class="{css_class}" data-part="{escape(name)}"{extra}>{body}</section>'


def _plain_part(name: str, block: Block) -> str:
    """A part that is only a list or only paragraphs."""
    as_list = all(line.bullet for line in block.lines)
    body = _list(block.lines) if as_list else "".join(map(_paragraph, block.lines))
    return _part(name, _heading(name, block.marks) + body + _evidence(block.marks.evidence))


def _prompt_box(line: Line, box_id: str, extra_rows: str = "") -> str:
    """Each row is its own element, so the copy holds only the rows on screen."""
    rows = "".join(f"<span data-row{_shown_when(when)}>{escape(text)}\n</span>" for when, text in line.rows)
    return (
        f'<pre id="{box_id}">{rows}{extra_rows}</pre>'
        f'<button type="button" data-copy="{box_id}">요청문 복사</button>'
        f'<p class="status" role="status" id="{box_id}-status"></p>'
    )


def _text_and_prompts(lines: list[Line], id_prefix: str, first_request_rows: str = "") -> str:
    pieces = []
    for index, line in enumerate(lines, start=1):
        if line.code:
            pieces.append(_prompt_box(line, f"{id_prefix}-{index}", first_request_rows))
            first_request_rows = ""
        else:
            pieces.append(_paragraph(line))
    return "".join(pieces)


# --- parts of a step ---------------------------------------------------------------


def _question_set(question: Block, name: str) -> str:
    """One question to settle. Until it is answered, the request tells the AI to ask."""
    options = [f'<label><input type="radio" name="{name}" data-answer="{name}" value="0" checked>아직 못 정했어요</label>']
    evidence, term_evidence = list(question.marks.evidence), []
    for value, answer in enumerate(read_answers(question), start=1):
        terms = "".join(
            f'<span class="muted"{_shown_when(term.when)}> ({_inline(term.text)})</span>' for term in answer.terms
        )
        options.append(
            f'<label><input type="radio" name="{name}" data-answer="{name}" value="{value}">'
            f"<span>{_inline(answer.label)}{_tags(answer.marks)}{terms}</span></label>"
        )
        evidence += answer.marks.evidence
        term_evidence += [
            f"<div{_shown_when(term.when)}>{_evidence(term.marks.evidence, escape(term.text) + ' 근거 {count}개 보기')}</div>"
            for term in answer.terms
        ]
    return (
        f'<fieldset class="question" data-question{_shown_when(question.when)}>'
        f'<legend>{_inline(question.title)}{_tags(question.marks)}</legend>{"".join(options)}{_evidence(evidence)}{"".join(term_evidence)}</fieldset>'
    )


def _question_rows(question: Block, name: str) -> str:
    """What the request says for each answer. The script shows the row of the picked one."""
    texts = [f"{question.title} 아직 못 정했어. 만들기 전에 나에게 물어봐 줘."]
    texts += [answer.request for answer in read_answers(question)]
    rows = "".join(
        f'<span data-row data-answer-row="{name}" data-value="{value}"{" hidden" if value else ""}>- {escape(text)}\n</span>'
        for value, text in enumerate(texts)
    )
    return f"<span{_shown_when(question.when)}>{rows}</span>"


def _prompt_part(step: Step) -> str:
    """The questions come first, and their answers end the first request."""
    block = step.parts[PROMPT]
    named = [(question, f"ask-{step.number}-{index}") for index, question in enumerate(block.entries, start=1)]
    questions = answer_rows = ""
    if named:
        questions = (
            "<h4>먼저 정할 것</h4><p>고른 답이 아래 요청문에 들어갑니다. 못 정한 것은 AI가 먼저 물어보게 합니다. "
            "괄호 안의 용어는 몰라도 됩니다.</p>" + "".join(_question_set(*pair) for pair in named)
        )
        answer_rows = "<span data-row>\n정한 것과 물어볼 것\n</span>" + "".join(_question_rows(*pair) for pair in named)
    body = (
        _heading("AI에게 이렇게 시키세요", block.marks) + questions
        + _text_and_prompts(block.lines, f"prompt-{step.number}", answer_rows)
        + '<p><a href="#how-to-ask">말로 시키는 방법과 주의할 점</a></p>'
    )
    return _part(PROMPT, body + _evidence(block.marks.evidence), extra=' data-way-panel="ai"')


def _way_choice(walkthrough: Block) -> str:
    """The walkthrough's 도구 line may carry the condition the walkthrough is for."""
    when = walkthrough.named(WALKTHROUGH_TOOL)[0].when
    other = f"<p{_shown_unless(when)}>고른 상황에 맞는 해 보기는 아직 없습니다. AI와 함께 합니다.</p>" if when else ""
    return (
        f'{other}<div class="part" data-way-choice="{escape(str(when or ""))}" hidden><h3>어떻게 할까요?</h3>'
        "<p>둘 다 같은 일을 합니다. 하나만 고르세요.</p>"
        '<div class="actions"><button type="button" data-way="ai">AI와 함께 하기</button>'
        '<button type="button" data-way="self">직접 따라 하기</button></div></div>'
    )


def _question(line: Line, state: str = "") -> str:
    question, _, answer = (piece.strip() for piece in line.text.partition("|"))
    return (
        f"<details{state}{_shown_when(line.when)}><summary>{_inline(question)}</summary>"
        f"{_paragraph(Line(answer, line.marks))}</details>"
    )


def _walkthrough_part(block: Block) -> str:
    intro = [f"{block.values(WALKTHROUGH_TOOL)[0]} 기준입니다.", *block.values(WALKTHROUGH_NOTE),
             "다른 도구의 해 보기는 준비 중입니다."]
    items = []
    for entry in block.entries:
        item = [_heading(entry.title, entry.marks, 4)]
        item += [_paragraph(line) for line in entry.lines if not line.bullet]
        item += [
            f'<div{_shown_when(line.when)}><p class="check"><strong>확인:</strong> {_marked(line)}</p>'
            f"{_evidence(line.marks.evidence)}</div>"
            for line in entry.named(CHECK)
        ]
        item += [_question(line, " open") for line in entry.named(MORE_FIRST_TIME)]
        item += [_question(line) for line in entry.named(MORE)]
        items.append(f'<li>{"".join(item)}{_evidence(entry.marks.evidence)}</li>')
    body = f'<h3>직접 따라 하기</h3><p>{_inline(" ".join(intro))}</p><ol class="walkthrough">{"".join(items)}</ol>'
    return _part(WALKTHROUGH, body, extra=' data-way-panel="self"')


def _for_tool(tool: str, tools: list[str]) -> str:
    return _shown_when(When(((TOOLS, (tool,)),), by_default=tool == tools[0]))


def _names_part(step: Step, tools: list[str]) -> str:
    """The chosen tool's names come first. The full table opens on demand."""
    pairs, table_rows, notes = [], [], []
    for entry in step.parts[NAMES].entries:
        title, shown = escape(entry.title), _shown_when(entry.when)
        names = [entry.named(tool)[0] for tool in tools]
        chosen = "".join(f"<span{_for_tool(tool, tools)}>{_marked(name)}</span>" for tool, name in zip(tools, names))
        pairs.append(f"<div{shown}><dt>{title}</dt><dd>{chosen}</dd></div>")
        cells = "".join(f"<td>{_marked(name)}</td>" for name in names)
        table_rows.append(f'<tr{shown}><th scope="row">{title}</th>{cells}</tr>')
        extra = "".join(map(_paragraph, entry.named(NAME_NOTE)))
        evidence = entry.marks.evidence + [row for name in names for row in name.marks.evidence]
        notes.append(f"<div{shown}>{_heading(entry.title, entry.marks, 4)}{extra}{_evidence(evidence)}</div>")
    head = "".join(f'<th scope="col">{escape(tool)}</th>' for tool in tools)
    heading = "".join(f"<span{_for_tool(tool, tools)}>{escape(tool)}</span>" for tool in tools)
    return _part(
        NAMES,
        f'<h3>{heading}에서는 이렇게 부릅니다</h3><dl class="names">{"".join(pairs)}</dl>'
        "<details><summary>다른 도구의 이름과 근거 보기</summary>"
        f'<div class="table-scroll" tabindex="0" role="region" aria-label="{step.number}번 단계의 도구별 이름 표">'
        f'<table><thead><tr><th scope="col">하는 일</th>{head}</tr></thead>'
        f'<tbody>{"".join(table_rows)}</tbody></table></div>{"".join(notes)}</details>',
    )


def _step_link(number: int, label: str, css_class: str = "button", marks: Marks | None = None,
               when: When | None = None) -> str:
    tags = _tags(marks) if marks else ""
    return f'<a class="{css_class}" href="#step-{number}"{_shown_when(when)}>{escape(label)}{tags}</a>'


def _moves(step: Step, last: int) -> str:
    """Ways on and back. An unwritten step has no reasons to go back yet, so it offers the one before."""
    links = []
    if step.written:
        if step.number < last:
            links.append(
                f'<button type="button" class="button-primary" data-mark-done="{step.number}" '
                f'data-next-step="{step.number + 1}">됐어요, {step.number + 1}번으로</button>'
            )
        else:
            links.append(
                f'<button type="button" class="button-primary" data-mark-done="{step.number}">'
                "됐어요, 마지막 단계 끝</button>"
            )
        links.append(f'<button type="button" data-go-stuck="{step.number}">막혔어요</button>')
        links += [
            _step_link(back.target, f"{back.reason} → {back.target}번으로", marks=back.marks, when=back.when)
            for back in step.go_back
        ]
    else:
        if step.number < last:
            links.append(_step_link(step.number + 1, f"{step.number + 1}번으로", "button button-primary"))
        if step.number > 1:
            links.append(_step_link(step.number - 1, f"{step.number - 1}번으로 돌아가기"))
    links.append('<button type="button" data-go-order>전체 순서 보기</button>')
    ending = "" if step.number < last else "<p>마지막 단계입니다. 고칠 것이 생기면 그 일이 있는 단계로 돌아갑니다.</p>"
    return (
        f'{ending}<div class="actions" data-moves>{"".join(links)}</div>'
        '<p class="status" role="status" data-step-done-status></p>'
    )


def _review_part(step: Step) -> str:
    block = step.parts[REVIEW]
    return _part(REVIEW, _heading(REVIEW, block.marks) + _check_list(block.lines, step.number, "review") + _evidence(block.marks.evidence))


def _gate_part(step: Step, last: int) -> str:
    block = step.parts[GATE]
    body = _heading("다음으로 가도 되나요?", block.marks) + _check_list(block.named(GO_ON), step.number, "gate")
    evidence = block.marks.evidence + [row for back in step.go_back for row in back.marks.evidence]
    return _part(GATE, body + _evidence(evidence) + _moves(step, last), "part box")


def _field_notes_part(step: Step) -> str:
    """Curated reader notes copied into the job source by a maintainer."""
    block = step.parts.get(FIELD_NOTES)
    if block is None or not block.lines:
        return ""
    return _part(FIELD_NOTES, f"<h3>{FIELD_NOTES}</h3>{_list(block.lines)}", "part box", " data-field-notes")


def _note_form_part(step: Step) -> str:
    """Optional local note for this step. Never sent until the reader clicks send."""
    ai_id = f"note-ai-{step.number}"
    text_id = f"note-text-{step.number}"
    return (
        f'<section class="part box note-form" data-note-form="{step.number}">'
        '<h3>후기 남기기 <span class="muted">(선택)</span></h3>'
        f'<label for="{ai_id}">쓴 AI</label>'
        f'<input id="{ai_id}" type="text" maxlength="60" data-note-field="ai" data-note-step="{step.number}">'
        f'<label for="{text_id}">무엇이 됐고 어디서 막혔는지</label>'
        f'<textarea id="{text_id}" rows="3" maxlength="600" data-note-field="text" data-note-step="{step.number}"></textarea>'
        '<p class="muted" role="status" data-note-status>적으면 바로 이 기기에 저장됩니다. 이름, 비밀번호, 회사 자료는 적지 마세요.</p>'
        "</section>"
    )


def _stuck_part(step: Step) -> str:
    block = step.parts[STUCK]
    body = [f'<h3 tabindex="-1" data-stuck-heading>막히는 곳{_tags(block.marks)}</h3>']
    for label, reader in (("처음이라면", FIRST_TIME), ("해 본 적이 있다면", EXPERIENCED)):
        body.append(f"<h4>{label}</h4>{_list(block.named(reader))}")
    for index, entry in enumerate(block.entries, start=1):
        content = _text_and_prompts(entry.lines, f"stuck-{step.number}-{index}")
        body.append(
            f"<details{_shown_when(entry.when)}><summary>{escape(entry.title)}{_tags(entry.marks)}</summary>"
            f"{content}{_evidence(entry.marks.evidence)}</details>"
        )
    return _part(STUCK, "".join(body) + _evidence(block.marks.evidence))


def _references(step: Step, job: Job) -> str:
    folded = []
    for term, label in CASE_TERMS.items():
        rows = [row for row in job.evidence if row.step == step.number and row.term == term]
        folded.append(_evidence(rows, label + " {count}개", "reference"))
    order = step.parts[ORDER]
    folded.append(
        f'<details class="reference"><summary>공식 과정에서 본 차례{_tags(order.marks)}</summary>'
        f"{_list(order.lines)}{_evidence(order.marks.evidence)}</details>"
    )
    return f'<section class="part" data-references><h3>참고 자료</h3>{"".join(folded)}</section>'


def _summary(step: Step) -> str:
    return " ".join(f"<span{_shown_when(line.when)}>{_inline(line.text)}</span>" for line in step.parts[SUMMARY].lines)


def _title(step: Step) -> str:
    """The step's name, which one condition may change."""
    if OTHER_TITLE not in step.parts:
        return escape(step.title)
    other = step.parts[OTHER_TITLE].lines[0]
    return (
        f"<span{_shown_unless(other.when)}>{escape(step.title)}</span>"
        f"<span{_shown_when(other.when)}>{escape(other.text)}</span>"
    )


def _effects_part(step: Step) -> str:
    """What the reader's choices change here. Nothing shows until one of them does."""
    block = step.parts.get(EFFECTS)
    if block is None:
        return ""
    body = f"<h3>{EFFECTS}</h3>{_list(block.lines)}"
    return _part(EFFECTS, body, "part box", " data-effects hidden")


def _written_body(step: Step, job: Job) -> str:
    walkthrough = step.parts.get(WALKTHROUGH)
    return "".join(
        (
            _plain_part(TASK, step.parts[TASK]),
            f'<div class="pair">{_plain_part(NEEDS, step.parts[NEEDS])}{_plain_part(RESULT, step.parts[RESULT])}</div>',
            _way_choice(walkthrough) if walkthrough else "",
            _prompt_part(step),
            _walkthrough_part(walkthrough) if walkthrough else "",
            _names_part(step, job.tools),
            _review_part(step),
            _gate_part(step, len(job.steps)),
            _stuck_part(step),
            _field_notes_part(step),
            _note_form_part(step),
        )
    )


def _unwritten_body(step: Step, job: Job) -> str:
    links = "".join(
        " " + _step_link(other.number, f"{other.number}번 보기", "text-link")
        for other in job.steps if other.written
    )
    return (
        f'<p class="notice" data-unwritten>이 단계는 아직 채우지 않았습니다. 지금은 요약만 있습니다.{links}</p>'
        f"{_plain_part(RESULT, step.parts[RESULT])}{_moves(step, len(job.steps))}"
    )


def _step(step: Step, job: Job) -> str:
    heading_id = f"step-{step.number}-title"
    body = _written_body(step, job) if step.written else _unwritten_body(step, job)
    return (
        f'<section class="step" id="step-{step.number}" data-step="{step.number}" aria-labelledby="{heading_id}">'
        f'<h2 id="{heading_id}" tabindex="-1" data-step-heading>{step.number}. {_title(step)}</h2>'
        f'<p class="lead">{_summary(step)}</p>{_effects_part(step)}{body}{_references(step, job)}</section>'
    )


# --- page --------------------------------------------------------------------------


def _status(job: Job) -> str:
    total = len(job.steps)
    amount = f"{total}단계 가운데 {job.written_count}단계를 끝까지 채웠습니다."
    tried = job.fields[TRIED]
    tried_text = "자료로 확인함, 직접 해 본 기록 없음" if tried == NONE else f"직접 해 본 기록: {tried}"
    notes = [amount, tried_text]
    if job.expert_check:
        notes.append(f"전문가 확인: {job.expert_check[0]} ({job.expert_check[1]})")
    elif job.required_gate == "expert":
        notes.append("전문가 확인 기록이 없어 준비 중입니다.")
    if job.safety_check:
        notes.append(f"안전 확인: {job.safety_check[0]} ({job.safety_check[1]})")
    elif job.required_gate == "safety":
        notes.append("안전 확인 기록이 없어 준비 중입니다.")
    return f'<p data-job-status><span class="tag">{job.status}</span> {escape(" ".join(notes))}</p>'


def _order_nav(job: Job) -> str:
    items = []
    for step in job.steps:
        note = "" if step.written else '<span class="tag">요약만 있음</span>'
        items.append(
            f'<li><a href="#step-{step.number}" data-step-link="{step.number}">'
            f"<strong data-step-title>{step.number}. {_title(step)}</strong>"
            f'<span>{_summary(step)}</span>{note}'
            '<span class="tag tag-changed" data-changed hidden>내 상황에서 달라짐</span>'
            '<span class="tag" data-step-state hidden></span>'
            '<span class="tag" data-step-progress hidden></span></a></li>'
        )
    return f'<nav class="order" aria-label="전체 순서" data-order><ol>{"".join(items)}</ol></nav>'


def _picker_input(condition: Condition, value: str, label: str, kind: str, sentence: str = "") -> str:
    title = f' title="{escape(sentence)}"' if sentence else ""
    group = ' name="tool"' if kind == "radio" else ""
    return (
        f'<label{title}><input type="{kind}"{group} data-condition="{escape(condition.name)}" value="{escape(value)}"{title}>'
        f"{escape(label)}</label>"
    )


def _picker(job: Job) -> str:
    """The reader's situation. It stays hidden without the script, which leaves the default content."""
    tools, *others = job.conditions
    rules = {
        condition.name: {
            "values": condition.values,
            "fixed": {tool: {"value": value, "reason": reason} for tool, (value, reason) in condition.fixed.items()},
        }
        for condition in job.conditions
    }
    tool_inputs = "".join(_picker_input(tools, choice.value, choice.label, "radio") for choice in tools.choices)
    boxes = "".join(
        _picker_input(condition, choice.value, choice.label, "checkbox", choice.sentence)
        for condition in others for choice in condition.choices[1:]
    )
    situation = f"<fieldset><legend>상황</legend>{boxes}</fieldset>" if boxes else ""
    return (
        f'<details class="picker" data-picker="{escape(job.name)}" data-conditions="{escape(json.dumps(rules, ensure_ascii=False))}" hidden>'
        "<summary><h2>내 상황</h2> <span data-picked></span></summary>"
        '<p class="muted">해당하는 것만 고르세요. 고르지 않아도 전체 내용이 나옵니다.</p>'
        f"<fieldset><legend>{TOOLS}</legend>{tool_inputs}</fieldset>{situation}"
        '<div class="picker-result"><p role="status" data-picker-status></p>'
        '<button type="button" data-clear hidden>모두 지우기</button></div></details>'
        # Outside the picker, which a phone folds.
        '<p class="notice storage-notice" role="status" data-storage-notice hidden></p>'
    )


def render_job(job: Job, repo_root: Path) -> str:
    web_dir = repo_root / WEB_DIR_REL
    styles = (repo_root / TOKENS_CSS_REL, web_dir / "page.css")
    values = {
        "TITLE": escape(job.fields[TITLE]),
        "NCS": escape(job.fields[NCS]),
        "INTRO": _inline(job.fields[INTRO]),
        "ORDER_NOTE": _paragraph(job.order_note),
        "STATUS": _status(job),
        "PICKER": _picker(job),
        "ORDER": _order_nav(job),
        "STEPS": "".join(_step(step, job) for step in job.steps),
        "STYLES": "\n".join(compact_css(path.read_text(encoding="utf-8")) for path in styles),
        "SCRIPT": compact_js((web_dir / "page.js").read_text(encoding="utf-8")),
    }
    template = (web_dir / "template.html").read_text(encoding="utf-8")
    return PLACEHOLDER_RE.sub(lambda match: values[match.group(1)], template)


def build_job_pages(repo_root: Path) -> list[tuple[Path, Job]]:
    """Write every job page, or none of them when any source breaks a rule."""
    jobs: list[tuple[Path, Job]] = []
    errors: list[str] = []
    for source, page in job_page_paths(repo_root):
        try:
            jobs.append((page, load_job(source)))
        except JobSourceError as exc:
            errors.extend(exc.errors)
    if errors:
        raise JobSourceError(errors)
    for page, job in jobs:
        page.parent.mkdir(parents=True, exist_ok=True)
        page.write_text(render_job(job, repo_root), encoding="utf-8", newline="\n")
    return jobs


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Build one self-contained work-order page per job.")
    parser.add_argument(
        "--repo-root", type=Path, default=Path(__file__).resolve().parent.parent, help="Repository root directory."
    )
    repo_root = parser.parse_args(argv).repo_root.resolve()
    try:
        jobs = build_job_pages(repo_root)
    except JobSourceError as exc:
        for message in exc.errors:
            print(f"ERROR: {message}", file=sys.stderr)
        return 1
    for page, job in jobs:
        print(
            f"OK: Built {page.relative_to(repo_root).as_posix()} "
            f"(steps={job.written_count}/{len(job.steps)}, evidence={len(job.evidence)})"
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
