"""Card source parser rules added for new dictionaries (ADR-0004): 함께 살필 상황 and 보이는 모습."""

import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))

from card_source import (  # noqa: E402
    FIELD_NAMES,
    RELATED,
    RESEARCH_DICTIONARY,
    VISIBLE_SIGN,
    CardSourceError,
    parse_dictionary,
)


def card(term: str, related: list[str], extra: list[str] | None = None) -> str:
    lines = [
        f"### {term}",
        "",
        "#### 정의",
        f"{term}의 뜻.",
        "",
        "#### 중요도",
        "핵심",
        "",
        "#### 상황 문장",
        "- 뭘 찾아야 할지 모르겠을 때",
        "",
        "#### 지시 비교",
        "- 나쁜 지시 (사례): 이거 조사해줘.",
        "  - 결과: 범위가 정해지지 않아 아무 자료나 모은다.",
        "- 좋은 지시 (구성 예문): 2020년 이후 국내 자료로 범위를 좁혀 조사해줘.",
        "",
        *(extra or []),
        f"#### {RELATED}",
        *related,
        "",
    ]
    return "\n".join(lines)


def dictionary(*cards: str) -> str:
    return "# 리서치 사전\n\n## 1. 질문 세우기\n\n" + "\n".join(cards)


GOOD_RELATED = [
    "- 둘 | 같이 본다",
    "- 셋 | 같이 본다",
    "- 개발 사전 > 인수 조건 (Acceptance Criteria) | 완료 조건을 함께 정한다",
]


class TestResearchCardSource(unittest.TestCase):
    def test_related_items_parse_with_reason_and_optional_dictionary(self) -> None:
        parsed = parse_dictionary(
            dictionary(
                card("하나", GOOD_RELATED, ["#### 보이는 모습", "검색 결과가 0건으로 나온다.", ""]),
                card("둘", ["- 하나 | a", "- 셋 | b", "- UX/UI 사전 > 빈 상태 | c"]),
                card("셋", ["- 하나 | a", "- 둘 | b", "- 개발 사전 > 롤백 | c"]),
            ),
            RESEARCH_DICTIONARY,
        )
        first = parsed.cards[0]
        self.assertEqual(first.get(VISIBLE_SIGN), "검색 결과가 0건으로 나온다.")
        self.assertEqual(
            first.get(RELATED)[2],
            {"dictionary": "개발 사전", "term": "인수 조건 (Acceptance Criteria)", "reason": "완료 조건을 함께 정한다"},
        )
        self.assertEqual(parsed.cards[1].get(RELATED)[2]["dictionary"], "UX/UI 사전")
        self.assertIsNone(first.get(RELATED)[0]["dictionary"])

    def _errors(self, markdown: str) -> str:
        with self.assertRaises(CardSourceError) as caught:
            parse_dictionary(markdown, RESEARCH_DICTIONARY)
        return "\n".join(caught.exception.errors)

    def test_related_is_required_for_research_cards(self) -> None:
        errors = self._errors(dictionary(card("하나", [])))
        self.assertIn("'하나'", errors)
        self.assertIn(RELATED, errors)

    def test_related_count_must_be_three_to_five(self) -> None:
        errors = self._errors(dictionary(card("하나", ["- 개발 사전 > 롤백 | a", "- 개발 사전 > 배포 | b"])))
        self.assertIn("3~5개", errors)

    def test_related_line_needs_a_reason(self) -> None:
        errors = self._errors(dictionary(card("하나", ["- 개발 사전 > 롤백", *GOOD_RELATED[2:] * 3])))
        self.assertIn("왜 함께 보나", errors)

    def test_related_same_dictionary_target_must_exist(self) -> None:
        errors = self._errors(dictionary(card("하나", ["- 없는 카드 | a", *GOOD_RELATED[2:] * 2])))
        self.assertIn("'없는 카드' 카드가 없습니다", errors)

    def test_related_cannot_point_at_itself(self) -> None:
        errors = self._errors(dictionary(card("하나", ["- 하나 | a", *GOOD_RELATED[2:] * 2])))
        self.assertIn("자기 자신", errors)

    def test_every_field_name_is_documented_in_contributing(self) -> None:
        contributing = (Path(__file__).resolve().parents[1] / "CONTRIBUTING.md").read_text(encoding="utf8")
        documented = set(re.findall(r"^\|\s*`([^`]+)`\s*\|", contributing, re.M))
        missing = [name for name in FIELD_NAMES if name not in documented]
        self.assertEqual(missing, [], f"CONTRIBUTING.md 카드 원본 형식 표에 누락된 소제목: {missing}")


if __name__ == "__main__":
    unittest.main()
