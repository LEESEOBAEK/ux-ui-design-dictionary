# 기여 가이드 (Contributing Guide)

**UX/UI 및 디자인 실무 용어 사전**에 관심을 갖고 기여해 주셔서 감사합니다!
이 저장소는 Python 3 표준 라이브러리로 단일 오프라인 HTML 앱을 빌드합니다. JavaScript 계약 검사와 검색 테스트에는 Node.js도 사용합니다.

## 핵심 설계 계약 (반드시 유지)

모든 변경 사항은 아래 4가지 계약을 만족해야 합니다([ADR-0001](docs/adr/0001-zero-dependency-motion-and-lab-engine.md) 참고).

1. **Zero-Dependency**: 빌드된 HTML 앱(`docs/references/ux-ui-design-dictionary.html`) 내부에는 외부 CDN, 폰트, 스크립트, 이미지 요청이 **0건**이어야 합니다.
2. **번들 상한**: 단일 HTML 파일 크기는 [ADR-0001의 상한](docs/adr/0001-zero-dependency-motion-and-lab-engine.md)을 지킵니다.
3. **접근성 & 모션 규약**:
   - WCAG 2.2 AA 대비비와 시맨틱 컬러 토큰(`--surface`, `--on-surface`, `--primary`, `--on-primary` 등)을 사용합니다.
   - `transition: all` 및 `vh`/`dvh` 단위 사용을 금지합니다.
   - 3단계 `prefers-reduced-motion` 정책(Tier 1 안전망 / Tier 2 오버레이 페이드 / Tier 3 포커스·색상 피드백 유지)을 준수합니다.
4. **단일 진실 공급원(SSOT)**: 카드 원본은 사전마다 마크다운 파일 하나입니다(UX/UI 사전: `docs/references/ux-ui-design-dictionary.md`, [ADR-0003](docs/adr/0003-card-source-markdown-per-dictionary.md)). 메타데이터와 1차 출처 검수 기록은 `data/audit/`에서 관리합니다.

## 카드 원본 형식

모든 사전의 카드 원본은 같은 형식을 씁니다. 빌드(`scripts/card_source.py`)가 이 구조를 읽고 검사합니다.

- `## 1. 챕터 제목`: 번호 붙은 `##` 제목이 챕터입니다. UX/UI 사전은 첫 카드 앞에 `**주요 1차 출처**` 링크 목록을 둡니다. 예문마다 출처 표시를 붙입니다.
- `### 표제어`: 챕터 안의 카드 하나입니다. 한국 현업 표현과 원어를 함께 적습니다(예: `롤백 (Rollback)`).
- `#### 소제목`: 카드 항목입니다. 카드 안의 글은 모두 아래 표에 있는 소제목을 붙여 적습니다.
- 번호 없는 `##` 제목(목차, 개발 단계별 사전 활용 가이드, 부록)은 챕터가 아니며 카드를 담지 않습니다. `---` 줄은 구분선으로만 쓰입니다.

| 소제목 | 적는 법 |
| :--- | :--- |
| `정의` | 한 줄 글 |
| `쉬운 설명` | 선택 항목. 전문 용어 없이 일상어로 풀어 쓴 한 줄 설명 |
| `예시` | 선택 항목. 실제 화면이나 상황에서 이 말이 쓰이는 짧은 사례 한 줄 |
| `주의` | 한 줄 글 |
| `이정표` | 짧은 글 (예: `배포`) |
| `중요도` | `핵심` 또는 `알면 좋음` |
| `상황 문장` | `- ` 목록, 한 줄에 하나. 새 카드는 5개. 그 일을 말할 때 흔히 쓰는 낱말을 문장마다 넣는다 |
| `보이는 모습` | 화면이나 자료에서 관찰할 수 있는 단서를 적는 선택 항목 |
| `별칭` | `- ` 목록 |
| `지시 비교` | `- 나쁜 지시 (구성 예문): …` 다음 줄에 `  - 결과: …`. 결과에는 그 지시에 무엇이 빠졌는지를 쓰고, 일어날 일을 쓰려면 원문이 있어야 합니다. `부족한 지시`도 같은 모양이고, `좋은 지시`는 결과 없이 씁니다. 괄호 안은 출처 표시(`사례` / `구성 예문`)입니다. 부족한 지시는 없어도 됩니다. |
| `헷갈리는 말` | `- 표제어 \| 짧은 뜻 \| 이럴 땐 이 말`. 카드 위쪽에 올릴 말은 끝에 `\| 위`를 붙입니다. 다른 사전의 카드도 표제어만 적습니다. |
| `함께 살필 상황` | `- 표제어 \| 함께 살필 이유`. 다른 사전의 카드는 `- 개발 사전 > 표제어 \| 함께 살필 이유`처럼 사전 이름을 붙입니다. |
| `맥락 예외` | 한 줄 글 |
| `AI 프롬프트 미리보기` | 글 (코드 블록 가능) |
| `확인 순서` | 선택 항목. 확인할 단계를 순서대로 한 줄에 하나씩 `- ` 목록으로 씁니다. |
| `문의 예문` | 선택 항목. 편집하고 복사할 수 있는 일반 텍스트를 씁니다. |
| `실무 기준` | 글. 출처는 `[이름](URL)(판본·갱신일·조건)` 뒤에 그 원문이 말하는 내용을 쓴다. 같은 URL은 모든 카드에서 같은 날짜를 쓴다(빌드가 검사). 사이트별 본문·날짜 얻는 법: [1차 출처 읽기](docs/agents/primary-sources.md) |
| `연관 개발 단계` | `- ` 목록 (예: `- 6`) |
| `분야` | `- ` 목록 (예: `- 인프라`) |
| `대상` | `- ` 목록 |

