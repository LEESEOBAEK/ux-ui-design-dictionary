# 카드 형식 참고 조사 (2026-12-08)

질문: 좋은 사전·스타일 가이드·디자인 시스템은 항목(카드)을 어떻게 짜서
(a) 상황에서 용어를 찾게 하고, (b) 맞는 쓰임과 틀린 쓰임을 보여 주고,
(c) 헷갈리는 말과 구분하게 하는가? 우리 공용 카드는 무엇을 빌려 올까?

조사 방법: 각 출처의 실제 항목 페이지를 직접 열어 읽었다.
열리지 않은 페이지는 5장에 따로 적었다. 거기 있는 내용은 사실로 쓰지 않았다.
관련 결정: `docs/adr/0002-one-app-many-dictionaries.md`

---

## 1. 한 줄 결론

확인한 출처는 모두 **"표제어 → 한 줄 규칙/정의 → 맞는 쓰임과 틀린 쓰임 한 쌍 → '이럴 땐 다른 것을 써라' 안내 → 자세한 예시 → 관련 항목"** 순서를 쓴다.
상황으로 찾기는 카드 머리가 아니라 **검색(역검색)** 이 맡는다.
그래서 우리 카드는 B안의 "상황 말풍선 머리"보다, **A안의 순서 + C안의 '대신 이렇게' 쌍 + 헷갈리는 말을 위로 끌어올린 형태**가 출처와 가장 잘 맞는다.

---

## 2. 출처별 관찰

### 2.1 Longman (LDOCE) — 학습자 사전

- URL: https://www.ldoceonline.com/dictionary/borrow
- 항목 순서 (위→아래):
  1. 표제어 + 발음
  2. 빈도·문법 줄: "●●● S2 W3 verb [intransitive, transitive]" (빈도 표시가 맨 위에 있다)
  3. 뜻 번호마다 **대문자 이정표(signpost)**: 1번 "BORROW", 2번 "COPY". 뜻이 여럿일 때 훑어보고 고르게 한다.
  4. 뜻 정의 바로 뒤 화살표 동의어: "→ lend, loan"
  5. 쓰는 틀(패턴) 굵게: "borrow something from somebody", 그 아래 예문 "Can I borrow your pen for a minute?"
  6. **헷갈리는 말 메모**: "► Do not confuse borrow and lend (=give someone permission to use something of yours): I borrowed his bike. | Can you lend me your pen?"
     - 헷갈리는 말에 괄호로 짧은 뜻을 붙이고, 두 말의 예문을 한 줄에 나란히 놓는다.
  7. 관용구 링크, 코퍼스 예문 묶음, 어원, 활용표 (모두 뒤쪽)
- 우리에게 맞는 점:
  - 빈도 표시를 표제어 옆에 둔다 → 우리 "필수 / 알면 좋음"을 표제어 옆 칩으로.
  - 헷갈리는 말은 "(=짧은 뜻) + 양쪽 예문 한 줄" 형식이 짧고 강하다 → 우리 "헷갈리는 말" 한 줄 형식의 본보기.
  - 이정표(대문자 짧은 이름)는 "롤백"처럼 뜻이 여럿인 말(배포 롤백 / 트랜잭션 롤백)을 가를 때 쓸 만하다.
- 참고: 추출한 본문에서는 "Common errors" 상자나 THESAURUS 상자를 찾지 못했다. 화면 배치(상자 모양)는 텍스트 추출이라 확인 못 했다.

### 2.2 Google 개발자 문서 스타일 가이드 — 단어 목록

- URL: https://developers.google.com/style/word-list
- 항목 구조:
  - 표제어 → 규칙 한 문장 → **"Recommended:" / "Not recommended:" 예문 쌍** → 교차 참조.
  - 규칙 문장 종류: "Avoid...", "Don't use. Instead, use...", "Use X, not Y". 상태 말로 "Don't use", "Use with caution", "OK to use"도 쓴다.
  - 예 (click): "Recommended: Click **OK**." / "Not recommended: Click on **OK**." 그리고 "Don't use *click on*."
  - 예 (abort): "Avoid in general usage. Instead, use words like stop, exit, cancel, or end." 이어서 Linux에서는 신호 이름이라는 **맥락 예외**를 붙인다.
  - 예 (e.g.): "Don't use. Instead, use phrases like for example or such as. Many people confuse e.g. and i.e."
