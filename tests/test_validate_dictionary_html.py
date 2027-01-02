import json
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "scripts"))
from build_dictionary_html import CardSourceError, build_payload  # noqa: E402

SCRIPTS_DIR = REPO_ROOT / "scripts"
EXTRACT_SCRIPT = SCRIPTS_DIR / "extract_dictionary_manifest.py"
BUILD_SCRIPT = SCRIPTS_DIR / "build_dictionary_html.py"
VALIDATOR_SCRIPT = SCRIPTS_DIR / "validate_dictionary_html.py"

DICT_REL = Path("docs/references/ux-ui-design-dictionary.md")
DEV_REL = Path("docs/references/developer-dictionary.md")
RESEARCH_REL = Path("docs/references/research-dictionary.md")
TEST_DICTIONARY_REL = Path("docs/references/test-dictionary.md")
PLANNING_REL = Path("docs/references/planning-dictionary.md")
VISIBILITY_REL = Path("docs/references/search-visibility-dictionary.md")
AI_USE_REL = Path("docs/references/ai-use-dictionary.md")
MARKETING_REL = Path("docs/references/marketing-dictionary.md")
GAME_REL = Path("docs/references/game-dictionary.md")
UNITY_REL = Path("docs/references/unity-dictionary.md")
GODOT_REL = Path("docs/references/godot-dictionary.md")
UNREAL_REL = Path("docs/references/unreal-dictionary.md")
MEDIA_REL = Path("docs/references/media-dictionary.md")
LOCAL_AI_REL = Path("docs/references/local-ai-dictionary.md")
COMPUTER_REL = Path("docs/references/computer-dictionary.md")
PRIVACY_REL = Path("docs/references/privacy-dictionary.md")
CONTRACT_TAX_REL = Path("docs/references/contract-tax-dictionary.md")
MANIFEST_REL = Path("data/audit/manifest.json")
OUTPUT_HTML_REL = Path("docs/references/ux-ui-design-dictionary.html")
WEB_ROOT_REL = Path("web/ux-ui-dictionary")


def write_sample_classification(root: Path) -> None:
    """Give every card of a sample repo the same home field, so tests about cards need not classify them."""
    try:
        payload, _warnings = build_payload(root)
    except (CardSourceError, OSError, ValueError):
        return  # the build reports what is wrong with the cards before it reads the classification
    folder = root / "data/classification"
    folder.mkdir(parents=True, exist_ok=True)
    field = {"id": "everything", "name": "모든 일", "group": "all", "products": "all", "definition": "시험용 분야."}
    ontology = {"products": [], "groups": [{"id": "all", "name": "전체"}], "fields": [field], "stages": [], "tools": [], "flows": []}
    cards = [{"dictionary": entry["dictionary"], "term": entry["term"], "home": "everything", "alsoIn": [], "tools": []}
             for dictionary in payload["dictionaries"] for entry in dictionary["entries"]]
    (folder / "ontology.json").write_text(json.dumps(ontology, ensure_ascii=False), encoding="utf-8")
    (folder / "card-map.json").write_text(json.dumps({"cards": cards}, ensure_ascii=False), encoding="utf-8")


def run_cli(script: Path, repo_root: Path, *extra_args: str) -> subprocess.CompletedProcess[str]:
    if script == BUILD_SCRIPT and repo_root != REPO_ROOT:
        write_sample_classification(repo_root)
    cmd = [sys.executable, "-X", "utf8", str(script), "--repo-root", str(repo_root), *extra_args]
    return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")


def write_sample_dictionary_6stages(root: Path, card_extra_lines: dict[str, list[str]] | None = None) -> Path:
    lines = [
        "# UX/UI 및 디자인 실무 용어 사전 (Archive)",
        "",
        "## 개발 단계별 사전 활용 가이드",
        "",
        "실제 프로젝트 6단계 매핑입니다.",
        "",
        "### 1단계. 문제·사용자·범위 고정 *(1장, 11장)*",
        "- **`Term 1A`**: 1단계 핵심 용어.",
        "",
        "### 2단계. 용어 통일 & 사용자 흐름 설계 *(1장, 11장)*",
        "- **`Term 1B`**: 2단계 핵심 용어.",
        "",
        "### 3단계. 뼈대·4대 상태 스케치 *(2장, 3장, 4장, 5장, 6장, 11장)*",
        "- **`Term 2A`**: 3단계 핵심 용어.",
        "",
        "### 4단계. 최소 디자인 토큰 & 규칙 고정 *(6장, 7장, 9장)*",
        "- **`Term 6A`**: 4단계 핵심 용어.",
        "",
        "### 5단계. 스펙 확정 & 검증 기준 합의 *(5장, 10장, 11장, 12장)*",
        "- **`Term 10A`**: 5단계 핵심 용어.",
        "",
        "### 6단계. 수직 슬라이스 구현 & 리뷰 *(4장, 5장, 8장, 10장, 12장)*",
        "- **`Term 12A`**: 6단계 핵심 용어.",
        "",
        "---",
        "",
    ]
    extra = card_extra_lines or {}
    for ch in range(1, 13):
        lines.append(f"## {ch}. 챕터 {ch} 테스트")
        lines.append("")
        lines.append("**주요 1차 출처**")
        lines.append(f"- [W3C Reference {ch}](https://www.w3.org/TR/WCAG22/#ch{ch})")
        lines.append("")
        for suffix, ordinal in (("A", "첫"), ("B", "두")):
            term = f"Term {ch}{suffix} (용어 {ch}{suffix})"
            lines.append(f"### {term}")
            lines.append("<!-- 기존 UX/UI 카드 -->")
            lines.append("")
            lines.append("#### 정의")
            lines.append(f"챕터 {ch} {ordinal} 번째 설명입니다.")
            lines.append("")
            lines.extend(extra.get(term, []))
        lines.append("---")
        lines.append("")

    dict_path = root / DICT_REL
    dict_path.parent.mkdir(parents=True, exist_ok=True)
    dict_path.write_text("\n".join(lines), encoding="utf-8")
    (root / DEV_REL).write_text(
        "# 개발 사전\n\n## 1. 고치기\n\n### 롤백 (Rollback)\n\n"
        "#### 정의\n배포 버전을 되돌린다.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 배포했더니 오류가 늘었어\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 어떻게든 고쳐줘.\n  - 결과: 추가 수정이 생긴다.\n"
        "- 좋은 지시 (구성 예문): 직전 배포 버전으로 돌아가줘.\n",
        encoding="utf-8",
    )
    research_terms = ["연구 질문", "출처", "검색식", "검색 기록"]
    research_cards = []
    for term in research_terms:
        related = [f"- {target} | 검색 과정을 확인한다" for target in research_terms if target != term]
        related.append("- UX/UI 사전 > Term 1A (용어 1A) | 화면에서 확인한다")
        research_cards.append(
            f"### {term}\n\n#### 정의\n조사할 내용을 기록한다.\n\n#### 중요도\n핵심\n\n"
            "#### 상황 문장\n- 뭘 먼저 물어봐야 할지 모르겠어\n\n#### 지시 비교\n"
            "- 나쁜 지시 (구성 예문): 조사해 줘.\n  - 결과: 범위가 정해지지 않는다.\n"
            "- 좋은 지시 (구성 예문): 질문을 정리해 줘.\n\n"
            "#### 함께 살필 상황\n" + "\n".join(related)
        )
    (root / RESEARCH_REL).write_text(
        "# 리서치 사전\n\n## 1. 질문 세우기\n\n" + "\n\n".join(research_cards),
        encoding="utf-8",
    )
    (root / PLANNING_REL).write_text(
        "# 기획 사전\n\n## 1. 고르기\n\n### 우선순위 정하기\n\n"
        "#### 정의\n할 일의 순서를 정한다.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 무엇부터 만들지 모르겠어\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 중요한 순서로 정리해 줘.\n  - 결과: 기준 없이 줄을 세운다.\n"
        "- 좋은 지시 (구성 예문): 겪는 사람 수로 견줘 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / TEST_DICTIONARY_REL).write_text(
        "# 테스트 사전\n\n## 1. 지킬 기준\n\n### 불변 조건 (Invariant)\n\n"
        "#### 정의\n변경 뒤에도 지켜야 하는 조건.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 버튼을 두 번 눌렀는데 같은 기록이 두 개 생겼어\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 저장되는지만 확인해 줘.\n  - 결과: 중복 저장을 놓친다.\n"
        "- 좋은 지시 (구성 예문): 버튼을 두 번 눌러 기록이 한 건만 생기는지 확인해 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 관찰할 화면을 확인한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 화면 조건을 확인한다\n"
        "- 리서치 사전 > 출처 | 판정 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / VISIBILITY_REL).write_text(
        "# 검색 노출 사전\n\n## 1. 구별하기\n\n### SEO (Search Engine Optimization)\n\n"
        "#### 정의\n검색에서 찾히게 다듬는다.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 검색해도 홈페이지가 안 나와\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 1등으로 만들어 줘.\n  - 결과: 약속할 수 없는 목표를 잡는다.\n"
        "- 좋은 지시 (구성 예문): 등록됐는지부터 봐 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / AI_USE_REL).write_text(
        "# AI 활용 사전\n\n## 1. 이상하게 답할 때\n\n### 비위 맞추기 (Sycophancy)\n\n"
        "#### 정의\n사용자 의견에 맞춰 답한다.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 틀렸는데도 AI가 맞다고만 해\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 내 생각 맞지?\n  - 결과: 맞장구만 돌아온다.\n"
        "- 좋은 지시 (구성 예문): 틀린 곳부터 찾아 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / MARKETING_REL).write_text(
        "# 광고·마케팅 사전\n\n## 1. 성과 읽기\n\n### 전환율 (Conversion Rate)\n\n"
        "#### 정의\n방문이 구매로 이어진 비율.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 들어오는 사람은 많은데 사는 사람이 없어\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 광고를 더 돌려 줘.\n  - 결과: 광고비만 더 든다.\n"
        "- 좋은 지시 (구성 예문): 방문과 구매를 나눠 계산해 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / GAME_REL).write_text(
        "# 게임 제작 사전\n\n## 1. 움직임과 충돌\n\n### 델타 타임 (Delta Time)\n\n"
        "#### 정의\n앞 화면을 그린 뒤 흐른 시간.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 컴퓨터가 좋으면 캐릭터가 더 빨리 움직여\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 속도 숫자를 줄여 줘.\n  - 결과: 다른 기기에서는 느려진다.\n"
        "- 좋은 지시 (구성 예문): 속도에 흐른 시간을 곱해 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / UNITY_REL).write_text(
        "# 유니티 사전\n\n## 1. 실행하고 내보내기\n\n### 코루틴 (Coroutine)\n\n"
        "#### 정의\n하던 일을 잠시 멈췄다가 이어서 하는 함수.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 3초 기다렸다가 문이 열리게 하고 싶은데 게임이 멈춰\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 문이 열리기 전에 3초 쉬게 해 줘.\n  - 결과: 게임 전체가 멈춘다.\n"
        "- 좋은 지시 (구성 예문): 다른 것은 움직이게 두고 3초 뒤에 문을 열어 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / GODOT_REL).write_text(
        "# 고도 사전\n\n## 1. 움직이고 내보내기\n\n### 충돌 레이어와 마스크 (Collision Layer / Mask)\n\n"
        "#### 정의\n무엇이 무엇과 부딪힐지 정하는 두 가지 표시.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 내 총알에 내가 맞아\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 총알 충돌을 꺼 줘.\n  - 결과: 적도 맞지 않는다.\n"
        "- 좋은 지시 (구성 예문): 총알이 내 캐릭터만 빼고 살피게 해 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / UNREAL_REL).write_text(
        "# 언리얼 사전\n\n## 1. 불러오고 내보내기\n\n### 쿠킹과 패키징 (Cooking / Packaging)\n\n"
        "#### 정의\n만든 게임을 다른 기기에서 돌 수 있는 파일로 바꾸는 일.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 에디터에서는 보이던 게 패키징하면 안 보여\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 전부 다 넣어 줘.\n  - 결과: 용량만 커진다.\n"
        "- 좋은 지시 (구성 예문): 빠진 자료를 어디서 부르는지 찾아 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / MEDIA_REL).write_text(
        "# 이미지·영상 만들기 사전\n\n## 1. 움직이고 내보내기\n\n### 장면 길이 (Shot Duration)\n\n"
        "#### 정의\n보는 사람이 알아볼 만큼 장면이 머무는 시간.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 자막을 다 읽기도 전에 다음 화면으로 넘어가\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 빠르게 편집해 줘.\n  - 결과: 자막까지 지나가 버린다.\n"
        "- 좋은 지시 (구성 예문): 기다리는 부분만 줄이고 자막은 읽을 만큼 남겨 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / LOCAL_AI_REL).write_text(
        "# 로컬 AI 모델 사전\n\n## 1. 돌리다가 막힐 때\n\n### 출력 한도 (Max Output Tokens)\n\n"
        "#### 정의\n한 번의 답에서 쓸 수 있는 글의 최대 길이.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 답이 문장 중간에서 뚝 끊겨\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 끝까지 써.\n  - 결과: 같은 곳에서 또 끊긴다.\n"
        "- 좋은 지시 (구성 예문): 멈춘 까닭이 한도인지 먼저 확인해 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / COMPUTER_REL).write_text(
        "# 내 컴퓨터·기기 사전\n\n## 1. 파일과 권한에 막힐 때\n\n### 사용 중인 파일 (File in Use)\n\n"
        "#### 정의\n다른 프로그램이 열고 있어 지울 수 없는 파일.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 파일을 지우려는데 다른 프로그램에서 열려 있다고 해\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 강제로 지워 줘.\n  - 결과: 저장 중이던 자료가 깨진다.\n"
        "- 좋은 지시 (구성 예문): 열고 있는 프로그램의 이름을 먼저 찾아 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / PRIVACY_REL).write_text(
        "# 개인정보·프라이버시 사전\n\n## 1. 개인정보를 처음부터 안전하게 설계할 때\n\n### 데이터 최소화 (Data Minimization)\n\n"
        "#### 정의\n꼭 필요한 개인정보만 수집하는 기준.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 회원가입 때 생년월일이랑 주소까지 미리 받아 두면 나중에 편하지 않나요\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 회원가입 폼 만들어 줘.\n  - 결과: 불필요한 개인정보까지 모두 받는다.\n"
        "- 좋은 지시 (구성 예문): 이메일과 별명만 필수로 받고 생년월일과 주소는 빼 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    (root / CONTRACT_TAX_REL).write_text(
        "# 계약·세금 사전\n\n## 1. 남의 것을 가져다 쓸 때\n\n### 오픈소스 조건 (Open Source License)\n\n"
        "#### 정의\n공개한 코드를 쓸 때 지킬 조건.\n\n#### 중요도\n핵심\n\n"
        "#### 상황 문장\n- 무료 코드를 썼는데 내 코드도 공개해야 해?\n\n#### 지시 비교\n"
        "- 나쁜 지시 (구성 예문): 오픈소스 문제없는지 봐 줘.\n  - 결과: 어떻게 내놓을지 몰라 조건을 가릴 수 없다.\n"
        "- 좋은 지시 (구성 예문): 라이브러리마다 라이선스를 표로 적어 줘.\n\n"
        "#### 함께 살필 상황\n"
        "- UX/UI 사전 > Term 1A (용어 1A) | 보일 화면을 정한다\n"
        "- UX/UI 사전 > Term 1B (용어 1B) | 다음 화면을 정한다\n"
        "- 리서치 사전 > 출처 | 정한 근거를 찾는다\n",
        encoding="utf-8",
    )
    return dict_path


def _build_visual_registry_stub_js(
    *,
    chapter_count: int = 12,
    live_demo_count: int = 16,
    card_visual_ids: list[str] | None = None,
    include_lab_toolkit: bool = True,
) -> str:
    cat_by_ch = {
        1: "ux", 2: "ux", 11: "ux",
        3: "ui", 4: "ui", 5: "ui",
        6: "style", 7: "style", 8: "style",
        9: "sys", 10: "sys", 12: "sys",
    }
    chapter_entries = []
    for ch in range(1, chapter_count + 1):
        cat = cat_by_ch.get(ch, "ux")
        chapter_entries.append(
            f'    {ch}: {{ id: {ch}, category: "{cat}", iconSvg: \'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6"/></svg>\' }}'
        )
    demo_calls = []
    for i in range(1, live_demo_count + 1):
        demo_calls.append(
            f'  window.UXDictVisuals.registerLiveDemo("demo-term-{i}", {{ title: "Demo {i}", badge: "LIVE", mount: function () {{}} }});'
        )
    card_visual_calls = []
    for tid in card_visual_ids or []:
        card_visual_calls.append(
            f'  window.UXDictVisuals.registerCardVisual({json.dumps(tid)}, function () {{ return \'<svg viewBox="0 0 240 112"><rect width="240" height="112"/></svg>\'; }});'
        )
    lab_toolkit_js = (
        "  window.UXDictLab = {\n"
        "    createLab: function () { return { root: null, stage: null, controls: null, setSpec: function () {}, getSpeed: function () { return 1; }, isReducedMotion: function () { return false; }, onReplay: function () {}, onSpeedChange: function () {}, trackRaf: function () {}, trackTimer: function () {}, addCleanup: function () {}, cleanup: function () {} }; },\n"
        "    createDoDont: function () { return { root: null, badEl: null, goodEl: null }; },\n"
        "    createSlider: function () { return { wrap: null, input: null, valueEl: null, setValue: function () {} }; },\n"
        "    attachDrag: function () { return function () {}; },\n"
        "    simulateSpring: function () { return { samples: [], settleMs: 300, peak: 1, overshoot: 0 }; },\n"
        "    cubicBezier: function () { return 0.5; },\n"
        "    buildCurveSvg: function () { return '<svg></svg>'; },\n"
        "    onReducedMotionChange: function () { return function () {}; }\n"
        "  };\n"
        if include_lab_toolkit
        else ""
    )
    return (
        "(function () {\n"
        "  var liveDemos = {};\n"
        "  var cardVisuals = {};\n"
        "  var motionPreviews = {};\n"
        "  var CHAPTER_META = {\n"
        + ",\n".join(chapter_entries)
        + "\n  };\n"
        "  window.UXDictVisuals = {\n"
        "    CHAPTER_META: CHAPTER_META,\n"
        "    registerCardVisual: function (ids, fn) {\n"
        "      var list = Array.isArray(ids) ? ids : [ids];\n"
        "      for (var i = 0; i < list.length; i += 1) cardVisuals[list[i]] = fn;\n"
        "    },\n"
        "    registerLiveDemo: function (ids, spec) {\n"
        "      var list = Array.isArray(ids) ? ids : [ids];\n"
        "      for (var i = 0; i < list.length; i += 1) liveDemos[list[i]] = spec;\n"
        "    },\n"
        "    registerMotionPreview: function (ids, cls) {\n"
        "      var list = Array.isArray(ids) ? ids : [ids];\n"
        "      for (var i = 0; i < list.length; i += 1) motionPreviews[list[i]] = cls;\n"
        "    },\n"
        "    getChapterMeta: function (id) { return CHAPTER_META[id] || null; },\n"
        "    hasLiveDemo: function (id) { return Object.prototype.hasOwnProperty.call(liveDemos, id); },\n"
        "    getLiveDemoIds: function () { return Object.keys(liveDemos); },\n"
        "    getCardVisualIds: function () { return Object.keys(cardVisuals); },\n"
        "    hasMotionPreview: function (id) { return Object.prototype.hasOwnProperty.call(motionPreviews, id); },\n"
        "    getMotionPreviewClass: function (id) { return motionPreviews[id] || ''; },\n"
        "    getMotionPreviewIds: function () { return Object.keys(motionPreviews); },\n"
        "    renderCardVisual: function (entry) {\n"
        "      return '<svg viewBox=\"0 0 240 112\"><rect width=\"240\" height=\"112\"/></svg>';\n"
        "    },\n"
        "    mountInspectorVisual: function (container) {\n"
        "      if (container) container.innerHTML = '<div data-visual-stage></div><div data-live-playground></div>';\n"
        "    }\n"
        "  };\n"
        + lab_toolkit_js
        + "\n".join(demo_calls)
        + ("\n" + "\n".join(card_visual_calls) if card_visual_calls else "")
        + "\n})();\n"
    )


def write_web_scaffold(
    root: Path,
    *,
    include_full_contracts: bool = False,
    chapter_count: int = 12,
    live_demo_count: int = 75,
    include_visual_hooks: bool = True,
    include_category_css: bool = True,
    include_vh_unit: bool = False,
    include_lab_hooks: bool = True,
    include_motion_preview_css: bool = True,
    card_visual_ids: list[str] | None = None,
) -> None:
    web_dir = root / WEB_ROOT_REL
    (web_dir / "styles").mkdir(parents=True, exist_ok=True)
    (web_dir / "js").mkdir(parents=True, exist_ok=True)

    extra_markup = ""
    extra_css = ""
    if include_full_contracts:
        visual_hooks = (
            '\n  <div data-visual-stage></div>'
            '\n  <div data-live-playground></div>'
            if include_visual_hooks
            else ""
        )
        lab_hooks = (
            '\n  <button type="button" data-lab-filter>랩만 보기</button>'
            '\n  <div data-motion-preview="mp-pulse"><svg><path pathLength="1" d="M0 0 L10 10"/></svg></div>'
            '\n  <div data-live-spec-strip><button data-lab-speed="0.25x">0.25x</button></div>'
            if include_lab_hooks
            else ""
        )
        extra_markup = (
            '\n  <section data-browse-bar></section>'
            '\n  <div data-filter-panel hidden></div>'
            '\n  <div data-empty-state hidden></div>'
            '\n  <aside data-inspector-drawer role="dialog" aria-modal="true" hidden></aside>'
            '\n  <dialog data-field-picker></dialog>'
            '\n  <div data-prompt-tray></div>'
            '\n  <div data-toast-region aria-live="polite"></div>'
            + visual_hooks
            + lab_hooks
        )
        cat_css = (
            '\n[data-category="ux"] { --cat-accent: #2563eb; }'
            '\n[data-category="ui"] { --cat-accent: #059669; }'
            '\n[data-category="style"] { --cat-accent: #d97706; }'
            '\n[data-category="sys"] { --cat-accent: #7c3aed; }'
            if include_category_css
            else '\n[data-category="ux"] { --cat-accent: #2563eb; }'
        )
        motion_css = (
            '\n@media (prefers-reduced-motion: no-preference) {'
            '\n  .term-card:hover .term-card-visual[data-motion-preview="mp-pulse"] .mp-target,'
            '\n  .term-card:focus-within .term-card-visual[data-motion-preview="mp-pulse"] .mp-target { opacity: 0.9; }'
            '\n}'
            if include_motion_preview_css
            else ""
        )
        vh_css = "\n.bad-height { min-height: 100dvh; }" if include_vh_unit else ""
        extra_css = (
            "\n:focus-visible { outline: 2px solid #2563eb; }"
            "\n@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }"
            "\n@starting-style { .toast-item { opacity: 0; } }"
            "\nbody { padding-bottom: env(safe-area-inset-bottom, 0px); }"
            + cat_css
            + motion_css
            + vh_css
        )

    template = (
        "<!DOCTYPE html>\n"
        '<html lang="ko">\n'
        "<head>\n"
        '  <meta charset="UTF-8">\n'
        "  <title>UX/UI Dictionary</title>\n"
        "  <style>\n{{STYLES}}\n  </style>\n"
        "</head>\n"
        "<body>\n"
        f'  <div id="app">{extra_markup}</div>\n'
        '  <script id="ux-dictionary-data" type="application/json">{{DATA_JSON}}</script>\n'
        "  <script>\n{{SCRIPTS}}\n  </script>\n"
        "</body>\n"
        "</html>\n"
    )
    (web_dir / "template.html").write_text(template, encoding="utf-8")
    (web_dir / "styles" / "01-tokens.css").write_text(
        ":root { --bg: #ffffff; --fg: #111827; --on-danger: #ffffff; --on-success: #ffffff; --on-warning: #ffffff; }" + extra_css + "\n",
        encoding="utf-8",
    )
    (web_dir / "js" / "01-state.js").write_text(
        "window.UXDictApp = { init: function() { return true; } };\n",
        encoding="utf-8",
    )
    visuals_path = web_dir / "js" / "06-visual-registry.js"
    if include_full_contracts:
        visuals_path.write_text(
            _build_visual_registry_stub_js(
                chapter_count=chapter_count,
                live_demo_count=live_demo_count,
                card_visual_ids=card_visual_ids,
                include_lab_toolkit=include_lab_hooks,
            ),
            encoding="utf-8",
        )
    elif visuals_path.exists():
        visuals_path.unlink()