예시:

````markdown
## 5. 내보내기·되돌리기

### 롤백 (Rollback)

#### 정의
배포한 변경을 직전의 정상 버전으로 되돌리는 일.

#### 주의
고쳐서 다시 올리는 핫픽스와 다르다.

#### 이정표
배포

#### 중요도
핵심

#### 상황 문장
- 배포했더니 오류가 늘었어
- 아까 버전으로 돌려놔

#### 별칭
- 되돌리기

#### 지시 비교
- 나쁜 지시 (구성 예문): 고쳐줘
  - 결과: AI가 원인을 찾다가 주변 코드까지 손댄다
- 부족한 지시 (구성 예문): 이전 버전으로 돌려줘
  - 결과: 어느 버전인지 되묻거나 잘못 고른다
- 좋은 지시 (구성 예문): 방금 배포를 직전 태그로 롤백하고, 코드는 고치지 마

#### 헷갈리는 말
- 핫픽스 | 고쳐서 다시 올리기 | 되돌릴 땐 롤백, 고쳐서 다시 낼 땐 핫픽스 | 위

#### 맥락 예외
DB에서 롤백은 트랜잭션 취소를 뜻한다.

#### 분야
- 인프라
````

빌드 검사:

- 알 수 없는 소제목, 중복 소제목, 잘못된 중요도나 목록 형식, 비어 있는 정의가 있으면 빌드가 실패하고 카드 이름을 알려 줍니다.
- UX/UI 카드 보강을 마쳤습니다. 현재 카드와 새 카드 모두 공용 필수 항목과 예문 출처 표시를 채웁니다. 이전에 누락을 경고로 처리하던 `<!-- 기존 UX/UI 카드 -->` 표시는 새 카드에 붙이지 않습니다.
- 개발 사전 원본은 `docs/references/developer-dictionary.md`입니다. 챕터 아래에 표제어를 쓰고 `정의`, `중요도`, `상황 문장`, `지시 비교`를 채웁니다. 지시 비교에는 나쁜 지시와 좋은 지시가 필요합니다. 각 예문에 `사례` 또는 `구성 예문`을 표시합니다.
- 리서치 사전 원본은 `docs/references/research-dictionary.md`, 기획 사전 원본은 `docs/references/planning-dictionary.md`, 테스트 사전 원본은 `docs/references/test-dictionary.md`, 검색 노출 사전 원본은 `docs/references/search-visibility-dictionary.md`, AI 활용 사전 원본은 `docs/references/ai-use-dictionary.md`, 광고·마케팅 사전 원본은 `docs/references/marketing-dictionary.md`, 게임 제작 사전 원본은 `docs/references/game-dictionary.md`, 유니티·고도·언리얼 사전 원본은 `docs/references/unity-dictionary.md`, `docs/references/godot-dictionary.md`, `docs/references/unreal-dictionary.md`, 이미지·영상 만들기 사전 원본은 `docs/references/media-dictionary.md`, 로컬 AI 모델 사전 원본은 `docs/references/local-ai-dictionary.md`, 내 컴퓨터·기기 사전 원본은 `docs/references/computer-dictionary.md`입니다. 열세 사전 모두 공용 필수 항목과 `함께 살필 상황` 3~5개를 채웁니다. 연결은 앱에 있는 카드를 가리켜야 합니다.
- 헷갈리는 말에 이미 카드가 있는 말은 양쪽 카드에 서로 적어야 합니다. 같은 표제어가 두 사전에 있을 때만 `표제어 [개발 사전]`처럼 사전을 지정합니다. `개발 사전 > 표제어`는 `함께 살필 상황`의 모양이라 여기에 쓰면 빌드가 멈춥니다. 카드가 없는 말은 텍스트로 표시합니다.