- 헷갈리는 말 처리 두 가지:
  - 한 항목에 묶기: "about versus on", "between versus among", "fill in; fill out".
  - 따로 두되 서로 언급하기: e.g. 항목이 i.e.를 언급.
- 교차 참조 세 가지: "See also [X]", "For more information, see [X]", 변형 표기는 "See [X]"로 대표 항목에 보낸다.
- 우리에게 맞는 점:
  - 규칙 한 줄이 예문보다 먼저 온다. 예문은 **좋은 것 / 나쁜 것을 같은 모양의 한 쌍**으로 둔다.
  - "abort"처럼 "일반적으로는 피하라, 단 이 맥락에선 정식 용어"라는 예외 한 줄은 우리 개발 용어(롤백, kill 등)에 그대로 필요하다.
  - 별칭("되돌리기")은 대표 항목으로 보내는 "See [X]" 방식이 맞다.

### 2.3 GOV.UK A to Z 스타일 가이드

- URL: https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/
  (옛 주소 https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style 에서 옮겨 감)
- 항목 구조: 표제어(제목) → 짧은 문단 하나. 자주 "Lower case.", "One word.", "Hyphenated." 같은 형식 규칙으로 시작한다.
- 실제 항목:
  - "allow list": "Use allow list as the noun and allow as the verb. Do not use white list or whitelist."
  - "checkbox": "One word, not “check box”."
  - "click": "Don’t use “click” when talking about user interfaces because not all users click. Use “select”."
- 우리에게 맞는 점:
  - "click" 항목은 **하지 말 것 + 이유(because) + 대신 쓸 말**을 세 문장 안에 끝낸다. 우리 "나쁜 지시 → 왜 안 되나 → 좋은 지시"와 같은 뼈대다.

### 2.4 Microsoft Writing Style Guide

- URL: https://learn.microsoft.com/en-us/style-guide/a-z-word-list-term-collections/b/back-up-backup
  - 구조: 제목 → 규칙 한 줄 "Two words as a verb, one word as an adjective or a noun." → 굵은 **Examples** → 예문 "Back up your files regularly. Schedule automatic backups."
  - 헷갈리는 두 형태(back up / backup)를 한 항목에서 품사로 가른다.
- URL: https://learn.microsoft.com/en-us/style-guide/a-z-word-list-term-collections/term-collections/accessibility-terms
  - 3열 표: "Preferred (people-first)" | "Acceptable (identity-first)" | "Do not use (offensive/insensitive)".
  - 좋음 / 괜찮음 / 쓰지 말 것 **세 단계**를 한 줄에 나란히 놓는다.
- 우리에게 맞는 점:
  - 좋은/나쁜 둘만이 아니라 **"괜찮지만 부족함"** 칸이 있으면 지시 예문을 더 정확히 보여 줄 수 있다 (예: "되돌려줘"는 틀리진 않지만 무엇을 되돌릴지 빠짐). 선택 사항으로 기록.

### 2.5 Mailchimp 콘텐츠 스타일 가이드 — 단어 목록

- URL: https://styleguide.mailchimp.com/word-list/
- 구조: 항목별 카드가 아니다. 세 개의 목록 "Standardized spellings", "Words to use carefully", "Words to avoid". 대부분 뜻풀이 없이 단어만 있다.
- 헷갈리는 형태는 한 줄에서 품사 괄호로 가른다: "login (noun, adjective), log in (verb)".
- 짧은 괄호 메모: "email (never hyphenate, never capitalize unless it begins a sentence)".
- 우리에게 맞는 점: 항목을 **"꼭 쓸 말 / 조심해서 쓸 말 / 피할 말"** 로 묶는 방식은, 지시에서 피할 말(예: "꼼꼼하게")을 따로 모을 때 참고가 된다.

### 2.6 GOV.UK Design System — 컴포넌트 페이지

