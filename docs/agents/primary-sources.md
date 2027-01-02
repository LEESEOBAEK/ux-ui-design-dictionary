# 1차 출처 읽기

카드 `실무 기준`을 쓰기 전에 원문을 직접 읽는다. 사이트마다 본문과 날짜를 얻는 길이 다르다. `python scripts/check_sources.py --card "ux > 표제어"`가 카드의 원문을 아래 길대로(PMC 밖의 논문과 사라진 글은 빼고) 받아 글로 저장한다.

- 카드를 쓰기 전 조사할 때: `--url "<주소>" --find "정규식"`. 카드 없이 원문을 받고, 그 말이 있는 줄만 보여 준다. 여러 편이면 `--url`을 되풀이해 적는다(함께 받아 빠르다).
- 그 주소로는 전문이 안 열릴 때(논문 등): `--page "<카드에 적은 주소>=<받아 둔 PDF나 글 파일>"`. 그 파일을 원문으로 삼아 견준다. 여러 개면 `주소=파일`을 한 줄에 하나씩 `.scratch/<작업>/sources/pages.txt`에 적고 `--pages`로 넘긴다. 파일은 그 목록 옆에서 찾는다.

| 출처 | 본문 읽기 | 표기할 날짜 |
| --- | --- | --- |
| Apple HIG | 웹 페이지는 JavaScript로 그려져 비어 온다. `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<slug>.json`을 읽는다(예: `gestures.json`). | JSON `metadata.customMetadata.alert-date` → `(YYYY년 M월 D일 변경 기록 기준)` |
| Apple 개발자 문서(SwiftUI 등) | `https://developer.apple.com/tutorials/data/documentation/<경로>.json` | 지원 버전은 JSON `metadata.platforms` → `(Apple 문서 표기 기준 iOS …)` |
| Material 3 | m3.material.io는 JavaScript로 그려진다. 크롬을 화면 없이 실행하면 대부분 읽힌다(`chrome --headless=new --virtual-time-budget=20000 --dump-dom <주소>`). 시간 초과로 끝내 안 열리는 쪽은 Material Components for Android 문서(예: `github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md`)를 인용한다. | m3 쪽은 `(YYYY년 M월 D일 확인)`. Android 문서는 그 파일의 마지막 커밋 날짜 → `(YYYY년 M월 D일 갱신)`, 해당 라이브러리 버전 |
| W3C WCAG 이해 문서 | 바로 읽힌다. | 페이지 아래 `Date: Updated …` → `(WCAG 2.2, 레벨, YYYY년 M월 D일 갱신)` |
| MDN | 바로 읽힌다. | 페이지 아래 `This page was last modified on …` → `(YYYY년 M월 D일 수정본)` |
| web.dev · Chrome for Developers | 바로 읽힌다. | 페이지 아래 `Last updated …`, 저자 전원 |
| Microsoft Learn | 바로 읽힌다. | 페이지에 보이는 `Last updated on …` → `(YYYY년 M월 D일 갱신)`. 페이지 코드에 숨은 `updated_at`, `ms.date`는 이 날짜와 다를 수 있다 |
| 국가법령정보센터 | `check_sources.py --law "개인정보 보호법 시행령"`이 지금 시행 중인 본문을 받고, 카드에 적을 주소(`lsInfoP.do?lsiSeq=<번호>&efYd=<시행일>`)를 보여 준다. 법이 "대통령령으로 정한다"고 하면 시행령도 받는다. | `(YYYY년 M월 D일 확인)` |
| 공정거래위원회 공지 | `check_sources.py`가 공지 주소(`ftc.go.kr/www/selectBbsNttView.do?…`)의 글과 첨부된 한글 파일(`.hwpx`)의 본문을 함께 받는다. 카드에는 공지 주소를 적는다. | `(YYYY년 M월 D일 확인)` |
| 논문(PMC, Springer 등) | PMC가 자동 읽기를 막으면 `check_sources.py`가 Europe PMC의 전문을 받는다. 다른 곳이 막으면 직접 Europe PMC에서 읽는다. `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:<DOI>&resultType=core&format=json`이 초록을, 공개 논문은 `https://www.ebi.ac.uk/europepmc/webservices/rest/<PMCID>/fullTextXML`이 전문을 준다. 거기에도 없으면 `https://api.openalex.org/works/doi:<DOI>`의 `locations`에서 저자 기관 저장소의 공개본을 찾아 받고 `--page`로 넘긴다. | 저자와 발행 연도 |
| 사라진 글 | `https://web.archive.org/web/2026/<옛 주소>`에서 무슨 말이었는지 읽고, 같은 말을 하는 살아 있는 글을 찾아 연결한다. 못 찾으면 `card-care.md`의 「원문이 없어졌다」를 따른다. | 새로 연결한 글의 날짜 |

- 주장은 그 문장을 실제로 담은 페이지에 붙인다. 같은 사이트의 다른 페이지(예: HIG Motion과 HIG Accessibility)에 있으면 그 페이지를 인용한다.
- 원문이 말하지 않은 조언은 그 문장 끝에 `(이 사전의 권장)`을 붙인다. 원문이 있는 문단 안에 섞인 한 구절도 마찬가지다. 여러 문장이면 `이 사전의 권장:`으로 시작하는 문단으로 모은다. 사실에는 이 표시를 쓰지 않고 원문을 찾거나 뺀다.
- 같은 URL은 모든 카드에서 같은 날짜를 쓴다. 빌드가 검사한다(`check_source_dates`).
- 주장을 뒷받침하는 원문 문장을 그 카드의 audit 항목(`data/audit/domain-*.json`) `notes`에 그대로 옮긴다.
- audit 파일이 없는 사전은 근거표(`.scratch/<작업>/evidence.csv`, 모양은 `card-care.md`의 「때가 된 카드 보기」)에 적는다.
- 날짜를 찾을 수 없을 때만 `(YYYY년 M월 D일 확인)`을 쓴다.

## 합치기 전에 다른 눈으로 견주기

낱말만 견주는 `check_sources.py`는 원문 문장이 주장을 받쳐 주는지 모른다. 그래서 카드를 쓰지 않은 사람이나 에이전트(새 스레드, 하위 작업)가 바뀐 카드를 견준다.

1. 검토자에게 바뀐 카드 이름, 근거표나 audit `notes`, 받아 둔 원문(`.scratch/card-sources/`)을 준다. 쓴 사람의 설명은 주지 않는다.
2. 검토자는 카드 글에서 시작한다. `정의`, `쉬운 설명`, `헷갈리는 말`, `함께 살필 상황`, `지시 비교`의 결과, `주의`, `맥락 예외`, `실무 기준`의 주장을 하나씩 세고, 주장마다 받쳐 주는 원문 문장을 찾는다. 근거표에 없는 주장도 센다. `(이 사전의 권장)`이 붙은 조언과 예문은 세지 않되, 표시 없는 조언은 **근거 없음**으로 적는다.
3. 주장마다 셋 중 하나로 적는다: **받쳐 줌**, **더 세게 말함**(원문의 조건이나 "~일 수 있다"가 빠짐), **근거 없음**. 결과는 `.scratch/<작업>/source-review.md`에 남긴다.
4. 뒤의 둘은 카드 글을 원문에 맞추거나 다른 원문을 찾거나 뺀다. 고친 주장은 검토자가 다시 본다.
5. PR에 검토자와 세 가지 개수를 적는다. 검토를 못 했으면 못 했다고 적는다.
