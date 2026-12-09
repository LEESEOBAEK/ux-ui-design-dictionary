# 테스트 사전 5장 · 판정·보고

시험을 실행한 뒤 관찰한 결과로 통과·실패·판정 보류를 가르고, 다른 사람이 같은 조건을 다시 확인할 수 있게 보고하는 방법을 정한다. 판정은 세 질문으로 나눈다. **적용 조건**이 실제로 충족됐는가, 관찰한 결과가 **기대 결과**와 일치하는가, **아직 확인하지 못한 것**이 무엇인가. 보고에는 재현 조건, 기대와 실제 결과, 확인 가능한 근거, 사용자 영향을 따로 적는다. [테스트 사전 논의 기록](../../.scratch/test-dictionary/decisions.md) · [ADR-0004](../adr/0004-situation-card-encyclopedia.md) · [1장 조사 노트](test-dictionary-criteria.md)

## 1차 출처에 문서화된 사례

### 판정 값 · ETSI TTCN-3의 다섯 판정

- **적용 조건**　TTCN-3로 작성한 시험이 실행된다. 각 시험 구성요소는 자신의 판정을 갖고, 시험 사례의 최종 판정은 시험 시스템이 구성요소가 끝날 때마다 갱신한다. [ETSI ES 201 873-1 V4.16.1 §24.1](https://www.etsi.org/deliver/etsi_es/201800_201899/20187301/04.16.01_60/es_20187301v041601p.pdf)
- **기대 결과**　판정 값은 pass, fail, inconc, none, error 다섯 가지이며 inconc는 판정 보류(inconclusive)를 뜻한다. 구성요소가 만들어질 때 판정은 none이다. error는 실행 중 오류가 났음을 나타내려고 시험 시스템만 매기는 값으로, `setverdict`로 지정할 수 없고 다른 판정 값이 이를 덮어쓰지 못한다. 판정을 바꿀 때 이유를 함께 넘기면 그 이유가 판정과 함께 기록된다. [ETSI ES 201 873-1 V4.16.1 §24.1–24.2](https://www.etsi.org/deliver/etsi_es/201800_201899/20187301/04.16.01_60/es_20187301v041601p.pdf)
- **판단 근거**　표준은 시험 대상의 실패(fail)와 결과를 정하지 못한 경우(inconc), 시험 실행 자체의 오류(error)를 다른 값으로 둔다. 어떤 관찰을 inconc로 볼지는 시험 작성자가 정한다. 표준의 예제에서도 타이머 시간 초과를 §20.2 예제는 inconc로, §21.3.8 예제는 fail로 처리하므로, 응답 없음을 어느 판정으로 볼지는 제품의 시험 기준에서 정한다. [ETSI ES 201 873-1 V4.16.1 §20.2 · §21.3.8 예제](https://www.etsi.org/deliver/etsi_es/201800_201899/20187301/04.16.01_60/es_20187301v041601p.pdf)

### 실행 불가와 실패 · pytest의 ERROR와 FAILED

- **적용 조건**　pytest에서 시험 함수가 쓰는 픽스처가 준비 단계에서 예외를 낸다. [pytest · Managing pytest's output](https://docs.pytest.org/en/stable/how-to/output.html)
- **기대 결과**　보고서는 이를 `ERROR at setup of test_error`라는 별도 구역과 `ERROR` 요약 줄로 표시하고, 시험 본문의 단언이 실패한 경우는 `FAILURES` 구역과 `FAILED` 요약 줄로 표시한다. `-r` 옵션의 기본값 `fE`도 실패(f)와 오류(E)를 따로 나열한다. [pytest · Managing pytest's output](https://docs.pytest.org/en/stable/how-to/output.html)
- **판단 근거**　문서 예시에서 오류는 준비 단계에서 생겨 시험 본문이 실행되지 않았다. 건너뛴 시험(skip)과 실패가 예상된 시험(xfail)도 따로 집계한다. [pytest · How to use skip and xfail](https://docs.pytest.org/en/stable/how-to/skipping.html)

### 실행하지 않은 시험 · TAP 14의 SKIP과 Bail out!

- **적용 조건**　Test Anything Protocol 14를 출력하는 시험 프로그램이 일부 시험을 실행하지 않거나, 이후 시험이 무의미하다고 판단해 중단한다. [TAP 14 Specification](https://testanything.org/tap-version-14-specification.html)
- **기대 결과**　`SKIP` 지시자는 시험을 실행하지 않았거나 결과를 잠시 무시함을 뜻하고, 하니스는 실패한 SKIP 시험을 실패로 취급하면 안 된다. `Bail out!` 뒤의 메시지는 시험을 멈춰야 하는 이유로 표시된다. [TAP 14 Specification](https://testanything.org/tap-version-14-specification.html)
- **판단 근거**　SKIP은 결과를 관찰하지 않았다는 표시이며 통과 근거가 아니다. 사전 카드는 이를 ‘확인하지 못한 항목’으로 따로 적는 근거로 쓴다.

### 결함 보고의 내용 · ISTQB CTFL v4.0.1 §5.5

- **적용 조건**　동적 시험 중에 이상(anomaly)을 발견해 결함 보고를 쓴다. [ISTQB CTFL Syllabus v4.0.1 §5.5, p.56–57](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=56)
- **기대 결과**　보고에는 고유 식별자, 이상을 요약한 제목, 관찰 날짜와 작성자, 시험 대상과 시험 환경, 결함의 맥락(실행 중이던 시험 사례, 시험 데이터 등), 재현과 해결에 필요한 실패 설명(발견한 시험 단계, 관련 시험 로그·데이터베이스 덤프·화면 캡처·녹화), 기대 결과와 실제 결과, 심각도(이해관계자나 요구사항에 미치는 영향 정도), 수정 우선순위, 상태, 참조가 들어간다. [ISTQB CTFL Syllabus v4.0.1 §5.5, p.56–57](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=56)
- **판단 근거**　실라버스는 보고된 이상이 실제 결함이 아니라 거짓 양성이나 변경 요청으로 밝혀질 수 있으며 이는 보고를 처리하는 과정에서 가린다고 적는다. 보고 단계에서는 관찰한 이상을 적고, 결함 여부와 원인은 처리 과정에서 확정한다. 심각도와 우선순위는 별도 항목이다. [ISTQB CTFL Syllabus v4.0.1 §5.5, p.56](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=56)

### 영향과 우선순위 · Mozilla BMO의 버그 필드

- **적용 조건**　Mozilla Bugzilla에 등록된 버그를 분류한다. [Mozilla Wiki · BMO/UserGuide/BugFields](https://wiki.mozilla.org/BMO/UserGuide/BugFields)
- **기대 결과**　심각도는 버그의 영향을 나타내며 S1(데이터 손실 등 치명적)부터 S4(사용자 영향이 적거나 없음)까지 둔다. 우선순위는 다른 버그와 비교한 수정의 중요도와 순서를 나타낸다. 심각도는 우선순위를 정하는 입력으로 쓰이며 버그를 처음 등록하는 사람이 정하지 않는다. [Mozilla Wiki · BMO/UserGuide/BugFields](https://wiki.mozilla.org/BMO/UserGuide/BugFields) · [Firefox Source Docs · Priority Definitions](https://source.firefox.dev/docs/bug-mgmt/guides/priority.html)
- **판단 근거**　보고하는 사람은 사용자 영향을 관찰한 사실로 적고, 처리 순서는 분류 과정에서 정한다. 사전 카드는 ‘사용자 영향’과 ‘처리 우선순위’를 다른 항목으로 적게 한다.

### 보고 범위 · WebKit과 Chromium의 버그 보고 지침

- **적용 조건**　WebKit 또는 Chromium 프로젝트에 버그를 보고한다. [WebKit · Bug Report Guidelines](https://webkit.org/bug-report-guidelines/) · [Chromium · Bug Reporting Guidelines](https://www.chromium.org/for-testers/bug-reporting-guidelines/)
- **기대 결과**　WebKit 지침은 한 보고에 버그를 하나만 담고, 문제 페이지에 이르는 정확한 이동 경로와 빌드 버전, 축소한 시험 사례나 화면 캡처를 첨부하게 한다. 원인이 확실하지 않으면 분류를 정하지 말고 `New Bugs`에 등록하게 한다. Chromium 지침은 문제 요약, 재현 단계, 기대 동작, 최신 빌드에서 확인했는지를 적게 한다. [WebKit · Bug Report Guidelines](https://webkit.org/bug-report-guidelines/) · [Chromium · Bug Reporting Guidelines](https://www.chromium.org/for-testers/bug-reporting-guidelines/)
- **판단 근거**　두 지침 모두 관찰한 재현 조건을 요구하고, 원인 판단은 보고자에게 요구하지 않는다. 다만 ‘관찰한 것만 적으라’는 문장은 두 문서에 명시돼 있지 않으므로, 관찰과 추정을 나누는 규칙은 사전용 구성 예문으로 표시한다.

## 사전용 구성 예문

아래 예문의 기록 저장 화면과 시험 환경은 가상이다. 실제 판정은 해당 제품이 합의한 기대 결과와 시험 기준을 근거로 삼는다.

### 판정 보류 · 대표 카드

> 서버 응답을 못 받았고 화면에도 기록이 안 보여. 실패로 적어도 될까?

- **적용 조건**　테스트 환경에서 저장 요청을 보낸 직후 연결을 끊었고, 네트워크 기록으로 요청이 서버에 전송됐음을 확인했다.
- **기대 결과**　1장 `불변 조건` 기준에 따라 저장 성공이 확정되면 그 작업의 기록은 한 건이다.
- **판정**　화면에 기록이 보이지 않는 것은 화면 상태의 관찰이며 서버 기록의 관찰이 아니다. 제품의 시험 기준이 조회하지 못한 서버 기록을 판정 보류로 두기로 정했다면 판정 보류로 적고, 확인하지 못한 항목으로 ‘서버의 해당 작업 기록 건수’를 남긴다. 조회해 0건이고 제품이 실패 안내를 약속했다면 안내 표시 여부로 다시 판정한다. [ETSI ES 201 873-1 V4.16.1 §24.1](https://www.etsi.org/deliver/etsi_es/201800_201899/20187301/04.16.01_60/es_20187301v041601p.pdf) · [1장 조사 노트](test-dictionary-criteria.md)

### 실행 불가 · 조건을 만들지 못한 경우

> 연결을 끊으려 했는데 시험 도구가 멈춰서 요청이 나가기 전에 끝났어.

- **판정**　적용 조건이 충족되지 않았으므로 결과 판정 대상이 아니다. 실행 불가와 그 이유(도구 오류)를 적고, 같은 조건을 다시 만들 계획을 남긴다. 통과나 판정 보류로 적지 않는다. [pytest · Managing pytest's output](https://docs.pytest.org/en/stable/how-to/output.html) · [TAP 14 Specification](https://testanything.org/tap-version-14-specification.html)

### 실패 보고 · 관찰과 추정 구분

> 저장 버튼을 두 번 눌렀더니 성공 표시 뒤 같은 기록이 두 건 생겼어. 어떻게 보고하지?

- **재현 조건**　테스트 계정, 빈 초안, 저장 버튼을 300ms 간격으로 두 번 누름.
- **기대 결과와 실제 결과**　기대: 저장 성공 확정 뒤 그 작업의 기록 한 건. 실제: 같은 내용의 기록 두 건, 서로 다른 ID.
- **확인 가능한 근거**　서버 기록 조회 결과, 네트워크 기록에 남은 저장 요청 두 건.
- **추정 원인 (확인 전)**　두 요청이 같은 요청 식별자를 쓰지 않은 것으로 보인다.
- **사용자 영향**　빠르게 두 번 누른 사용자는 목록에 같은 기록이 두 번 보이고 하나를 직접 지워야 한다. 처리 우선순위는 분류 과정에서 정한다. [ISTQB CTFL Syllabus v4.0.1 §5.5](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=56) · [Mozilla Wiki · BMO/UserGuide/BugFields](https://wiki.mozilla.org/BMO/UserGuide/BugFields)

## 함께 살필 상황과 용어의 경계

| 용어 | 이럴 때 쓴다 | 적용 범위 |
| --- | --- | --- |
| **판정 보류 (Inconclusive)** | 조건은 만들었지만 기대 결과와 비교할 결과를 관찰하지 못했을 때. | 통과도 실패도 아니며, 확인하지 못한 항목과 다음 확인을 함께 적는다. |
| **재현 안 됨 (Cannot Reproduce)** | 보고된 결함을 같은 절차로 다시 해도 그 문제가 나타나지 않을 때. | 계획한 시험 조건을 만들지 못한 실행 불가, 결과를 관찰하지 못한 판정 보류와 다르다. 두 카드가 `헷갈리는 말`로 서로를 가리킨다. |
| **패스/페일 기준·체크 (Pass/Fail)** | 관찰 결과를 통과와 실패로 가르는 규칙을 정할 때. | 관찰이 없으면 이 규칙만으로 판정할 수 없다. |
| **검증 내역 (Validation)** | 실행한 조작과 관찰 결과를 남길 때. | 확인하지 못한 항목도 기록에 포함한다. |
| **영향 범위 (Impact)** | 결함이 사용자와 기능에 미치는 규모를 적을 때. | 처리 우선순위와 다른 항목이다. |

## 확인하지 못한 출처

- Mozilla의 [버그 작성 지침](https://firefox-source-docs.mozilla.org/bug-mgmt/guides/bug-writing.html)은 이동한 주소가 404를 반환해 읽지 못했으므로 인용하지 않았다.
- ISO/IEC/IEEE 29119-3의 사고 보고(incident report) 양식은 유료 표준이라 원문을 확인하지 못했다. ISTQB 실라버스가 이 표준을 참조한다는 사실만 적는다.