- URL: https://design-system.service.gov.uk/components/radios/ , https://design-system.service.gov.uk/components/checkboxes/
- 섹션 순서: 제목 → (Checkboxes는 한 줄 설명 "Let users select one or more options by using the checkboxes component.") → **살아 있는 예시** → "When to use this component" → "When not to use this component" → "How it works" → 변형별 소절 → "Error messages" → "Research on this component" → 기타.
- Do/Don't 그림이나 색은 없다. "Do not..." 문장으로 쓴다.
- **헷갈리는 컴포넌트로 보내는 자리**: "When not to use" 안에 바로 있다.
  - Radios: "Do not use the radios component if users might need to select more than one option. In this case, you should use the Checkboxes component instead."
  - Checkboxes: "...if users can only choose one option from a selection. In this case, use the Radios component."
  - 두 페이지가 **서로를 가리킨다** (양방향 링크).
- 우리에게 맞는 점:
  - 헷갈리는 말은 맨 아래 "관련 항목"이 아니라 **"이럴 땐 이 말 말고 저 말"** 형태로 위쪽에 둔다.
  - 양방향 링크: "롤백" 카드가 "Undo Toast"를 가리키면 "Undo Toast" 카드도 "롤백"을 가리켜야 한다.
  - 예시가 제목 바로 아래 온다 → UX 카드의 미니 UI 도식 위치 근거.

### 2.7 Atlassian Design System — Modal dialog 사용법

- URL: https://atlassian.design/components/modal-dialog/usage
- 섹션 순서: 제목 → "Usage"(첫 문장 "Although highly versatile, modal dialogs aren't fit for all purposes...") → "Parts"(번호 붙은 구조도) → "Accessibility" → "Best practices" → "Content guidelines" → "Related".
- Do/Don't 모양: "Best practices" 소절마다 그림 → "Do" + 규칙 한 줄 → 그림 → "Don't" + 규칙 한 줄. 위아래로 쌓는다. **규칙 문장이 곧 설명**이다.
- 대안 안내: "Related"에 "Use popups for smaller amounts of information along with controls." 처럼 **"이럴 땐 X를 써라"** 문장으로 쓴다. Don't 안에도 "Instead, ..." 대안이 들어 있다.
- 우리에게 맞는 점:
  - 사용법 첫 문장이 "아무 데나 맞지는 않다"고 먼저 경고한다 → 우리 정의 줄에 "코드만 돌아가고 DB는 남을 수 있다" 같은 함정 한 구절을 넣는 근거.
  - Don't 칸 안에 "Instead" 대안을 같이 둔다 → 나쁜 지시 칸 안에 "왜"를 두고 바로 옆에 좋은 지시.

### 2.8 Shopify Polaris — Checkbox

- URL: https://shopify.dev/docs/api/app-home/polaris-web-components/forms/checkbox
  (옛 주소 polaris-react.shopify.com 은 API 첫 화면으로 옮겨져 쓰지 않음)
- 섹션 순서: 소개 문단 → "Use cases" → "Properties" → "Examples" → "Best practices".
- 대안은 소개 문단 안 한 문장: "For settings that take effect immediately, use switch instead."
- 이 페이지에는 Do/Don't 제목이나 "Related" 제목이 없다.
- 우리에게 맞는 점: 가장 흔한 헷갈림 **하나**는 소개(정의) 줄 안에 바로 넣는다. 나머지는 아래로.

### 2.9 Claude Code 모범 사례 — 지시 예문 쌍

- URL: https://code.claude.com/docs/en/best-practices
- "Write a specific prompt" 아래 2열 표: 열 이름 **"Instead of" | "Try"**.
  - 예: "fix the login bug" → "users report login fails after the session times out. look at token refresh in src/auth/, write a failing test that reproduces it, then fix it"
  - 표 안에는 "왜" 열이 없다. 이유는 표 밖 본문에 있다: 파일, 증상, "고쳐졌다"의 모습을 적으면 고치는 왕복이 준다는 취지.
- 좋은 지시는 **증상 + 위치 + 확인 방법 + 행동**으로 길어진다. 나쁜 지시는 한 줄로 짧다.
- 우리에게 맞는 점: "나쁜 지시 → 좋은 지시"는 이 문서와 같은 꼴이다. 열 이름 "Instead of / Try"는 비개발자에게 "−/+"보다 읽기 쉽다.

