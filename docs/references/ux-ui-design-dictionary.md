# UX/UI 및 디자인 실무 용어 사전 (Archive)

소프트웨어 개발자, UX/UI 디자이너, 프로덕트 매니저, 그리고 AI 코딩 에이전트가 화면을 설계·구현·리뷰할 때 사용하는 핵심 용어를 **12개 분야별**로 정리한 레퍼런스 아카이브입니다.

> **1차 출처 검수 완료 (총 151개 항목: Verified 111 · Corrected 40 · Removed 0)**: 전체 검수 집계, 교정 내역 및 1차 권위 출처 색인은 [검수 리포트](./ux-ui-design-dictionary-audit-report.md)에서 확인할 수 있습니다.

> 이 파일은 UX/UI 사전의 카드 원본입니다. 챕터(`## N.`) 아래 카드마다 `### 표제어`와 정해진 `#### 소제목`으로 적습니다. 형식과 검사 규칙은 [기여 가이드의 카드 원본 형식](../../CONTRIBUTING.md#카드-원본-형식)을 참고하세요.

## 목차

0. [개발 단계별 사전 활용 가이드 (언제 무엇을 쓰는가)](#개발-단계별-사전-활용-가이드)
1. [UX 리서치 & 설계 방법론](#1-ux-리서치--설계-방법론)
2. [화면 구획 & 내비게이션 구조](#2-화면-구획--내비게이션-구조)
3. [HUD · 오버레이 · 공간/게임 UI](#3-hud--오버레이--공간게임-ui)
4. [UI 컴포넌트 & 입력 컨트롤](#4-ui-컴포넌트--입력-컨트롤)
5. [화면 상태 & 비동기 피드백](#5-화면-상태--비동기-피드백)
6. [레이아웃 · 그리드 · 반응형](#6-레이아웃--그리드--반응형)
7. [타이포그래피 · 컬러 · 시각 스타일](#7-타이포그래피--컬러--시각-스타일)
8. [모션 · 인터랙션 · 제스처](#8-모션--인터랙션--제스처)
9. [디자인 시스템 & 핸드오프(협업)](#9-디자인-시스템--핸드오프협업)
10. [접근성(A11y) & 국제화(i18n)](#10-접근성a11y--국제화i18n)
11. [UX 심리학 & 설계 법칙](#11-ux-심리학--설계-법칙)
12. [체감 성능 & 프런트엔드 UX 지표](#12-체감-성능--프런트엔드-ux-지표)

---

## 개발 단계별 사전 활용 가이드

실제 프로젝트에서 레퍼런스 탐색 전부터 구현·리뷰까지 **6단계 순서**대로 어떤 장의 용어를 어떻게 꺼내 쓰는지 정리한 실전 매핑입니다.

### 1단계. 문제·사용자·범위 고정 *(1장, 11장)*
- **`JTBD` / `Persona`**: "기능 목록"이 아니라 "누가 어떤 과업을 끝내려 하는지"로 요구사항을 고정한다.
- **`User Journey Map` / `TTV`**: 사용자가 첫 가치를 느끼기까지 불필요한 단계를 줄여 범위를 좁힌다.
- **`Cognitive Load` / `Progressive Disclosure`**: 첫 화면에 모든 옵션을 다 넣지 않고 핵심만 노출하기로 범위 선을 긋는다.
> **Tip** 공수를 추정하기 전에 최대 기간(`Appetite`, 예: 1주·6주)부터 고정하고, 시간 안에 못 넣을 기능은 `Progressive Disclosure`로 뒤로 미룬다 (Basecamp Shape Up).

### 2단계. 용어 통일 & 사용자 흐름 설계 — `$grill-with-docs` *(1장, 11장)*
- **`IA` / `User Flow` / `Mental Model`**: 메뉴 계층과 화면 이동 순서를 사용자의 직관에 맞게 확정하고 용어를 통일한다.
- **`Happy Path / Edge Case`**: 정상 완료뿐 아니라 빈 값·실패·중단 경로를 미리 질문해 빠뜨리지 않는다.
- **`Hick's Law` / `Jakob's Law` / `Positive Friction`**: 선택지를 줄이고 익숙한 패턴을 따르되, 삭제·결제 같은 위험 동작에는 의도적 확인 단계를 설계한다.
> **Tip** 전 화면 시안 대신 할 것과 안 할 것(예외 사항)만 담은 거친 메모(`Pitch`)로 범위를 고정하고, 세부 배치 결정은 구현 시점으로 여백을 남긴다 (Shape Up).

### 3단계. 뼈대·4대 상태 스케치 → 레퍼런스 패턴 수집 *(2장, 3장, 4장, 5장, 6장, 11장)*
- **`App Shell` / `GNB·SNB` / `Canvas·Inspector`**: 화면의 고정 외곽 뼈대와 작업 공간 구획을 먼저 나눈다.
- **`HUD` / `Modal` vs `Drawer` vs `Toast`**: 작업 흐름을 끊지 않는 정보(`HUD`·`Toast`), 보조 편집(`Drawer`), 강제 확인(`Modal`)의 역할을 구분한다.
- **`Primary CTA` / `Empty·Loading·Skeleton·Error State`**: 화면당 가장 중요한 버튼 1개를 정하고, 데이터 0건·로딩·실패 화면을 함께 스케치한다.
- **`Breakpoint` / `Safe Area` / `Thumb Zone`**: 모바일·데스크톱 반응형 분기와 노치/엄지 도달 영역을 고려한 뒤, 이 구조에 맞는 외부 레퍼런스 패턴만 수집한다.
> **Tip** 색상을 빼고 그레이스케일 여백·크기·굵기로 계층을 잡거나 기존 앱 스크린샷 위에 덧그린다 (Refactoring UI · Linear). 사내 툴·대시보드는 `App Shell`부터, 새 1인 프로덕트는 핵심 기능 1개와 `Primary CTA`부터 시작한다.

### 4단계. 최소 디자인 토큰 & 규칙 고정 *(6장, 7장, 9장)*
- **`4px/8px Spacing Scale` / `Z-index`**: 여백 배수와 오버레이 겹침 순서를 미리 숫자로 못 박는다.
- **`Type Scale` / `Semantic Color` / `Surface·On-Surface` / `Elevation`**: 글자 위계, 역할별 색상(`Primary/Danger`), 다크모드 대비, 그림자 층위를 고정한다.
- **`Design Token` / `Variant·Prop·Slot`**: 반복되는 스타일을 변수화하고 컴포넌트 확장 인터페이스를 정해 UI 파편화를 막는다.
> **Tip** 제한된 여백·글자·색상 선택지를 `tokens.css` 같은 코드 변수로 바로 고정한다 (Refactoring UI). 전담 디자이너와 협업할 때만 이 단계에서 Figma 컴포넌트와 Inspect 사양 분기를 연다.

### 5단계. 스펙 확정 & 검증 기준 합의 — `$to-spec` *(5장, 10장, 11장, 12장)*
- **`Inline Validation` / `Dirty State`**: 입력 오류 처리와 저장 전 이탈 방지 동작을 완료 조건으로 명세한다.
- **`WCAG 2.2 AA (일반 텍스트 4.5:1, 큰 텍스트·UI 3:1)` / `Focus Trap` / `Touch Target (WCAG 2.2 AA 최소 24×24 CSS px, 모바일 권장 Apple 44×44pt·Material 48×48dp)`**: 명도 대비, 키보드 포커스 가둠, 포인터·터치 최소 타깃 크기를 통과 기준으로 못 박는다.
- **`LCP (≤2.5s) / INP (≤200ms) / CLS (≤0.1)` / `Doherty Threshold (400ms 미만)`**: 초기 로딩·반응 지연·레이아웃 밀림 허용 한계를 정한다.
> **Tip** 요구사항이 명확한 CRUD·관리 화면은 스펙과 통과 기준을 먼저 못 박는다. 반대로 인터랙션 손맛이나 생소한 UI가 핵심이면 버릴 수 있는 코드 프로토타입을 브라우저에서 먼저 눌러본 뒤 스펙을 확정한다 (Rauno Freiberg).

### 6단계. 수직 슬라이스 구현 & 리뷰 — `$to-tickets` → `$implement-spec` *(4장, 5장, 8장, 10장, 12장)*
- **`Optimistic UI` / `Interactive States`**: 즉각 반응하는 상태 전환과 `Hover/Focus/Disabled` 6종 상태를 구현한다.
- **`Micro-interaction` / `Easing·Spring` / `Debounce·Throttle` / `Reduced Motion`**: 전환 손맛을 더하고 입력 과부하와 모션 접근성을 제어한다.
- **`Prefetching` / `CLS` / `A11y` 최종 점검**: 실제 브라우저·기기에서 레이아웃 밀림, 키보드 탐색, 예외 상태를 검증하고 리뷰를 마친다.
> **Tip** AI 코딩 에이전트와 수직 조각(Vertical slice) 단위로 브라우저 실물을 만들고, 모션은 100~300ms `ease-out` 기준으로 다듬은 뒤 실제 환경에서 불필요한 애니메이션과 복잡성을 제거한다 (Emil Kowalski · Linear · NN/g).

---

## 1. UX 리서치 & 설계 방법론

**주요 1차 출처**
- [NN/g — Information Architecture vs. Navigation](https://www.nngroup.com/articles/ia-vs-navigation/)
- [NN/g — Journey Mapping 101](https://www.nngroup.com/articles/journey-mapping-101/)
- [NN/g — Usability Testing 101](https://www.nngroup.com/articles/usability-testing-101/)
- [NN/g — 10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [Harvard Business Review — Know Your Customers' Jobs to Be Done](https://hbr.org/2016/09/know-your-customers-jobs-to-be-done)

### IA (Information Architecture, 정보 구조)
<!-- 기존 UX/UI 카드 -->
#### 정의
서비스의 메뉴, 페이지, 콘텐츠를 계층적으로 분류하고 연결하는 뼈대 설계.

### User Flow (사용자 흐름)
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자가 특정 목표(가입, 결제 등)를 달성하기까지 거치는 화면 이동과 분기 경로.

### Happy Path / Edge Case
<!-- 기존 UX/UI 카드 -->
#### 정의
오류 없이 이상적으로 흘러가는 기본 경로(`Happy Path`)와 네트워크 단절·빈 값·중복 클릭 같은 예외 상황(`Edge Case`).

### Persona (페르소나)
<!-- 기존 UX/UI 카드 -->
#### 정의
리서치 데이터를 바탕으로 대표 사용자의 목표·행동·불편을 구체화한 가상의 인물 모델.

### User Journey Map (사용자 여정 지도)
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자가 서비스를 인지·탐색·사용·이탈하는 전 과정에서의 행동, 감정, 페인 포인트(Pain Point)를 시각화한 지도.

### JTBD (Jobs To Be Done)
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자가 기능이 아니라 "해결하고 싶은 과업(Job)"을 위해 제품을 고용한다는 관점의 프레임워크.

### Mental Model (멘탈 모델)
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자가 과거 경험을 바탕으로 "이 UI는 이렇게 동작할 것"이라고 미리 기대하는 사고 구조.

### Wireframe (와이어프레임)
<!-- 기존 UX/UI 카드 -->
#### 정의
색상·장식을 배제하고 정보 배치와 화면 구조만 단순 선·박스로 그린 저충실도(Lo-fi) 초안.

### Mockup (목업)
<!-- 기존 UX/UI 카드 -->
#### 정의
실제 색상, 타이포그래피, 아이콘이 반영된 정적 고충실도(Hi-fi) 시안.

### Prototype (프로토타입)
<!-- 기존 UX/UI 카드 -->
#### 정의
클릭·화면 전환·애니메이션을 직접 조작해 흐름을 검증할 수 있는 인터랙티브 시제품.

### Card Sorting / Tree Testing
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자가 항목을 직접 분류하게 해 메뉴 구조를 설계(`Card Sorting`)하거나, 만든 메뉴에서 원하는 항목을 찾는지 검증(`Tree Testing`)하는 기법.

### Usability Testing (사용성 테스트)
<!-- 기존 UX/UI 카드 -->
#### 정의
실제 사용자에게 과제를 수행하게 하고 막히는 지점을 관찰하는 검증 방식.

### Heuristic Evaluation (휴리스틱 평가)
<!-- 기존 UX/UI 카드 -->
#### 정의
Nielsen의 10대 사용성 원칙 등 검증된 기준표로 UI 문제를 빠르게 진단하는 전문가 평가.

### Onboarding (온보딩)
<!-- 기존 UX/UI 카드 -->
#### 정의
첫 방문 사용자가 핵심 가치를 빠르게 체감하고 첫 성공("Aha Moment")에 도달하도록 돕는 초기 안내 흐름.

### Funnel / Drop-off (퍼널 / 이탈)
<!-- 기존 UX/UI 카드 -->
#### 정의
단계별 전환 흐름(`Funnel`)과 특정 단계에서 사용자가 빠져나가는 비율(`Drop-off`).

### TTV (Time to Value)
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자가 서비스를 시작한 뒤 첫 번째 실질적 가치를 얻기까지 걸리는 시간.

---

## 2. 화면 구획 & 내비게이션 구조

**주요 1차 출처**
- [NN/g — Local Navigation Is a Valuable Orientation and Wayfinding Aid](https://www.nngroup.com/articles/local-navigation/)
- [NN/g — Vertical Navigation Menus](https://www.nngroup.com/articles/vertical-nav/)
- [Material Design 3 — List-Detail Canonical Layout](https://m3.material.io/foundations/layout/canonical-layouts/list-detail)
- [Apple HIG — Split Views & Tab Bars](https://developer.apple.com/design/human-interface-guidelines/split-views)
- [WAI-ARIA APG — Breadcrumb Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/)

### App Shell (앱 셸)
<!-- 기존 UX/UI 카드 -->
#### 정의
페이지가 전환되어도 유지되는 상단 바·사이드바·하단 탭 등 앱의 고정 외곽 프레임.

### Chrome / Chrome-less
<!-- 기존 UX/UI 카드 -->
#### 정의
실제 콘텐츠를 제외한 툴바·메뉴·테두리 영역 전체(`Chrome`). 이를 최소화해 몰입도를 높인 형태가 `Chrome-less`.

### GNB (Global Navigation Bar)
<!-- 기존 UX/UI 카드 -->
#### 정의
서비스 전체에서 공통으로 노출되는 최상위 내비게이션. *(참고: `GNB`는 한국 웹/앱 실무 관용 약어이며, 영미권·글로벌 표준 문서에서는 `Global Navigation` 또는 `Primary Navigation`으로 표기)*

### LNB (Local Navigation Bar)
<!-- 기존 UX/UI 카드 -->
#### 정의
현재 선택된 상위 섹션 내부의 하위·형제 항목을 보여주는 내비게이션. *(참고: `LNB`는 한국 실무 관용 약어이며, 영미권 표준에서는 `Local Navigation` 또는 `Sub-navigation`으로 표기)*

### SNB (Side Navigation Bar)
<!-- 기존 UX/UI 카드 -->
#### 정의
화면 좌측 또는 우측에 배치된 세로형 사이드바 메뉴. *(참고: `SNB`는 한국 실무 관용 약어이며, 글로벌 표준에서는 `Side Navigation`, `Sidebar`, Material의 `Navigation Rail/Drawer`로 표기)*

### FNB (Footer Navigation Bar)
<!-- 기존 UX/UI 카드 -->
#### 정의
페이지 최하단에 정책·문의·사이트맵·보조 링크를 배치하는 푸터 영역. *(참고: `FNB`는 한국 실무 관용 약어이며, 글로벌 표준에서는 `Footer` 또는 `Footer Navigation`으로 표기)*

### Hero Section (히어로 영역)
<!-- 기존 UX/UI 카드 -->
#### 정의
랜딩 페이지 최상단에서 핵심 가치 제안과 주요 CTA를 한눈에 보여주는 도입부.

### Above the Fold
<!-- 기존 UX/UI 카드 -->
#### 정의
스크롤하지 않고 첫 화면(뷰포트) 안에서 즉시 보이는 영역.

### Master-Detail / Split View
<!-- 기존 UX/UI 카드 -->
#### 정의
좌측 목록에서 항목을 선택하면 우측 영역에 상세 내용이 즉시 열리는 2단 구조(좁은 화면에서는 단일 화면 전환). *(참고: 최신 Material 3는 포용적 용어로 `List-Detail`, Apple HIG는 `Split View`로 표기)*

### Canvas / Outliner / Inspector
<!-- 기존 UX/UI 카드 -->
#### 정의
디자인 툴·에디터·IDE의 대표 3분할: 중앙 작업 공간(`Canvas`), 좌측 계층 트리(`Outliner`), 우측 속성 패널(`Inspector`).

### Breadcrumb (브레드크럼)
<!-- 기존 UX/UI 카드 -->
#### 정의
`홈 > 프로젝트 > 설정`처럼 현재 페이지의 계층 위치를 경로로 표시하는 UI.

### Tab Bar / Bottom Navigation
<!-- 기존 UX/UI 카드 -->
#### 정의
모바일 앱 하단에 고정되어 최상위 3~5개 화면을 즉시 전환하는 탭 바.

### Segmented Control
<!-- 기존 UX/UI 카드 -->
#### 정의
2~4개의 상호 배타적인 보기 모드(예: 일/주/월, 리스트/보드)를 전환하는 묶음 버튼.

### Command Palette (`Cmd+K`)
<!-- 기존 UX/UI 카드 -->
#### 정의
키보드 단축키로 띄워 검색·이동·명령 실행을 한 번에 처리하는 중앙 오버레이 입력창.

### Stepper / Wizard
<!-- 기존 UX/UI 카드 -->
#### 정의
회원가입·결제처럼 여러 단계가 있는 작업을 순차적으로 안내하고 진행률을 보여주는 흐름 UI.

### Pagination / Infinite Scroll / Load More
<!-- 기존 UX/UI 카드 -->
#### 정의
대량 목록을 페이지 번호로 나누거나(`Pagination`), 스크롤 끝에 자동 로딩(`Infinite Scroll`), 버튼 클릭으로 추가 로딩(`Load More`)하는 패턴.

---

## 3. HUD · 오버레이 · 공간/게임 UI

**주요 1차 출처**
- [Fagerholt & Lorentzon (2009) — Beyond the HUD (Chalmers University)](https://publications.lib.chalmers.se/records/fulltext/111921.pdf)
- [WAI-ARIA APG — Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [WAI-ARIA APG — Alert and Message Dialogs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/)
- [Material Design 3 — Snackbar, Dialogs & Floating Action Buttons](https://m3.material.io/components/snackbar/overview)
- [Apple HIG — Spatial Layout & Context Menus](https://developer.apple.com/design/human-interface-guidelines/spatial-layout)
- [W3C WCAG 2.2 — Timing Adjustable (SC 2.2.1)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)

### HUD (Heads-Up Display)
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자의 주 시선(캔버스, 게임 화면, 지도, 영상)을 가리지 않으면서 화면 위에 고정·반투명으로 핵심 상태를 표시하는 UI.

### Diegetic UI (다이제틱 UI)
<!-- 기존 UX/UI 카드 -->
#### 정의
Fagerholt & Lorentzon(2009) 4분면 분류에서 **게임 공간(O)·세계관 서사(O)**에 모두 속하는 UI. 플레이어뿐 아니라 게임 속 캐릭터도 인지·상호작용할 수 있는 실제 사물 형태로 존재한다(예: 자동차 계기판, Dead Space 슈트 척추 체력 게이지).

### Non-diegetic UI
<!-- 기존 UX/UI 카드 -->
#### 정의
Fagerholt & Lorentzon(2009) 분류에서 **게임 공간(X)·세계관 서사(X)**에 속하는 전통적 HUD UI. 게임 캐릭터는 인지하지 못하고 플레이어에게만 2D 화면 평면 오버레이로 표시된다(예: 화면 모서리 점수판, 체력바, 미니맵).

### Spatial UI (공간 UI)
<!-- 기존 UX/UI 카드 -->
#### 정의
Fagerholt & Lorentzon(2009) 게임 UI 분류에서 **게임 공간(O)·세계관 서사(X)**에 속하는 UI로, 3D 공간 좌표에 배치되지만 캐릭터는 인지하지 못한다(예: 머리 위 이름표, 목표 마커). 현대 XR(visionOS 등) 맥락에서는 사용자 물리 공간에 배치되는 3D 윈도우·볼륨 UI를 가리키는 광의의 용어로도 쓰인다.

### Meta UI (메타 UI)
<!-- 기존 UX/UI 카드 -->
#### 정의
Fagerholt & Lorentzon(2009) 분류에서 **게임 공간(X)·세계관 서사(O)**에 속하는 UI. 3D 공간의 물리적 위치는 없지만 캐릭터의 감각·서사에 속하는 상태를 2D 화면 연출로 전달한다(예: 피격 시 화면 가장자리 붉어짐·혈흔, 저체력 흐림·비네팅).

### Modal / Dialog
<!-- 기존 UX/UI 카드 -->
#### 정의
기본 화면 위에 떠서 사용자의 확인·입력을 받는 대화창(`Dialog`, `role="dialog"`). 배경 상호작용을 차단(`aria-modal="true"`)하고 포커스를 내부에 가두는 **모달 다이얼로그(`Modal Dialog`)**와 배경 조작을 허용하는 **비모달 다이얼로그(`Non-modal Dialog`)**로 구분된다.

#### 별칭
- 팝업

### Alert Dialog
<!-- 기존 UX/UI 카드 -->
#### 정의
WAI-ARIA `role="alertdialog"` 기반의 특수 모달 다이얼로그. 삭제·결제 취소 등 중요·긴급 메시지를 전달하기 위해 작업 흐름을 중단시키고 사용자의 명시적 응답을 요구하며, 일반 `dialog`와 달리 보조기기가 메시지 본문(`aria-describedby`)을 즉시 안내한다.

### Drawer / Side Sheet
<!-- 기존 UX/UI 카드 -->
#### 정의
화면 좌·우측에서 슬라이드되어 나오는 보조 패널(필터, 상세 정보, 모바일 메뉴).

### Bottom Sheet
<!-- 기존 UX/UI 카드 -->
#### 정의
모바일 화면 하단에서 끌어올려 옵션이나 상세 내용을 보여주는 시트(드래그로 닫기 지원).

### Popover / Dropdown
<!-- 기존 UX/UI 카드 -->
#### 정의
특정 버튼(트리거) 바로 옆에 뜨는 작은 메뉴·설정·선택 오버레이.

### Tooltip (툴팁)
<!-- 기존 UX/UI 카드 -->
#### 정의
마우스 호버 또는 포커스 시 짧은 보조 설명이나 단축키를 띄우는 비대화형 말풍선.

### Toast / Snackbar
<!-- 기존 UX/UI 카드 -->
#### 정의
화면 하단·모서리에 잠깐 나타나는 비차단형 피드백 알림. Material Design 3의 `Snackbar`는 단일 선택 액션(예: 실행 취소)을 포함할 수 있고, 일반 웹/OS의 `Toast`는 주로 비대화형 단문 알림을 뜻한다. 접근성 측면에서 `role="status"`(`aria-live="polite"`)를 사용하고, 액션 버튼이 있거나 중요한 알림은 자동 소멸(auto-dismiss)시키지 않아야 한다(WCAG 2.2.1).

#### 별칭
- Undo Toast

#### 헷갈리는 말
- 롤백 (Rollback) | 배포를 마지막 정상 버전으로 되돌리기 | 사용자가 방금 한 화면 동작을 취소할 때는 Undo Toast를 쓴다. | 위

### Banner (배너)
<!-- 기존 UX/UI 카드 -->
#### 정의
화면 상단에 고정되어 시스템 점검·결제 만료·오프라인 상태 등 전역 공지를 알리는 띠 형태 알림.

### Scrim / Backdrop (스크림)
<!-- 기존 UX/UI 카드 -->
#### 정의
모달·HUD·텍스트가 배경과 섞여 가독성이 떨어지지 않도록 뒤에 깔아 두는 반투명 어두운 막.

### FAB (Floating Action Button)
<!-- 기존 UX/UI 카드 -->
#### 정의
화면 우측 하단 등에 고정되어 가장 핵심적인 기본 액션(생성·작성 등)에 즉시 접근하게 하는 플로팅 버튼. Material Design 3에서는 둥근 사각형 형태(기존 M2는 원형)와 아이콘+라벨을 결합한 `Extended FAB` 변형을 함께 정의한다.

### Floating Toolbar / Context Menu
<!-- 기존 UX/UI 카드 -->
#### 정의
텍스트 드래그·객체 선택 시 대상 근처에 떠서 서식·편집 도구를 제공하는 **플로팅 툴바(`Floating Toolbar`)**와, 우클릭·길게 누르기(`Long Press`)로 호출해 해당 항목의 맥락별 액션 목록을 여는 **컨텍스트 메뉴(`Context Menu`)**.

### PIP (Picture-in-Picture)
<!-- 기존 UX/UI 카드 -->
#### 정의
다른 화면을 탐색하는 동안 영상·통화 창을 작은 플로팅 오버레이로 계속 유지하는 패턴.

### Crosshair / Reticle
<!-- 기존 UX/UI 카드 -->
#### 정의
게임·카메라·정밀 에디터에서 중앙 조준점이나 선택 포인트를 표시하는 HUD 요소.

### Minimap / Radar / Waypoint
<!-- 기존 UX/UI 카드 -->
#### 정의
전체 공간에서 현재 위치와 목표 지점 방향을 축소·표시하는 탐색용 HUD 요소(코드 에디터 미니맵 포함).

---

## 4. UI 컴포넌트 & 입력 컨트롤

**주요 1차 출처**
- [Material Design 3 — Buttons Guidelines](https://m3.material.io/components/buttons/guidelines)
- [Apple HIG — Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- [WAI-ARIA APG — Combobox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)
- [WAI-ARIA APG — Table & Grid Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/grid/)
- [NN/g — Toggle-Switch Guidelines](https://www.nngroup.com/articles/toggle-switch-guidelines/)
- [web.dev — Virtualize Long Lists](https://web.dev/articles/virtualize-long-lists-react-window)

### CTA (Call To Action)
<!-- 기존 UX/UI 카드 -->
#### 정의
화면에서 사용자가 실행하길 가장 바라는 핵심 행동 버튼(한 화면에 Primary CTA는 1개 강조 권장).

### Button Hierarchy
<!-- 기존 UX/UI 카드 -->
#### 정의
중요도에 따른 버튼 시각 위계: `Primary`(채움, M3 `Filled`) > `Secondary`(연한 배경/외곽선, M3 `Filled Tonal`/`Outlined`) > `Tertiary / Ghost`(배경 없음, M3 `Text`) > `Link`. 단, `Destructive`(삭제 등 위험 동작)는 위계 최하위가 아니라 의미론적 역할(Semantic Role)로, 맥락에 따라 Primary·Secondary 등 어느 위계에도 적용할 수 있다.

### Combobox / Autocomplete
<!-- 기존 UX/UI 카드 -->
#### 정의
WAI-ARIA `role="combobox"` 기반의 입력 위젯과 팝업(`listbox`, `grid`, `tree`, `dialog`) 조합 컴포넌트. 텍스트 입력 없이 선택만 하는 **Select-Only** 유형과 직접 입력·자동완성(`Autocomplete`: 목록 필터링 또는 인라인 완성)을 지원하는 **Editable** 유형으로 나뉜다.

### Checkbox / Radio / Switch(Toggle)
<!-- 기존 UX/UI 카드 -->
#### 정의
다중 선택(`Checkbox`), 단일 선택(`Radio`), 즉시 반영되는 On/Off 설정(`Switch`).

### Slider / Range Slider
<!-- 기존 UX/UI 카드 -->
#### 정의
연속된 수치나 최소~최대 구간을 드래그로 조절하는 입력 컨트롤.

### Chip / Tag / Badge / Pill
<!-- 기존 UX/UI 카드 -->
#### 정의
필터 조건·선택 항목(`Chip`), 분류 라벨(`Tag`), 알림 숫자·상태 점(`Badge`), 둥근 캡슐 형태(`Pill`).

### Card (카드)
<!-- 기존 UX/UI 카드 -->
#### 정의
관련 정보(썸네일·제목·요약·액션)를 하나의 시각 컨테이너로 묶은 단위.

### Data Table / Data Grid
<!-- 기존 UX/UI 카드 -->
#### 정의
정렬·필터·고정 헤더 등으로 구조화된 데이터를 보여주는 표(`Data Table`, `role="table"`)와, 방향키 2차원 셀 탐색·다중 선택·인라인 편집 등 스프레드시트형 상호작용을 지원하는 복합 위젯(`Data Grid`, `role="grid"`).

### Virtualized List (가상화 리스트)
<!-- 기존 UX/UI 카드 -->
#### 정의
수천 개 항목 중 현재 뷰포트에 보이는 영역만 렌더링해 스크롤 성능을 유지하는 기법.

### Accordion / Collapsible
<!-- 기존 UX/UI 카드 -->
#### 정의
제목 클릭 시 하위 내용을 펼치거나 접어 세로 공간을 절약하는 컴포넌트.

### Avatar / Avatar Group
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자 프로필 이미지·이니셜 원형 아이콘 및 다중 참여자 겹침 표시.

### Carousel (캐러셀)
<!-- 기존 UX/UI 카드 -->
#### 정의
여러 이미지나 카드를 좌우 슬라이드로 넘겨 보는 컴포넌트.

---

## 5. 화면 상태 & 비동기 피드백

**주요 1차 출처**
- [Scott Hurff — Why Your User Interface Is Awkward (The UI Stack)](https://www.scotthurff.com/posts/why-your-user-interface-is-awkward-youre-ignoring-the-ui-stack/)
- [NN/g — Designing Empty States & Skeleton Screens](https://www.nngroup.com/articles/skeleton-screens/)
- [NN/g — Error-Message & Form Validation Guidelines](https://www.nngroup.com/articles/errors-forms-design-guidelines/)
- [Material Design 3 — Interaction States Overview](https://m3.material.io/foundations/interaction/states/overview)
- [MDN — CSS :indeterminate & HTML readonly](https://developer.mozilla.org/en-US/docs/Web/CSS/:indeterminate)
- [React Docs — useOptimistic & Error Boundaries](https://react.dev/reference/react/useOptimistic)

### Empty State (빈 상태)
<!-- 기존 UX/UI 카드 -->
#### 정의
데이터가 0건이거나 검색 결과가 없을 때 빈 화면 대신 안내 문구·일러스트·첫 행동 CTA를 보여주는 상태.

### Loading State / Spinner
<!-- 기존 UX/UI 카드 -->
#### 정의
비동기 요청 진행 중임을 알리는 상태(짧은 작업에는 `Spinner`, 구조가 정해진 화면에는 `Skeleton UI` 선호).

### Skeleton UI (스켈레톤)
<!-- 기존 UX/UI 카드 -->
#### 정의
실제 콘텐츠가 들어올 자리의 뼈대 모양을 회색 쉬머(shimmer)로 미리 보여줘 체감 속도와 레이아웃 안정성을 높이는 UI.

### Error State & Fallback UI
<!-- 기존 UX/UI 카드 -->
#### 정의
요청 실패·렌더링 예외 발생 시 원인 안내와 `Retry(재시도)` 등 복구 경로를 제공하는 대체 화면.

### Partial State (부분 로드 상태)
<!-- 기존 UX/UI 카드 -->
#### 정의
Scott Hurff의 UI 5대 상태 모델에서 데이터가 1~2건만 채워져 아직 이상적(Ideal) 화면에 도달하지 못한 **희소·부분 입력 상태**를 뜻하며, 대시보드·비동기 실무에서는 페이지 일부 위젯만 정상 로드되고 실패한 영역만 독립적으로 에러·재시도를 표시하는 **부분 로드/부분 실패 격리 상태**로도 쓰인다.

### Optimistic UI (낙관적 업데이트)
<!-- 기존 UX/UI 카드 -->
#### 정의
서버 응답 전에 화면을 먼저 성공 상태로 반영하고(예: 좋아요, 체크박스), 실패 시에만 롤백하는 패턴.

### Interactive States
<!-- 기존 UX/UI 카드 -->
#### 정의
UI 요소의 핵심 상호작용 상태: `Default(Enabled)`, `Hover`, `Focus`, `Active(Pressed)`, `Disabled`, `Selected`. Material Design 3는 여기에 `Dragged`를 포함한 7종을 상태 레이어(State Layer)로 정의하며, 폼 입력에서는 포커스·복사·제출이 가능한 `Read-only` 상태를 `Disabled`와 구분해 관리한다.

### Indeterminate State (불확정 상태)
<!-- 기존 UX/UI 카드 -->
#### 정의
참·거짓이나 진행률을 확정할 수 없는 중간 상태(CSS `:indeterminate`). 대표적으로 하위 항목 일부만 선택된 전체 선택 체크박스(`-`, `aria-checked="mixed"`), 값이 지정되지 않은 진행률 미정 `<progress>` 바, 아직 아무 항목도 선택되지 않은 라디오 버튼 그룹에 적용된다.

### Inline Validation (인라인 검증)
<!-- 기존 UX/UI 카드 -->
#### 정의
폼 제출 후 에러를 몰아서 띄우지 않고 해당 필드 바로 아래에 검증 결과를 실시간으로 안내하는 패턴. 단, NN/g 가이드라인상 아직 입력이 끝나지 않은 시점에 오류를 성급하게 띄우는 조기 검증(premature validation)은 피하고, 포커스 해제(`blur`) 시 오류를 표시하되 수정 완료 시 즉시 해소하는 방식을 권장한다.

### Dirty State & Unsaved Changes Guard
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자가 수정 후 아직 저장하지 않은 상태(`Dirty`)를 감지해 이탈 시 확인 경고를 띄우는 보호 패턴.

---

## 6. 레이아웃 · 그리드 · 반응형

**주요 1차 출처**
- [Material Design 3 — Understanding Layout & Spacing](https://m3.material.io/foundations/layout/understanding-layout/spacing)
- [Apple HIG — Layout & Safe Area](https://developer.apple.com/design/human-interface-guidelines/layout)
- [MDN — CSS Grid Layout & Stacking Context](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context)
- [MDN — CSS env() & aspect-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/env)
- [NN/g — Responsive Web Design Definition](https://www.nngroup.com/articles/responsive-web-design-definition/)

### Grid System (Column / Gutter / Margin)
<!-- 기존 UX/UI 카드 -->
#### 정의
화면을 일정 열(`Column`, 보통 12열)로 나누고 열 사이 간격(`Gutter`)과 바깥 여백(`Margin`)을 통일하는 배치 체계.

### 4px / 8px Spacing Scale
<!-- 기존 UX/UI 카드 -->
#### 정의
기본 레이아웃·컴포넌트 간격은 `8dp`(웹 `8px`) 배수를 기준 그리드로 삼고, 아이콘·타이포그래피·세밀한 정렬에는 `4dp`(웹 `4px`) 보조 단위를 사용해 시각적 리듬과 일관성을 유지하는 간격 규칙(Material Design 기준).

### Responsive vs Adaptive Design
<!-- 기존 UX/UI 카드 -->
#### 정의
뷰포트 너비에 따라 연속적으로 유동 변화하는 **반응형(`Responsive`)** vs 특정 기기 크기에 맞춘 고정 레이아웃을 전환하는 **적응형(`Adaptive`)**.

### Breakpoint (브레이크포인트)
<!-- 기존 UX/UI 카드 -->
#### 정의
레이아웃이 전환되는 화면 너비 기준점(예: 모바일 `<640px`, 태블릿 `768px`, 데스크톱 `1024px+`).

### Mobile-First (모바일 우선)
<!-- 기존 UX/UI 카드 -->
#### 정의
가장 좁은 모바일 화면의 핵심 기능부터 설계한 뒤 큰 화면으로 확장하는 접근법.

### Safe Area (안전 영역)
<!-- 기존 UX/UI 카드 -->
#### 정의
모바일의 노치(Notch)·Dynamic Island·둥근 모서리·하단 홈 인디케이터 및 상태 바 등 시스템 UI에 핵심 콘텐츠가 가리지 않도록 확보하는 영역(iOS Safe Area 가이드, 웹에서는 CSS `env(safe-area-inset-*)`로 대응).

### Full-bleed
<!-- 기존 UX/UI 카드 -->
#### 정의
좌우 여백 없이 화면 끝에서 끝까지 이미지나 배경색을 꽉 채우는 배치.

### Sticky / Fixed Positioning
<!-- 기존 UX/UI 카드 -->
#### 정의
스크롤 시 특정 임계점에서 상단에 달라붙는 `Sticky`와 뷰포트 좌표에 항상 고정되는 `Fixed`.

### Bento Grid (벤토 그리드)
<!-- 기존 UX/UI 카드 -->
#### 정의
도시락 칸처럼 크기가 다른 둥근 카드를 격자로 조밀하고 균형 있게 배치하는 레이아웃.

### Masonry Grid (메이슨리 그리드)
<!-- 기존 UX/UI 카드 -->
#### 정의
Pinterest처럼 높이가 다른 카드들을 벽돌 쌓듯 빈틈없이 채우는 격자 레이아웃.

### Aspect Ratio (종횡비)
<!-- 기존 UX/UI 카드 -->
#### 정의
이미지·영상 컨테이너의 가로세로 비율(`16:9`, `4:3`, `1:1`)을 고정해 로딩 시 레이아웃 밀림 방지.

### Z-index / Stacking Context
<!-- 기존 UX/UI 카드 -->
#### 정의
겹치는 요소의 앞뒤 쌓임 순서(`z-index`)와, 자식 요소의 `z-index`가 독립적으로 격리되는 3차원 범위(`Stacking Context`: `transform`·`opacity < 1`·`filter` 등으로 생성)를 관리하는 레이어 체계(예: 배경 < 콘텐츠 < Sticky < Drawer < Modal < Toast).

---

## 7. 타이포그래피 · 컬러 · 시각 스타일

**주요 1차 출처**
- [Material Design 3 — Color Roles & Elevation](https://m3.material.io/styles/color/roles)
- [Material Design 3 — Type Scale Tokens](https://m3.material.io/styles/typography/type-scale-tokens)
- [W3C WCAG 2.2 — Text Spacing (SC 1.4.12) & Visual Presentation (SC 1.4.8)](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html)
- [Baymard Institute — Readability: The Optimal Line Length](https://baymard.com/blog/line-length-readability)
- [MDN — font-variant-numeric & backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric)
- [NN/g — Glassmorphism & Visual Hierarchy](https://www.nngroup.com/articles/glassmorphism/)

### Visual Hierarchy (시각적 위계)
<!-- 기존 UX/UI 카드 -->
#### 정의
크기·굵기·색상 대비·여백을 조절해 사용자의 시선이 가장 중요한 정보부터 순서대로 흐르게 만드는 설계.

### Type Scale (타입 스케일)
<!-- 기존 UX/UI 카드 -->
#### 정의
`Display`, `Heading`, `Body`, `Caption` 등 일정 비율로 단계화된 폰트 크기 체계.

### Line Height (행간 / Leading)
<!-- 기존 UX/UI 카드 -->
#### 정의
텍스트 줄 상자의 수직 높이·행간(CSS `line-height`는 단위 없는 배수 권장). 본문은 통상 `1.4~1.6`배가 쓰이며, 접근성 기준(WCAG 1.4.12 AA 텍스트 간격 대응 및 1.4.8 AAA)에서는 `1.5`배 이상을 기준으로 삼는다.

### Letter Spacing (자간 / Tracking)
<!-- 기존 UX/UI 카드 -->
#### 정의
글자와 글자 사이의 수평 간격(큰 제목은 약간 좁히고, 작은 대문자 라벨은 약간 넓힘).

### Measure (행 길이)
<!-- 기존 UX/UI 카드 -->
#### 정의
한 줄에 들어가는 글자 수. 가독성을 위해 영문은 `45~75자`(Bringhurst·Baymard 기준, 이상치 66자)를 권장하며, WCAG 1.4.8(AAA)은 영문 `80자 이하`·CJK(한·중·일) `40자 이하`를 상한으로 규정한다.

### Truncation & Ellipsis (`...`)
<!-- 기존 UX/UI 카드 -->
#### 정의
공간 초과 시 텍스트를 한 줄 또는 N줄(`line-clamp`)에서 자르고 말줄임표를 붙이는 처리.

### Tabular Figures (`tabular-nums`)
<!-- 기존 UX/UI 카드 -->
#### 정의
CSS `font-variant-numeric: tabular-nums`(OpenType `tnum`)로 모든 숫자(0~9)의 가로 폭을 동일하게 맞춰, 표·타이머·가격이 갱신될 때 숫자가 좌우로 흔들리지 않게 하는 타이포 속성.

### Semantic Color (의미론적 컬러)
<!-- 기존 UX/UI 카드 -->
#### 정의
색의 이름이 아니라 역할로 정의한 컬러: `Primary`(브랜드), `Neutral`(텍스트/배경), `Success`(성공), `Warning`(경고), `Danger/Error`(오류).

### Surface / On-Surface
<!-- 기존 UX/UI 카드 -->
#### 정의
Material Design 3 컬러 역할 체계에서 배경 면(`Surface` / `Surface Container` 계층)과 그 위의 텍스트·아이콘(`On-Surface`)을 쌍으로 정의해 라이트·다크 모드 모두에서 접근성 명도 대비를 일관되게 보장하는 방식.

### Elevation (고도감)
<!-- 기존 UX/UI 카드 -->
#### 정의
두 표면 사이의 Z축 상대 거리(`dp`)로 UI 층위를 표현하는 개념(Material Design 3 기준). 그림자(Shadow)뿐 아니라 표면 색상 톤 차이(Tonal Elevation·Surface Container 단계)와 스크림을 조합해 깊이를 전달한다.

### Glassmorphism (글래스모피즘)
<!-- 기존 UX/UI 카드 -->
#### 정의
반투명 배경에 CSS `backdrop-filter: blur()`(유틸리티 클래스 예: `backdrop-blur`)와 얇은 밝은 테두리를 결합해 반투명 유리 질감을 내는 스타일(HUD·오버레이에 빈번하나 배경 복잡도에 따른 명도 대비 저하 주의).

### Skeuomorphism / Flat / Neumorphism
<!-- 기존 UX/UI 카드 -->
#### 정의
현실 사물 질감 재현(`Skeuomorphism`), 장식을 제거한 평면(`Flat`), 배경과 같은 색에 양각·음각 그림자를 준 스타일(`Neumorphism`).

### Whitespace / Negative Space (여백)
<!-- 기존 UX/UI 카드 -->
#### 정의
요소를 비워 두어 정보 그룹을 구분하고 시선의 휴식과 고급스러움을 만드는 공간.

---

## 8. 모션 · 인터랙션 · 제스처

**주요 1차 출처**
- [MDN — CSS @media (prefers-reduced-motion) & Easing Functions](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [W3C WCAG 2.2 — Animation from Interactions (SC 2.3.3)](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- [Material Design 3 — Motion Overview & Easing Tokens](https://m3.material.io/styles/motion/overview)
- [Apple HIG — Motion, Gestures & Playing Haptics](https://developer.apple.com/design/human-interface-guidelines/motion)
- [NN/g — Microinteractions in User Experience](https://www.nngroup.com/articles/microinteractions/)

### Micro-interaction (마이크로 인터랙션)
<!-- 기존 UX/UI 카드 -->
#### 정의
버튼 눌림, 토글 전환, 복사 완료 체크 애니메이션 등 작은 사용자 행동에 즉각 반응하는 세밀한 피드백.

### Easing / Timing Function
<!-- 기존 UX/UI 카드 -->
#### 정의
애니메이션의 가속·감속 곡선: `ease-out`(등장 시 자연스럽게 감속), `ease-in`(퇴장 시 가속), `ease-in-out`(이동).

### Spring Physics (스프링 물리)
<!-- 기존 UX/UI 카드 -->
#### 정의
고정 시간(`ms`) 대신 탄성(stiffness)·감쇠(damping)로 자연스럽고 인터럽트 가능한 움직임을 만드는 모션 방식.

### Choreography & Stagger
<!-- 기존 UX/UI 카드 -->
#### 정의
여러 요소가 동시에 움직일 때 시차를 두고(`Stagger`, 예: 30~50ms 간격) 질서 있게 등장시키는 연출.

### Affordance & Signifier
<!-- 기존 UX/UI 카드 -->
#### 정의
객체가 제공하는 행동 가능성(`Affordance`)과 그것을 사용자가 알아채게 하는 시각적 단서(`Signifier`, 예: 드래그 핸들 점 6개).

### Gesture (제스처)
<!-- 기존 UX/UI 카드 -->
#### 정의
모바일·터치 기반 조작: `Swipe`(밀기), `Pull-to-Refresh`(당겨서 새로고침), `Pinch-to-Zoom`(확대/축소), `Long Press`(길게 누르기).

### Haptic Feedback (햅틱 피드백)
<!-- 기존 UX/UI 카드 -->
#### 정의
터치·성공·오류 시 기기의 미세한 진동으로 촉각 피드백을 주는 기법.

### Debounce / Throttle
<!-- 기존 UX/UI 카드 -->
#### 정의
검색 입력 자동완성(`Debounce`: 입력 멈춘 뒤 실행)이나 스크롤 추적(`Throttle`: 일정 간격마다 실행)의 호출 빈도 제어.

### Reduced Motion (`prefers-reduced-motion`)
<!-- 기존 UX/UI 카드 -->
#### 정의
전정기관 민감성·어지럼증을 겪는 사용자를 위해 OS 모션 축소 설정을 CSS `@media (prefers-reduced-motion: reduce)`로 감지해 비필수 애니메이션(패럴랙스·확대·큰 이동 등)을 제거하거나 단순 페이드로 대체하는 접근성 대응.

---

## 9. 디자인 시스템 & 핸드오프(협업)

**주요 1차 출처**
- [W3C Design Tokens Community Group (DTCG) — Format Specification](https://tr.designtokens.org/format/)
- [Material Design 3 — Design Tokens Overview](https://m3.material.io/foundations/design-tokens/overview)
- [Brad Frost — Atomic Design (Chapter 2)](https://atomicdesign.bradfrost.com/chapter-2/)
- [NN/g — Design Systems 101 & Developer Handoff](https://www.nngroup.com/articles/design-systems-101/)
- [Figma Help — Variants, Dev Mode & Code Connect](https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode)
- [Storybook Official Documentation](https://storybook.js.org/docs)

### Design System (디자인 시스템)
<!-- 기존 UX/UI 카드 -->
#### 정의
재사용 가능한 UI 컴포넌트, 디자인 토큰, 사용 가이드라인, 코드 구현이 하나로 통합된 단일 진실 공급원(SSOT).

### Design Token (디자인 토큰)
<!-- 기존 UX/UI 카드 -->
#### 정의
색상·여백·폰트·모서리 반경 등 디자인 결정을 플랫폼 중립적 변수(W3C DTCG JSON 표준 등)로 정의한 최소 단위. 실무에서는 보통 `Primitive(Reference)` → `Semantic(System/Alias)` → `Component` 3계층으로 구조화한다.

### Variant & Prop
<!-- 기존 UX/UI 카드 -->
#### 정의
하나의 컴포넌트가 가지는 상태·크기·스타일 조합(`size="sm"`, `variant="ghost"` 등).

### Slot (슬롯)
<!-- 기존 UX/UI 카드 -->
#### 정의
컴포넌트 내부의 특정 위치(아이콘, 헤더, 푸터 등)에 임의의 자식 요소를 끼워 넣을 수 있는 확장 지점.

### Atomic Design (아토믹 디자인)
<!-- 기존 UX/UI 카드 -->
#### 정의
UI를 `Atom`(버튼·라벨) → `Molecule`(검색창) → `Organism`(헤더) → `Template` → `Page` 5단계로 조립하는 설계 방법론.

### Design Handoff (핸드오프)
<!-- 기존 UX/UI 카드 -->
#### 정의
디자이너가 완성된 시안, 토큰, 인터랙션 스펙, 예외 상태를 개발자에게 전달하는 협업 단계.

### Redline / Spec (레드라인)
<!-- 기존 UX/UI 카드 -->
#### 정의
요소 간 픽셀 간격, 폰트 크기, 색상 코드, 정렬 기준을 수치로 표기한 구현 명세.

### Design-Code Parity / Drift
<!-- 기존 UX/UI 카드 -->
#### 정의
Figma 디자인 시스템과 실제 프로덕션 코드가 일치하는 상태(`Parity`)와 시간이 지나 어긋나는 현상(`Drift`).

### Storybook
<!-- 기존 UX/UI 카드 -->
#### 정의
UI 컴포넌트를 앱 전체와 분리해 모든 상태(Loading, Empty, Error 등)별로 독립 개발·문서화·시각 테스트하는 도구.

---

## 10. 접근성(A11y) & 국제화(i18n)

**주요 1차 출처**
- [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C WCAG 2.2 — Contrast Minimum (SC 1.4.3) & Non-text Contrast (SC 1.4.11)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [W3C WCAG 2.2 — Target Size Minimum (SC 2.5.8) & Enhanced (SC 2.5.5)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [W3C WAI-ARIA 1.2 & Authoring Practices Guide (APG)](https://www.w3.org/TR/wai-aria-1.2/)
- [Apple HIG Accessibility & Material Design 3 Accessible Design](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- [W3C Internationalization (i18n) — Text Size in Translation & RTL](https://www.w3.org/International/articles/article-text-size)

### A11y (Accessibility, 접근성)
<!-- 기존 UX/UI 카드 -->
#### 정의
시각·청각·운동·인지 장애를 포함한 모든 사용자가 동등하게 제품을 사용할 수 있도록 보장하는 기준(`A` + 11글자 + `y`).

### WCAG (A / AA / AAA)
<!-- 기존 UX/UI 카드 -->
#### 정의
웹 콘텐츠 접근성 국제 표준 가이드라인(실무 표준은 보통 **WCAG 2.1/2.2 AA**).

### Contrast Ratio (명도 대비)
<!-- 기존 UX/UI 카드 -->
#### 정의
전경 요소와 배경(또는 인접 색상)의 상대 휘도(밝기) 비율. WCAG 2.2 AA 기준 일반 텍스트 `4.5:1` 이상(SC 1.4.3), 큰 텍스트(`18pt/24px` 이상 또는 `14pt/약 18.67px` 볼드 이상) `3:1` 이상, UI 컴포넌트 경계·상태 및 의미 전달 그래픽·아이콘 `3:1` 이상(SC 1.4.11).

### Semantic HTML
<!-- 기존 UX/UI 카드 -->
#### 정의
`<div>` 남용 대신 `<button>`, `<nav>`, `<main>`, `<label>`처럼 의미와 기본 키보드 동작이 내장된 태그 사용.

### ARIA (`aria-label`, `role`, `aria-live`)
<!-- 기존 UX/UI 카드 -->
#### 정의
HTML만으로 전달되지 않는 위젯 역할·상태·실시간 알림을 스크린 리더에 알려주는 보조 속성.

### Focus Ring & `:focus-visible`
<!-- 기존 UX/UI 카드 -->
#### 정의
키보드(`Tab`) 탐색 시 현재 포커스 위치를 명확히 보여주는 외곽선(마우스 클릭 시에는 숨기고 키보드 탐색 시만 노출 권장).

### Focus Trap (포커스 트랩)
<!-- 기존 UX/UI 카드 -->
#### 정의
모달이나 드로어가 열렸을 때 `Tab` 포커스가 배경으로 빠져나가지 않고 내부에서만 순환하며 `Esc`로 닫히게 하는 처리.

### Skip Link
<!-- 기존 UX/UI 카드 -->
#### 정의
키보드·스크린 리더 사용자가 반복되는 헤더 메뉴를 건너뛰고 본문으로 바로 이동할 수 있는 숨김 링크.

### Touch Target Size
<!-- 기존 UX/UI 카드 -->
#### 정의
포인터·터치 오입력을 방지하기 위한 최소 타깃 크기. 웹 접근성 표준은 **WCAG 2.2 AA 최소 `24×24 CSS px`**(SC 2.5.8, 충분한 간격 예외 허용) 및 **AAA `44×44 CSS px`**(SC 2.5.5), 모바일 플랫폼 권장은 **Apple HIG `44×44pt`**·**Material Design 3 `48×48dp`** 이상.

### i18n / l10n (국제화 / 현지화)
<!-- 기존 UX/UI 카드 -->
#### 정의
다국어·날짜·통화·복수형을 코드 구조상 지원하게 만드는 작업(`i18n`)과 특정 지역 언어·문화에 맞게 번역·적응하는 작업(`l10n`).

### RTL (Right-to-Left)
<!-- 기존 UX/UI 카드 -->
#### 정의
아랍어·히브리어처럼 오른쪽에서 왼쪽으로 읽는 언어를 위해 레이아웃과 아이콘 방향을 반전 지원하는 설계.

### Text Expansion
<!-- 기존 UX/UI 카드 -->
#### 정의
영어·중국어 등 간결한 원문을 독일어·프랑스어·러시아어 등으로 번역할 때 문자열 길이가 늘어나는 현상에 대비한 여유 공간 설계. W3C i18n 기준 본문(긴 문장)은 평균 **30% 이상**, 버튼·탭 같은 **짧은 UI 문자열(10자 이하)은 100~200%(원문 대비 2~3배)**까지 팽창할 수 있어 고정 폭 컨테이너를 피해야 한다.

---

## 11. UX 심리학 & 설계 법칙

**주요 1차 출처**
- [Laws of UX — Miller's Law, Fitts's Law, Hick's Law & Doherty Threshold](https://lawsofux.com/millers-law/)
- [NN/g — Chunking, Progressive Disclosure & Cognitive Load](https://www.nngroup.com/articles/chunking/)
- [UXmatters — How Do Users Really Hold Mobile Devices? (Steven Hoober, 2013)](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php)
- [Deceptive Patterns (Harry Brignull)](https://www.deceptive.design/)
- [NN/g — Deceptive Patterns in UX](https://www.nngroup.com/articles/deceptive-patterns/)

### Fitts's Law (피츠의 법칙)
<!-- 기존 UX/UI 카드 -->
#### 정의
목표물이 크고 포인터/손가락에서 가까울수록 빠르게 도달할 수 있다 (모바일 하단 CTA, 화면 모서리 HUD 배치의 근거).

### Thumb Zone (엄지 영역)
<!-- 기존 UX/UI 카드 -->
#### 정의
스마트폰을 한 손으로 쥐었을 때 엄지가 편하게 닿는 하단 부채꼴 영역.

### Hick's Law (힉의 법칙)
<!-- 기존 UX/UI 카드 -->
#### 정의
선택지의 수와 복잡도가 늘어날수록 의사결정 시간이 로그 비례로 증가한다 (메뉴 단순화·추천 기본값 근거).

### Miller's Law & Chunking
<!-- 기존 UX/UI 카드 -->
#### 정의
George Miller(1956)가 제시한 단기 기억 용량 `7±2`개 개념과, 정보를 의미 단위로 묶는 **Chunking(청킹)** 원칙(예: 카드번호 `4-4-4-4`). *(보완: 현대 인지심리학 Nelson Cowan 연구에서는 순수 작업 기억 한계를 `4±1`개로 보며, 핵심은 "메뉴를 7개로 제한"이 아니라 청킹으로 인지 부하를 줄이는 것)*

### Jakob's Law (제이콥의 법칙)
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자는 대부분의 시간을 다른 사이트에서 보내므로, 익숙한 기존 패턴대로 동작하길 기대한다.

### Doherty Threshold (도허티 임계값)
<!-- 기존 UX/UI 카드 -->
#### 정의
시스템과 사용자가 **400ms(0.4초) 미만**의 속도로 상호작용해 서로 기다리지 않을 때 생산성과 몰입도가 급격히 높아진다는 원칙(IBM Doherty & Thadani, 1982). 400ms를 초과하면 스켈레톤·진행률 표시 등 체감 성능 기법이 필요하다.

### Progressive Disclosure (점진적 공개)
<!-- 기존 UX/UI 카드 -->
#### 정의
당장 필요한 핵심 정보만 먼저 보여주고 고급·세부 옵션은 필요할 때 펼쳐 인지 부하를 줄이는 원칙.

### Cognitive Load (인지 부하)
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자가 화면을 이해하고 과업을 수행하는 데 소모하는 정신적 에너지.

### Friction / Positive Friction
<!-- 기존 UX/UI 카드 -->
#### 정의
목표 달성을 방해하는 마찰(`Friction`)은 줄이되, 계정 삭제·대금 이체 같은 위험 동작에는 의도적 확인 단계(`Positive Friction`)를 둔다.

### Tesler's Law (복잡성 보존의 법칙)
<!-- 기존 UX/UI 카드 -->
#### 정의
모든 시스템에는 더 이상 줄일 수 없는 본질적 복잡성이 있으며, 이를 사용자가 떠안을지 시스템(개발자)이 흡수할지 선택해야 한다.

### Zeigarnik Effect (자이가르닉 효과)
<!-- 기존 UX/UI 카드 -->
#### 정의
완료된 일보다 미완료된 일을 더 강하게 기억한다 (프로필 완성도 `70%` 프로그레스 바, 온보딩 체크리스트 활용).

### Peak-End Rule (절정-종결 법칙)
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자는 전체 평균이 아니라 가장 강렬했던 순간(`Peak`)과 마지막 순간(`End`)으로 경험을 기억한다.

### Von Restorff Effect (고립 효과)
<!-- 기존 UX/UI 카드 -->
#### 정의
비슷한 항목들 사이에서 시각적으로 눈에 띄는 하나의 요소가 가장 잘 기억된다 (요금제 표의 "추천" 플랜 강조).

### Aesthetic-Usability Effect (심미적 사용성 효과)
<!-- 기존 UX/UI 카드 -->
#### 정의
시각적으로 정돈되고 보기 좋은 인터페이스는 사용자가 실제보다 더 쓰기 쉽다고 인식한다.

### Dark Pattern (다크 패턴)
<!-- 기존 UX/UI 카드 -->
#### 정의
해지 버튼 숨기기, 몰래 체크된 유료 옵션처럼 사용자를 기만해 원치 않는 행동을 유도하는 비윤리적 UX(Harry Brignull, 2010 명명). 최근 원저자(`deceptive.design`)와 NN/g 등에서는 **Deceptive Patterns(기만적 패턴)**라는 용어를 권장한다.

---

## 12. 체감 성능 & 프런트엔드 UX 지표

**주요 1차 출처**
- [web.dev — Core Web Vitals Overview (LCP, INP, CLS)](https://web.dev/articles/vitals)
- [web.dev — Interaction to Next Paint (INP)](https://web.dev/articles/inp)
- [web.dev — Rendering Performance & Web Font Best Practices](https://web.dev/articles/rendering-performance)
- [MDN — Perceived Performance & Speculative Loading](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/Perceived_performance)
- [MDN — CSS font-display & Animation Performance](https://developer.mozilla.org/en-US/docs/Web/Performance/Animation_performance_and_frame_rate)

### LCP (Largest Contentful Paint)
<!-- 기존 UX/UI 카드 -->
#### 정의
화면에서 가장 큰 핵심 콘텐츠(히어로 이미지·제목 등)가 렌더링되는 시간 (`2.5초` 이하 권장).

### INP (Interaction to Next Paint)
<!-- 기존 UX/UI 카드 -->
#### 정의
2024년 3월 FID를 공식 대체한 Core Web Vitals 반응성 지표. 페이지 전체 체류 동안 발생하는 클릭·탭·키 입력 후 다음 프레임이 그려지기까지의 지연 시간을 측정하며, 75백분위 기준 `200ms` 이하를 양호(Good)로 본다.

### CLS (Cumulative Layout Shift)
<!-- 기존 UX/UI 카드 -->
#### 정의
이미지·광고·웹폰트가 뒤늦게 로드되면서 화면 요소가 갑자기 밀리는 누적 이동량 (`0.1` 이하 권장).

### Perceived Performance (체감 성능)
<!-- 기존 UX/UI 카드 -->
#### 정의
실제 서버 처리 시간과 별개로 스켈레톤·낙관적 UI·즉각적 전환을 통해 사용자가 "빠르다"고 느끼는 속도.

### Prefetching / Optimistic Navigation
<!-- 기존 UX/UI 카드 -->
#### 정의
사용자가 링크에 마우스를 올리거나 뷰포트에 들어올 때 다음 페이지 데이터를 미리 불러와 전환 지연을 없애는 기법.

### FOUC / FOUT
<!-- 기존 UX/UI 카드 -->
#### 정의
스타일시트 적용 전 날것의 HTML이 깜빡이는 현상(`FOUC`)과 웹폰트 로딩 전 시스템 폰트가 보였다 바뀌는 현상(`FOUT`).

### Jank / Frame Drop
<!-- 기존 UX/UI 카드 -->
#### 정의
스크롤이나 애니메이션 중 초당 60프레임(16.6ms)을 놓쳐 화면이 버벅거리는 현상.

---

## 부록: AI 에이전트에게 UI를 지시할 때 자주 쓰는 조합 예시

- *"대시보드 좌측에 접을 수 있는 **SNB**, 우측에 선택 항목 **Inspector Drawer**를 두고, 중앙 **Canvas** 상단에는 반투명 **Glassmorphism HUD** 툴바를 띄워줘."*
- *"목록 화면에 **Empty State**(첫 생성 CTA 포함), **Skeleton UI**, **Error State**(재시도 버튼 포함) 3가지 상태를 모두 구현하고, 삭제는 **Alert Dialog** 대신 **Optimistic UI + Undo Toast**로 처리해줘."*
- *"모든 모달에 **Scrim**, **Focus Trap**, `Esc` 닫기를 넣고, 명도 대비는 **WCAG 2.2 AA(일반 텍스트 4.5:1, UI 3:1)**, 터치 영역은 **WCAG 2.2 AA 최소 24×24 CSS px(모바일 권장 44×44pt / 48×48dp Touch Target)**과 **Safe Area**를 지켜줘."*