## 새 사전 추가

카드마다 집 분야를 하나 정합니다. 카드나 분야를 더하는 순서는 [분류 규칙](docs/agents/classification.md)을 따릅니다. 화면은 모든 카드를 한 목록에 두고 만들 것과 분야로 좁힙니다. 사전과 장은 「필터」에 있습니다([ADR-0008](docs/adr/0008-one-list-with-filters.md)). 카드가 없는 분야는 분류에 남기고, 「모든 분야」 창에는 지금 조건에 카드가 있는 분야만 보입니다.

카드를 쓰기 전에 빠진 일을 이렇게 찾습니다.

1. 겪는 상황을 먼저 모읍니다.
2. [NCS 직무 자료](data/ncs-jobs.json)에서 가까운 NCS 직무를 1~3개 고릅니다. NCS가 일을 묶은 단위라서, 분류에서 사람이 맡는 자리를 뜻하는 직무와는 다릅니다. 이 자료는 점검표로만 쓰고 화면에는 올리지 않습니다.
3. NCS 직무의 할 일과 모은 상황을 견주어 빠진 일을 찾습니다.
4. 사용자가 겪는 상황 문장으로 쓸 수 있는 것만 카드로 만듭니다.
5. 카드의 근거는 공식 문서에서 따로 찾습니다. NCS는 카드 내용의 근거로 쓰지 않습니다.

카드가 준비되면 사이트에 잇습니다.

1. [ADR-0004](docs/adr/0004-situation-card-encyclopedia.md)에 따라 챕터 순서를 정합니다. 상황 문장, 근거 링크, 기존 사전으로 이어지는 `함께 살필 상황`이 있는 대표 카드 한 장으로 연동을 시작합니다.
2. `docs/references/`에 Markdown 원본을 만들고, [카드 파서](scripts/card_source.py)에 필수 항목을, [빌더](scripts/build_dictionary_html.py)에 원본 경로와 사전 ID를 등록합니다. [HTML 검증기](scripts/validate_dictionary_html.py)에 사전의 데이터 계약을 반영합니다.
3. [분류 규칙](docs/agents/classification.md)에 따라 새 카드마다 집 분야를 적습니다. 빌드가 분류를 읽어 화면에 넣으므로 집 분야가 없는 카드가 있으면 빌드가 멈춥니다. 새 사전은 「필터」의 사전 목록에 저절로 나옵니다. 거기서 고르면 그 사전의 장과 카드가 보이는지 확인합니다.
4. [기존 통합 테스트](tests/test_validate_dictionary_html.py)에서 빌드된 HTML의 검색 입력란에 대표 상황을 입력합니다. 결과를 선택하면 새 사전의 카드가 열리고, `함께 살필 상황`을 따라가면 연결된 사전과 카드가 열려야 합니다. 근거가 있는 카드는 출처 검색과 링크 표시도 확인합니다.
5. 나머지 카드를 추가한 뒤 아래의 HTML 빌드, 계약 검증, 전체 테스트를 실행합니다.

## 로컬 빌드 · 검증 · 테스트

빌드에는 Python 3이 필요합니다. 아래의 전체 검사를 실행하려면 Node.js 22 이상과 크롬(또는 엣지)도 설치합니다. 별도 패키지 설치는 필요하지 않습니다.

```bash
# 카드에 빠진 것 확인 → 빌드 → 나머지 검사를 나란히 실행 (CI와 같은 명령)
python scripts/check.py
```

빌드가 되면 나머지 검사를 끝까지 돌리고, 걸린 것을 마지막에 한꺼번에 보여 줍니다.

통합 테스트는 빌드된 HTML을 읽습니다. 테스트만 따로 돌리면 이전 빌드를 검사하게 되니, 위 명령으로 빌드부터 실행합니다. 단계별로 돌릴 때는 `scripts/check_card_parts.py`, `scripts/build_dictionary_html.py`, `scripts/validate_dictionary_html.py --mode all`, `scripts/check_classification.py`, `scripts/check_card_care.py`, `python -m unittest discover -s tests -q`, `node scripts/check_layout.mjs` 순서를 지킵니다. 병합 중 빌드된 HTML(`docs/references/ux-ui-design-dictionary.html`)이 충돌하면 손으로 합치지 말고 카드 원본의 충돌을 먼저 푼 뒤 위 명령으로 다시 빌드합니다.