### 2.10 Claude 프롬프트 모범 사례

- URL: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- 표가 아니라 라벨 쌍: **"Less effective:" / "More effective:"**, 또는 "Instead of:" / "Try:".
  - "NEVER use ellipses" → "Your response will be read aloud by a text-to-speech engine, so never use ellipses since the text-to-speech engine will not know how to pronounce them."
  - "Can you suggest some changes to improve this function?" → "Change this function to improve its performance." 라벨에 결과가 적혀 있다: "Less effective (Claude will only suggest)" / "More effective (Claude will make the changes)".
- 일반 원칙으로 "하지 말라"보다 "무엇을 하라"를 말하라고 한다 ("Do not use markdown" → "smoothly flowing prose paragraphs").
- 우리에게 맞는 점:
  - **라벨에 결과를 적는 방식**("제안만 함" / "직접 고침")은 우리 "왜 안 되나"를 아주 짧게 만드는 좋은 본보기다.
  - 좋은 지시 안에 이유를 넣은 예가 있다 → 우리 좋은 지시 예문에도 이유 한 구절을 넣는 근거.

### 2.11 OpenAI 프롬프트 엔지니어링 가이드

- URL: https://developers.openai.com/api/docs/guides/prompt-engineering
- 나쁜/좋은 지시 쌍이 없다. 역할 표와 산문 설명뿐이다.
- 우리에게 맞는 점: 쌍 형식의 근거로는 쓰지 않는다. 기록만 남김.

### 2.12 OneLook 역사전 (Reverse Dictionary)

- URL: https://www.onelook.com/reverse-dictionary.shtml (설명 페이지)
- 입력: 단어, 구, 문장, 설명 모두 된다.
- 결과: "the most closely related word shown first" — 가까운 순으로 늘어놓는다.
  - 진짜 동의어는 **노란색으로 강조**, 나머지는 "adjacent concepts"(이웃 개념)로 함께 보여 준다.
- 정렬과 거르기: "Most similar"(기본), "Most common" 등. "Advanced filters"로 글자 수 등 거르기.
- 결과를 눌러야 뜻과 쓰임 예가 보인다 ("Click on any result to see definitions and usage examples").
- 우리에게 맞는 점:
  - 상황 → 용어 찾기는 **검색 결과 화면의 일**이다. 카드 머리가 아니다.
  - 결과를 "딱 맞는 말"과 "이웃 말"로 나눠 보여 주면, 비개발자가 헷갈리는 말도 함께 보게 된다.

### 2.13 MDN 용어집 — Idempotent

- URL: https://developer.mozilla.org/en-US/docs/Glossary/Idempotent
- 순서: 제목 → 정의 문단 하나 → "Also bear in mind:" 주의점 목록 → "Note:" → "Examples"(코드) → "See also"(관련 문서 링크).
- 주의점("Also bear in mind")이 예시보다 먼저 온다.
- "See also"는 맨 끝. 같은 용어집의 다른 용어로 가는 링크는 이 항목에 없었다.
- 우리에게 맞는 점: 개발 용어 용어집도 **정의 → 함정 → 예시 → 관련** 순서다. 상황 문장으로 시작하지 않는다.

---

## 3. 반복되는 패턴