def build_valid_fixture(
    root: Path,
    *,
    include_full_contracts: bool = False,
    inject_script_close: bool = False,
    card_extra_lines: dict[str, list[str]] | None = None,
) -> dict:
    write_sample_dictionary_6stages(root, card_extra_lines)
    extract_res = run_cli(EXTRACT_SCRIPT, root)
    assert extract_res.returncode == 0, extract_res.stdout + extract_res.stderr
    manifest = json.loads((root / MANIFEST_REL).read_text(encoding="utf-8"))

    corrected_rows: dict[str, str] = {}

    for d_idx, domain in enumerate(manifest["domains"], start=1):
        domain_entries = [e for e in manifest["entries"] if e["domain_id"] == domain["id"]]
        audit_entries = []
        for idx, entry in enumerate(domain_entries):
            url = f"https://www.w3.org/TR/WCAG22/#d{d_idx}-{idx}"
            if idx == 0:
                proposed = f"Corrected description for {entry['term']}."
                if inject_script_close and d_idx == 1:
                    proposed += " Avoid raw </script> tags."
                audit_entries.append(
                    {
                        "id": entry["id"],
                        "status": "Corrected",
                        "sources": [url],
                        "notes": f"Updated {entry['id']} to match primary spec.",
                        "proposed_description": proposed,
                    }
                )
                if entry["chapter"] != 0:
                    corrected_rows[entry["term"]] = proposed
            else:
                audit_entries.append(
                    {
                        "id": entry["id"],
                        "status": "Verified",
                        "sources": [url],
                        "notes": "Verified against primary source.",
                    }
                )
        audit_path = root / domain["audit_file"]
        audit_path.parent.mkdir(parents=True, exist_ok=True)
        audit_path.write_text(
            json.dumps({"domain_id": domain["id"], "entries": audit_entries}, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )

    # Apply corrected descriptions to dictionary markdown
    dict_path = root / DICT_REL
    updated_lines = []
    current_term: str | None = None
    replace_next_line = False
    for line in dict_path.read_text(encoding="utf-8").splitlines():
        if replace_next_line:
            updated_lines.append(corrected_rows[current_term])
            replace_next_line = False
            continue
        if line.startswith("### "):
            current_term = line[4:].strip()
        if line == "#### 정의" and current_term in corrected_rows:
            replace_next_line = True
        updated_lines.append(line)
    dict_path.write_text("\n".join(updated_lines) + "\n", encoding="utf-8")

    term_ids = [e["id"] for e in manifest["entries"] if e["chapter"] != 0] if include_full_contracts else None
    write_web_scaffold(root, include_full_contracts=include_full_contracts, card_visual_ids=term_ids)
    return manifest


class TestDictionaryHtmlValidator(unittest.TestCase):
    def test_build_and_data_mode_passes_on_valid_fixture(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root, include_full_contracts=False, inject_script_close=True)

            build_res = run_cli(BUILD_SCRIPT, root)
            self.assertEqual(build_res.returncode, 0, msg=build_res.stdout + build_res.stderr)

            html_path = root / OUTPUT_HTML_REL
            self.assertTrue(html_path.exists())
            html_text = html_path.read_text(encoding="utf-8")
            self.assertIn(r"<\/script>", html_text)

            val_res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "data")
            self.assertEqual(val_res.returncode, 0, msg=val_res.stdout + val_res.stderr)

    def test_data_mode_fails_when_html_missing_or_empty(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root)

            res_missing = run_cli(VALIDATOR_SCRIPT, root, "--mode", "data")
            self.assertEqual(res_missing.returncode, 1)

            html_path = root / OUTPUT_HTML_REL
            html_path.write_text("   ", encoding="utf-8")
            res_empty = run_cli(VALIDATOR_SCRIPT, root, "--mode", "data")
            self.assertEqual(res_empty.returncode, 1)

    def test_data_mode_fails_when_inline_json_missing_entries_or_sources(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root)
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            html_path = root / OUTPUT_HTML_REL
            html_text = html_path.read_text(encoding="utf-8")
            marker_start = '<script id="ux-dictionary-data" type="application/json">'
            start_idx = html_text.index(marker_start) + len(marker_start)
            end_idx = html_text.index("</script>", start_idx)
            payload = json.loads(html_text[start_idx:end_idx])

            # Mutate payload: drop a term, drop a stage, clear Corrected notes, drop a source URL
            dictionary = next(d for d in payload["dictionaries"] if d["id"] == "ux")
            dropped_id = dictionary["entries"].pop()["id"]
            dictionary["stages"].pop()
            for item in dictionary["entries"]:
                if item["status"] == "Corrected":
                    item["notes"] = ""
                    break
            dictionary["entries"][0]["sources"] = []

            mutated_html = (
                html_text[:start_idx]
                + json.dumps(payload, ensure_ascii=False).replace("</script>", r"<\/script>")
                + html_text[end_idx:]
            )
            html_path.write_text(mutated_html, encoding="utf-8")

            val_res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "data")
            self.assertEqual(val_res.returncode, 1)
            combined = val_res.stdout + val_res.stderr
            self.assertIn(dropped_id, combined)
            self.assertIn("stage", combined.lower())
            self.assertIn("notes", combined.lower())

    def test_data_mode_fails_on_external_network_dependencies(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root)
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            html_path = root / OUTPUT_HTML_REL
            html_text = html_path.read_text(encoding="utf-8")
            html_text = html_text.replace(
                "</head>",
                '  <link rel="stylesheet" href="https://cdn.example.net/app.css">\n'
                '  <script src="https://cdn.example.net/app.js"></script>\n'
                '  <style>@import url("https://fonts.googleapis.com/css2?family=Inter");</style>\n'
                "</head>",
            )
            html_path.write_text(html_text, encoding="utf-8")

            val_res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "data")
            self.assertEqual(val_res.returncode, 1)
            combined = val_res.stdout + val_res.stderr
            self.assertIn("external", combined.lower())

    def test_data_mode_fails_on_inline_js_syntax_error(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root)
            (root / WEB_ROOT_REL / "js" / "02-broken.js").write_text(
                "function broken( { return 1; }\n",
                encoding="utf-8",
            )
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            val_res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "data")
            self.assertEqual(val_res.returncode, 1)
            combined = val_res.stdout + val_res.stderr
            self.assertIn("syntax", combined.lower())

    def test_all_mode_enforces_accessibility_and_feature_hooks(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root, include_full_contracts=False)
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            # Scaffold without UI features should fail --mode all
            fail_res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all")
            self.assertEqual(fail_res.returncode, 1)
            combined = fail_res.stdout + fail_res.stderr
            self.assertIn("data-browse-bar", combined)
            self.assertIn("prefers-reduced-motion", combined)

            # Adding full accessibility contracts, 5 feature hooks & visual contracts should pass --mode all
            manifest = json.loads((root / MANIFEST_REL).read_text(encoding="utf-8"))
            term_ids = [e["id"] for e in manifest["entries"] if e["chapter"] != 0]
            write_web_scaffold(root, include_full_contracts=True, card_visual_ids=term_ids)
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)
            pass_res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all")
            self.assertEqual(pass_res.returncode, 0, msg=pass_res.stdout + pass_res.stderr)

    def test_all_mode_fails_when_chapter_icons_or_category_tokens_missing(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest = build_valid_fixture(root, include_full_contracts=True)
            term_ids = [e["id"] for e in manifest["entries"] if e["chapter"] != 0]
            write_web_scaffold(
                root,
                include_full_contracts=True,
                chapter_count=11,
                include_category_css=False,
                card_visual_ids=term_ids,
            )
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all")
            self.assertEqual(res.returncode, 1)
            combined = res.stdout + res.stderr
            self.assertIn("chapter", combined.lower())
            self.assertIn('data-category="sys"', combined)

    def test_all_mode_fails_when_fewer_than_75_live_demos_registered(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest = build_valid_fixture(root, include_full_contracts=True)
            term_ids = [e["id"] for e in manifest["entries"] if e["chapter"] != 0]
            write_web_scaffold(
                root,
                include_full_contracts=True,
                live_demo_count=74,
                card_visual_ids=term_ids,
            )
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all")
            self.assertEqual(res.returncode, 1)
            combined = res.stdout + res.stderr
            self.assertIn("75", combined)
            self.assertIn("demo", combined.lower())

    def test_all_mode_fails_when_visual_hooks_missing_or_vh_units_used(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest = build_valid_fixture(root, include_full_contracts=True)
            term_ids = [e["id"] for e in manifest["entries"] if e["chapter"] != 0]
            write_web_scaffold(
                root,
                include_full_contracts=True,
                include_visual_hooks=False,
                include_vh_unit=True,
                card_visual_ids=term_ids,
            )
            # Also remove visual hook strings from JS stub so neither markup nor JS provides them
            stub_path = root / WEB_ROOT_REL / "js" / "06-visual-registry.js"
            stub_text = stub_path.read_text(encoding="utf-8")
            stub_text = stub_text.replace("data-visual-stage", "removed-stage").replace(
                "data-live-playground", "removed-pg"
            )
            stub_path.write_text(stub_text, encoding="utf-8")
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all")
            self.assertEqual(res.returncode, 1)
            combined = res.stdout + res.stderr
            self.assertIn("data-visual-stage", combined)
            self.assertIn("data-live-playground", combined)
            self.assertIn("vh", combined.lower())

    def test_all_mode_fails_when_lab_toolkit_or_motion_preview_hooks_missing(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest = build_valid_fixture(root, include_full_contracts=True)
            term_ids = [e["id"] for e in manifest["entries"] if e["chapter"] != 0]
            write_web_scaffold(
                root,
                include_full_contracts=True,
                include_lab_hooks=False,
                include_motion_preview_css=False,
                card_visual_ids=term_ids,
            )
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all")
            self.assertEqual(res.returncode, 1)
            combined = res.stdout + res.stderr
            self.assertIn("UXDictLab", combined)
            self.assertIn("data-live-spec-strip", combined)
            self.assertIn("0.25x", combined)
            self.assertIn("data-lab-filter", combined)
            self.assertIn("data-motion-preview", combined)
            self.assertIn("prefers-reduced-motion: no-preference", combined)

    def test_all_mode_strict_min_demos_and_zero_fallback_gate(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            manifest = build_valid_fixture(root, include_full_contracts=True)
            term_ids = [e["id"] for e in manifest["entries"] if e["chapter"] != 0]

            # Missing bespoke card visuals & fewer than 75 demos must fail default --mode all
            write_web_scaffold(
                root,
                include_full_contracts=True,
                live_demo_count=16,
                card_visual_ids=[],
            )
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)
            fail_res = run_cli(
                VALIDATOR_SCRIPT,
                root,
                "--mode",
                "all",
            )
            self.assertEqual(fail_res.returncode, 1)
            combined = fail_res.stdout + fail_res.stderr
            self.assertIn("75", combined)
            self.assertIn("fallback", combined.lower())

            # Registering 75 demos and all bespoke card visuals passes default --mode all
            write_web_scaffold(
                root,
                include_full_contracts=True,
                live_demo_count=75,
                card_visual_ids=term_ids,
            )
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)
            pass_res = run_cli(
                VALIDATOR_SCRIPT,
                root,
                "--mode",
                "all",
            )
            self.assertEqual(pass_res.returncode, 0, msg=pass_res.stdout + pass_res.stderr)

    def test_all_mode_fails_when_bundle_exceeds_size_budget(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root, include_full_contracts=True)
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)
            html_path = root / OUTPUT_HTML_REL
            oversized = html_path.read_text(encoding="utf-8") + ("<!--" + ("x" * 6_300_000) + "-->")
            html_path.write_text(oversized, encoding="utf-8")

            res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all")
            self.assertEqual(res.returncode, 1)
            self.assertIn("bundle size", (res.stdout + res.stderr).lower())

    def test_polish_gate_fails_on_transition_all_and_missing_polish_contracts(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root, include_full_contracts=True)
            tokens_path = root / WEB_ROOT_REL / "styles" / "01-tokens.css"
            tokens_text = (
                tokens_path.read_text(encoding="utf-8")
                .replace("0.01ms", "0s")
                .replace("@starting-style", "/* removed-starting */")
            )
            tokens_path.write_text(
                tokens_text + "\n.legacy-btn { transition: all 0.2s ease; }\n",
                encoding="utf-8",
            )
            tpl_path = root / WEB_ROOT_REL / "template.html"
            tpl_path.write_text(
                tpl_path.read_text(encoding="utf-8").replace('pathLength="1"', ""),
                encoding="utf-8",
            )
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all")
            self.assertEqual(res.returncode, 1)
            combined = res.stdout + res.stderr
            self.assertIn("transition: all", combined.lower())
            self.assertIn("0.01ms", combined)
            self.assertIn("@starting-style", combined)
            self.assertIn('pathLength="1"', combined)

    def test_polish_gate_passes_when_all_four_contracts_satisfied_and_ignores_comments(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root, include_full_contracts=True)
            tokens_path = root / WEB_ROOT_REL / "styles" / "01-tokens.css"
            tokens_text = tokens_path.read_text(encoding="utf-8")
            tokens_path.write_text(
                tokens_text
                + "\n/* transition: all 0.2s ease; (comment must be ignored) */\n"
                + "@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }\n"
                + "@starting-style { .toast { opacity: 0; } }\n",
                encoding="utf-8",
            )
            stub_path = root / WEB_ROOT_REL / "js" / "06-visual-registry.js"
            stub_text = stub_path.read_text(encoding="utf-8")
            stub_path.write_text(
                stub_text.replace(
                    "return '<svg></svg>';",
                    'return \'<svg><path pathLength="1" d="M0 0 L10 10"/></svg>\';',
                ),
                encoding="utf-8",
            )
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all", "--polish-gate")
            self.assertEqual(res.returncode, 0, msg=res.stdout + res.stderr)

    def test_audit_gates_fail_on_missing_on_tokens_and_hardcoded_white_css(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root, include_full_contracts=True)
            tokens_path = root / WEB_ROOT_REL / "styles" / "01-tokens.css"
            tokens_text = (
                tokens_path.read_text(encoding="utf-8")
                .replace("--on-danger: #ffffff;", "")
                .replace("--on-success: #ffffff;", "")
            )
            tokens_path.write_text(
                tokens_text + "\n.bad-btn { background: var(--danger); color: #ffffff; }\n",
                encoding="utf-8",
            )
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all")
            self.assertEqual(res.returncode, 1)
            combined = res.stdout + res.stderr
            self.assertIn("--on-danger", combined)
            self.assertIn("--on-success", combined)
            self.assertIn("hardcoded '#fff/#ffffff'", combined.lower())

    def test_audit_gates_fail_on_tiny_svg_font_hardcoded_white_svg_and_duplicate_live_demo(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root, include_full_contracts=True)
            stub_path = root / WEB_ROOT_REL / "js" / "06-visual-registry.js"
            stub_text = stub_path.read_text(encoding="utf-8")
            stub_text = stub_text.replace(
                "return '<svg viewBox=\"0 0 240 112\"><rect width=\"240\" height=\"112\"/></svg>';",
                "return '<svg viewBox=\"0 0 240 112\"><text font-size=\"7\" fill=\"#ffffff\">tiny</text></svg>';",
            )
            stub_text = stub_text.replace(
                "})();\n",
                '  window.UXDictVisuals.registerLiveDemo("demo-term-1", { title: "Dup", badge: "LIVE", mount: function () {} });\n})();\n',
            )
            stub_path.write_text(stub_text, encoding="utf-8")
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all")
            self.assertEqual(res.returncode, 1)
            combined = res.stdout + res.stderr
            self.assertIn("font-size <= 7px", combined)
            self.assertIn("hardcoded fill='#fff/#ffffff'", combined)
            self.assertIn("duplicate registerlivedemo", combined.lower())

    def test_hybrid_mini_ui_card_visual_is_accepted_by_validator(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root, include_full_contracts=True)
            stub_path = root / WEB_ROOT_REL / "js" / "06-visual-registry.js"
            stub_text = stub_path.read_text(encoding="utf-8")
            stub_text = stub_text.replace(
                "return '<svg viewBox=\"0 0 240 112\"><rect width=\"240\" height=\"112\"/></svg>';",
                "return '<div data-mini-ui=\"hybrid-demo\"><button type=\"button\" data-mini-act=\"ping\">Click</button></div>';",
            )
            stub_path.write_text(stub_text, encoding="utf-8")
            self.assertEqual(run_cli(BUILD_SCRIPT, root).returncode, 0)

            res = run_cli(VALIDATOR_SCRIPT, root, "--mode", "all")
            self.assertEqual(res.returncode, 0, msg=res.stdout + res.stderr)


FULL_CARD_LINES = [
    "#### 주의",
    "고쳐서 다시 올리는 일과 다르다.",
    "",
    "#### 이정표",
    "배포",
    "",
    "#### 중요도",
    "핵심",
    "",
    "#### 상황 문장",
    "- 배포했더니 오류가 늘었어",
    "- 아까 버전으로 돌려놔",
    "",
    "#### 별칭",
    "- 되돌리기",
    "",
    "#### 지시 비교",
    "- 나쁜 지시 (구성 예문): 고쳐줘",
    "  - 결과: AI가 주변 코드까지 손댄다",
    "- 부족한 지시 (구성 예문): 이전 버전으로 돌려줘",
    "  - 결과: 어느 버전인지 되묻는다",
    "- 좋은 지시 (사례): 방금 배포를 직전 태그로 롤백하고 코드는 고치지 마",
    "",
    "#### 헷갈리는 말",
    "- 핫픽스 | 고쳐서 다시 올리기 | 되돌릴 땐 롤백, 고쳐서 다시 낼 땐 핫픽스 | 위",
    "- git revert | 되돌리는 커밋을 새로 쌓기 | 기록을 남기며 되돌릴 땐 git revert",
    "",
    "#### 맥락 예외",
    "DB에서 롤백은 트랜잭션 취소를 뜻한다.",
    "",
    "#### AI 프롬프트 미리보기",
    "```",
    "## 이 줄은 코드 블록 안이라 챕터 제목이 아니다",
    "방금 배포를 롤백해줘.",
    "```",
    "",
    "#### 실무 기준",
    "되돌린 뒤 원인을 따로 고친다.",
    "",
    "#### 연관 개발 단계",
    "- 6",
    "",
    "#### 분야",
    "- 배포",
    "",
    "#### 대상",
    "- 비개발자",
    "",
]


class TestCardSourceChecks(unittest.TestCase):
    """Common card source checks the build runs on every dictionary (ADR-0003)."""

    def _build_with(self, card_extra_lines: dict[str, list[str]]) -> subprocess.CompletedProcess[str]:
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        build_valid_fixture(root)
        write_sample_dictionary_6stages(root, card_extra_lines)
        return run_cli(BUILD_SCRIPT, root)

    def test_ux_cards_with_empty_situations_or_instructions_pass_with_count_warning(self) -> None:
        res = self._build_with({"Term 3A (용어 3A)": FULL_CARD_LINES})
        self.assertEqual(res.returncode, 0, msg=res.stdout + res.stderr)
        # 24 sample cards, one fully filled in.
        self.assertIn("비어 있는 UX/UI 카드 23개", res.stderr)

    def test_unknown_subheading_fails_build_and_names_card(self) -> None:
        res = self._build_with({"Term 5B (용어 5B)": ["#### 정의2", "오타 소제목", ""]})
        self.assertEqual(res.returncode, 1, msg=res.stdout + res.stderr)
        self.assertIn("Term 5B (용어 5B)", res.stderr)
        self.assertIn("알 수 없는 소제목 '#### 정의2'", res.stderr)

    def test_invalid_importance_fails_build_and_names_card(self) -> None:
        res = self._build_with({"Term 7A (용어 7A)": ["#### 중요도", "중요함", ""]})
        self.assertEqual(res.returncode, 1, msg=res.stdout + res.stderr)
        self.assertIn("Term 7A (용어 7A)", res.stderr)
        self.assertIn("중요도", res.stderr)
        self.assertIn("중요함", res.stderr)

    def test_malformed_instruction_or_confusable_line_fails_build_and_names_card(self) -> None:
        res = self._build_with(
            {
                "Term 8A (용어 8A)": ["#### 지시 비교", "- 그냥 고쳐줘", ""],
                "Term 9A (용어 9A)": ["#### 헷갈리는 말", "- 핫픽스", ""],
            }
        )
        self.assertEqual(res.returncode, 1, msg=res.stdout + res.stderr)
        self.assertIn("Term 8A (용어 8A)", res.stderr)
        self.assertIn("Term 9A (용어 9A)", res.stderr)

    def test_same_source_link_needs_the_same_date_on_every_card(self) -> None:
        url = "https://example.org/guide"

        def practice(date: str) -> list[str]:
            return ["#### 실무 기준", f"예시 [Guide]({url})({date} 갱신)는 짧게 하라고 한다.", ""]

        res = self._build_with({"Term 3A (용어 3A)": practice("2025년 1월 7일"), "Term 4A (용어 4A)": practice("2025년 1월 7일")})
        self.assertEqual(res.returncode, 0, msg=res.stdout + res.stderr)

        res = self._build_with({"Term 3A (용어 3A)": practice("2025년 1월 7일"), "Term 4A (용어 4A)": practice("2023년 1월 23일")})
        self.assertEqual(res.returncode, 1, msg=res.stdout + res.stderr)
        self.assertIn(url, res.stderr)
        self.assertIn("Term 3A (용어 3A)", res.stderr)
        self.assertIn("Term 4A (용어 4A)", res.stderr)

    def test_empty_definition_fails_build_and_names_card(self) -> None:
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        build_valid_fixture(root)
        dict_path = root / DICT_REL
        text = dict_path.read_text(encoding="utf-8")
        dict_path.write_text(
            text.replace("#### 정의\n챕터 4 첫 번째 설명입니다.\n", "#### 정의\n\n"),
            encoding="utf-8",
        )
        res = run_cli(BUILD_SCRIPT, root)
        self.assertEqual(res.returncode, 1, msg=res.stdout + res.stderr)
        self.assertIn("Term 4A (용어 4A)", res.stderr)
        self.assertIn("정의", res.stderr)

    def test_new_ux_card_requires_the_shared_fields(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root)
            path = root / DICT_REL
            source = path.read_text(encoding="utf-8")
            path.write_text(source.replace("<!-- 기존 UX/UI 카드 -->\n", "", 1), encoding="utf-8")
            result = run_cli(BUILD_SCRIPT, root)
            self.assertEqual(result.returncode, 1)
            self.assertIn("Term 1A (용어 1A)", result.stderr)
            self.assertIn("상황 문장", result.stderr)
            self.assertIn("지시 비교", result.stderr)

    def test_developer_card_requires_situation_and_example_sources(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root)
            path = root / DEV_REL
            original = path.read_text(encoding="utf-8")
            for missing, replacement, expected in (
                ("- 배포했더니 오류가 늘었어", "", "상황 문장"),
                ("나쁜 지시 (구성 예문)", "나쁜 지시", "출처 표시"),
                ("- 좋은 지시 (구성 예문): 직전 배포 버전으로 돌아가줘.", "", "좋은 지시"),
                ("#### 중요도\n핵심", "", "중요도"),
            ):
                with self.subTest(expected=expected):
                    path.write_text(original.replace(missing, replacement), encoding="utf-8")
                    result = run_cli(BUILD_SCRIPT, root)
                    self.assertEqual(result.returncode, 1, msg=result.stdout + result.stderr)
                    self.assertIn("롤백 (Rollback)", result.stderr)
                    self.assertIn(expected, result.stderr)

    def test_confusable_requires_backlink_only_when_card_exists(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root)
            path = root / DEV_REL
            with path.open("a", encoding="utf-8") as file:
                file.write("\n#### 헷갈리는 말\n- git revert | 상쇄 커밋 | 기록을 남길 때\n")
            result = run_cli(BUILD_SCRIPT, root)
            self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)
            with path.open("a", encoding="utf-8") as file:
                file.write("- Term 3A (용어 3A) | 짧은 뜻 | 이럴 때\n")
            result = run_cli(BUILD_SCRIPT, root)
            self.assertEqual(result.returncode, 1)
            self.assertIn("롤백 (Rollback)", result.stderr)
            self.assertIn("Term 3A (용어 3A)", result.stderr)
            self.assertIn("양쪽 카드", result.stderr)
            write_sample_dictionary_6stages(root, {
                "Term 3A (용어 3A)": ["#### 헷갈리는 말", "- 롤백 (Rollback) | 되돌리기 | 배포할 때"]
            })
            with path.open("a", encoding="utf-8") as file:
                file.write("\n#### 헷갈리는 말\n- Term 3A (용어 3A) | 짧은 뜻 | 이럴 때\n")
            result = run_cli(BUILD_SCRIPT, root)
            self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_generated_html_contains_every_dictionary_and_resolved_related_links(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root)
            (root / WEB_ROOT_REL / "template.html").write_text(
                (REPO_ROOT / WEB_ROOT_REL / "template.html").read_text(encoding="utf-8"),
                encoding="utf-8",
            )
            (root / WEB_ROOT_REL / "js/04-inspector.js").write_text(
                (REPO_ROOT / WEB_ROOT_REL / "js/04-inspector.js").read_text(encoding="utf-8"),
                encoding="utf-8",
            )
            result = run_cli(BUILD_SCRIPT, root)
            self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)
            html = (root / OUTPUT_HTML_REL).read_text(encoding="utf-8")
            payload_text = html.split('<script id="ux-dictionary-data" type="application/json">', 1)[1].split("</script>", 1)[0]
            dictionaries = json.loads(payload_text)["dictionaries"]
            research, planning, ux, dev, testing, visibility, ai_use, marketing, game, unity, godot, unreal, media, local_ai, computer, privacy, contract_tax = dictionaries
            self.assertEqual(
                [dictionary["name"] for dictionary in dictionaries],
                ["리서치 사전", "기획 사전", "UX/UI 사전", "개발 사전", "테스트 사전", "검색 노출 사전", "AI 활용 사전", "광고·마케팅 사전", "게임 제작 사전", "유니티 사전", "고도 사전", "언리얼 사전", "이미지·영상 만들기 사전", "로컬 AI 모델 사전", "내 컴퓨터·기기 사전", "개인정보·프라이버시 사전", "계약·세금 사전"],
            )
            self.assertEqual(len(ux["stages"]), 6)
            self.assertEqual(dev["stages"], [])
            self.assertEqual(dev["entries"][0]["fields"]["상황 문장"], ["배포했더니 오류가 늘었어"])
            related = research["entries"][0]["fields"]["함께 살필 상황"]
            self.assertEqual(related[0]["targetId"], research["entries"][1]["id"])
            ux_target = next(entry for entry in ux["entries"] if entry["term"] == "Term 1A (용어 1A)")
            self.assertEqual(related[-1]["targetId"], ux_target["id"])
            self.assertEqual(planning["entries"][0]["fields"]["함께 살필 상황"][-1]["targetId"], "research:출처")
            self.assertEqual(testing["entries"][0]["fields"]["함께 살필 상황"][-1]["targetId"], "research:출처")
            for field_dictionary in (visibility, ai_use, marketing, game, unity, godot, unreal, media, local_ai, computer, privacy, contract_tax):
                self.assertEqual(field_dictionary["entries"][0]["fields"]["함께 살필 상황"][-1]["targetId"], "research:출처")
            for entry in (entry for dictionary in dictionaries for entry in dictionary["entries"]):
                self.assertEqual((entry["areas"], entry["tools"]), (["everything"], []))
            for hook in ("data-browse-bar", "data-card-detail", "data-copy-card-prompt", 'id="result-list"'):
                self.assertIn(hook, html)

    def test_confusable_qualifier_links_identical_headings_across_dictionaries(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root)
            shared = "Term 3A (용어 3A)"
            write_sample_dictionary_6stages(root, {
                shared: ["#### 헷갈리는 말", f"- {shared} [개발 사전] | 짧은 뜻 | 이럴 때"]
            })
            path = root / DEV_REL
            path.write_text(
                path.read_text(encoding="utf-8").replace("### 롤백 (Rollback)", f"### {shared}") +
                f"\n#### 헷갈리는 말\n- {shared} [UX/UI 사전] | 짧은 뜻 | 이럴 때\n",
                encoding="utf-8",
            )
            result = run_cli(BUILD_SCRIPT, root)
            self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)
            html = (root / OUTPUT_HTML_REL).read_text(encoding="utf-8")
            self.assertIn(f'"targetId":"dev:{shared}"', html)

    def test_confusable_written_like_a_related_link_fails_and_shows_the_right_form(self) -> None:
        res = self._build_with({"Term 3A (용어 3A)": ["#### 헷갈리는 말", "- 개발 사전 > 롤백 (Rollback) | 되돌리기 | 배포할 때"]})
        self.assertEqual(res.returncode, 1, msg=res.stdout + res.stderr)
        self.assertIn("Term 3A (용어 3A)", res.stderr)
        self.assertIn("'롤백 (Rollback)'만 적습니다", res.stderr)

    def test_confusable_naming_an_unknown_dictionary_fails(self) -> None:
        res = self._build_with({"Term 3A (용어 3A)": ["#### 헷갈리는 말", "- 롤백 [없는 사전] | 되돌리기 | 배포할 때"]})
        self.assertEqual(res.returncode, 1, msg=res.stdout + res.stderr)
        self.assertIn("없는 사전입니다: 없는 사전", res.stderr)

    def test_every_kind_of_cross_card_mistake_is_named_in_one_build(self) -> None:
        def practice(date: str) -> list[str]:
            return ["#### 실무 기준", f"예시 [Guide](https://example.org/guide)({date} 갱신)는 짧게 하라고 한다.", ""]

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root)
            write_sample_dictionary_6stages(root, {
                "Term 3A (용어 3A)": [*practice("2025년 1월 7일"), "#### 헷갈리는 말", "- Term 4A (용어 4A) | 짧은 뜻 | 이럴 때"],
                "Term 4A (용어 4A)": practice("2023년 1월 23일"),
            })
            path = root / RESEARCH_REL
            text = path.read_text(encoding="utf-8")
            path.write_text(text.replace("UX/UI 사전 > Term 1A (용어 1A)", "없는 사전 > Term 1A (용어 1A)", 1), encoding="utf-8")
            result = run_cli(BUILD_SCRIPT, root)
        self.assertEqual(result.returncode, 1, msg=result.stdout + result.stderr)
        for mistake in ("양쪽 카드", "없는 사전 > Term 1A", "날짜가 카드마다 다릅니다"):
            self.assertIn(mistake, result.stderr)

    def test_build_rejects_unresolved_related_link_to_another_dictionary(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            build_valid_fixture(root)
            path = root / RESEARCH_REL
            path.write_text(
                path.read_text(encoding="utf-8").replace(
                    "UX/UI 사전 > Term 1A (용어 1A)", "개발 사전 > 없는 표제어", 1
                ),
                encoding="utf-8",
            )
            result = run_cli(BUILD_SCRIPT, root)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("연구 질문", result.stderr)
            self.assertIn("없는 표제어", result.stderr)

    def test_situation_search_ranker(self) -> None:
        ranker = REPO_ROOT / WEB_ROOT_REL / "js/02b-situation-search.js"
        result = subprocess.run(
            ["node", "-e", """
const assert = require("node:assert/strict");
const rank = require(process.argv[1]);
const rollback = {
  id: "rollback", term: "롤백", dictionary: "dev",
  fields: { "상황 문장": ["배포했더니 오류가 늘었어"],
            "헷갈리는 말": [{ term: "Undo Toast" }] }
};
const modal = { id: "modal", term: "모달", dictionary: "ux", fields: { "별칭": ["팝업"] } };
const comparison = { id: "other", term: "오류", dictionary: "ux", fields: { "상황 문장": ["배포 오류가 늘었어"] } };
const planning = { id: "plan", term: "계획 모드", dictionary: "dev",
  fields: { "상황 문장": ["어디를 어떻게 바꿀지 먼저 확인하고 싶어"] } };
// Rarity needs a dictionary to be rare in, so pad the three cards with unrelated ones.
const padding = ["격자", "여백", "글꼴", "색상", "그림자", "아이콘", "달력", "지도", "표지", "목차", "각주", "번역"].map((word, index) => ({
  id: "padding-" + index, term: word, dictionary: "ux", fields: { "상황 문장": [word + " 간격을 넓게 잡아줘"] } }));
const entries = [rollback, modal, comparison, ...padding];
const query = "배포했더니 오류가 늘었어";
const matches = rank(query, entries, "dev");
assert.deepEqual(matches.results.map(match => match.entry.id), ["rollback", "other"]);
assert.deepEqual(matches.neighbors.map(item => item.term), ["Undo Toast"]);
assert.equal(rank(query, entries, "ux").results[0].entry.id, "other");
assert.equal(rank("팝업 띄우고 싶어", entries, "ux").results[0].entry.id, "modal");
assert.equal(rank("팝업 띄우고 싶어", [...entries, planning], "dev").results[0].entry.id, "modal");
assert.deepEqual(rank("오류는 완전히 다른 이야기예요", entries, "ux").results, []);
assert.deepEqual(rank("바나나", entries, "ux").results, []);

// A card's own name inside a long sentence finds the card, but only as a whole word.
const lcp = { id: "lcp", term: "LCP (Largest Contentful Paint)", dictionary: "ux",
  description: "화면에서 가장 큰 콘텐츠가 그려지는 시점", fields: { "상황 문장": ["첫 화면이 늦게 떠"] } };
const named = [...entries, planning, lcp];
assert.equal(rank("이미지를 숨겼다가 다시 보이게 했더니 갑자기 LCP가 8초로 나옵니다", named, "ux").results[0].entry.id, "lcp");
assert.ok(!rank("elcpro 라이브러리 설치가 실패해요", named, "ux").results.some(match => match.entry.id === "lcp"));
// Words that appear only in the definition or the example instructions also count, and the match says which text it hit.
const byDefinition = rank("가장 큰 콘텐츠가 늦게 그려져요", named, "ux").results[0];
assert.equal(byDefinition.entry.id, "lcp");
assert.equal(byDefinition.kind, "정의");
assert.ok(byDefinition.overlap.length > 0);
// A bad instruction helps matching but is never shown as the matched text.
const misused = { id: "misused", term: "Spinner", dictionary: "ux", fields: { "상황 문장": ["저장 중인지 모르겠어"],
  "지시 비교": [{ kind: "bad", text: "회전 그림만 무한히 띄워줘." }, { kind: "good", text: "진행 단계를 글자로 알려줘." }] } };
const shown = rank("회전 그림만 무한히 나와요", [...named, misused], "ux").results[0];
assert.equal(shown.entry.id, "misused");
assert.ok(!shown.text.includes("회전"));

// Words that mean the same find the same card, and the card with the searcher's own word comes first.
const launch = { id: "launch", term: "성과", dictionary: "ux", fields: { "상황 문장": ["출시했는데 반응을 모르겠어"] } };
const opened = { id: "opened", term: "성적", dictionary: "ux", fields: { "상황 문장": ["런칭했는데 반응을 모르겠어"] } };
const license = { id: "license", term: "이용 조건", dictionary: "ux", fields: { "별칭": ["오픈 웨이트"] } };
const swapped = [...entries, launch, license];
assert.equal(rank("런칭했는데 반응을 모르겠어", swapped, "ux").results[0].entry.id, "launch");
assert.deepEqual(rank("런칭했는데 반응을 모르겠어", [...swapped, opened], "ux").results.map(match => match.entry.id), ["opened", "launch"]);
// "오픈" in a fixed name is not a launch, but the whole name still finds its card.
assert.ok(!rank("오픈", swapped, "ux").results.some(match => match.entry.id === "license"));
assert.ok(!rank("런칭", swapped, "ux").results.some(match => match.entry.id === "license"));
assert.equal(rank("오픈 웨이트", swapped, "ux").results[0].entry.id, "license");
""", str(ranker)],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_situation_search_finds_cards_from_unseen_sentences(self) -> None:
        """Hide one situation sentence at a time and search with it, so the query is never on the card."""
        result = subprocess.run(
            ["node", "-e", r"""
const assert = require("node:assert/strict");
const fs = require("node:fs");
const rank = require(process.argv[1]);
const html = fs.readFileSync(process.argv[2], "utf8");
const data = JSON.parse(html.match(/<script id="ux-dictionary-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const entries = data.dictionaries.flatMap(dictionary => dictionary.entries);
let total = 0;
let found = 0;
entries.forEach((entry, index) => {
  const sentences = entry.fields["상황 문장"] || [];
  if (sentences.length < 2) return;
  sentences.forEach(hidden => {
    const cards = entries.slice();
    cards[index] = { ...entry, fields: { ...entry.fields, "상황 문장": sentences.filter(text => text !== hidden) } };
    total += 1;
    if (rank(hidden, cards, entry.dictionary).results.slice(0, 3).some(match => match.entry.id === entry.id)) found += 1;
  });
});
assert.ok(total > 300, "Too few sentences to measure: " + total);
assert.ok(found / total >= 0.5, "Only " + found + "/" + total + " unseen sentences found their card in the top 3");

// A sentence or alias written on a card always finds that card.
const lost = entries.flatMap(entry => [...(entry.fields["상황 문장"] || []), ...(entry.fields["별칭"] || [])]
  .filter(text => !rank(text, entries, entry.dictionary).results.slice(0, 3).some(match => match.entry.id === entry.id))
  .map(text => entry.term + ": " + text));
assert.deepEqual(lost, []);

// Real web work, but no card answers it. Showing a few loose matches is fine, answering most of them is not.
const unrelated = [
  "엑셀 파일을 업로드하면 서버에서 한글이 깨져요", "웹소켓 연결이 1분마다 끊기는데 왜 그런가요",
  "도커 컨테이너에서 데이터베이스로 접속이 안 돼요", "결제 모듈을 붙였는데 카드사 화면이 안 열려요",
  "리액트에서 지도 마커를 여러 개 찍고 싶어요", "PDF로 저장하면 표가 두 페이지로 잘려요",
  "크롬 확장 프로그램에서 쿠키를 읽을 수 있나요", "메일 인증 링크를 눌러도 가입이 완료되지 않아요",
  "도메인을 샀는데 https 적용은 어떻게 하나요", "타입스크립트에서 배열을 객체로 바꾸면 타입 오류가 나요",
  "일러스트레이터 파일을 svg로 내보내면 색이 달라져요", "크론 작업이 한국 시간이 아니라 9시간 늦게 실행돼요",
  "유튜브 영상을 자동 재생하고 싶은데 소리가 안 나요", "문자열에서 이메일 주소만 정규식으로 뽑고 싶어요",
  "npm install을 하면 권한 오류가 나요", "소셜 로그인 뒤에 원래 주소로 돌아가지 않아요",
  "그래프 라이브러리에서 축 간격을 바꾸고 싶어요", "브라우저에서 마이크 녹음 파일을 mp3로 저장하고 싶어요",
  "스프링 서버에서 CORS 오류가 납니다", "깃허브 액션에서 캐시가 안 먹어서 매번 패키지를 새로 설치해요"
];
const answered = unrelated
  .map(query => ({ query, top: rank(query, entries, "ux").results[0] }))
  .filter(item => item.top);
assert.ok(
  answered.length <= 7,
  answered.length + "/20 unrelated questions got results: " +
    answered.map(item => `${item.query} => ${item.top.entry.dictionary}:${item.top.entry.term}(${item.top.score.toFixed(3)})`).join(" / "),
);
// A question asked back is a weaker claim than a result, but it still wastes a reader's time when no card fits.
const answeredQueries = new Set(answered.map(item => item.query));
const askedBack = unrelated.filter(query => !answeredQueries.has(query) && rank.askBackCards(query, entries).length);
assert.ok(askedBack.length <= 8, askedBack.length + "/20 unrelated questions got asked back: " + askedBack.join(" / "));
""", str(REPO_ROOT / WEB_ROOT_REL / "js/02b-situation-search.js"),
             str(REPO_ROOT / "docs/references/ux-ui-design-dictionary.html")],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)


class TestSearchResults(unittest.TestCase):
    def test_built_situation_search_opens_cards_and_cross_dictionary_links(self) -> None:
        research_cards = len(re.findall(r"^### ", (REPO_ROOT / RESEARCH_REL).read_text(encoding="utf-8"), re.M))
        result = subprocess.run(
            # The script is too long for a Windows command line, so it goes in on stdin.
            ["node", "-", str(REPO_ROOT / OUTPUT_HTML_REL), str(research_cards)], input=r"""
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync(process.argv[2], "utf8");
const payload = html.match(/<script id="ux-dictionary-data" type="application\/json">([\s\S]*?)<\/script>/)[1];
const nodes = new Map();
function node(id) {
  if (!nodes.has(id)) {
    nodes.set(id, {
      id, innerHTML: "", textContent: "", value: "", hidden: false, style: {}, dataset: {}, listeners: {}, attributes: {},
      classList: { toggle() {}, add() {}, remove() {} },
      addEventListener(name, listener) { this.listeners[name] = listener; },
      setAttribute(name, value) { this.attributes[name] = value; }, removeAttribute(name) { delete this.attributes[name]; },
      toggleAttribute() {}, focus() { focused = id; }, contains: () => false, getBoundingClientRect: () => ({ top: 0 }),
      querySelector(selector) {
        return selector === ".inspector-panel" ? node("panel") : selector === "[data-inspector-close]" ? node("close") : null;
      },
      querySelectorAll: selector => id === "result-list" && selector === "[data-card-id]" ? cardButtons : []
    });
  }
  return nodes.get(id);
}
let focused = "";
let cardButtons = [];
const staticMarkup = html.split(/<script\b/)[0].replace(/<!--[\s\S]*?-->/g, "");
const staticIds = new Set([...staticMarkup.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
for (const id of ["app", "result-list", "inline-search", "inspector-root", "product-select", "filter-panel", "stage-brief", "situation-examples", "field-open-btn"]) {
  assert.ok(staticIds.has(id), "Missing built markup for " + id);
}
for (const id of ["practice-trigger", "guide-trigger"]) staticIds.delete(id); // their windows need a real page
node("ux-dictionary-data").textContent = payload;
const searchInput = node("inline-search");
const results = node("result-list");
const location = { hash: "", pathname: "/", search: "" };
const documentEvents = {};
let pendingSearch;
const context = vm.createContext({
  window: {
    location,
    history: {
      state: null,
      pushState(state, _title, hash) { this.state = state; location.hash = hash; },
      replaceState(state, _title, hash) { this.state = state; location.hash = hash.startsWith("#") ? hash : ""; }
    },
    addEventListener() {},
    setTimeout(callback) { pendingSearch = callback; return 1; },
    clearTimeout() { pendingSearch = null; }
  },
  URL, URLSearchParams,
  document: {
    readyState: "loading",
    documentElement: node("html"),
    body: { classList: { add() {}, remove() {}, toggle() {} } },
    getElementById: id => staticIds.has(id) || nodes.has(id) || node("inspector-root").innerHTML.includes('id="' + id + '"') ? node(id) : null,
    querySelector: () => null,
    querySelectorAll: selector => selector === "#result-list [data-card-id]" ? cardButtons : [],
    contains: () => false,
    addEventListener(name, listener) { documentEvents[name] = listener; }
  }
});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], context);
const app = context.window.UXDictApp;
assert.equal(typeof documentEvents.DOMContentLoaded, "function");
documentEvents.DOMContentLoaded();
const find = query => { app.setState({ filters: {}, searchQuery: query, activeTermId: null }); return app.getResults().entries; };
const listIn = filters => { app.setState({ filters, searchQuery: "", activeTermId: null }); return app.getResults().entries; };
const research = app.getDictionary("research");
assert.equal(research.entries.length, Number(process.argv[3]));
assert.equal(research.chapters.length, 9);
const visuals = context.window.UXDictVisuals;
assert.match(visuals.renderCardVisual(app.getDictionary("dev").entries[0]), /<svg/);
app.setState({ filters: { dictionary: "research" }, searchQuery: "", activeTermId: null });
// A comparison shows the same scene on each of its cards, marks the open one and links to the others.
for (const compared of [
  ["ch05-02-loading-state-spinner", "ch05-03-skeleton-ui", "ch05-01-empty-state"],
  ["ch03-11-tooltip", "ch03-12-toast-snackbar", "ch03-10-popover-dropdown", "ch03-06-modal-dialog"],
  ["ch01-08-wireframe", "ch01-09-mockup", "ch01-10-prototype"],
]) for (const id of compared) {
  const scene = visuals.renderDiagram(app.getEntryById(id));
  assert.deepEqual([...scene.matchAll(/data-linked-card="([^"]+)"/g)].map(match => match[1]), compared.filter(other => other !== id));
  assert.equal(scene.match(/is-current/g).length, 1);
}
const pooling = app.getEntryById("game:오브젝트 풀링 (Object Pooling)");
assert.equal(visuals.renderDiagram(pooling).match(/<li>/g).length, 4);
assert.ok(visuals.hasLiveDemo(pooling.id));
assert.equal(visuals.renderDiagram(app.getEntryById("game:터널링 (Tunneling)")).match(/<li>/g).length, 3);
const diagrams = [
  ["리서치 퀘스천 (Research Question)", ["넓은 주제", "질문 한 문장", "검색 개념"], null],
  ["주제 좁히기 (Narrowing a Topic)", ["너무 넓음", "기준 하나", "기준 겹침"], null],
  ["피코 (PICO)", ["대상", "중재", "비교", "결과"], null],
  ["포함 기준 (Eligibility Criteria)", ["사전 기준표", "포함", "제외"], null],
  ["컨텍스트 (Context)", ["역할", "독자", "맞춤 결과"], null],
  ["제약 조건 (Constraints)", ["올린 자료만", "인용 지어내기", "억지 분류"], null],
  ["명확화 질문 (Clarifying Question)", ["모호한 지시", "AI 되묻기", "조사 시작"], null],
  ["1차 자료·2차 자료 (Primary / Secondary Source)", ["1차 자료", "2차 자료", "근거 확인은 1차 자료로 역추적"], null],
  ["그레이 리터러처 (Grey Literature)", ["정식 출판", "그레이 리터러처", "함께 찾아 출판 편향 줄이기"], null],
  ["메타데이터 (Metadata)", ["메타데이터", "받기", "보류"], null],
  ["권위 있는 출처 우선 (Authoritative Sources)", ["1순위", "학술지 · 정부 발표 · 공시", "홍보물 · 블로그 · 의견 글"], null],
  ["공식 통계·상업 데이터베이스 (Official Statistics / Commercial Database)", ["공식 통계", "상업 DB", "기업 보고서"], null],
  ["1차 조사·2차 조사 (Primary / Secondary Research)", ["조사 질문", "2차 조사", "1차 조사"], null],
  ["리스·케이씨아이 (RISS / KCI)", ["RISS", "KCI", "근거 논문 선별"], null],
  ["논문 용어로 바꾸기", ["일상어", "결과 0건", "학술 용어"], null],
  ["검색식 (Search String)", ["OR", "AND"], "구성 예문"],
  ["메시 (MeSH)", ["MeSH 주제어", "자유어·동의어", "통합 검색"], null],
  ["민감도·정밀도 (Sensitivity / Precision)", ["민감도 우선", "정밀도 우선", "넓게 검색 · OR"], null],
  ["인용 추적 (Citation Chasing)", ["참고문헌", "씨앗 논문", "인용한 글"], null],
  ["근거 수집과 보고서 분리", ["목록 저장", "원문 저장", "보고서 작성"], null],
  ["구체적 추가 검색 지시", ["더 찾아봐", "몇 개", "어디서"], null],
  ["최신 정보 기간 지정", ["최신 정보", "오늘", "1주일 전"], "사례"],
  ["스크리닝 (Screening)", ["검색", "제목·초록", "원문 선별"], null],
  ["중복 제거 (Deduplication)", ["검색 A", "중복 제거", "선별"], null],
  ["제외 사유 (Reason for Exclusion)", ["원문 선별", "사유별 건수", "원문 미확보"], null],
  ["프리즈마 (PRISMA)", ["선별 흐름", "검색", "선별", "포함"], null],
  ["등재 구분", ["KCI 등재 필터", "방법·주장 확인", "신뢰도는 따로 검토"], null],
  ["같은 기준으로 선별", ["인용 추적 글", "포함 기준", "포함"], null],
  ["시프트 (SIFT)", ["멈추기", "I · 출처 조사", "T · 원출처 추적"], null],
  ["래터럴 리딩 (Lateral Reading)", ["버티컬 리딩", "원 사이트", "외부 평판"], null],
  ["크랩 테스트 (CRAAP Test)", ["자료 한 편", "최신성", "정확성"], null],
  ["재인용 (Secondary Citation)", ["원전 A", "B 논문", "내 글"], null],
  ["할루시네이션 (Hallucination)", ["AI 출력", "출처 대조", "확인 못 함"], null],
  ["가짜 인용 점검 (Fake Citation Check)", ["1. 조회됨", "2. 그 문헌", "가짜 인용 의심"], null],
  ["철회 논문 (Retracted Paper)", ["공식 철회", "인용 계속 누적", "목록에서 제외"], null],
  ["팩트체크 6단계", ["1. 아이템 찾기", "4. 진술문 작성", "6. 결과 작성"], null],
  ["교차 검증", ["다른 기관", "근거 대조", "불일치"], null],
  ["제작 이력 (Content Credentials / C2PA)", ["이력 확인", "서명 · 도구", "알 수 없음"], null],
  ["추출표 (Data Extraction Form)", ["문헌 A", "대상", "시범 적용으로 애매한 칸 수정"], null],
  ["값 출처 표시 (Derived Value Flag)", ["결과값", "값 출처", "계산값"], null],
  ["독립 이중 추출 (Duplicate Extraction)", ["원자료", "검토자 A", "대조 · 합의"], null],
  ["타이디 데이터 (Tidy Data)", ["넓은 표", "타이디 표", "열=변수 · 행=관측 · 표=단위"], null],
  ["패싯 (Facet)", ["회사명 열", "고유값", "Acme Inc."], "구성 예문"],
  ["표기 통일 (Normalization)", ["USA", "United States", "대응표에 원표기 기록"], "구성 예문"],
  ["결측치 (Missing Value)", ["(빈칸)", "결측 (NA) · 미확인", "실제 관측값 0"], "구성 예문"],
  ["정제 기록 (Cleaning Log)", ["원본 (보존)", "복사본 정제", "변경 이유"], null],
  ["판단유보", ["근거 부족", "판단유보", "재검토 조건"], null],
  ["절반의 사실", ["복합 주장", "확인된 부분", "절반의 사실"], null],
  ["크로스 레퍼런스 (Cross-reference)", ["출처 A", "출처 B", "확인 기준"], null],
  ["연구 묶어 비교 (Grouping)", ["개별 연구", "기준별 묶음", "묶음 A"], null],
  ["종합 (Synthesis)", ["공통점 비교", "차이 대비", "질문별 정리"], null],
  ["근거 확실성 (Certainty of Evidence)", ["판단 기준", "효과 추정 범위", "확실성 높음"], null],
  ["근거 등급 (Evidence Tiers)", ["근거 유형", "뒷받침 범위", "통제 실험·문서"], null],
  ["다중 출처 합의 검증 (MECV)", ["요약 문장", "지지·모순", "부분 수정"], null],
  ["재인용 표기 (As Cited In)", ["원문 A", "읽은 문헌 B", "A (B에서 재인용)", "B만 기재"], null],
  ["본문 인용·참고문헌 (In-text Citation / References)", ["본문 인용", "참고문헌", "doi.org/식별자"], null],
  ["식 ([sic])", ["“연구 결과을”", "임의 수정", "“연구 결과을 [sic]”"], "구성 예문"],
  ["접근 날짜 (Access Date)", ["원 주소", "내용 변경 · 끊김", "접근 날짜 + 보관", "인용 판본 보존"], null],
  ["검색 기록 (Search Log)", ["검색원", "검색식·필터", "중복 -40", "선별 160"], "구성 예문"],
  ["출처 기록 (Provenance Logging)", ["원자료", "변환·추론", "자료 위치", "모델 추론 표시"], null],
  ["저장한 까닭 남기기 (Save Context)", ["자료만 저장", "왜 담았더라?", "자료 + 한 줄", "까닭이 함께 보임"], "구성 예문"],
  ["링크 부식 (Link Rot)", ["원 자료 열림", "접속 불가", "DOI · 보관본"], null],
  ["콘텐츠 드리프트 (Content Drift)", ["인용 내용 A", "현재 내용 B", "당시 보관본"], null],
  ["갱신 (Update)", ["기존 결론", "영향 검토", "변경 사유 · 날짜"], null],
  ["리빙 리뷰 (Living Systematic Review)", ["판본 v1", "주기 검색", "지속 통합"], null],
  ["최신성 (Currency)", ["실제 관측 기간", "발행일", "질문 기준 기간"], null],
  ["정정 (Correction)", ["오류 확인", "수정 · 고지", "결론 영향"], null]
];
const cardsWithDiagrams = research.entries.filter(entry => visuals.hasCardVisual(entry.id));
assert.equal(diagrams.length, research.entries.length);
assert.deepEqual(Array.from(cardsWithDiagrams, entry => entry.term), Array.from(research.entries, entry => entry.term));
assert.deepEqual(Array.from(cardsWithDiagrams, entry => entry.term), diagrams.map(([term]) => term));
for (const [term, labels, sourceKind] of diagrams) {
  const entry = research.entries.find(card => card.term === term);
  const svg = visuals.renderCardVisual(entry);
  const ariaMatch = svg.match(/<svg [^>]*role="img" aria-label="([^"]+)"/);
  assert.ok(ariaMatch && ariaMatch[1].trim().length > 0, term + " is missing role/aria-label");
  const ariaLabel = ariaMatch[1];
  for (const label of labels) assert.ok(svg.includes(">" + label + "</text>"), term + " is missing " + label);
  if (sourceKind) {
    const mark = "예시 · " + sourceKind;
    assert.ok(svg.includes(">" + mark + "</text>"), term + " is missing source mark " + mark);
    assert.ok(ariaLabel.includes(mark), term + " aria-label is missing source mark " + mark);
    const sources = (entry.fields["지시 비교"] || []).map(item => item.source);
    assert.ok(
      sources.includes(sourceKind) || JSON.stringify(entry.fields).includes("(" + sourceKind + ")"),
      term + " card source does not have (" + sourceKind + ")"
    );
  } else {
    assert.ok(!svg.includes("예시 ·"), term + " should not have a source mark");
    assert.ok(!ariaLabel.includes("예시 ·"), term + " aria-label should not have a source mark");
  }
  app.openCard(entry);
  assert.match(node("inspector-body").innerHTML, /class="term-card-visual"[^>]*data-static-visual/);
  assert.ok(node("inspector-body").innerHTML.includes(svg));
}
app.setState({ activeTermId: null });
assert.ok(find("libguides.murdoch.edu.au").some(entry => entry.term === "리서치 퀘스천 (Research Question)"));
const entries = listIn({ dictionary: "research", chapter: 9 });
assert.equal(entries.length, 6);
assert.ok(entries.every(entry => entry.chapter === 9));

const escapeHtmlText = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// The short introduction precedes a collapsed copy of the searchable definition.
for (const entry of app.getDictionary("ux").entries) {
  if (entry.description.length <= 120 && !entry.fields["쉬운 설명"]) continue;
  const intro = entry.fields["쉬운 설명"];
  const example = entry.fields["예시"];
  assert.ok(intro && example, entry.term);
  app.openCard(entry);
  const body = node("inspector-body").innerHTML;
  const start = body.indexOf(escapeHtmlText(intro));
  const sample = body.indexOf(escapeHtmlText(example));
  const more = body.indexOf('<details class="card-fold"><summary>더 자세히</summary>');
  assert.ok(start >= 0 && start < sample && sample < more, entry.term);
  assert.ok(body.slice(more, body.indexOf("</details>", more)).includes(app.renderInlineMarkdown(entry.description)), entry.term);
}
app.setState({ activeTermId: null });

const testing = app.getDictionary("test");
assert.equal(testing.chapters[0].title, "지킬 기준");
assert.equal(testing.entries[0].term, "불변 조건 (Invariant)");

// An address opens what it opened before the redesign: a dictionary, or one card whatever else it names.
location.hash = "";
assert.deepEqual({ ...app.readRoute() }, { dictionaryId: null, activeTermId: null });
location.hash = "#dictionary=test";
assert.deepEqual({ ...app.readRoute() }, { dictionaryId: "test", activeTermId: null });
location.hash = "#" + new URLSearchParams({ card: testing.entries[0].id });
assert.deepEqual({ ...app.readRoute() }, { dictionaryId: null, activeTermId: testing.entries[0].id });
location.hash = "";

app.setState({ filters: {}, searchQuery: "", activeTermId: null });
// Every example above the cards leads to at least one card
const situationExamples = [...staticMarkup.matchAll(/data-situation-example="([^"]+)"/g)].map(m => m[1]);
assert.equal(situationExamples.length, 3);
for (const example of situationExamples) {
  node("situation-examples").listeners.click({
    target: { closest: () => ({ dataset: { situationExample: example } }) }
  });
  assert.equal(app.state.searchQuery, example);
  assert.ok(!results.hidden && results.innerHTML.includes("data-card-id="), "No card for example " + example);
}

// Every dictionary's own order: situations for three of them, development stages for UX/UI.
const brief = node("stage-brief");
const filterPanel = node("filter-panel");
filterPanel.hidden = false;
const choose = (key, value) => filterPanel.listeners.change({ target: { dataset: { filter: key }, value: String(value) } });
const workflowTitles = {
  research: ["질문·출처", "찾기·거르기", "검증·정제", "종합·기록", "다시 보기"],
  test: ["지킬 기준", "깨질 곳 찾기", "시험 설계", "시험하기", "판정·보고", "고친 뒤 다시 확인", "몰림·오래 쓰기 시험"],
  dev: ["요청·설계", "구현·수정", "검증·리뷰", "배포·복구", "지시 규칙·뜻이 갈리는 말"]
};
for (const [id, titles] of Object.entries(workflowTitles)) {
  app.setState({ filters: { dictionary: id }, searchQuery: "", activeTermId: null });
  assert.equal(brief.hidden, true);
  for (const title of titles) assert.ok(filterPanel.innerHTML.includes(title), id + " filter is missing " + title);
  choose("workflow", 1);
  assert.equal(brief.hidden, false);
  assert.ok(brief.innerHTML.includes(titles[0]) && brief.innerHTML.includes("막히는 순간"));
  const chapters = { research: [1, 2], test: [1], dev: [1, 6] }[id];
  assert.ok(app.getResults().entries.length && app.getResults().entries.every(entry => entry.dictionary === id && chapters.includes(entry.chapter)));
}
assert.equal(listIn({ dictionary: "research", workflow: 1 }).length, 14);
assert.equal(listIn({ dictionary: "research", workflow: 5 }).length, 6);
app.setState({ filters: { dictionary: "ux" }, searchQuery: "", activeTermId: null });
choose("devStage", 1);
assert.equal(brief.hidden, false);
assert.ok(app.getResults().entries.every(entry => entry.stages.includes(1)));
app.setState({ filters: { dictionary: "planning" }, searchQuery: "", activeTermId: null });
for (const chapter of app.getDictionary("planning").chapters) {
  assert.ok(filterPanel.innerHTML.includes(chapter.title), "planning filter is missing " + chapter.title);
}
// Leaving a dictionary drops the chapter and order chosen inside it.
app.setFilter("chapter", 1);
app.setFilter("dictionary", "test");
assert.deepEqual({ ...app.state.filters }, { dictionary: "test" });
app.setState({ filters: {}, searchQuery: "", activeTermId: null });
filterPanel.hidden = true;

const invariantQuery = "저장 버튼을 두 번 눌렀어. 저장이 끝났을 때 같은 기록이 두 개 생기면 안 돼.";
const relatedTerms = ["인수 조건 (Acceptance Criteria)", "패스/페일 기준·체크 (Pass/Fail)", "멱등성 (Idempotency)"];
const escapeAmpersand = text => text.replace(/&/g, "&amp;");
const linkedCardAttr = id => 'data-linked-card="' + escapeAmpersand(id) + '"';
const saveFailureQuery = "연결이 끊겨 저장 실패가 떴어. 같은 화면에서 다시 시도할 수 있게 내가 쓴 내용이 남아 있어야 해.";
const examples = [
  ["planning", "주문을 취소했는데 돈이 안 들어왔어요.", "환불 확인 (Refund Tracking)", "멱등성 (Idempotency)", "dev"],
  ["research", "조사할 주제는 있는데 뭘 물어봐야 할지 모르겠어", "리서치 퀘스천 (Research Question)", "JTBD (Jobs To Be Done)", "ux"],
  ["research", "주제가 너무 크다는 말을 들었어", "주제 좁히기 (Narrowing a Topic)", "스코프 (Scope)", "dev"],
  ...relatedTerms.map(term => ["test", invariantQuery, "불변 조건 (Invariant)", term, "dev"]),
  ["planning", "하고 싶은 기능이 많은데 무엇부터 만들어야 할지 모르겠어", "우선순위 정하기 (Prioritisation)", "유저 스토리 (User Story)", "dev"],
  ["visibility", "새로 만든 홈페이지가 구글과 네이버에서 검색이 안 돼", "색인 (Indexing)", "HTTP 상태 코드 (HTTP Status Code)", "dev"],
  ["ai", "내 말이 틀렸는데도 AI가 맞다고만 해", "비위 맞추기 (Sycophancy)", "할루시네이션 (Hallucination)", "research"],
  ["marketing", "들어오는 사람은 많은데 사는 사람이 없어", "전환율 (Conversion Rate)", "Funnel / Drop-off (퍼널 / 이탈)", "ux"],
  ["game", "컴퓨터가 좋으면 캐릭터가 더 빨리 움직여", "델타 타임 (Delta Time)", "Jank / Frame Drop", "ux"],
  ["game", "게임에 빛을 넣었더니 갑자기 느려졌어", "실시간 조명 · 구운 조명 (Realtime / Baked Lighting)", "Performance Budget (성능 예산)", "ux"],
  ["unity", "3초 기다렸다가 문이 열리게 하고 싶은데 게임이 멈춰", "코루틴 (Coroutine)", "Loading State / Spinner", "ux"],
  ["godot", "내 총알에 내가 맞아", "충돌 레이어와 마스크 (Collision Layer / Mask)", "네이밍 (Naming)", "dev"],
  ["unreal", "에디터에서는 보이던 게 패키징하면 안 보여", "쿠킹과 패키징 (Cooking / Packaging)", "재현 절차 (Steps to Reproduce)", "dev"],
  ["media", "자막을 다 읽기도 전에 다음 화면으로 넘어가", "장면 길이 (Shot Duration)", "Cognitive Load (인지 부하)", "ux"],
  ["media", "영상마다 소리 크기가 달라서 볼륨을 계속 조절해야 해", "라우드니스 맞추기 (Loudness Normalization)", "오디오 믹싱 · 덕킹 (Audio Mixing & Ducking)", "game"],
  ["local-ai", "답이 문장 중간에서 뚝 끊겨", "출력 한도 (Max Output Tokens)", "토큰 (Token)", "ai"],
  ["computer", "파일을 지우려는데 다른 프로그램에서 열려 있다고 해", "사용 중인 파일 (File in Use)", "관리자 권한 (UAC)", "computer"],
  ["privacy", "가입할 때 생년월일이랑 집 번지까지 미리 요구하면 나중에 편하지 않나요", "데이터 최소화 (Data Minimization)", "최소 권한 (Least Privilege)", "dev"],
  ["test", saveFailureQuery, "기대 결과 (Expected Result)", "오프라인 입력·동기화 (Offline Entry & Sync)", "dev"]
];
const titleOf = card => app.renderTermTitle(card);
const clickResult = id => results.listeners.click({
  target: { closest: selector => selector === "[data-card-id]" ? { dataset: { cardId: id } } : null }
});
const clickLink = id => node("inspector-root").listeners.click({
  target: { closest: () => ({ dataset: { linkedCard: id } }) }, preventDefault() {}
});
for (const [sourceDictionary, query, source, term, dictionaryId] of examples) {
  searchInput.value = query;
  searchInput.listeners.input();
  assert.equal(typeof pendingSearch, "function");
  pendingSearch();
  const sourceCard = app.getDictionary(sourceDictionary).entries.find(entry => entry.term === source);
  assert.ok(sourceCard, "Missing " + sourceDictionary + " card " + source);
  assert.ok(!results.hidden && results.innerHTML.includes('data-card-id="' + escapeAmpersand(sourceCard.id) + '"'), 'Missing situation result for "' + query + '"');
  clickResult(sourceCard.id);
  assert.equal(app.state.activeTermId, sourceCard.id);
  assert.ok(node("inspector-header").innerHTML.includes(titleOf(sourceCard)));
  const detail = node("inspector-body").innerHTML;
  const target = app.getDictionary(dictionaryId).entries.find(entry => entry.term === term);
  assert.ok(target, "Missing " + dictionaryId + " card " + term);
  assert.match(detail, /함께 살필 상황/);
  assert.match(detail, /href="https?:\/\//);
  assert.ok(detail.includes(linkedCardAttr(target.id)));
  if (source === "환불 확인 (Refund Tracking)") {
    assert.match(detail, /환불 시작일/, "Stripe 기준일 누락");
    assert.match(detail, /시작일을 명시하지/, "PayPal 기준일 불확실성 누락");
    assert.ok(sourceCard.fields["헷갈리는 말"].some(item => item.targetId === target.id), "환불 → 멱등성 연결 누락");
    assert.ok(target.fields["헷갈리는 말"].some(item => item.targetId === sourceCard.id), "멱등성 → 환불 연결 누락");
  }
  clickLink(target.id);
  assert.equal(app.getContextDictionary().id, dictionaryId);
  assert.equal(app.state.activeTermId, target.id);
  assert.equal(app.readRoute().activeTermId, target.id);
  assert.ok(node("inspector-header").innerHTML.includes(titleOf(target)));
}
assert.ok(find("lamport.azurewebsites.net").some(entry => entry.term === "불변 조건 (Invariant)"));
app.openCard(testing.entries[0]);
assert.match(node("inspector-body").innerHTML, /href="https:\/\/lamport\.azurewebsites\.net\/tla\/tutorial\/session6\.html"/);
const expectedResult = testing.entries.find(entry => entry.term === "기대 결과 (Expected Result)");
assert.ok(expectedResult, "Missing expected result card");
assert.equal(expectedResult.chapter, 1);
const expectedResultLinks = expectedResult.fields["함께 살필 상황"];
assert.ok(expectedResultLinks.length >= 3 && expectedResultLinks.length <= 5);
const cardIds = new Set(["ux", "dev", "research", "planning", "test", "visibility", "ai", "marketing", "game", "unity", "godot", "unreal", "media", "local-ai", "computer", "privacy", "contract-tax"].flatMap(id => app.getDictionary(id).entries.map(entry => entry.id)));
app.openCard(expectedResult);
for (const { targetId } of expectedResultLinks) {
  assert.ok(cardIds.has(targetId), "Unknown related card " + targetId);
  assert.ok(node("inspector-body").innerHTML.includes(linkedCardAttr(targetId)));
}
for (const promise of ["같은 화면의 입력 보존", "탭을 닫은 뒤 초안 복원", "연결이 돌아온 뒤 서버 반영"]) {
  assert.ok(expectedResult.fields["실무 기준"].includes(promise), "Expected result card is missing " + promise);
}
assert.ok(find("developer.mozilla.org").some(entry => entry.id === expectedResult.id));
const expectedActual = app.getDictionary("dev").entries.find(entry => entry.term === "기대 동작 / 실제 동작 (Expected / Actual)");
assert.ok(expectedActual, "Missing expected/actual card");
app.openCard(expectedActual);
assert.ok(node("inspector-body").innerHTML.includes(linkedCardAttr(expectedResult.id)));
clickLink(expectedResult.id);
assert.equal(app.readRoute().activeTermId, expectedResult.id);
const findCard = (dictionaryId, term) => {
  const card = app.getDictionary(dictionaryId).entries.find(entry => entry.term === term);
  assert.ok(card, "Missing " + dictionaryId + " card " + term);
  return card;
};
const followLinkedCard = target => {
  assert.ok(node("inspector-body").innerHTML.includes(linkedCardAttr(target.id)), "Missing link to " + target.term);
  clickLink(target.id);
  assert.equal(app.state.activeTermId, target.id);
  assert.equal(app.readRoute().activeTermId, target.id);
  assert.ok(node("inspector-header").innerHTML.includes(titleOf(target)));
};
const openFromSituation = (query, card) => {
  app.setState({ filters: {}, searchQuery: "", activeTermId: null });
  searchInput.value = query;
  searchInput.listeners.input();
  pendingSearch();
  const button = [...results.innerHTML.matchAll(/<button\b[^>]*\sdata-card-id="([^"]+)"[\s\S]*?<\/button>/g)]
    .find(([, id]) => id === escapeAmpersand(card.id));
  assert.ok(!results.hidden && button, 'Missing situation result for "' + query + '"');
  assert.ok(button[0].includes(titleOf(card)), "Situation result does not name " + card.term);
  const areaName = app.browse.area(card.areas[0]).name;
  assert.ok(button[0].includes(escapeHtmlText(areaName)), "Situation result for " + card.term + " does not name " + areaName);
  clickResult(card.id);
  assert.equal(app.state.activeTermId, card.id);
  assert.ok(node("inspector-header").innerHTML.includes(titleOf(card)));
};
const assertRelatedRendered = card => {
  const related = card.fields["함께 살필 상황"];
  assert.ok(related.length >= 3 && related.length <= 5, card.term + " has " + related.length + " related cards");
  const items = node("inspector-body").innerHTML.split("<li>");
  for (const { targetId, reason } of related) {
    assert.ok(cardIds.has(targetId), "Unknown related card " + targetId);
    assert.ok(
      items.some(item => item.includes(linkedCardAttr(targetId)) && item.includes(" · " + escapeHtmlText(reason))),
      card.term + " does not render the reason for " + targetId
    );
  }
};
// Test dictionary: every chapter with its cards in reading order. A new card is added here and gets a row in chapterCases.
const testChapters = [
  { chapter: 1, title: "지킬 기준", terms: ["불변 조건 (Invariant)", "기대 결과 (Expected Result)", "기준선 (Baseline)", "계약 테스트 (Contract Testing)"] },
  { chapter: 2, title: "깨질 곳 찾기", terms: ["리스크 기반 테스트 (Risk-Based Testing)", "경계값 분석 (Boundary Value Analysis)", "동등 분할 (Equivalence Partitioning)", "상태 전이 테스트 (State Transition Testing)", "부정 경로 (Negative Testing)"] },
  { chapter: 3, title: "시험 설계", terms: ["테스트 케이스 (Test Case)", "테스트 피라미드 (Test Pyramid)", "테스트 더블 (Test Double)", "픽스처 (Fixture)"] },
  { chapter: 4, title: "시험하기", terms: ["실행 기록 (Test Log)", "스모크/새니티 테스트 (Smoke/Sanity Testing)", "탐색적 테스트 (Exploratory Testing)", "플레이키 테스트 (Flaky Test)"] },
  { chapter: 5, title: "판정·보고", terms: ["판정 보류 (Inconclusive)", "거짓 양성·음성 (False Positive / False Negative)", "테스트 오라클 (Test Oracle)", "결함 보고서 (Defect Report)"] },
  { chapter: 6, title: "고친 뒤 다시 확인", terms: ["수정 확인 테스트 (Confirmation Testing)", "뮤테이션 테스트 (Mutation Testing)", "릴리스 게이트 (Release Gate)", "회귀 범위 선택 (Impact Analysis)"] },
  { chapter: 7, title: "몰림·오래 쓰기 시험", terms: ["부하·스트레스 테스트 (Load & Stress Testing)", "내구 테스트 (Soak / Endurance Testing)", "스파이크 테스트 (Spike Testing)", "백분위 응답 시간 · 처리량 (p95 / p99 Latency & Throughput)"] }
];
// One row per card, so a chapter may have several rows. `query` may be words the card does not contain verbatim.
// `linkedFrom` lists [dictionary, term] cards that must link back to this card.
const chapterCases = [
  { chapter: 1, term: "기준선 (Baseline)",
    query: "업데이트하고 나서 느려진 건지 원래 이랬는지 비교할 값이 없어",
    practice: ["잰 조건", "비교 규칙", "바꾸는 절차", "중앙값"],
    host: "playwright.dev", href: "https://playwright.dev/docs/test-snapshots",
    links: [["test", "기대 결과 (Expected Result)"], ["dev", "리그레션 (Regression)"]],
    linkedFrom: [["test", "기대 결과 (Expected Result)"]] },
  { chapter: 1, term: "계약 테스트 (Contract Testing)",
    query: "백엔드가 배포될 때마다 우리 앱이 깨지는데 같이 띄우지 않고 미리 알 방법이 있어?",
    practice: ["앱 쪽 확인", "서버 쪽 확인", "버전", "부수 효과"],
    host: "docs.pact.io", href: "https://docs.pact.io/getting_started/how_pact_works",
    links: [["dev", "API 계약 (API Contract)"], ["dev", "브레이킹 체인지 (Breaking Change)"]],
    linkedFrom: [["dev", "API 계약 (API Contract)"]] },
  { chapter: 2, term: "리스크 기반 테스트 (Risk-Based Testing)",
    query: "한 번 누르면 되는데, 두 번 누르거나 저장 중에 화면을 나가면 어디부터 봐야 할까?",
    practice: ["중복 저장", "저장 중 화면 이탈", "연결 끊김의 시점"],
    host: "istqb.org", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=52",
    links: [["dev", "엣지 케이스 (Edge Case)"]] },
  { chapter: 2, term: "경계값 분석 (Boundary Value Analysis)",
    query: "최댓값을 넣을 때만 깨져",
    practice: ["경계 바로 안쪽", "경계 바로 바깥쪽", "2값", "3값", "UTF-16"],
    host: "cwe.mitre.org", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=40",
    links: [["dev", "엣지 케이스 (Edge Case)"], ["test", "테스트 케이스 (Test Case)"]],
    linkedFrom: [["dev", "엣지 케이스 (Edge Case)"]] },
  { chapter: 2, term: "동등 분할 (Equivalence Partitioning)",
    query: "파일 종류가 수십 가지인데 하나씩 다 올려 봐야 해?",
    practice: ["맞는 묶음", "틀린 묶음", "겹치지 않", "묶음의 조합"],
    host: "istqb.org", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=39",
    links: [["dev", "엣지 케이스 (Edge Case)"], ["test", "경계값 분석 (Boundary Value Analysis)"]],
    linkedFrom: [["test", "경계값 분석 (Boundary Value Analysis)"], ["dev", "엣지 케이스 (Edge Case)"]] },
  { chapter: 2, term: "상태 전이 테스트 (State Transition Testing)",
    query: "환불까지 끝난 건인데 배송 버튼이 살아 있어. 단계가 꼬이는 경우를 다 찾고 싶어",
    practice: ["상태표", "빈칸", "허용하지 않은 이동은 한 케이스에 하나씩", "저장 중"],
    host: "w3.org", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=42",
    links: [["test", "불변 조건 (Invariant)"], ["test", "리스크 기반 테스트 (Risk-Based Testing)"]],
    linkedFrom: [["test", "불변 조건 (Invariant)"]] },
  { chapter: 2, term: "부정 경로 (Negative Testing)",
    query: "이상한 값 넣으면 막아야 하는데 에러만 뜨고 데이터는 들어가 버렸어",
    practice: ["거부하는지", "원래 상태", "이유를 알리는지", "서버", "정상 경로"],
    host: "cheatsheetseries.owasp.org", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=46",
    links: [["test", "동등 분할 (Equivalence Partitioning)"], ["ux", "Error State & Fallback UI"]],
    linkedFrom: [["dev", "엣지 케이스 (Edge Case)"]] },
  { chapter: 3, term: "테스트 케이스 (Test Case)",
    query: "저장 중 끊기는 경우와 저장됐는데 응답만 못 받은 경우를 어떻게 나눠서 확인하지?",
    practice: ["시작 상태", "조작 또는 사건", "기대 결과", "근거:", "반영 전 끊김", "반영 뒤 응답 유실"], avoid: ["판단 근거"],
    host: "docs.stripe.com", href: "https://docs.stripe.com/error-low-level#network-errors",
    links: [["test", "불변 조건 (Invariant)"]],
    linkedFrom: [["dev", "재현 절차 (Steps to Reproduce)"]] },
  { chapter: 3, term: "테스트 피라미드 (Test Pyramid)",
    query: "유닛 테스트랑 E2E 비율을 어떻게 잡아야 하는지 감이 안 와",
    practice: ["단위 테스트", "통합 테스트", "대표 흐름", "출발점", "한두 개만"],
    host: "testing.googleblog.com", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=51",
    links: [["test", "리스크 기반 테스트 (Risk-Based Testing)"], ["dev", "회귀 테스트 (Regression Test)"]],
    linkedFrom: [["test", "동등 분할 (Equivalence Partitioning)"]] },
  { chapter: 3, term: "테스트 더블 (Test Double)",
    query: "mock 했는데 왜 진짜 서버에 붙으려고 하지?",
    practice: ["Stub", "Mock", "Fake", "진짜를 먼저", "연결된다는 증거가 아니다"],
    host: "abseil.io", href: "https://martinfowler.com/bliki/TestDouble.html",
    links: [["test", "테스트 케이스 (Test Case)"], ["test", "계약 테스트 (Contract Testing)"]],
    linkedFrom: [["test", "계약 테스트 (Contract Testing)"], ["test", "테스트 피라미드 (Test Pyramid)"]] },
  { chapter: 3, term: "픽스처 (Fixture)",
    query: "테스트할 때마다 DB에 더미 데이터 넣고 지우는 게 번거로워",
    practice: ["무엇을 만드는지", "누구와 나눠 쓰는지", "언제 치우는지", "실행 불가"],
    host: "playwright.dev", href: "https://docs.pytest.org/en/stable/how-to/fixtures.html",
    links: [["test", "테스트 케이스 (Test Case)"], ["test", "실행 기록 (Test Log)"]],
    linkedFrom: [["test", "테스트 케이스 (Test Case)"], ["test", "테스트 더블 (Test Double)"]] },
  { chapter: 4, term: "실행 기록 (Test Log)",
    query: "테스트 환경에서 연결을 끊었다가 다시 붙였어. 무엇을 기록해야 다른 사람도 확인하지?",
    practice: ["계획한 조건", "실제 환경", "수행한 조작", "관찰 결과", "실행 불가", "확인하지 못"],
    host: "playwright.dev", href: "https://playwright.dev/docs/api/class-browsercontext#browser-context-set-offline",
    links: [["dev", "재현 절차 (Steps to Reproduce)"], ["dev", "검증 내역 (Validation) / 테스트 방법"]],
    linkedFrom: [["dev", "검증 내역 (Validation) / 테스트 방법"]] },
  { chapter: 4, term: "스모크/새니티 테스트 (Smoke/Sanity Testing)",
    query: "서버에 새로 올렸는데 제일 기본적인 것만 후딱 확인하려면 뭐 봐야 돼?",
    practice: ["앱이 열린다", "하나라도 실패하면", "새니티", "아직 보지 않은 범위"],
    host: "sre.google", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=49",
    links: [["test", "리스크 기반 테스트 (Risk-Based Testing)"], ["dev", "회귀 테스트 (Regression Test)"]],
    linkedFrom: [["test", "수정 확인 테스트 (Confirmation Testing)"]] },
  { chapter: 4, term: "탐색적 테스트 (Exploratory Testing)",
    query: "체크리스트는 끝냈는데 그냥 이것저것 만져 보면서 버그 찾아도 되나?",
    practice: ["무엇을 알아내려는지", "언제 멈출지", "차터", "살펴보지 못한 곳"],
    host: "martinfowler.com", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=44",
    links: [["test", "실행 기록 (Test Log)"], ["dev", "재현 절차 (Steps to Reproduce)"]],
    linkedFrom: [["test", "부정 경로 (Negative Testing)"]] },
  { chapter: 4, term: "플레이키 테스트 (Flaky Test)",
    query: "돌릴 때마다 결과가 달라",
    practice: ["같은 코드로 다시", "첫 실패를 지우지", "실행 환경", "재시도는 원인을 고치는 일이 아니다", "담당자"],
    host: "docs.pytest.org", href: "https://playwright.dev/docs/test-retries",
    links: [["test", "판정 보류 (Inconclusive)"], ["test", "픽스처 (Fixture)"]],
    linkedFrom: [["test", "판정 보류 (Inconclusive)"], ["dev", "간헐적 (Intermittent)"]] },
  { chapter: 5, term: "판정 보류 (Inconclusive)",
    query: "서버 응답을 못 받았고 화면에도 기록이 안 보여. 실패로 적어도 될까?",
    practice: ["적용 조건", "기대 결과", "아직 확인하지 못한", "사용자 영향", "실행 불가", "제품의 시험 기준"],
    host: "etsi.org", href: "https://www.etsi.org/deliver/etsi_es/201800_201899/20187301/04.16.01_60/es_20187301v041601p.pdf",
    links: [["dev", "패스/페일 기준·체크 (Pass/Fail)"], ["dev", "검증 내역 (Validation) / 테스트 방법"]],
    linkedFrom: [["dev", "재현 안 됨 (Cannot Reproduce)"]] },
  { chapter: 5, term: "거짓 양성·음성 (False Positive / False Negative)",
    query: "다 초록불이라 안심하고 올렸는데 손님 화면에선 안 되고 있었어",
    practice: ["거짓 양성", "거짓 음성", "비용", "incomplete", "고치기 전"],
    host: "w3.org", href: "https://www.w3.org/TR/act-rules-format-1.1/",
    links: [["test", "기대 결과 (Expected Result)"], ["dev", "회귀 테스트 (Regression Test)"]],
    linkedFrom: [["test", "판정 보류 (Inconclusive)"]] },
  { chapter: 5, term: "테스트 오라클 (Test Oracle)",
    query: "계산 결과가 맞는지 틀린지 판단할 기준이 없어. 뭘 보고 정답이라고 하지?",
    practice: ["요구사항", "이전 시스템", "따로 만든 계산", "그 일을 잘 아는 사람", "지켜야 할 성질"],
    host: "hypothesis.readthedocs.io", href: "https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTAL-TA_Syllabus_v3.1.2.pdf#page=16",
    links: [["test", "기대 결과 (Expected Result)"], ["test", "거짓 양성·음성 (False Positive / False Negative)"]],
    linkedFrom: [["test", "기대 결과 (Expected Result)"]] },
  { chapter: 5, term: "결함 보고서 (Defect Report)",
    query: "버그를 찾았는데 개발자한테 뭐라고 적어 보내야 다시 안 물어볼까?",
    practice: ["결함 하나에 보고서 하나", "재현 순서", "심각도", "우선순위", "추정"],
    host: "bugzilla.mozilla.org", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=57",
    links: [["dev", "재현 절차 (Steps to Reproduce)"], ["dev", "심각도 / SEV (Severity)"], ["dev", "P0/P1 우선순위 (Priority)"]],
    linkedFrom: [["dev", "재현 절차 (Steps to Reproduce)"], ["dev", "심각도 / SEV (Severity)"], ["dev", "P0/P1 우선순위 (Priority)"]] },
  { chapter: 6, term: "수정 확인 테스트 (Confirmation Testing)",
    query: "중복 저장을 고쳤대. 전에는 실패했던 경우가 이제 되고, 정상 저장도 계속 되는지 확인하고 싶어.",
    practice: ["실행한 범위", "남은 범위", "Visual Studio Test 작업 v2", ".NET Core는 지원하지 않는다"],
    host: "istqb.org", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=30",
    links: [["dev", "회귀 테스트 (Regression Test)"]],
    linkedFrom: [["dev", "회귀 테스트 (Regression Test)"]] },
  { chapter: 6, term: "뮤테이션 테스트 (Mutation Testing)",
    query: "로직을 엉터리로 고쳐 놨는데 왜 테스트가 하나도 안 깨지지?",
    practice: ["살아남", "커버리지", "똑같이 동작", "--force"],
    host: "pitest.org", href: "https://stryker-mutator.io/docs/mutation-testing-elements/mutant-states-and-metrics/",
    links: [["test", "거짓 양성·음성 (False Positive / False Negative)"], ["test", "경계값 분석 (Boundary Value Analysis)"]],
    linkedFrom: [["test", "거짓 양성·음성 (False Positive / False Negative)"]] },
  { chapter: 6, term: "릴리스 게이트 (Release Gate)",
    query: "출시 직전인데 내보낼지 말지 누가 뭘 보고 결정해야 해?",
    practice: ["종료 기준", "예외", "건너뜀", "되돌리는 연습"],
    host: "learn.microsoft.com", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=49",
    links: [["dev", "인수 조건 (Acceptance Criteria)"], ["dev", "패스/페일 기준·체크 (Pass/Fail)"]],
    linkedFrom: [["dev", "인수 조건 (Acceptance Criteria)"], ["dev", "DoD (Definition of Done) / 던던 (DONE-done)"]] },
  { chapter: 6, term: "회귀 범위 선택 (Impact Analysis)",
    query: "한 군데 고쳤는데 어디까지 다시 테스트해야 할지 감이 안 와",
    practice: ["직접 영향", "간접 영향", "항상 돌릴 것", "돌리지 않은 범위"],
    host: "jestjs.io", href: "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=31",
    links: [["dev", "회귀 테스트 (Regression Test)"], ["test", "릴리스 게이트 (Release Gate)"]],
    linkedFrom: [["dev", "회귀 테스트 (Regression Test)"], ["test", "수정 확인 테스트 (Confirmation Testing)"]] },
  { chapter: 7, term: "부하·스트레스 테스트 (Load & Stress Testing)",
    query: "행사 날 천 명이 한꺼번에 들어와도 서버가 버틸지 미리 확인하고 싶어",
    practice: ["비기능 시험", "부하 테스트", "스트레스 테스트", "중단 기준"],
    host: "grafana.com", href: "https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/performance-test",
    links: [["test", "백분위 응답 시간 · 처리량 (p95 / p99 Latency & Throughput)"], ["test", "기준선 (Baseline)"]] },
  { chapter: 7, term: "내구 테스트 (Soak / Endurance Testing)",
    query: "하루 종일 켜 두면 점점 느려지다가 멈춰",
    practice: ["장시간", "자원 소비", "메모리 누수"],
    host: "grafana.com", href: "https://grafana.com/docs/k6/latest/testing-guides/test-types/soak-testing/",
    links: [["test", "백분위 응답 시간 · 처리량 (p95 / p99 Latency & Throughput)"], ["test", "기준선 (Baseline)"]] },
  { chapter: 7, term: "스파이크 테스트 (Spike Testing)",
    query: "티켓 오픈이나 푸시 알림만 보내면 몇 초 만에 사이트가 바로 먹통이 돼",
    practice: ["사용량 폭주", "순간 트래픽", "회복 여부"],
    host: "grafana.com", href: "https://grafana.com/docs/k6/latest/testing-guides/test-types/spike-testing/",
    links: [["test", "부하·스트레스 테스트 (Load & Stress Testing)"], ["test", "백분위 응답 시간 · 처리량 (p95 / p99 Latency & Throughput)"]] },
  { chapter: 7, term: "백분위 응답 시간 · 처리량 (p95 / p99 Latency & Throughput)",
    query: "평균 응답 시간은 0.2초로 빠른데 실제로는 느리다는 불만이 계속 들어와",
    practice: ["4대 핵심 신호", "99백분위", "포화"],
    host: "sre.google", href: "https://sre.google/sre-book/monitoring-distributed-systems/",
    links: [["test", "기준선 (Baseline)"], ["test", "부하·스트레스 테스트 (Load & Stress Testing)"]] }
];
app.setState({ filters: { dictionary: "test" }, searchQuery: "", activeTermId: null });
assert.deepEqual(
  Array.from(testing.chapters, chapter => [chapter.id, chapter.title]),
  testChapters.map(({ chapter, title }) => [chapter, title])
);
for (const chapter of testing.chapters) {
  const chapterEntries = listIn({ dictionary: "test", chapter: chapter.id });
  const { terms } = testChapters.find(expected => expected.chapter === chapter.id);
  assert.deepEqual(Array.from(chapterEntries, entry => entry.term), terms, "Chapter " + chapter.id + " cards or order differ");
  assert.equal(chapter.count, terms.length);
}
// The two oldest cards are checked above; every other card needs its own row.
assert.deepEqual(
  testChapters.flatMap(({ terms }) => terms).filter(term => !chapterCases.some(row => row.term === term)),
  ["불변 조건 (Invariant)", "기대 결과 (Expected Result)"]
);
for (const { chapter, term, query, practice, avoid = [], host, href, links, linkedFrom = [] } of chapterCases) {
  const card = findCard("test", term);
  assert.equal(card.chapter, chapter);
  openFromSituation(query, card);
  assertRelatedRendered(card);
  for (const part of practice) {
    assert.ok(card.fields["실무 기준"].includes(part), term + " is missing " + part);
  }
  for (const word of avoid) assert.ok(!JSON.stringify(card.fields).includes(word), term + " still uses " + word);
  assert.ok(node("inspector-body").innerHTML.includes('href="' + escapeHtmlText(href) + '"'), term + " does not show " + href);
  assert.ok(find(host).some(entry => entry.id === card.id), term + " is not found by " + host);
  for (const [dictionaryId, linkedTerm] of links) {
    const target = findCard(dictionaryId, linkedTerm);
    assert.ok(card.fields["함께 살필 상황"].some(link => link.targetId === target.id), term + " does not link " + linkedTerm);
    app.openCard(card);
    followLinkedCard(target);
  }
  for (const [dictionaryId, sourceTerm] of linkedFrom) {
    app.openCard(findCard(dictionaryId, sourceTerm));
    followLinkedCard(card);
  }
}
// UX dictionary: one row per enriched card, across chapters. A new card or chapter adds a row.
// `linkedFrom` lists [dictionary, term] cards whose 함께 살필 상황 must open this card.
const devSymptomLinks = [["dev", "레이아웃 깨짐 (Layout Breakage)"], ["dev", "반응형 깨짐 (Responsive Breakage)"]];
const perfLinks = [["ux", "INP (Interaction to Next Paint)"], ["ux", "Jank / Frame Drop"]];
const uxChapterCases = [
  { chapter: 6, term: "Flexbox vs Grid (플렉스박스 vs 그리드)",
    query: "버튼을 가로로 늘어놓을지 격자로 놓을지 모르겠어",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods",
    host: "developer.mozilla.org", diagram: true },
  { chapter: 6, term: "Auto-fit Grid (자동 맞춤 그리드)",
    query: "카드 칸 수를 화면 너비에 맞춰 알아서 바꾸고 싶어",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/repeat",
    host: "developer.mozilla.org", diagram: true },
  { chapter: 6, term: "Container Query (컨테이너 쿼리)",
    query: "같은 카드 컴포넌트가 본문과 사이드바에서 다르게 보여야 해",
    symptom: "사이드바 안에서만 카드가 좁아져서 글자가 넘쳐",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: devSymptomLinks },
  { chapter: 6, term: "Grid System (Column / Gutter / Margin)",
    query: "섹션마다 왼쪽 시작선이 조금씩 어긋나 보여",
    href: "https://m3.material.io/foundations/layout/grids-spacing/grids",
    host: "m3.material.io" },
  { chapter: 6, term: "4px / 8px Spacing Scale",
    query: "버튼 안 여백과 카드 사이 간격이 화면마다 달라",
    href: "https://m3.material.io/styles/spacing/overview",
    host: "m3.material.io" },
  { chapter: 6, term: "Mobile-First (모바일 우선)",
    query: "데스크톱 시안부터 만들었더니 모바일에서 버튼이 잘려",
    href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
    host: "developer.mozilla.org" },
  { chapter: 6, term: "Bento Grid (벤토 그리드)",
    query: "기능 소개 타일이 전부 같은 크기라 뭐가 중요한지 안 보여",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Grid_layout_using_line-based_placement",
    host: "developer.mozilla.org" },
  { chapter: 6, term: "Masonry Grid (메이슨리 그리드)",
    query: "사진 카드 아래마다 빈 공간이 뚫려 보여",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_lanes",
    host: "developer.mozilla.org" },
  { chapter: 6, term: "Aspect Ratio (종횡비)",
    query: "이미지가 늦게 뜨면서 읽던 글이 아래로 밀려",
    href: "https://web.dev/articles/optimize-cls",
    host: "web.dev" },
  { chapter: 6, term: "Responsive vs Adaptive Design",
    query: "태블릿용으로 따로 만든 화면이 그 사이 폭에서 어색해",
    href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
    host: "developer.mozilla.org" },
  { chapter: 6, term: "Breakpoint (브레이크포인트)",
    query: "어느 폭에서 레이아웃을 바꿀지 기준을 못 정하겠어",
    symptom: "창을 줄이면 두 열의 제목이 겹치는 지점이 있어",
    href: "https://web.dev/learn/design/media-queries",
    host: "web.dev" },
  { chapter: 6, term: "Safe Area (안전 영역)",
    query: "휴대폰을 가로로 돌리면 노치 쪽 글자가 잘려",
    symptom: "아이폰 아래 고정 버튼이 홈 표시줄에 가려져",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/env",
    host: "developer.mozilla.org" },
  { chapter: 6, term: "Full-bleed",
    query: "배경색 띠는 화면 끝까지 채우고 글은 본문 폭에 맞추고 싶어",
    href: "https://developer.apple.com/design/human-interface-guidelines/layout",
    host: "developer.apple.com" },
  { chapter: 6, term: "Sticky / Fixed Positioning",
    query: "표를 아래로 내려도 열 제목은 보이고 표가 끝나면 사라졌으면 좋겠어",
    symptom: "목차 링크로 이동하면 상단 고정 헤더가 제목을 가려",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/position",
    host: "developer.mozilla.org" },
  { chapter: 6, term: "Z-index / Stacking Context",
    query: "모달, 토스트, 드롭다운 중 무엇이 위에 와야 할지 정하고 싶어",
    symptom: "드롭다운이 옆 패널 뒤로 숨어",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context",
    host: "developer.mozilla.org" },
  { chapter: 6, term: "Fluid Size (유동 크기)",
    query: "제목 크기를 화면에 따라 부드럽게 바꾸고 싶어",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/clamp",
    host: "developer.mozilla.org", diagram: true },
  { chapter: 6, term: "Viewport Units (뷰포트 단위)",
    query: "꽉 찬 화면 높이를 vh, svh, dvh 중 뭘로 잡을지 모르겠어",
    symptom: "모바일 주소창 때문에 아래 버튼이 가려져",
    href: "https://web.dev/blog/viewport-units",
    host: "web.dev", diagram: true,
    linkedFrom: devSymptomLinks },
  { chapter: 6, term: "Overflow / Scroll Container (넘침 · 스크롤 컨테이너)",
    query: "모달 안 목록만 스크롤되게 하고 싶어",
    symptom: "휴대폰에서 가로 스크롤바가 생겨",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/overflow",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: devSymptomLinks },
  { chapter: 8, term: "Micro-interaction (마이크로 인터랙션)",
    query: "버튼을 눌러도 아무 반응이 없어서 또 누르게 돼",
    href: "https://www.nngroup.com/articles/microinteractions/",
    host: "nngroup.com", diagram: true,
    linkedFrom: [["ux", "Duration & Motion Token (지속 시간 · 모션 토큰)"], ["ux", "Haptic Feedback (햅틱 피드백)"]] },
  { chapter: 8, term: "Easing / Timing Function",
    query: "애니메이션이 기계적으로 딱딱하게 움직여",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: [["ux", "Duration & Motion Token (지속 시간 · 모션 토큰)"], ["ux", "Spring Physics (스프링 물리)"]] },
  { chapter: 8, term: "Spring Physics (스프링 물리)",
    query: "끌다 놓은 카드가 손을 뗀 속도와 상관없이 똑같이 돌아가서 어색해",
    href: "https://developer.android.com/develop/ui/views/animations/spring-animation",
    host: "developer.android.com", diagram: true,
    linkedFrom: [["ux", "Easing / Timing Function"]] },
  { chapter: 8, term: "Choreography & Stagger",
    query: "카드가 하나씩 나타나는데 마지막 카드까지 너무 오래 기다려",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/sibling-index",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: [["ux", "View Transition (화면 전환)"]] },
  { chapter: 8, term: "Haptic Feedback (햅틱 피드백)",
    query: "진동이 너무 자주 울려서 오히려 거슬려",
    href: "https://developer.apple.com/design/human-interface-guidelines/playing-haptics",
    host: "developer.apple.com", diagram: true,
    linkedFrom: [["ux", "Micro-interaction (마이크로 인터랙션)"]] },
  { chapter: 8, term: "Duration & Motion Token (지속 시간 · 모션 토큰)",
    query: "애니메이션을 얼마나 길게 해야 할지 모르겠어",
    href: "https://www.nngroup.com/articles/animation-duration/",
    host: "nngroup.com", diagram: true },
  { chapter: 8, term: "View Transition (화면 전환)",
    query: "화면을 넘길 때 요소가 끊기지 않고 이어졌으면 좋겠어",
    href: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: perfLinks },
  { chapter: 8, term: "Scroll-driven Animation (스크롤 연동 애니메이션)",
    query: "스크롤하면 따라 움직이는 효과를 넣고 싶어",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: [...perfLinks, ["ux", "Overflow / Scroll Container (넘침 · 스크롤 컨테이너)"]] },
  { chapter: 8, term: "Hover vs Touch Input (호버와 터치 입력)",
    query: "호버 메뉴가 휴대폰에서 안 열려",
    symptom: "마우스를 올려야만 버튼이 보여서 휴대폰에서는 누를 수가 없어",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: [["ux", "Focus Ring & `:focus-visible`"]] },
  { chapter: 8, term: "Drag and Drop (끌어 놓기)",
    query: "목록 순서를 끌어서 바꾸고 싶어",
    href: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html",
    host: "w3.org", diagram: true },
  { chapter: 8, term: "Swipe Action / Pull-to-Refresh (스와이프 동작 · 당겨서 새로고침)",
    query: "스크롤하려다 새로고침돼",
    symptom: "행을 밀어서 지우려는데 자꾸 뒤로 가기가 돼",
    href: "https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Touch Target Size"]] },
  { chapter: 8, term: "Affordance & Signifier",
    query: "어느 부분을 끌면 카드 순서를 바꿀 수 있는지 모르겠어",
    symptom: "버튼인지 그냥 글자인지 구분이 안 돼서 못 누르겠대",
    href: "https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/",
    host: "nngroup.com", diagram: true },
  { chapter: 8, term: "Gesture (제스처)",
    query: "휴대폰에서 행을 옆으로 밀어서 보관하고 싶어",
    symptom: "두 손가락으로 벌려야만 확대돼서 한 손으로는 못 써",
    href: "https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Touch Target Size"]] },
  { chapter: 8, term: "Debounce / Throttle",
    query: "검색창에 한 글자씩 입력할 때마다 요청이 나가",
    symptom: "두 번 눌렀더니 두 번 저장돼",
    href: "https://developer.mozilla.org/en-US/docs/Glossary/Debounce",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: [["dev", "멱등성 (Idempotency)"], ...perfLinks] },
  { chapter: 8, term: "Reduced Motion (`prefers-reduced-motion`)",
    query: "움직임을 줄인 기기 설정에서도 카드가 크게 날아와",
    symptom: "움직임 때문에 어지러워",
    href: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "A11y (Accessibility, 접근성)"], ["ux", "WCAG (A / AA / AAA)"]] },
  { chapter: 9, term: "Design System (디자인 시스템)",
    query: "새 화면을 만들 때마다 어떤 버튼을 써야 하는지 찾아볼 데가 없어서 매번 물어봐",
    symptom: "디자인 시스템을 만들어 놨는데 개발할 때 귀찮다고 안 쓰고 그냥 새로 만들어",
    href: "https://www.nngroup.com/articles/design-systems-101/",
    host: "nngroup.com", diagram: true,
    linkedFrom: [["ux", "Component Deprecation (컴포넌트 폐기 · 버전 관리)"], ["ux", "Storybook"],
      ["ux", "Atomic Design (아토믹 디자인)"]] },
  { chapter: 9, term: "Design Token (디자인 토큰)",
    query: "색이랑 글자 크기를 다 이름 붙여 정리해 뒀는데, AI한테 화면을 만들어 달라고 할 때 이걸 어떻게 넘겨야 할지 모르겠어",
    symptom: "웹이랑 앱에서 같은 회색을 쓴다고 했는데 코드를 보니 값이 조금씩 달라",
    href: "https://styledictionary.com/info/tokens/",
    host: "styledictionary.com", diagram: true,
    linkedFrom: [["ux", "Semantic Color (의미론적 컬러)"], ["ux", "Design System (디자인 시스템)"]] },
  { chapter: 9, term: "Token Tier (Primitive · Semantic · Component 토큰)",
    query: "다크 모드를 넣으려니 파란색을 쓴 버튼이랑 링크를 하나하나 찾아서 바꿔야 해",
    symptom: "버튼 색만 살짝 바꾸려고 값을 고쳤는데 링크랑 배지 색까지 같이 변했어",
    href: "https://www.designtokens.org/TR/2025.10/format/",
    host: "designtokens.org", diagram: true,
    linkedFrom: [["ux", "Design Token (디자인 토큰)"], ["ux", "Semantic Color (의미론적 컬러)"]] },
  { chapter: 9, term: "Variant & Prop",
    query: "버튼 하나에 크기, 색, 아이콘 있고 없고를 다 따로 그리다 보니 수십 개가 됐어",
    symptom: "목록 글자가 이 화면에선 너무 커서, 항목마다 스타일을 덮어써서 억지로 줄여 쓰고 있어",
    href: "https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants",
    host: "help.figma.com", diagram: true,
    linkedFrom: [["ux", "Slot (슬롯)"]] },
  { chapter: 9, term: "Slot (슬롯)",
    query: "카드 귀퉁이에 배지 하나 넣고 싶은데 넣을 자리가 없어서 카드를 통째로 복사했어",
    symptom: "버튼 모양을 링크에 입히려고 안에 넣었는데, 오류도 없이 버튼이 통째로 안 보여",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/slot",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: [["ux", "Variant & Prop"], ["ux", "Headless Component (헤드리스 컴포넌트)"]] },
  { chapter: 9, term: "Headless Component (헤드리스 컴포넌트)",
    query: "드롭다운 라이브러리를 깔았더니 화면에 꾸밈 하나 없이 글자만 나와",
    href: "https://www.radix-ui.com/primitives/docs/overview/introduction",
    host: "radix-ui.com", diagram: true,
    linkedFrom: [["ux", "Slot (슬롯)"], ["ux", "ARIA (`aria-label`, `role`, `aria-live`)"],
      ["ux", "Keyboard Navigation & Tab Order (키보드 탐색 · 탭 순서)"]] },
  { chapter: 9, term: "Atomic Design (아토믹 디자인)",
    query: "이 검색창을 부품 하나로 볼지 여러 개 묶음으로 볼지 팀원마다 말이 달라",
    symptom: "버튼이랑 입력칸은 하나씩 보면 괜찮은데, 한 화면에 모아 놓으면 따로 놀아",
    href: "https://atomicdesign.bradfrost.com/chapter-2/",
    host: "atomicdesign.bradfrost.com", diagram: true,
    linkedFrom: [["ux", "Design System (디자인 시스템)"]] },
  { chapter: 9, term: "Design Handoff (핸드오프)",
    query: "시안이 자꾸 바뀌는데 어디가 바뀌었는지, 지금 만들어도 되는 건지 개발자가 매번 물어봐",
    symptom: "시안대로 만들었다는데 내 휴대폰에서 열어 보면 디자인이랑 딴판이야",
    href: "https://primer.style/accessibility/annotation-toolkit/deep-dives/best-practices-for-hand-off",
    host: "primer.style", diagram: true,
    linkedFrom: [["ux", "Redline / Spec (레드라인)"]] },
  { chapter: 9, term: "Redline / Spec (레드라인)",
    query: "시안 위에 숫자랑 선이 빽빽해서 뭐가 어디 간격인지 알아볼 수가 없어",
    symptom: "간격이 8이라고 적혀 있어서 그대로 넣었는데 휴대폰마다 크기가 다르게 보여",
    href: "https://developer.android.com/training/multiscreen/screendensities",
    host: "developer.android.com", diagram: true,
    linkedFrom: [["ux", "Design Handoff (핸드오프)"]] },
  { chapter: 9, term: "Design-Code Parity / Drift",
    query: "디자인이랑 화면 색이 달라",
    symptom: "디자인 파일에는 성공이랑 오류 모양이 있는데 스토리북을 열어 보면 그런 상태가 없어",
    href: "https://help.figma.com/hc/en-us/articles/23920389749655-Code-Connect",
    host: "help.figma.com", diagram: true,
    linkedFrom: [["ux", "Component Deprecation (컴포넌트 폐기 · 버전 관리)"], ["ux", "Design System (디자인 시스템)"],
      ["ux", "Variant & Prop"]] },
  { chapter: 9, term: "Component Deprecation (컴포넌트 폐기 · 버전 관리)",
    query: "쓰던 스타일 방식이 줄줄이 지원이 끝난다는데 이제 뭘로 꾸며야 맞는지 모르겠어",
    symptom: "쓰지 말라고 공지한 옛날 버튼이 새로 만드는 화면에 계속 들어와",
    href: "https://semver.org/",
    host: "semver.org", diagram: true,
    linkedFrom: [["dev", "디프리케이티드 (Deprecated)"], ["ux", "Design-Code Parity / Drift"],
      ["ux", "Token Tier (Primitive · Semantic · Component 토큰)"]] },
  { chapter: 9, term: "Storybook",
    query: "이미 만들어 둔 부품이 있는지 한눈에 볼 데가 없어서 비슷한 걸 또 만들었어",
    symptom: "서버가 실패했을 때 나오는 모양을 고치려는데, 일부러 실패시킬 방법이 없어서 확인을 못 해",
    href: "https://storybook.js.org/docs/get-started/why-storybook",
    host: "storybook.js.org", diagram: true,
    linkedFrom: [["ux", "Component Deprecation (컴포넌트 폐기 · 버전 관리)"], ["ux", "Slot (슬롯)"],
      ["ux", "Design System (디자인 시스템)"], ["ux", "Design-Code Parity / Drift"]] },
  { chapter: 10, term: "Accessible Name & Alt Text (접근 가능한 이름 · 대체 텍스트)",
    query: "스크린 리더가 그냥 버튼이라고 읽어",
    href: "https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "ARIA (`aria-label`, `role`, `aria-live`)"]] },
  { chapter: 10, term: "Keyboard Navigation & Tab Order (키보드 탐색 · 탭 순서)",
    query: "탭 키로 버튼에 안 가져",
    symptom: "Tab을 누르면 포커스가 화면 위아래로 뒤죽박죽 튀어",
    href: "https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Gesture (제스처)"], ["ux", "Swipe Action / Pull-to-Refresh (스와이프 동작 · 당겨서 새로고침)"]] },
  { chapter: 10, term: "Reflow & Zoom (리플로 · 확대)",
    query: "확대하면 가로 스크롤이 생겨",
    symptom: "브라우저를 200%로 키우니 버튼 글자가 잘려",
    href: "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Fluid Size (유동 크기)"], ["ux", "Viewport Units (뷰포트 단위)"]] },
  { chapter: 10, term: "A11y (Accessibility, 접근성)",
    query: "스크린 리더 사용자가 결제 단계에서 막힌다는 문의가 왔어",
    href: "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
    host: "w3.org", diagram: true,
    linkedFrom: [["dev", "비기능 요구사항 (Non-functional Requirements)"], ["ux", "WCAG (A / AA / AAA)"],
      ["ux", "Reduced Motion (`prefers-reduced-motion`)"]] },
  { chapter: 10, term: "WCAG (A / AA / AAA)",
    query: "고객사가 WCAG 2.1 AA를 요구하는데 2.2로 맞춰도 되는지 모르겠어",
    href: "https://www.w3.org/WAI/standards-guidelines/wcag/",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "A11y (Accessibility, 접근성)"], ["ux", "Reduced Motion (`prefers-reduced-motion`)"]] },
  { chapter: 10, term: "Contrast Ratio (명도 대비)",
    query: "다크 모드에서 보조 문구 대비가 기준을 넘는지 모르겠어",
    symptom: "입력란 테두리가 너무 연해서 어디를 눌러야 할지 모르겠대",
    href: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "WCAG (A / AA / AAA)"], ["ux", "Semantic Color (의미론적 컬러)"]] },
  { chapter: 10, term: "Semantic HTML",
    query: "스크린 리더로 들으면 페이지 전체가 제목 없이 한 덩어리로 읽혀",
    href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: [["ux", "ARIA (`aria-label`, `role`, `aria-live`)"],
      ["ux", "Accessible Name & Alt Text (접근 가능한 이름 · 대체 텍스트)"]] },
  { chapter: 10, term: "ARIA (`aria-label`, `role`, `aria-live`)",
    query: "음소거 버튼이 켜졌는지 꺼졌는지 스크린 리더로는 알 수 없어",
    href: "https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Semantic HTML"], ["ux", "Accessible Name & Alt Text (접근 가능한 이름 · 대체 텍스트)"]] },
  { chapter: 10, term: "Skip Link",
    query: "본문 바로가기 링크를 눌렀는데 다음 Tab이 다시 메뉴로 가",
    href: "https://www.w3.org/WAI/WCAG22/Techniques/general/G1",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Semantic HTML"], ["ux", "Keyboard Navigation & Tab Order (키보드 탐색 · 탭 순서)"]] },
  { chapter: 10, term: "Locale Formatting (지역 형식)",
    query: "해외에서 날짜가 다른 날로 보여",
    symptom: "독일 사용자에게 가격 소수점이 쉼표 대신 점으로 나와",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: [["ux", "i18n / l10n (국제화 / 현지화)"]] },
  { chapter: 10, term: "Pluralization & Message Format (복수형 · 메시지 형식)",
    query: "1 items라고 나와",
    href: "https://cldr.unicode.org/index/cldr-spec/plural-rules",
    host: "cldr.unicode.org", diagram: true,
    linkedFrom: [["ux", "i18n / l10n (국제화 / 현지화)"], ["ux", "Locale Formatting (지역 형식)"]] },
  { chapter: 10, term: "Logical Properties (논리 속성)",
    query: "아랍어에서 여백이 반대로 붙어",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: [["ux", "RTL (Right-to-Left)"], ["ux", "Safe Area (안전 영역)"]] },
  { chapter: 10, term: "Focus Ring & `:focus-visible`",
    query: "포커스가 어디 있는지 안 보여",
    symptom: "Tab으로 내려가면 포커스된 버튼이 고정 헤더 뒤에 가려져",
    href: "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Hover vs Touch Input (호버와 터치 입력)"], ["ux", "Keyboard Navigation & Tab Order (키보드 탐색 · 탭 순서)"]] },
  { chapter: 10, term: "Focus Trap (포커스 트랩)",
    query: "모달을 열었는데 포커스가 대화 상자 밖으로 새",
    symptom: "모달을 닫았더니 포커스가 페이지 맨 위로 돌아가 버려",
    href: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Keyboard Navigation & Tab Order (키보드 탐색 · 탭 순서)"]] },
  { chapter: 10, term: "Touch Target Size",
    query: "버튼을 자꾸 잘못 눌러",
    symptom: "아이콘 버튼이 너무 작아서 손가락으로 몇 번씩 눌러야 해",
    href: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Gesture (제스처)"], ["ux", "Swipe Action / Pull-to-Refresh (스와이프 동작 · 당겨서 새로고침)"], ["ux", "Hover vs Touch Input (호버와 터치 입력)"]] },
  { chapter: 10, term: "i18n / l10n (국제화 / 현지화)",
    query: "번역을 넣으려니 문구가 코드 곳곳에 박혀 있어",
    href: "https://www.w3.org/International/questions/qa-i18n",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Locale Formatting (지역 형식)"], ["ux", "Pluralization & Message Format (복수형 · 메시지 형식)"]] },
  { chapter: 10, term: "RTL (Right-to-Left)",
    query: "아랍어로 바꿨는데 뒤로 가기 화살표가 여전히 왼쪽을 가리켜",
    symptom: "히브리어 화면에서 전화번호 숫자 순서까지 뒤집혀 보여",
    href: "https://www.w3.org/International/questions/qa-html-dir",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Logical Properties (논리 속성)"], ["ux", "i18n / l10n (국제화 / 현지화)"]] },
  { chapter: 10, term: "Text Expansion",
    query: "번역하니 글자가 넘쳐",
    symptom: "독일어 탭 이름이 한 단어로 길어서 줄이 안 바뀌어",
    href: "https://www.w3.org/International/articles/article-text-size",
    host: "w3.org", diagram: true,
    linkedFrom: [["ux", "Locale Formatting (지역 형식)"], ["ux", "Pluralization & Message Format (복수형 · 메시지 형식)"], ["ux", "i18n / l10n (국제화 / 현지화)"]] },
  { chapter: 12, term: "Lazy Loading (지연 로딩 · 코드 분할)",
    query: "아래로 내려야 보이는 사진까지 처음부터 다 받아서 페이지가 늦게 열려",
    symptom: "첫 화면에 필요 없는 이미지와 코드까지 다 받아",
    href: "https://web.dev/articles/browser-level-image-lazy-loading",
    host: "web.dev", diagram: true,
    linkedFrom: [["ux", "LCP (Largest Contentful Paint)"], ["ux", "CLS (Cumulative Layout Shift)"],
      ["ux", "Prefetching / Optimistic Navigation"], ["ux", "Virtualized List (가상화 리스트)"]] },
  { chapter: 12, term: "Long Task (긴 작업 · 메인 스레드 막힘)",
    query: "눌렀는데 한참 뒤에 반응해",
    symptom: "파일을 올려 계산하는 동안 취소 버튼도 안 눌리고 스크롤도 안 돼",
    href: "https://web.dev/articles/optimize-long-tasks",
    host: "web.dev", diagram: true,
    linkedFrom: perfLinks },
  { chapter: 12, term: "Stale-While-Revalidate",
    query: "목록을 다시 열면 예전 숫자가 잠깐 보였다가 새 숫자로 바뀌어",
    symptom: "최신 값을 달라고 불렀는데 저장된 옛날 값이 먼저 와",
    href: "https://www.rfc-editor.org/rfc/rfc5861.txt",
    host: "rfc-editor.org", diagram: true,
    linkedFrom: [["ux", "Prefetching / Optimistic Navigation"], ["ux", "Optimistic UI (낙관적 업데이트)"]] },
  { chapter: 12, term: "Progressive Rendering / Streaming (점진 렌더링)",
    query: "느린 추천 목록 하나 때문에 제목이랑 메뉴까지 몇 초 동안 빈 화면이야",
    symptom: "긴 페이지가 다 받아질 때까지 빈 화면이야",
    href: "https://nextjs.org/docs/app/guides/streaming",
    host: "nextjs.org", diagram: true,
    linkedFrom: [["ux", "Stale-While-Revalidate"], ["ux", "Perceived Performance (체감 성능)"]] },
  { chapter: 12, term: "Performance Budget (성능 예산)",
    query: "기능을 하나씩 붙일 때마다 페이지가 조금씩 느려지는데 언제부터 나빠졌는지 모르겠어",
    symptom: "빌드할 때 파일이 너무 크다는 경고가 떠",
    href: "https://web.dev/articles/performance-budgets-101",
    host: "web.dev", diagram: true,
    linkedFrom: [["test", "릴리스 게이트 (Release Gate)"], ["ux", "LCP (Largest Contentful Paint)"]] },
  { chapter: 12, term: "LCP (Largest Contentful Paint)",
    query: "흐릿한 사진을 먼저 띄워 뒀는데도 첫 화면이 늦게 뜬다는 점수가 나와",
    symptom: "글은 먼저 나왔는데 맨 위 큰 사진 자리만 한참 비어 있어",
    href: "https://web.dev/articles/lcp",
    host: "web.dev", diagram: true,
    linkedFrom: [["ux", "Lazy Loading (지연 로딩 · 코드 분할)"], ["ux", "Performance Budget (성능 예산)"]] },
  { chapter: 12, term: "INP (Interaction to Next Paint)",
    query: "체크박스를 누르면 한 박자 늦게 표시돼서 안 눌린 줄 알고 또 누르게 돼",
    symptom: "필터 버튼을 눌러도 화면이 한참 뒤에 바뀌어",
    href: "https://web.dev/articles/inp",
    host: "web.dev", diagram: true,
    linkedFrom: [["ux", "Long Task (긴 작업 · 메인 스레드 막힘)"], ["ux", "Performance Budget (성능 예산)"], ["ux", "Debounce / Throttle"]] },
  { chapter: 12, term: "CLS (Cumulative Layout Shift)",
    query: "달력에서 다음 달로 넘기면 줄 수가 달라져서 화살표 버튼이 위아래로 움직여",
    symptom: "읽던 글이 갑자기 밀려 내려가",
    href: "https://web.dev/articles/cls",
    host: "web.dev", diagram: true,
    linkedFrom: [["ux", "LCP (Largest Contentful Paint)"], ["ux", "Lazy Loading (지연 로딩 · 코드 분할)"], ["ux", "Aspect Ratio (종횡비)"]] },
  { chapter: 12, term: "Perceived Performance (체감 성능)",
    query: "메뉴를 누르면 2~3초 동안 아무 표시도 없어서 눌린 건지 모르겠어",
    symptom: "기다리는 동안 화면이 멈춘 것 같아서 답답해",
    href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/Perceived_performance",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: [["ux", "Prefetching / Optimistic Navigation"], ["ux", "Stale-While-Revalidate"],
      ["ux", "Progressive Rendering / Streaming (점진 렌더링)"]] },
  { chapter: 12, term: "Prefetching / Optimistic Navigation",
    query: "링크에 마우스만 올려도 요청이 나가는데, 끄는 설정을 넣었는데도 계속 나가",
    symptom: "누르지도 않은 페이지까지 미리 받아서 데이터가 많이 나가",
    href: "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Speculative_loading",
    host: "developer.mozilla.org", diagram: true,
    linkedFrom: [["ux", "Lazy Loading (지연 로딩 · 코드 분할)"], ["ux", "Stale-While-Revalidate"], ["ux", "Perceived Performance (체감 성능)"]] },
  { chapter: 12, term: "FOUC / FOUT",
    query: "다른 페이지에서 처음 넘어올 때만 꾸밈 없는 화면이 번쩍하고, 두 번째부터는 괜찮아",
    symptom: "글꼴이 바뀌면서 글자가 깜빡여",
    href: "https://web.dev/articles/font-best-practices",
    host: "web.dev", diagram: true,
    linkedFrom: [["ux", "CLS (Cumulative Layout Shift)"]] },
  { chapter: 12, term: "Jank / Frame Drop",
    query: "항목이 500개일 때는 괜찮은데 1000개가 되면 스크롤이 버벅거려",
    symptom: "애니메이션이 부드럽지 않고 뚝뚝 끊겨",
    href: "https://web.dev/articles/rendering-performance",
    host: "web.dev", diagram: true,
    linkedFrom: [["ux", "Long Task (긴 작업 · 메인 스레드 막힘)"], ["ux", "Virtualized List (가상화 리스트)"], ["ux", "Drag and Drop (끌어 놓기)"]] }
];
const ux = app.getDictionary("ux");
// The table of contents order per chapter: each new card sits right after its closest concept.
const uxChapterOrder = {
  6: [
    "Grid System (Column / Gutter / Margin)",
    "Flexbox vs Grid (플렉스박스 vs 그리드)",
    "Auto-fit Grid (자동 맞춤 그리드)",
    "4px / 8px Spacing Scale",
    "Responsive vs Adaptive Design",
    "Fluid Size (유동 크기)",
    "Breakpoint (브레이크포인트)",
    "Container Query (컨테이너 쿼리)",
    "Mobile-First (모바일 우선)",
    "Safe Area (안전 영역)",
    "Viewport Units (뷰포트 단위)",
    "Full-bleed",
    "Sticky / Fixed Positioning",
    "Overflow / Scroll Container (넘침 · 스크롤 컨테이너)",
    "Bento Grid (벤토 그리드)",
    "Masonry Grid (메이슨리 그리드)",
    "Aspect Ratio (종횡비)",
    "Z-index / Stacking Context"
  ],
  8: [
    "Micro-interaction (마이크로 인터랙션)",
    "Easing / Timing Function",
    "Duration & Motion Token (지속 시간 · 모션 토큰)",
    "Spring Physics (스프링 물리)",
    "Choreography & Stagger",
    "View Transition (화면 전환)",
    "Scroll-driven Animation (스크롤 연동 애니메이션)",
    "Affordance & Signifier",
    "Hover vs Touch Input (호버와 터치 입력)",
    "Gesture (제스처)",
    "Drag and Drop (끌어 놓기)",
    "Swipe Action / Pull-to-Refresh (스와이프 동작 · 당겨서 새로고침)",
    "Haptic Feedback (햅틱 피드백)",
    "Debounce / Throttle",
    "Reduced Motion (`prefers-reduced-motion`)"
  ],
  9: [
    "Design System (디자인 시스템)",
    "Design Token (디자인 토큰)",
    "Token Tier (Primitive · Semantic · Component 토큰)",
    "Variant & Prop",
    "Slot (슬롯)",
    "Headless Component (헤드리스 컴포넌트)",
    "Atomic Design (아토믹 디자인)",
    "Design Handoff (핸드오프)",
    "Redline / Spec (레드라인)",
    "Design-Code Parity / Drift",
    "Component Deprecation (컴포넌트 폐기 · 버전 관리)",
    "Storybook"
  ],
  10: [
    "A11y (Accessibility, 접근성)",
    "WCAG (A / AA / AAA)",
    "Contrast Ratio (명도 대비)",
    "Reflow & Zoom (리플로 · 확대)",
    "Semantic HTML",
    "ARIA (`aria-label`, `role`, `aria-live`)",
    "Accessible Name & Alt Text (접근 가능한 이름 · 대체 텍스트)",
    "Focus Ring & `:focus-visible`",
    "Keyboard Navigation & Tab Order (키보드 탐색 · 탭 순서)",
    "Focus Trap (포커스 트랩)",
    "Skip Link",
    "Touch Target Size",
    "i18n / l10n (국제화 / 현지화)",
    "Locale Formatting (지역 형식)",
    "Pluralization & Message Format (복수형 · 메시지 형식)",
    "RTL (Right-to-Left)",
    "Logical Properties (논리 속성)",
    "Text Expansion"
  ],
  12: [
    "LCP (Largest Contentful Paint)",
    "Lazy Loading (지연 로딩 · 코드 분할)",
    "INP (Interaction to Next Paint)",
    "Long Task (긴 작업 · 메인 스레드 막힘)",
    "CLS (Cumulative Layout Shift)",
    "Perceived Performance (체감 성능)",
    "Prefetching / Optimistic Navigation",
    "Stale-While-Revalidate",
    "Progressive Rendering / Streaming (점진 렌더링)",
    "FOUC / FOUT",
    "Jank / Frame Drop",
    "Performance Budget (성능 예산)"
  ]
};
for (const [chapter, terms] of Object.entries(uxChapterOrder)) {
  assert.deepEqual(Array.from(ux.entries.filter(entry => entry.chapter === Number(chapter)), entry => entry.term), terms,
    "UX chapter " + chapter + " card order");
}
for (const { chapter, term, query, symptom, href, host, diagram, linkedFrom = [] } of uxChapterCases) {
  const card = findCard("ux", term);
  assert.equal(card.chapter, chapter, term + " is not in UX chapter " + chapter);
  // `host` is the search query that must find the card: the domain of its cited `href`.
  assert.equal(new URL(href).hostname.replace(/^www\./, ""), host, term + " host is not the domain of its href");
  for (const situation of symptom ? [query, symptom] : [query]) openFromSituation(situation, card);
  assertRelatedRendered(card);
  assert.ok(node("inspector-body").innerHTML.includes('href="' + escapeHtmlText(href) + '"'), term + " does not show " + href);
  assert.ok(find(host).some(entry => entry.id === card.id), term + " is not found by " + host);
  for (const { targetId } of card.fields["함께 살필 상황"]) {
    const target = ["ux", "dev", "research", "planning", "test", "visibility", "ai", "marketing", "game", "unity", "godot", "unreal", "media", "local-ai", "computer", "privacy", "contract-tax"].flatMap(id => app.getDictionary(id).entries).find(entry => entry.id === targetId);
    app.openCard(card);
    followLinkedCard(target);
  }
  if (diagram) {
    assert.ok(visuals.hasCardVisual(card.id), term + " has no card diagram");
    const svg = visuals.renderCardVisual(card);
    assert.match(svg, /<svg [^>]*role="img" aria-label="[^"]+"/, term + " diagram is not an accessible SVG");
    app.openCard(card);
    assert.ok(node("inspector-body").innerHTML.includes(svg), term + " does not render its diagram");
  }
  for (const [dictionaryId, linkedTerm] of linkedFrom) {
    app.openCard(findCard(dictionaryId, linkedTerm));
    followLinkedCard(card);
  }
}
// Closing a card returns focus to its button in the list, also after stepping to the next card.
app.setState({ filters: {}, searchQuery: "", activeTermId: null });
cardButtons = [0, 1].map(index => ({
  dataset: { cardId: research.entries[index].id }, setAttribute() {}, removeAttribute() {}, focus() { focused = this.dataset.cardId; }
}));
app.openCard(research.entries[1]);
assert.equal(focused, "close");
app.setState({ activeTermId: null });
assert.equal(focused, research.entries[1].id);
cardButtons = [];
app.openCard(research.entries.find(entry => entry.term === "식 ([sic])"));
assert.match(node("inspector-body").innerHTML, /href="https:\/\/m\.blog\.naver\.com\/zaza_u\/222760685585"/);
""",
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_exact_heading_beats_partial_situation_and_filters_narrow_the_search(self) -> None:
        result = subprocess.run(
            ["node", "-e", r"""
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const nodes = new Map();
nodes.set("ux-dictionary-data", {});
nodes.get("ux-dictionary-data").textContent = JSON.stringify({ dictionaries: [{
  id: "ux", name: "UX/UI 사전", chapters: [], stages: [], entries: [
    { id: "stacking", dictionary: "ux", chapter: 6, term: "Stacking Context",
      fields: { "상황 문장": ["툴팁을 패널 뒤에 가리지 않게 하고 싶어"] } },
    { id: "tooltip", dictionary: "ux", chapter: 3, term: "Tooltip (툴팁)", fields: {} }
  ]
}, {
  id: "research", name: "리서치 사전", chapters: [], stages: [], entries: [
    { id: "research-question", dictionary: "research", chapter: 1, term: "리서치 퀘스천",
      fields: { "상황 문장": ["조사할 주제는 있는데 뭘 물어봐야 할지 모르겠어"] } }
  ]
}] });
const context = vm.createContext({
  window: { location: { hash: "" }, history: { pushState() {}, replaceState() {} } }, URL, URLSearchParams,
  document: { getElementById: id => nodes.get(id), addEventListener() {} }
});
for (const name of ["01-state.js", "01b-browse.js", "02b-situation-search.js"]) {
  vm.runInContext(fs.readFileSync(path.join(process.argv[1], name), "utf8"), context);
}
const app = context.window.UXDictApp;
app.loadData();
const order = () => [...app.getResults().entries].map(entry => entry.id);
app.search("툴팁");
assert.deepEqual(order(), ["tooltip", "stacking"]);
app.setFilter("chapter", 1);
assert.deepEqual(order(), []);
assert.equal(app.getResults().pool.length, 2); // what taking the chapter off would bring back
app.setState({ filters: {}, searchQuery: "", activeTermId: null });
app.search("조사할 주제는 있는데 뭘 물어봐야 할지 모르겠어");
assert.equal(order()[0], "research-question");
assert.equal(app.getResults().hits.get(app.getEntryById("research-question")).kind, "상황 문장");
// "ia" is a word here, not a part of "media".
app.search("ti");
assert.deepEqual(order(), []);
""", str(REPO_ROOT / WEB_ROOT_REL / "js")],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_best_three_situations_lead_and_exact_names_come_first(self) -> None:
        """The best three situations come first, and a typed card name comes before any situation."""
        result = subprocess.run(
            ["node", "-e", r"""
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const nodes = new Map();
nodes.set("ux-dictionary-data", {});
const card = (dictionary, id, term, situation) => ({ id, dictionary, chapter: 1, term, fields: { "상황 문장": [situation] } });
const query = "기능 목록이 자꾸 늘어나";
// More words around the same sentence make a weaker match.
const weak = " 그리고 격자 여백 글꼴 색상 그림자 아이콘 달력 지도 표지 목차 각주 번역 이야기도 함께 적는다";
const dictionary = (id, name, cards) => ({ id, name, chapters: [], stages: [], entries: cards.map(item => card(id, ...item)) });
nodes.get("ux-dictionary-data").textContent = JSON.stringify({ dictionaries: [
  dictionary("research", "리서치 사전", [["r1", "가나", query + weak], ["r2", "다라", query + weak], ["same-r", "컨텍스트", "배경 설명"]]),
  dictionary("ux", "UX/UI 사전", [["u1", "마바", query], ["u2", "사아", query + weak + " 덧붙임"]]),
  dictionary("dev", "개발 사전", [["d1", "자차", query], ["d2", "카타", query], ["stop", "스톱 훅", "멈춤"], ["hook", "훅 (Hook)", "실행"], ["same-d", "컨텍스트 (Context)", "컨텍스트 컨텍스트 창이 가득 찼어"]])
] });
const context = vm.createContext({
  window: { location: { hash: "" }, history: { pushState() {}, replaceState() {} } }, URL, URLSearchParams,
  document: { getElementById: id => nodes.get(id), addEventListener() {} }
});
for (const name of ["01-state.js", "01b-browse.js", "02b-situation-search.js"]) {
  vm.runInContext(fs.readFileSync(path.join(process.argv[1], name), "utf8"), context);
}
const app = context.window.UXDictApp;
app.loadData();
const order = text => { app.search(text); return [...app.getResults().entries].map(entry => entry.id); };
const found = order(query);
assert.deepEqual(new Set(found.slice(0, 3)), new Set(["d1", "d2", "u1"]));
assert.equal(found.length, 6);
assert.equal(order("자차")[0], "d1");
assert.equal(order("훅")[0], "hook");
assert.deepEqual(new Set(order("컨텍스트").slice(0, 2)), new Set(["same-r", "same-d"]));
""", str(REPO_ROOT / WEB_ROOT_REL / "js")],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_search_without_results_shows_close_situations_to_pick_from(self) -> None:
        result = subprocess.run(
            ["node", "-e", r"""
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const data = fs.readFileSync(process.argv[2], "utf8").match(/<script id="ux-dictionary-data" type="application\/json">([\s\S]*?)<\/script>/)[1];
const nodes = new Map();
let focused = null;
for (const id of ["ux-dictionary-data", "ask-back", "ask-back-question", "ask-back-choices", "ask-back-none", "ask-back-again"]) {
  nodes.set(id, {
    id, innerHTML: "", hidden: false, listeners: {},
    addEventListener(name, listener) { this.listeners[name] = listener; }, focus() { focused = id; },
    insertBefore() {}, appendChild() {}, setAttribute() {}, removeAttribute() {}, querySelector() { return null; }, querySelectorAll() { return []; }
  });
}
nodes.get("ux-dictionary-data").textContent = data;
let pending = new Map();
let timerId = 0;
const context = vm.createContext({
  window: { location: { hash: "" }, history: { pushState() {}, replaceState() {} },
    setTimeout(run) { pending.set(++timerId, run); return timerId; }, clearTimeout(id) { pending.delete(id); } },
  URL, URLSearchParams,
  document: { getElementById: id => nodes.get(id), addEventListener() {}, createElement: () => ({ setAttribute() {} }) }
});
for (const name of ["01-state.js", "01b-browse.js", "02b-situation-search.js", "03c-ask-back.js"]) {
  vm.runInContext(fs.readFileSync(path.join(process.argv[1], name), "utf8"), context);
}
const app = context.window.UXDictApp;
app.loadData();
app.getModules().askBack(app);
const panel = nodes.get("ask-back");
const question = nodes.get("ask-back-question");
const choices = nodes.get("ask-back-choices");
const click = id => nodes.get(id).listeners.click();
const pick = index => choices.listeners.click({ target: { closest: () => ({ dataset: { askBackChoice: String(index) } }) } });
const stopTyping = () => { const runs = [...pending.values()]; pending.clear(); runs.forEach(run => run()); };
const query = "검색어를 넓히면 쓸데없는 게 잔뜩 나오고 좁히면 꼭 봐야 할 논문이 빠져요. 어느 쪽에 맞춰야 하나요";

assert.equal(panel.hidden, true);
// Nothing is shown while the reader is still typing.
app.search(query.slice(0, -3));
app.search(query);
assert.equal(pending.size, 1);
assert.equal(panel.hidden, true);
stopTyping();
assert.equal(panel.hidden, false);
const cards = context.window.rankDictionarySituations.askBackCards(query, app.browse.allEntries).slice(0, 3);
assert.equal(cards.length, 3);
assert.ok(question.innerHTML.includes("딱 맞는 카드는 없어요"));
const showsAll = () => cards.every(card => choices.innerHTML.includes(app.renderInlineMarkdown(card.fields["상황 문장"][0])));
assert.ok(showsAll());
assert.ok(cards.every(card => !choices.innerHTML.includes(card.term)));

// Opening a card keeps the choices, so the reader can try another one.
pick(2);
assert.equal(app.state.activeTermId, cards[2].id);
assert.equal(panel.hidden, false);
assert.ok(showsAll());
click("ask-back-none");
assert.ok(question.innerHTML.includes("찾지 못했어요"));
assert.equal(choices.innerHTML, "");
assert.equal(nodes.get("ask-back-none").hidden, true);
assert.equal(focused, "ask-back-again");
click("ask-back-again");
assert.ok(showsAll());
assert.equal(focused, "ask-back-none");

// With results, or with nothing close, there is no question. Results that only a filter hides are not asked about either.
app.search("모달");
stopTyping();
assert.equal(panel.hidden, true);
app.setFilter("dictionary", "godot");
assert.equal(app.getResults().entries.length, 0);
stopTyping();
assert.equal(panel.hidden, true);
app.search("계란 반숙은 몇 분 삶아야 하지");
stopTyping();
assert.equal(panel.hidden, true);
app.search("");
assert.equal(pending.size, 0);
assert.equal(panel.hidden, true);
""", str(REPO_ROOT / WEB_ROOT_REL / "js"), str(REPO_ROOT / "docs/references/ux-ui-design-dictionary.html")],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_missed_searches_are_kept_only_when_they_look_missed(self) -> None:
        result = subprocess.run(
            ["node", "-e", r"""
const assert = require("node:assert/strict");
const create = require(process.argv[1]);
let saved = null;
let clock = 0;
const start = () => { saved = null; const missed = create({ read: () => saved, write: value => { saved = structuredClone(value); } }, () => clock); missed.turn(true); return missed; };
const rows = missed => missed.load().rows.map(row => [row.query, row.reason, row.next, row.opened]);

let missed = start();
missed.settle("환불", ["환불 확인"], false);
missed.open("환불 확인");
missed.settle("버튼 두 번", ["멱등성"], false);
assert.deepEqual(rows(missed), [], "an opened card is not a miss");

// Letters added, or a Korean letter that changes while typing, continue the same search.
missed = start();
missed.settle("저장 벝", [], true);
missed.settle("저장 버튼을 두 번", ["멱등성"], false);
assert.deepEqual(rows(missed), []);

// Said again in other words: the first words, the next words and the card that ended it.
missed = start();
missed.settle("가게 색깔", ["색 대비"], false);
missed.settle("남들과 다른 점", ["포지셔닝"], false);
missed.open("포지셔닝");
assert.deepEqual(rows(missed), [["가게 색깔", "reworded", "남들과 다른 점", "포지셔닝"]]);

// A search long after is about something else.
missed = start();
missed.settle("가게 색깔", ["색 대비"], false);
clock += 61000;
missed.settle("남들과 다른 점", ["포지셔닝"], false);
assert.deepEqual(rows(missed), []);

// No card, then 「여기 없어요」. The same words twice stay one row.
missed = start();
missed.settle("가게 색깔", [], true);
missed.noneFits();
assert.deepEqual(rows(missed), [["가게 색깔", "none", undefined, undefined]]);
missed.settle("메뉴판 글씨", [], true);
missed.settle("가게 색깔", [], true);
assert.deepEqual(rows(missed).map(row => row[0]), ["메뉴판 글씨", "가게 색깔"]);
const report = create.buildReport(missed.load().rows);
assert.ok(report.startsWith("못 찾은 말 2개") && report.includes("다시 찾은 말: 가게 색깔"));
missed.remove("가게 색깔");
assert.equal(missed.load().rows.length, 1);
missed.clear();
assert.deepEqual(missed.load(), { on: true, rows: [] });
""", str(REPO_ROOT / WEB_ROOT_REL / "js/02g-missed-searches.js")],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_browsing_conditions_count_and_combine_on_the_real_cards(self) -> None:
        """Every choice shows how many cards it leaves, and picking it leaves exactly that many."""
        result = subprocess.run(
            ["node", "-e", r"""
const assert = require("node:assert/strict");
const fs = require("node:fs");
const createBrowse = require(process.argv[1]);
const data = JSON.parse(fs.readFileSync(process.argv[2], "utf8").match(/<script id="ux-dictionary-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const browse = createBrowse(data, { hasLab: () => false, workflowChapters: () => [] });
const all = browse.allEntries;
const total = data.dictionaries.reduce((sum, dictionary) => sum + dictionary.entries.length, 0);
assert.equal(new Set(all.map(entry => entry.id)).size, total);
assert.equal(browse.select(all, {}, false).length, total);
const ids = list => list.map(item => item.id);
const { products, groups, areas, steps, tools } = browse.axes;
assert.equal(products.length, 13);
assert.equal(steps.length, 8);
const accepted = filters => browse.select(all, filters, false);

const check = (filters, key, values) => browse.count(all, filters, key, values).forEach((count, index) => {
  assert.equal(count, accepted(createBrowse.withFilter(filters, key, values[index])).length, JSON.stringify([filters, key, values[index]]));
});
check({}, "product", ids(products));
check({}, "area", ids(areas));
check({}, "tool", ids(tools));
const withSteps = products.filter(product => browse.hasSteps(product.id));
assert.equal(withSteps.length, 4);
for (const product of products) check({ product: product.id }, "area", ids(areas));
for (const product of withSteps) check({ product: product.id }, "step", ids(steps));

// Fields made for games come first, and words of one engine wait until that engine is chosen.
const game = accepted({ product: "game" });
assert.ok(game.slice(0, 12).every(entry => !browse.isCommon(entry, { product: "game" }) && !entry.tools.length));
assert.ok(accepted({ product: "game", tool: "unity" }).every(entry => entry.tools.includes("unity")));
// A making step belongs to its product.
check({}, "group", groups.map(group => group.id));
check({ product: "game" }, "group", groups.map(group => group.id));
check({ group: "design-art" }, "area", areas.map(area => area.id));
// A field outside the chosen large field never slips in, and dropping the large field drops the field inside it.
assert.ok(accepted({ area: "frontend-web" }).length);
assert.equal(accepted({ group: "design-art", area: "frontend-web" }).length, 0);
assert.deepEqual(createBrowse.without({ group: "design-art", area: "ux-ui", core: true }, "group"), { core: true });
// Large fields split into topics that hold every card once; any other condition, a search or a small field keeps one run.
const topicCount = {};
for (const area of areas) {
  const entries = accepted({ area: area.id });
  const topics = browse.topics(entries, { group: area.group, area: area.id }, false);
  assert.equal(Boolean(topics), entries.length >= 60, area.id);
  if (!topics) continue;
  topicCount[area.id] = topics.length;
  assert.deepEqual(ids(topics.flatMap(topic => topic.entries)).sort(), ids(entries).sort());
  assert.ok(topics.every(topic => topic.title === "그 밖" || topic.entries.length >= 4));
  assert.equal(browse.topics(entries, { area: area.id }, true), null);
  assert.equal(browse.topics(entries, { area: area.id, core: true }, false), null);
}
assert.deepEqual(Object.keys(topicCount).sort(), ["dev-common", "frontend-web", "research", "ux-ui", "working-with-ai"]);
for (const [fieldId, count] of Object.entries(topicCount)) {
  assert.ok(count >= 2, fieldId + " should split into at least 2 topics, got " + count);
}
assert.deepEqual(createBrowse.without({ product: "game", step: "decide", tool: "unity" }, "product"), { tool: "unity" });
""", str(REPO_ROOT / WEB_ROOT_REL / "js/01b-browse.js"), str(REPO_ROOT / OUTPUT_HTML_REL)],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_saved_choices_from_before_the_redesign_still_load(self) -> None:
        result = subprocess.run(
            ["node", "-e", r"""
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const saved = {
  "uxdict.promptBasket.v1": '["modal","gone"]', "uxdict.promptSpecs.v1": '{"modal":"닫기 버튼 포함"}',
  "uxdict.theme.v1": '"dark"', "uxdict.dictionary.v1": '"test"'
};
const entry = (dictionary, id) => ({ id, dictionary, chapter: 1, term: id, fields: {} });
const nodes = { "ux-dictionary-data": { textContent: JSON.stringify({ dictionaries: [
  { id: "ux", name: "UX/UI 사전", chapters: [], stages: [], entries: [entry("ux", "modal")] },
  { id: "test", name: "테스트 사전", chapters: [], stages: [], entries: [entry("test", "flaky")] }
] }) } };
const context = vm.createContext({
  window: { location: { hash: "#dictionary=ux" }, history: {}, addEventListener() {},
    localStorage: { getItem: key => key in saved ? saved[key] : null, setItem(key, value) { saved[key] = value; } } },
  URLSearchParams,
  document: { documentElement: { setAttribute() {}, removeAttribute() {} }, getElementById: id => nodes[id] }
});
for (const name of ["01-state.js", "01b-browse.js"]) {
  vm.runInContext(fs.readFileSync(path.join(process.argv[1], name), "utf8"), context);
}
const app = context.window.UXDictApp;
app.init();
assert.deepEqual([...app.state.promptBasket], ["modal"]);
assert.equal(app.state.promptSpecs.modal, "닫기 버튼 포함");
assert.equal(app.state.theme, "dark");
assert.equal(app.state.filters.dictionary, "ux"); // the address wins over the last dictionary
app.setState({ filters: {}, searchQuery: "", activeTermId: null });
assert.equal(app.getContextDictionary().id, "test");

// Closing a card reached from a linked card ends at the list, though the first address names a card.
const page = context.window;
page.history.replaceState = (state, _title, hash) => { page.history.state = state; page.location.hash = hash.startsWith("#") ? hash : ""; };
page.history.go = steps => {
  assert.equal(steps, -1);
  page.history.state = null;
  page.location.hash = "#dictionary=ux&card=modal";
  app.syncFromRoute();
};
page.location.pathname = "/";
page.location.search = "";
page.location.hash = "#dictionary=test&card=flaky";
app.syncFromRoute();
page.history.state = { depth: 1 };
app.closeCard();
assert.equal(app.state.activeTermId, null);
assert.equal(page.location.hash, "");
""", str(REPO_ROOT / WEB_ROOT_REL / "js")],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_term_request_copies_the_situation_and_every_term(self) -> None:
        result = subprocess.run(
            ["node", "-e", r"""
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const nodes = new Map();
for (const id of ["ux-dictionary-data", "ask-ai-panel", "ask-ai-copy-btn"]) {
  nodes.set(id, { listeners: {}, addEventListener(name, listener) { this.listeners[name] = listener; } });
}
nodes.get("ux-dictionary-data").textContent = JSON.stringify({ dictionaries: [
  { id: "ux", name: "UX/UI 사전", chapters: [], stages: [], entries: [
    { id: "modal", dictionary: "ux", chapter: 1, term: "Modal (모달)", fields: {} }] },
  { id: "test", name: "테스트 사전", chapters: [], stages: [], entries: [
    { id: "flaky", dictionary: "test", chapter: 1, term: "플레이키 테스트 (Flaky Test)", fields: {} }] }
] });
const context = vm.createContext({
  window: { location: { hash: "" }, history: { pushState() {}, replaceState() {} } }, URL, URLSearchParams,
  document: { getElementById: id => nodes.get(id), addEventListener() {} }
});
for (const name of ["01-state.js", "01b-browse.js", "02b-situation-search.js", "02c-ask-ai-for-term.js"]) {
  vm.runInContext(fs.readFileSync(path.join(process.argv[1], name), "utf8"), context);
}
const app = context.window.UXDictApp;
let copied = "";
let clipboardWorks = true;
const toasts = [];
app.copyToClipboard = (text, done) => { copied = text; done(clipboardWorks); };
app.showToast = (message, tone) => toasts.push(tone);
app.loadData();
app.getModules().askAiForTerm(app);
const panel = nodes.get("ask-ai-panel");
assert.equal(panel.hidden, true);
app.setState({ searchQuery: "  Tests <b>가끔</b> 실패해  " });
assert.equal(panel.hidden, false);
nodes.get("ask-ai-copy-btn").listeners.click();
assert.ok(copied.includes("내 상황:\nTests <b>가끔</b> 실패해\n"));
assert.ok(copied.includes("[UX/UI 사전]\nModal (모달)\n\n[테스트 사전]\n플레이키 테스트 (Flaky Test)\n"));
assert.ok(copied.includes("맞는 용어 없음"));
clipboardWorks = false;
nodes.get("ask-ai-copy-btn").listeners.click();
assert.deepEqual(toasts, ["success", "info"]);
app.setState({ searchQuery: " " });
assert.equal(panel.hidden, true);
""", str(REPO_ROOT / WEB_ROOT_REL / "js")],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_field_and_solve_requests_copy_what_the_reader_chose(self) -> None:
        result = subprocess.run(
            ["node", "-e", r"""
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const nodes = new Map();
for (const id of ["ux-dictionary-data", "field-panel", "field-open-btn", "field-form", "field-input", "field-result",
  "field-result-hint", "field-request-preview", "solve-with-ai-btn"]) {
  nodes.set(id, { value: "", listeners: {}, addEventListener(name, listener) { this.listeners[name] = listener; } });
}
nodes.get("ux-dictionary-data").textContent = JSON.stringify({ dictionaries: [
  { id: "research", name: "리서치 사전", chapters: [], stages: [], entries: [
    { id: "source", dictionary: "research", chapter: 1, term: "출처 (Source)", fields: {} }] },
  { id: "test", name: "테스트 사전", chapters: [], stages: [], entries: [
    { id: "flaky", dictionary: "test", chapter: 1, term: "플레이키 테스트 (Flaky Test)", fields: {} }] }
] });
const context = vm.createContext({
  window: { location: { hash: "" }, history: { pushState() {}, replaceState() {} } }, URL, URLSearchParams,
  document: { getElementById: id => nodes.get(id), addEventListener() {} }
});
for (const name of ["01-state.js", "01b-browse.js", "02b-situation-search.js", "02e-field-request.js", "02f-solve-with-ai.js"]) {
  vm.runInContext(fs.readFileSync(path.join(process.argv[1], name), "utf8"), context);
}
const app = context.window.UXDictApp;
const copied = [];
app.copyToClipboard = (text, done) => { copied.push(text); done(true); };
app.showToast = () => {};
app.loadData();
app.getModules().fieldRequest(app);
app.getModules().solveWithAi(app);

const input = nodes.get("field-input");
const submit = () => nodes.get("field-form").listeners.submit({ preventDefault() {} });
assert.equal(nodes.get("field-result").hidden, true);
input.value = "   ";
submit();
assert.equal(copied.length, 0);
input.value = " 물류 <b>관리</b> ";
input.listeners.input();
assert.equal(nodes.get("field-result").hidden, false);
submit();
assert.ok(copied[0].includes("'물류 <b>관리</b>' 분야"));
assert.ok(copied[0].includes("사이트가 확인하지 않았습니다") && copied[0].includes("확인 못 함"));
assert.equal(nodes.get("field-request-preview").textContent, copied[0]);

let opened = false;
nodes.get("field-panel").showPopover = () => { opened = true; };
nodes.get("field-open-btn").listeners.click();
assert.equal(opened, true);

app.setState({ filters: { dictionary: "test" }, searchQuery: "", activeTermId: null });
nodes.get("solve-with-ai-btn").listeners.click();
assert.ok(copied[1].includes("어떤 상황인가요? 없으면 제가 하나 만들게요."));
assert.ok(copied[1].includes("[테스트 사전] 카드 이름:\n플레이키 테스트 (Flaky Test)\n"));
assert.ok(!copied[1].includes("출처 (Source)"));

// With no dictionary chosen, the request follows the cards on screen, not the dictionary used last time.
app.setState({ filters: {}, searchQuery: "플레이키 테스트", activeTermId: null });
nodes.get("solve-with-ai-btn").listeners.click();
assert.ok(copied[2].includes("[테스트 사전] 카드 이름:"));
""", str(REPO_ROOT / WEB_ROOT_REL / "js")],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_practice_hint_shows_once_and_receives_focus(self) -> None:
        result = subprocess.run(
            ["node", "-e", r"""
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
let focused = "";
function element() {
  const found = new Map();
  return {
    innerHTML: "", hidden: false, style: {}, listeners: {}, children: [],
    addEventListener(name, listener) { this.listeners[name] = listener; },
    setAttribute() {}, appendChild(child) { this.children.push(child); }, focus() {},
    querySelectorAll() { return []; },
    querySelector(selector) {
      const name = selector.slice(1, -1);
      if (!new RegExp(name + "[ =>]").test(this.innerHTML)) return null;
      if (!found.has(name)) found.set(name, Object.assign(element(), { focus() { focused = name; } }));
      return found.get(name);
    }
  };
}
const trigger = element();
const body = Object.assign(element(), { classList: { toggle() {} } });
let init;
const context = vm.createContext({
  window: { UXDictApp: { registerModule(_name, run) { init = run; } } },
  document: { body, getElementById: () => trigger, createElement: element, querySelector: () => null, addEventListener() {} }
});
vm.runInContext(fs.readFileSync(path.join(process.argv[1], "05b-practice-mode.js"), "utf8"), context);
const entries = [1, 2, 3, 4].map(n => ({
  id: "t" + n, chapter: 1, term: "`용어` " + n, description: "`뜻` " + n, fields: { "상황 문장": ["상황 " + n] }
}));
init({ escapeHtml: String, state: { dictionaryId: "test" }, data: { dictionaries: [{ id: "test", name: "테스트 사전", entries }] } });
trigger.listeners.click();
const panel = body.children[0].children[0];
const hintButton = () => panel.innerHTML.match(/<button[^>]*data-p-hint[ >][^<]*/)[0];
assert.match(hintButton(), /힌트 보기/);
assert.doesNotMatch(hintButton(), /disabled/);
panel.querySelector("[data-p-hint]").listeners.click();
assert.match(hintButton(), /disabled.*힌트 표시됨/);
assert.equal(focused, "data-p-hint-text");
assert.doesNotMatch(panel.innerHTML, /`/);
""", str(REPO_ROOT / WEB_ROOT_REL / "js")],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)

    def test_developer_dictionary_has_1_to_1_svg_visuals(self) -> None:
        dev_md = (REPO_ROOT / "docs/references/developer-dictionary.md").read_text(encoding="utf-8")
        terms = re.findall(r"^### (.+)$", dev_md, re.M)
        # Run the diagram kit and developer diagrams for real and record what they register.
        result = subprocess.run(
            ["node", "-e", r"""
const fs = require("node:fs");
const vm = require("node:vm");
const registered = {};
const context = vm.createContext({
  window: { UXDictVisuals: { registerCardVisual(id, render) { registered[id] = render(); } } }
});
for (const file of process.argv.slice(1)) vm.runInContext(fs.readFileSync(file, "utf8"), context);
const ids = Object.keys(registered).filter(id => id.startsWith("dev:"));
const notSvg = ids.filter(id => !registered[id].startsWith("<svg"));
process.stdout.write(JSON.stringify({ terms: ids.map(id => id.slice(4)), notSvg }));
""", *(str(REPO_ROOT / WEB_ROOT_REL / "js" / name) for name in ("06a-diagram-kit.js", "06c-developer-visuals.js"))],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, msg=result.stdout + result.stderr)
        report = json.loads(result.stdout)
        self.assertEqual(report["notSvg"], [], msg=f"Developer visuals that do not render an SVG: {report['notSvg']}")
        registered = set(report["terms"])
        missing = [t for t in terms if t not in registered]
        extra = [r for r in registered if r not in set(terms)]
        self.assertEqual(missing, [], msg=f"Missing developer SVG visuals: {missing}")
        self.assertEqual(extra, [], msg=f"Extra unregistered developer SVG visuals: {extra}")

    def test_developer_labs_and_guide_reference_existing_cards(self) -> None:
        dev_md = (REPO_ROOT / "docs/references/developer-dictionary.md").read_text(encoding="utf-8")
        valid_ids = {f"dev:{t}" for t in re.findall(r"^### (.+)$", dev_md, re.M)}
        for rel in ("js/14b-dev-labs.js", "js/05c-guide-modal.js"):
            src = (REPO_ROOT / WEB_ROOT_REL / rel).read_text(encoding="utf-8")
            referenced = re.findall(r'"(dev:[^"]+)"', src)
            self.assertTrue(referenced, msg=f"No dev card IDs found in {rel}")
            unknown = [cid for cid in referenced if cid not in valid_ids]
            self.assertEqual(unknown, [], msg=f"Unknown dev card IDs in {rel}: {unknown}")

    def test_built_html_includes_guide_practice_and_dev_labs(self) -> None:
        html_text = (REPO_ROOT / OUTPUT_HTML_REL).read_text(encoding="utf-8")
        for marker in (
            'id="guide-trigger"',
            'id="practice-trigger"',
            'id="product-select"',
            'id="field-picker"',
            'registerModule("guide"',
            'registerModule("practice"',
            'registerModule("browseControls"',
            'badge:"DEV LAB"',
        ):
            # Support both compacted and uncompacted JS spacing
            alt = marker.replace(':"', ': "')
            self.assertTrue(
                marker in html_text or alt in html_text,
                msg=f"Expected feature marker missing from built HTML: {marker}",
            )


if __name__ == "__main__":
    unittest.main()