카드의 상황 문장을 검색에 그대로 넣으면 그 카드가 첫 세 장(또는 되묻는 카드)에 나와야 합니다(`tests/own_situations.js`). 못 나오면 다른 카드와 갈라지는 낱말을 그 문장에 넣습니다.

단위 테스트에는 검색 문장 확인이 들어 있습니다(`tests/search_sentences.json`). 전에 카드를 찾던 문장이 못 찾게 되면 실패하고, 잃은 문장과 지금 나오는 카드를 보여 줍니다.

- 잃은 문장이 있으면 카드나 검색을 먼저 살펴봅니다. 이 문장에 맞추려고 카드에 문장을 그대로 옮겨 적지 않습니다.
- 잃어도 괜찮다고 정했거나 새로 찾은 문장이 있으면 `node tests/search_sentences.js --record`로 목록을 고치고, 잃은 문장과 얻은 문장을 PR에 적습니다.
- 카드 이름을 바꿨으면 목록의 `answers`도 고칩니다.
- 같은 뜻으로 바꿔 쓰는 말("출시"와 "런칭")은 카드마다 적지 않고 `02b-situation-search.js`의 `SAME_MEANING`에 묶습니다. 카드에 따라 뜻이 달라지는 말은 넣지 않습니다. 고친 뒤 잃은 문장이 없는지 봅니다.
- 이미 본 문장이라 검색이 얼마나 잘 되는지 재는 새 시험에는 쓰지 않습니다. 새 시험의 문장과 정답은 다른 사람이나 다른 스레드가 먼저 정하고, 같은 모양의 JSON 파일로 저장해 `node tests/search_sentences.js --sentences 파일`로 돌립니다.

화면 검사는 크롬으로 주요 상태를 여섯 폭에서 열어 옆으로 넘침, 가려진 버튼, 꺾인 버튼 글자를 찾습니다. 화면을 고쳤으면 그림도 봅니다. `node scripts/check_layout.mjs --shots 폴더 --state topics,card --width 390,1280`처럼 상태와 폭을 고릅니다(어두운 화면은 `--dark`). 화면에 새 상태가 생기면 스크립트의 `STATES`에 더합니다. 크롬이 없으면 내 컴퓨터에서는 건너뛰고 CI에서는 실패합니다.

## 기여 절차

1. 저장소를 포크(Fork)하고 작업 브랜치를 생성합니다.
2. 변경 목적에 따라 아래 경로를 수정합니다.
   - **카드 추가·보정**: `docs/references/`의 사전 원본(위 카드 원본 형식)과 [카드 한 장 더하기](docs/agents/classification.md)에 적힌 파일
   - **앱 UI / 랩 / 도식 개선**: `web/ux-ui-dictionary/template.html`, `styles/`, `js/`
   - **문서·스크린샷 자산**: `README.md`, `docs/assets/` (앱 HTML 내부와 분리 관리)
3. `python scripts/check.py`를 실행해 통과를 확인합니다.
4. 카드의 정의·숫자·인용을 더하거나 고쳤으면 그 카드를 쓰지 않은 사람이나 에이전트가 [근거를 견줍니다](docs/agents/primary-sources.md#합치기-전에-다른-눈으로-견주기).
5. 화면이나 검색의 동작을 바꾸는 큰 변경은 합치기 전에 코드 검토를 받습니다. [검토 기준](CODING_STANDARDS.md)과 계획서에 견주어 보고, 나온 문제를 고친 뒤 합칩니다.
6. Pull Request 템플릿에 맞춰 PR을 제출해 주세요. `main`에 병합되면 GitHub Actions(`pages.yml`)가 자동으로 검증 및 GitHub Pages 배포를 수행합니다.
7. 관리자는 병합 뒤 `python scripts/publish_cloudflare.py`를 실행합니다. GitHub Pages에 올라간 파일을 그대로 두 번째 사이트(https://ux-ui-design-dictionary.pages.dev/)에 올리고 두 사이트의 파일이 같은지 견줍니다. `gh`와 `wrangler` 로그인이 필요합니다. `--compare-only`는 올리지 않고 견주기만 합니다.