| # | 패턴 | 나온 곳 |
|---|---|---|
| P1 | **표제어 다음에 한 줄 규칙/정의가 먼저.** 예시는 그 뒤. | Longman, Google, GOV.UK A–Z, Microsoft, MDN, Polaris |
| P2 | **좋은 쓰임 / 나쁜 쓰임을 같은 모양의 한 쌍으로.** 라벨이 짧고 고정돼 있다. | Google("Recommended / Not recommended"), Claude Code("Instead of / Try"), Claude 문서("Less / More effective"), Atlassian("Do / Don't"), Microsoft(Preferred / Do not use) |
| P3 | **"하지 마라" 옆에 이유 한 구절, 바로 대안.** | GOV.UK A–Z "click"(because… Use "select"), Atlassian Don't 안의 "Instead", Claude 문서 라벨 속 결과 |
| P4 | **헷갈리는 말은 "이럴 땐 X를 써라" 문장으로, 위쪽에.** 맨 아래 목록이 아니다. | GOV.UK Design System(When not to use 안), Polaris(소개 문단 안), Atlassian(Usage 경고 + Related), Longman("Do not confuse" 메모가 뜻 근처) |
| P5 | **헷갈리는 말에 짧은 뜻을 붙이고 양쪽 예문을 나란히.** | Longman("(=give someone permission…)" + 두 예문), Google("about versus on" 묶음), Mailchimp("login (noun), log in (verb)") |
| P6 | **헷갈리는 짝은 서로를 가리킨다 (양방향).** | GOV.UK Radios ↔ Checkboxes, Google e.g. ↔ i.e. |
| P7 | **맥락 예외 한 줄.** "보통은 피하라, 단 이 분야에선 정식 용어." | Google "abort"(Linux 신호), Microsoft back up / backup(품사별) |
| P8 | **중요도·빈도 표시가 표제어 옆.** | Longman("●●● S2 W3"), Google("Use with caution", "OK to use") |
| P9 | **상황(설명)으로 찾기는 검색이 맡는다.** 가까운 순 정렬, 딱 맞는 말과 이웃 말을 구분. | OneLook |
| P10 | **긴 내용(예시 묶음, 구조도, 관련 문서)은 뒤쪽.** 섹션을 위에서 아래로 쌓는다. | Longman(코퍼스 예문·어원 뒤쪽), Atlassian, Polaris, MDN("See also" 끝) |

참고: 확인한 출처 중 **항목 머리를 "사용자의 상황 문장"으로 시작하는 곳은 없었다.**
가장 가까운 것은 디자인 시스템의 "When to use"인데, 이것도 제목·예시·한 줄 설명 다음에 온다.
또 확인한 출처 중 항목 본문을 **탭**으로 나눈 곳은 없었다.

---

## 4. 우리 카드에 줄 제안

### 4.1 권장 필드 순서

한눈에 보이는 부분 (펼치지 않아도 보임):

1. **머리 줄**: 표제어(한국어 업계 표현) + 원어 + 칩 [사전 이름] [필수 / 알면 좋음]
   - 근거: P8. 중요도는 표제어 옆.
2. **한 줄 정의 + 함정 한 구절**: "마지막 정상 버전으로 되돌리기. 코드만 돌아가고 DB는 그대로 남을 수 있다."
   - 근거: P1, MDN "Also bear in mind", Atlassian Usage 첫 문장.
3. **이런 상황일 때 (한두 줄, 작게)**: "배포 뒤 갑자기 오류가 늘었다"
   - 카드 안에서는 "이 말이 맞는 말인지" 확인하는 보조 줄. 찾는 일은 검색이 한다 (4.3).
   - 근거: P9, 그리고 "상황으로 시작하는 항목은 없었다".
4. **지시 쌍 (카드의 핵심, 가장 크게)**:
   - 라벨 "이렇게 말하면" → "이렇게 말하세요" (Instead of / Try의 우리말).
   - 나쁜 지시 칸 안에 **결과를 적은 이유 한 구절**: 예 "→ 배포·커밋·DB 중 엉뚱한 걸 되돌린다".
   - 좋은 지시는 증상 + 대상 + 멈출 조건까지.
   - 각 예문 옆 [사례] / [구성] 표시 유지.
   - 근거: P2, P3, Claude 문서의 "결과 라벨", Claude Code 표.
5. **헷갈리는 말 (가장 흔한 1~2개만, 문장으로)**:
   - 꼴: "**핫픽스**(=되돌리지 않고 고쳐서 다시 올리기)와 다르다. 되돌릴 땐 롤백, 고쳐 올릴 땐 핫픽스."
   - 다른 사전으로 가는 말은 사전 칩을 붙인 링크: "화면에서 방금 한 동작 되돌리기는 → Undo Toast [UX 사전]"
   - 근거: P4, P5.

필요할 때 펼치는 부분 (하나의 "더 보기" 아래 섹션으로 쌓기):

