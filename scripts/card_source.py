#!/usr/bin/env python3
"""Read one dictionary's card source markdown into cards and chapters (ADR-0003).

Every dictionary uses the same layout:

- ``## N. 챕터 제목`` opens a chapter. Text before the chapter's first card is the
  chapter intro (its ``**주요 1차 출처**`` link list lives there).
- ``### 표제어`` opens a card inside the current chapter.
- ``#### 소제목`` opens one card field. Only the names in ``FIELD_NAMES`` are allowed.

Other ``##`` headings (목차, 개발 단계 안내, 부록) are not chapters and hold no cards.
Lines inside code fences are content, never headings. ``---`` lines are separators.

What differs between dictionaries (which fields are required, which may stay empty
with only a warning) comes in through ``DictionaryConfig``.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field, replace
from typing import Any

# Field names, in the order a card is written.
DEFINITION = "정의"
PLAIN_DESCRIPTION = "쉬운 설명"
EXAMPLE = "예시"
CAVEAT = "주의"
SIGNPOST = "이정표"
IMPORTANCE = "중요도"
SITUATIONS = "상황 문장"
ALIASES = "별칭"
INSTRUCTIONS = "지시 비교"
CONFUSABLES = "헷갈리는 말"
CONTEXT_EXCEPTION = "맥락 예외"
PROMPT_PREVIEW = "AI 프롬프트 미리보기"
STEPS = "확인 순서"
INQUIRY = "문의 예문"
PRACTICE_RULE = "실무 기준"
RELATED_STAGES = "연관 개발 단계"
FIELDS_OF_WORK = "분야"
AUDIENCES = "대상"
# ADR-0004: cards point at situations to check together, and may describe what one sees.
RELATED = "함께 살필 상황"
VISIBLE_SIGN = "보이는 모습"

TEXT_FIELDS = (
    PLAIN_DESCRIPTION, EXAMPLE,
    DEFINITION, CAVEAT, SIGNPOST, IMPORTANCE, VISIBLE_SIGN, CONTEXT_EXCEPTION, PROMPT_PREVIEW, INQUIRY, PRACTICE_RULE
)
LIST_FIELDS = (STEPS, SITUATIONS, ALIASES, RELATED_STAGES, FIELDS_OF_WORK, AUDIENCES)
FIELD_NAMES = (
    DEFINITION,
    PLAIN_DESCRIPTION,
    EXAMPLE,
    CAVEAT,
    SIGNPOST,
    IMPORTANCE,
    SITUATIONS,
    VISIBLE_SIGN,
    ALIASES,
    INSTRUCTIONS,
    CONFUSABLES,
    RELATED,
    CONTEXT_EXCEPTION,
    PROMPT_PREVIEW,
    STEPS,
    INQUIRY,
    PRACTICE_RULE,
    RELATED_STAGES,
    FIELDS_OF_WORK,
    AUDIENCES,
)

IMPORTANCE_VALUES = ("핵심", "알면 좋음")

INSTRUCTION_KINDS = {"나쁜 지시": "bad", "부족한 지시": "weak", "좋은 지시": "good"}
CONFUSABLE_PINNED_MARK = "위"
LEGACY_CARD_MARKER = "<!-- 기존 UX/UI 카드 -->"

CHAPTER_HEADING_RE = re.compile(r"^##\s+(\d+)\.\s+(.+)$")
CARD_HEADING_RE = re.compile(r"^###\s+(.+)$")
FIELD_HEADING_RE = re.compile(r"^####\s+(.+)$")
SUBHEADING_RE = re.compile(r"^#{4,6}(?:\s|$)")
LIST_ITEM_RE = re.compile(r"^-\s+(.+)$")
INSTRUCTION_RE = re.compile(
    r"^-\s+(나쁜 지시|부족한 지시|좋은 지시)(?:\s+\((사례|구성 예문)\))?\s*:\s*(.+)$"
)
# "- 표제어 | 왜 함께 보나" or, for a card in another dictionary, "- 개발 사전 > 표제어 | 왜 함께 보나".
RELATED_RE = re.compile(r"^(?:(?P<dictionary>[^|>]+?\s사전)\s*>\s*)?(?P<term>[^|>]+?)\s*\|\s*(?P<reason>.+)$")
INSTRUCTION_RESULT_RE = re.compile(r"^\s+-\s+결과\s*:\s*(.+)$")
MD_LINK_RE = re.compile(r"(?<!!)\[([^\]]+)\]\((https://[^)\s]+)\)")


@dataclass(frozen=True)
class DictionaryConfig:
    """What one dictionary demands of its cards."""

    label: str
    required_fields: tuple[str, ...] = (DEFINITION,)
    # Fields that may stay empty for now: an empty one is counted in a warning, not an error.
    deferred_fields: tuple[str, ...] = ()
    require_instruction_sources: bool = False
    numbered_chapters_only: bool = False
    # Inclusive (min, max) count of 함께 살필 상황 per card when the field is required.
    related_range: tuple[int, int] | None = None


UX_UI_DICTIONARY = DictionaryConfig(
    label="UX/UI",
    required_fields=(DEFINITION, IMPORTANCE, SITUATIONS, INSTRUCTIONS),
    deferred_fields=(SITUATIONS, INSTRUCTIONS),
    require_instruction_sources=True,
    related_range=(3, 5),
)

DEV_DICTIONARY = DictionaryConfig(
    label="개발",
    required_fields=(DEFINITION, IMPORTANCE, SITUATIONS, INSTRUCTIONS),
    require_instruction_sources=True,
    numbered_chapters_only=True,
)

RESEARCH_DICTIONARY = DictionaryConfig(
    label="리서치",
    required_fields=(DEFINITION, IMPORTANCE, SITUATIONS, INSTRUCTIONS, RELATED),
    require_instruction_sources=True,
    numbered_chapters_only=True,
    related_range=(3, 5),
)
TEST_DICTIONARY = replace(RESEARCH_DICTIONARY, label="테스트")
PLANNING_DICTIONARY = replace(RESEARCH_DICTIONARY, label="기획")
VISIBILITY_DICTIONARY = replace(RESEARCH_DICTIONARY, label="검색 노출")
AI_USE_DICTIONARY = replace(RESEARCH_DICTIONARY, label="AI 활용")
MARKETING_DICTIONARY = replace(RESEARCH_DICTIONARY, label="광고·마케팅")
GAME_DICTIONARY = replace(RESEARCH_DICTIONARY, label="게임 제작")
UNITY_DICTIONARY = replace(RESEARCH_DICTIONARY, label="유니티")
GODOT_DICTIONARY = replace(RESEARCH_DICTIONARY, label="고도")
UNREAL_DICTIONARY = replace(RESEARCH_DICTIONARY, label="언리얼")
MEDIA_DICTIONARY = replace(RESEARCH_DICTIONARY, label="이미지·영상 만들기")
LOCAL_AI_DICTIONARY = replace(RESEARCH_DICTIONARY, label="로컬 AI 모델")
COMPUTER_DICTIONARY = replace(RESEARCH_DICTIONARY, label="내 컴퓨터·기기")
PRIVACY_DICTIONARY = replace(RESEARCH_DICTIONARY, label="개인정보·프라이버시")
CONTRACT_TAX_DICTIONARY = replace(RESEARCH_DICTIONARY, label="계약·세금")


@dataclass
class Card:
    term: str
    chapter: int
    fields: dict[str, Any] = field(default_factory=dict)

    def get(self, name: str, default: Any = None) -> Any:
        return self.fields.get(name, default)


@dataclass
class Chapter:
    id: int
    title: str
    sources: list[dict[str, str]] = field(default_factory=list)


@dataclass
class ParsedDictionary:
    cards: list[Card]
    chapters: list[Chapter]
    warnings: list[str]

    def cards_in_chapter(self, chapter_id: int) -> list[Card]:
        return [card for card in self.cards if card.chapter == chapter_id]


class CardSourceError(ValueError):
    """The card source broke a rule. ``errors`` names each card and field at fault."""

    def __init__(self, errors: list[str]) -> None:
        super().__init__("\n".join(errors))
        self.errors = errors


@dataclass
class _RawCard:
    term: str
    chapter: int
    sections: list[tuple[str, list[str]]] = field(default_factory=list)
    stray_lines: list[str] = field(default_factory=list)
    legacy: bool = False


def _parse_sources(intro_lines: list[str]) -> list[dict[str, str]]:
    sources: list[dict[str, str]] = []
    seen: set[str] = set()
    for title, url in MD_LINK_RE.findall("\n".join(intro_lines)):
        cleaned = url.rstrip(".,;:")
        if cleaned not in seen:
            seen.add(cleaned)
            sources.append({"title": title.strip(), "url": cleaned})
    return sources


def _split_structure(markdown_text: str, config: DictionaryConfig, errors: list[str]) -> tuple[list[Chapter], list[_RawCard]]:
    chapters: list[Chapter] = []
    intros: dict[int, list[str]] = {}
    raw_cards: list[_RawCard] = []
    chapter_id: int | None = None
    card: _RawCard | None = None
    section_lines: list[str] | None = None
    in_fence = False

    for raw_line in markdown_text.splitlines():
        line = raw_line.rstrip()
        stripped = line.strip()

        if stripped.startswith("```"):
            in_fence = not in_fence
        elif not in_fence:
            if stripped.startswith("## ") or stripped == "##":
                match = CHAPTER_HEADING_RE.match(stripped)
                chapter_id = int(match.group(1)) if match else None
                if match:
                    if chapter_id in intros:
                        errors.append(f"[{config.label}] 챕터 번호 {chapter_id}이(가) 두 번 나옵니다")
                    chapters.append(Chapter(id=chapter_id, title=match.group(2).strip()))
                    intros[chapter_id] = []
                card, section_lines = None, None
                continue
            if chapter_id is None:
                orphan = CARD_HEADING_RE.match(stripped)
                if orphan and config.numbered_chapters_only:
                    errors.append(f"[{config.label}] '{orphan.group(1)}' 카드의 챕터가 필요합니다")
                continue
            if stripped == "###":
                errors.append(f"[{config.label}] 챕터 {chapter_id}의 카드에 표제어가 필요합니다")
            card_match = CARD_HEADING_RE.match(stripped)
            if card_match:
                card = _RawCard(term=card_match.group(1).strip(), chapter=chapter_id)
                raw_cards.append(card)
                section_lines = None
                continue
            field_match = FIELD_HEADING_RE.match(stripped)
            if field_match and card is not None:
                section_lines = []
                card.sections.append((field_match.group(1).strip(), section_lines))
                continue
            if card is not None and SUBHEADING_RE.match(stripped):
                errors.append(f"[{config.label}] '{card.term}' 카드: 알 수 없는 소제목 '{stripped}'")
                continue
            if stripped == "---":
                continue

        if chapter_id is None:
            continue
        if card is None:
            intros[chapter_id].append(line)
        elif not in_fence and section_lines is None and stripped == LEGACY_CARD_MARKER and config.deferred_fields:
            card.legacy = True
        elif section_lines is not None:
            section_lines.append(line)
        elif stripped:
            card.stray_lines.append(stripped)

    for chapter in chapters:
        chapter.sources = _parse_sources(intros.get(chapter.id, []))
    return chapters, raw_cards


def _trim(lines: list[str]) -> list[str]:
    start, end = 0, len(lines)
    while start < end and not lines[start].strip():
        start += 1
    while end > start and not lines[end - 1].strip():
        end -= 1
    return lines[start:end]


def _parse_list(lines: list[str], where: str, errors: list[str]) -> list[str]:
    items: list[str] = []
    for line in lines:
        if not line.strip():
            continue
        match = None if line.startswith(" ") else LIST_ITEM_RE.match(line)
        if match is None:
            errors.append(f"{where}: 목록은 '- '로 시작하는 한 줄씩 적어야 합니다: {line.strip()!r}")
            continue
        items.append(match.group(1).strip())
    return items


def _parse_instructions(lines: list[str], where: str, errors: list[str]) -> list[dict[str, Any]]:
    examples: list[dict[str, Any]] = []
    for line in lines:
        if not line.strip():
            continue
        result_match = INSTRUCTION_RESULT_RE.match(line)
        if result_match and examples and examples[-1]["result"] is None:
            examples[-1]["result"] = result_match.group(1).strip()
            continue
        match = INSTRUCTION_RE.match(line)
        if match is None:
            errors.append(
                f"{where}: '- 나쁜 지시 (구성 예문): …' / '  - 결과: …' 형식이 아닙니다: {line.strip()!r}"
            )
            continue
        examples.append(
            {
                "kind": INSTRUCTION_KINDS[match.group(1)],
                "source": match.group(2),
                "text": match.group(3).strip(),
                "result": None,
            }
        )
    for example in examples:
        needs_result = example["kind"] != "good"
        if needs_result != bool(example["result"]):
            label = next(label for label, kind in INSTRUCTION_KINDS.items() if kind == example["kind"])
            errors.append(f"{where}: '{label}'의 결과는 " + ("필수입니다" if needs_result else "쓰지 않습니다"))
    return examples


def _parse_confusables(lines: list[str], where: str, errors: list[str]) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    for raw in _parse_list(lines, where, errors):
        parts = [part.strip() for part in raw.split("|")]
        pinned = len(parts) == 4 and parts[3] == CONFUSABLE_PINNED_MARK
        if len(parts) not in (3, 4) or not all(parts[:3]) or (len(parts) == 4 and not pinned):
            errors.append(
                f"{where}: '- 표제어 | 짧은 뜻 | 이럴 땐 이 말' (위로 올릴 땐 끝에 '| 위') 형식이 아닙니다: {raw!r}"
            )
            continue
        dictionary, arrow, term = (part.strip() for part in parts[0].partition(" > "))
        if arrow:
            errors.append(
                f"{where}: '{parts[0]}'은(는) 카드로 이어지지 않습니다. '{term}'만 적습니다. "
                f"같은 표제어가 두 사전에 있을 때만 '{term} [{dictionary}]'로 적습니다"
            )
            continue
        items.append({"term": parts[0], "meaning": parts[1], "hint": parts[2], "pinned": pinned})
    return items


def _parse_related(lines: list[str], where: str, errors: list[str]) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    for raw in _parse_list(lines, where, errors):
        match = RELATED_RE.match(raw)
        if match is None or not match.group("reason").strip():
            errors.append(
                f"{where}: '- 표제어 | 왜 함께 보나' (다른 사전이면 '- 개발 사전 > 표제어 | …') 형식이 아닙니다: {raw!r}"
            )
            continue
        dictionary = match.group("dictionary")
        items.append(
            {
                "dictionary": dictionary.strip() if dictionary else None,
                "term": match.group("term").strip(),
                "reason": match.group("reason").strip(),
            }
        )
    return items


def _is_empty(value: Any) -> bool:
    return value is None or value == "" or value == []


def _build_card(raw: _RawCard, config: DictionaryConfig, errors: list[str]) -> Card:
    name = f"[{config.label}] '{raw.term}' 카드"
    card = Card(term=raw.term, chapter=raw.chapter)

    if raw.stray_lines:
        errors.append(f"{name}: 소제목(#### …) 없이 적힌 글이 있습니다: {raw.stray_lines[0]!r}")

    for heading, lines in raw.sections:
        where = f"{name}의 '{heading}'"
        if heading not in FIELD_NAMES:
            errors.append(f"{name}: 알 수 없는 소제목 '#### {heading}' (쓸 수 있는 소제목: {', '.join(FIELD_NAMES)})")
            continue
        if heading in card.fields:
            errors.append(f"{name}: 소제목 '#### {heading}'이(가) 두 번 나옵니다")
            continue
        body = _trim(lines)
        if heading in TEXT_FIELDS:
            value: Any = "\n".join(body)
        elif heading in LIST_FIELDS:
            value = _parse_list(body, where, errors)
        elif heading == INSTRUCTIONS:
            value = _parse_instructions(body, where, errors)
        elif heading == RELATED:
            value = _parse_related(body, where, errors)
        else:
            value = _parse_confusables(body, where, errors)
        card.fields[heading] = value

    importance = card.fields.get(IMPORTANCE)
    if not _is_empty(importance) and importance not in IMPORTANCE_VALUES:
        errors.append(f"{name}: 중요도는 {' / '.join(IMPORTANCE_VALUES)} 중 하나여야 합니다 (지금: {importance!r})")

    required_fields = (DEFINITION,) if raw.legacy else config.required_fields
    for required in required_fields:
        if _is_empty(card.fields.get(required)):
            errors.append(f"{name}: 필수 항목 '{required}'이(가) 비어 있습니다")
    if config.require_instruction_sources and (not raw.legacy or not _is_empty(card.get(INSTRUCTIONS))):
        examples = card.get(INSTRUCTIONS, [])
        if examples:
            kinds = [example["kind"] for example in examples]
            for label, kind in INSTRUCTION_KINDS.items():
                if kind != "weak" and kind not in kinds:
                    errors.append(f"{name}: '{INSTRUCTIONS}'에 '{label}'이(가) 필요합니다")
                if kinds.count(kind) > 1:
                    errors.append(f"{name}: '{INSTRUCTIONS}'에 '{label}'이(가) 두 번 나옵니다")
            for example in examples:
                if not example["source"]:
                    errors.append(f"{name}: '{INSTRUCTIONS}' 예문의 출처 표시(사례 / 구성 예문)가 필요합니다")
    related = card.get(RELATED)
    if config.related_range and not _is_empty(related):
        low, high = config.related_range
        if not low <= len(related) <= high:
            errors.append(f"{name}: '{RELATED}'은(는) {low}~{high}개여야 합니다 (지금: {len(related)}개)")
    return card


def _check_related_targets(cards: list[Card], config: DictionaryConfig, errors: list[str]) -> None:
    """Same-dictionary 함께 살필 상황 must name a card that exists. Other dictionaries are checked at build."""
    terms = {card.term for card in cards}
    for card in cards:
        for item in card.get(RELATED, []) or []:
            if item["dictionary"] is None and item["term"] not in terms:
                errors.append(
                    f"[{config.label}] '{card.term}' 카드의 '{RELATED}': 이 사전에 '{item['term']}' 카드가 없습니다"
                )
            if item["dictionary"] is None and item["term"] == card.term:
                errors.append(f"[{config.label}] '{card.term}' 카드의 '{RELATED}'이(가) 자기 자신을 가리킵니다")


def parse_dictionary(markdown_text: str, config: DictionaryConfig) -> ParsedDictionary:
    """Read one dictionary's card source. Raises ``CardSourceError`` listing every rule broken."""
    errors: list[str] = []
    chapters, raw_cards = _split_structure(markdown_text, config, errors)
    cards = [_build_card(raw, config, errors) for raw in raw_cards]
    _check_related_targets(cards, config, errors)
    if errors:
        raise CardSourceError(errors)

    warnings: list[str] = []
    if config.deferred_fields:
        incomplete = [
            card for raw, card in zip(raw_cards, cards)
            if raw.legacy and any(_is_empty(card.fields.get(name)) for name in config.deferred_fields)
        ]
        if incomplete:
            warnings.append(
                f"비어 있는 {config.label} 카드 {len(incomplete)}개 "
                f"(아직 채우지 않은 항목: {', '.join(config.deferred_fields)})"
            )
    return ParsedDictionary(cards=cards, chapters=chapters, warnings=warnings)