6. 헷갈리는 말 전체 목록 (짧은 뜻 + 한 줄 예)
7. AI 프롬프트 미리보기 (복사 버튼)
8. 실무 기준 (예: WAI-ARIA 패턴)
9. 맥락 예외 한 줄 (P7): 예 "DB에서 '롤백'은 트랜잭션 취소를 뜻한다"
10. 연관 개발 단계, 태그 (분야 FE/BE/DB, 대상 화면/데이터)
11. 도식 (선택). 단 UX 카드에 미니 UI가 있으면 **머리 줄 바로 아래**로 올린다 (GOV.UK Design System의 "예시가 제목 바로 아래"). 도식이 없는 카드는 빈 자리를 만들지 않는다.

챕터는 카드 안보다 목록·이동 경로(빵부스러기)에 두는 편이 맞다. 확인한 출처들도 분류는 항목 밖(글자 머리, 메뉴)에 둔다.

### 4.2 한눈에 vs 펼침의 기준

- 한눈에: **지시를 바꾸는 데 바로 쓰는 것** (정의, 쌍, 가장 흔한 헷갈림 하나). 사전 목적 1순위와 같다.
- 펼침: 배우기용(목적 3순위) 자료와 분류 정보.
- 탭은 쓰지 않는다. 확인한 출처는 모두 위에서 아래로 섹션을 쌓았다 (P10). 탭은 한 번에 하나만 보여 줘서 "상황"과 "헷갈리는 말"을 동시에 못 본다.

### 4.3 상황 → 용어 역검색

- 각 카드의 "이런 상황일 때" 문장 + 별칭("되돌리기", "아까 걸로 돌려놔")을 **검색 색인**으로 쓴다.
- 결과 목록은 OneLook처럼:
  - 가까운 순 정렬.
  - **딱 맞는 말**(상황 문장이 직접 걸린 카드)과 **이웃 말**(헷갈리는 말 목록에서 걸린 카드)을 구분해 표시. 예: "롤백" 강조 + 아래에 "핫픽스, git revert"를 흐리게.
  - 결과 줄에 표제어 + **걸린 상황 문장**을 함께 보여 줘서, 눌러 보기 전에 맞는지 판단하게 한다. (OneLook은 눌러야 뜻이 보인다고 설명한다. 이 부분은 우리가 더 낫게 할 수 있다.)
- 두 사전을 같이 검색하고 결과에 사전 칩을 붙인다.
- B안의 말풍선 모양은 카드 머리가 아니라 **이 검색 결과 줄**에서 쓰면 살린다.

### 4.4 헷갈리는 말 표시

- 카드 위쪽(4.1의 5번)에 "X와 다르다. 이럴 땐 X" 문장 하나 (P4).
- 짧은 뜻은 괄호 "(=...)"로 (P5, Longman).
- **양방향 링크를 데이터 규칙으로**: A가 B를 헷갈리는 말로 적으면 B도 A를 적어야 한다 (P6). 빌드 검사로 막을 수 있다.
- 다른 사전 링크는 사전 칩으로 표시 ("롤백 ↔ Undo Toast").

### 4.5 나쁜 지시 → 좋은 지시 표시

- 라벨은 우리말 고정 문구 두 개 ("이렇게 말하면" / "이렇게 말하세요"). "−/+" 기호는 쓰지 않는다 (비개발자에게 낯섦).
- 나쁜 칸에 **결과**를 적는다 ("AI가 주변 코드까지 고친다"). 본보기: Claude 문서 "(Claude will only suggest)".
- 필요하면 가운데 칸 "괜찮지만 부족함"을 선택 필드로 둔다 (Microsoft 3단계 표).
- 좋은 지시는 "하지 마"보다 "이렇게 해"로 쓴다 (Claude 문서 일반 원칙).

### 4.6 시안 A/B/C와의 비교

| 패턴 | A (정의 먼저) | B (상황 먼저) | C (diff + 탭) |
|---|---|---|---|
| P1 정의 먼저 | 맞음 | 어긋남 (상황 → 표제어 → 쌍 → 정의 순) | 맞음 (머리에 정의) |
| P2 좋은/나쁜 쌍 | 맞음 (위아래) | 맞음 (좌우 화살표) | 맞음, 다만 "−/+" 기호는 개발자 관습 |
| P3 이유 + 대안 | 맞음 (나쁜 칸 안 "why") | 맞음 | 맞음 ("왜 안 되나" 줄) |
| P4 헷갈리는 말 위쪽 | 어긋남 (쌍 아래, 중간쯤) | 어긋남 ("더 보기" 안에 숨김) | 어긋남 (탭 안에 숨김) |
| P5 짧은 뜻 + 예 | 부분 (짧은 뜻만, 예 없음) | 같음 | 같음 |
| P6 양방향 링크 | 없음 (한쪽 "↗ UX 사전"만) | 없음 | 없음 |
| P8 중요도 표제어 옆 | 부분 (칩이 표제어 위 줄) | 부분 (본문 중간) | 부분 (카드 맨 아래) |
| P9 역검색은 검색이 | 해당 없음 | 카드 머리가 검색 역할을 대신하려 함 | 해당 없음 |
| P10 섹션으로 쌓기 | 맞음, 다만 모든 필드가 같은 무게 | 맞음 (접기 하나) | 어긋남 (탭) |
| 도식 위치 | 정의보다 위 (UX 카드엔 맞음, 개발 카드엔 "비어 있음"이 위에 생김) | 맨 끝 | 탭 안 |

요약:
- **A**는 순서가 출처와 가장 가깝다. 하지만 모든 필드가 같은 무게라 핵심(쌍)이 묻히고, 헷갈리는 말이 낮다.
- **B**의 지시 쌍 좌우 배치와 "더 보기" 접기 하나는 좋다. 그러나 상황 말풍선을 카드 머리로 쓰는 것은 확인한 출처 어디에도 없다. 그 역할은 검색 결과 화면으로 옮기는 게 맞다.
- **C**의 "쌍을 정의 바로 아래 크게"는 Claude Code 표와 같은 강조다. 그러나 탭이 상황·헷갈리는 말을 가리고, "−/+"는 비개발자에게 어렵다.
- 권장안 = **A의 순서 + C의 쌍 강조(라벨은 우리말) + B의 접기 하나 + 헷갈리는 말 1~2개를 쌍 바로 아래로 + 상황 문장은 검색 색인으로.**

---

## 5. 확인 못 한 것

- **Oxford Learner's Dictionaries** ("Which Word?" 상자): HTTP 403으로 못 열었다. affect, borrow 항목 모두.
- **Collins COBUILD** (문장형 정의): HTTP 403. 문장형 정의 형식은 직접 확인 못 했다.
- **Cambridge Dictionary** (SMART Vocabulary, 주제 묶음, 동의어 사전): HTTP 403.
- **Merriam-Webster 동의어 사전**: HTTP 403.
- **Longman**: 본문은 읽었지만 텍스트 추출이라 상자·색 배치는 모른다. "Common errors" 상자는 이 항목 텍스트에서 찾지 못했다 (다른 항목엔 있을 수 있다).
- **Material Design 3 / Material 2 Dialogs**: 페이지가 자바스크립트로만 그려져 빈 화면만 받았다. Do/Don't/Caution 형식은 확인 못 했다.
- **Shopify Polaris 옛 React 문서**: 주소가 API 첫 화면으로 옮겨졌다. 새 웹 컴포넌트 문서(Checkbox)만 읽었다. 옛 문서의 Do/Don't 형식은 확인 못 했다.
- **Microsoft Style Guide**: "abort" 항목과 A–Z 목록 첫 화면 주소가 404였다. "back up, backup"과 접근성 용어 표만 읽었다.
- **Google 단어 목록**: 페이지가 길어 H 이후(예: "kill")는 직접 읽지 못했다.
- **GOV.UK A to Z**: L 이후 항목은 요약으로만 받아 인용하지 않았다.
- **Google SRE 용어집**: https://sre.google/sre-book/glossary/ 가 404.
- **OneLook 실제 결과 화면**: 검색 결과 페이지가 빈 응답(HTTP 202)이었다. 설명 페이지 내용만 근거로 썼다.
- **Claude Code 모범 사례 / Claude 프롬프트 모범 사례**: 두 페이지 모두 뒷부분은 요약만 받았다. 요약에만 나온 내용(예: "The old advice | Why it's gone" 표)은 본문에 쓰지 않았다.
- **OpenAI 최신 모델 프롬프트 가이드** (https://developers.openai.com/api/docs/guides/latest-model): 열어 보지 않았다.
