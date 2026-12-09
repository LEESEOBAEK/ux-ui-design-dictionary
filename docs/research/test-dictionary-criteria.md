# 테스트 사전 1장 · 지킬 기준

정상 저장이 되는 것을 확인한 뒤, 다시 보내거나 두 번 누르거나 연결이 끊겨도 어떤 동작이 지켜져야 하는지 정한다. **적용 조건**에는 기준이 적용되는 상황을, **기대 결과**에는 그 상황에서 지켜야 할 동작이나 상태를, **판단 근거**에는 그 결과를 기대하는 이유와 확인할 계약을 적는다. 상황을 만드는 법과 결과를 관찰하는 절차는 뒤의 ‘시험 설계’와 ‘시험하기’에 둔다. [테스트 사전 논의 기록](../../.scratch/test-dictionary/decisions.md) · [ADR-0004](../adr/0004-situation-card-encyclopedia.md)

## 1차 출처에 문서화된 사례

### 저장 재시도 · RFC 9110의 PUT 응답 유실

- **적용 조건**　클라이언트가 PUT을 보낸 뒤 응답을 받기 전에 연결이 닫힌다. [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)
- **기대 결과**　새 연결에서 같은 PUT을 다시 보내면 첫 요청이 이미 반영됐더라도 서버에서 요청이 의도한 효과는 한 번 보냈을 때와 같다. 응답은 달라질 수 있다. [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)
- **판단 근거**　표준은 PUT을 멱등 메서드로 정의한다. 비멱등 메서드는 실제 요청 의미가 멱등하다고 알 수 있거나 원래 요청이 적용되지 않았음을 감지할 수 있는 경우에만 자동 재시도를 고려한다. 응답 유실만으로는 적용 여부를 확정할 수 없다. [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)

### 저장 재시도 · Stripe API v1의 고객 생성

- **적용 조건**　멱등 키를 넣어 고객 생성 요청을 보냈지만 연결 오류로 결과를 받지 못했다. Stripe가 키를 보관하고 있는 동안 같은 키와 같은 매개변수로 재시도한다. 고객 생성은 API 문서의 예시이며, 연결 오류와 재시도 조건은 오류 처리 가이드에서 가져왔다. [Stripe API · Idempotent requests](https://docs.stripe.com/api/idempotent_requests) · [Stripe · Network errors](https://docs.stripe.com/error-low-level#network-errors)
- **기대 결과**　첫 실행 결과가 기록됐으면 Stripe는 저장한 상태 코드와 본문을 반환한다. 첫 고객 생성이 성공했다면 두 번째 고객을 생성하지 않으며, 기록된 응답이 HTTP 500이면 그 응답도 반복된다. [Stripe API · Idempotent requests](https://docs.stripe.com/api/idempotent_requests)
- **판단 근거**　Stripe API v1은 엔드포인트 실행이 시작된 요청의 결과를 기록한다. 매개변수 검증 실패나 동시 실행 충돌로 실행이 시작되지 않은 요청은 결과가 기록되지 않는다. 보관 중인 키에 다른 매개변수를 보내면 오류가 나고, 키는 생성 후 최소 24시간이 지난 뒤 제거될 수 있으며, 제거된 키를 다시 쓰면 새 요청으로 처리된다. 이 응답 처리 규칙은 API v1의 계약이다. [Stripe API · Idempotent requests](https://docs.stripe.com/api/idempotent_requests)

### 중복 요청 · Google AIP-155의 CreateBookRequest

- **적용 조건**　AIP-155를 따르는 API에서 책 생성이 성공한 뒤 같은 논리적 생성 요청이 같은 `request_id`로 다시 들어온다. 해당 API가 그 ID를 인정하는 기간 안이다. [Google AIP-155 · Guidance](https://google.aip.dev/155#guidance)
- **기대 결과**　생성 효과가 한 번만 적용된다. 서버는 이전 성공 응답을 반환하는 것이 원칙이며, 그사이 책이 수정되어 예전 응답을 재현하기 어렵다면 현재 리소스 상태를 반환할 수 있다. [Google AIP-155 · Stale success responses](https://google.aip.dev/155#stale-success-responses)
- **판단 근거**　AIP-155는 요청 ID를 제공한 경우 멱등성을 보장하도록 하고, 인정 기간은 API가 정할 수 있게 한다. 예시의 `request_id`는 시도마다 새로 발급하는 값이 아니라 같은 논리적 요청의 여러 전송에 재사용하는 값이다. `book_id`는 생성할 책의 식별자로 별도 필드다. [Google AIP-155 · Guidance](https://google.aip.dev/155#guidance)

### 연결 끊김 · Chrome Workbox의 POST 재전송 대기열

- **적용 조건**　`BackgroundSyncPlugin`을 붙인 POST 경로에서 오프라인 등으로 네트워크 요청이 예외를 일으킨다. [Chrome for Developers · Basic Usage](https://developer.chrome.com/docs/workbox/modules/workbox-background-sync#basic_usage)
- **기대 결과**　실패한 요청이 IndexedDB 대기열에 들어간다. 보관 기간 안에 브라우저가 연결이 돌아왔다고 판단해 `sync` 이벤트를 전달하면 재전송을 시도한다. Background Sync를 지원하지 않는 브라우저에서는 서비스 워커가 시작될 때 재전송을 시도한다. [Chrome for Developers · Workbox Background Sync](https://developer.chrome.com/docs/workbox/modules/workbox-background-sync)
- **판단 근거**　Workbox의 기본 플러그인은 요청 예외를 대기열에 넣으며 HTTP 4xx·5xx 응답까지 재시도하려면 별도 처리가 필요하다. `maxRetentionTime`은 대기열의 요청 보관 시간이다. 전송 대기열, 작성 중인 입력값을 화면에 유지하는 동작, 새로고침이나 탭 닫기 후 초안을 복원하는 동작은 각각 제품 요구사항에서 확인한다. [Chrome for Developers · Workbox Background Sync](https://developer.chrome.com/docs/workbox/modules/workbox-background-sync) · [테스트 사전 논의 기록](../../.scratch/test-dictionary/decisions.md)

### 저장 상태 안내 · GOV.UK의 서비스 오류 화면

- **적용 조건**　사용자가 양식을 작성하는 도중 예기치 않은 서비스 내부 오류가 발생한다. [GOV.UK Design System · 서비스 오류 페이지](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/)
- **기대 결과**　오류 화면에서 입력한 응답이 어떻게 처리됐는지 안내한다. 가이드의 화면 예시는 응답을 보존했다는 안내와, 저장하지 못해 처음부터 다시 시작해야 한다는 안내를 각각 보여 준다. [GOV.UK Design System · 서비스 오류 페이지](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/)
- **판단 근거**　안내가 실제 보존 상태와 일치하는지 확인한다. 가이드의 일반 권고는 사용자가 복구 후 이어서 진행할 수 있도록 적절한 기간 입력을 보존하는 것이다. 화면 예시의 30일은 그 사례에 쓰인 값이며, 이 가이드는 서비스 내부 오류 화면을 다룬다. 연결이 끊긴 상태의 입력 보존과 동기화 조건은 제품 요구사항에서 따로 확인한다. [GOV.UK Design System · How it works](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/#how-it-works)

### 초안 복원 · MDN의 Web Storage 수명

- **적용 조건**　브라우저에서 작성 중인 값을 `sessionStorage` 또는 `localStorage`에 보관한 페이지를 새로고침하거나, 탭·창을 닫았다가 다시 연다. [MDN · Window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage) · [MDN · Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- **기대 결과**　`sessionStorage`의 값은 새로고침이나 세션 복원 뒤에도 남고 해당 탭에서만 읽을 수 있으며, 탭이나 창을 닫아 세션이 끝나면 지워진다. `localStorage`의 값은 만료 시간이 없어 브라우저 세션이 바뀌어도 남는다. 다만 비공개 브라우징에서 연 문서의 `localStorage`는 마지막 비공개 탭을 닫을 때 지워진다. [MDN · Window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage) · [MDN · Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- **판단 근거**　저장소마다 수명이 달라 새로고침 뒤 복원과 탭을 닫은 뒤 복원은 같은 기대가 아니다. 어떤 수명을 약속할지는 제품 요구사항에서 정하고, 두 경우를 따로 확인한다. MDN 문서는 브라우저 저장소 동작을 설명할 뿐 제품이 초안을 복원해야 한다는 근거는 아니다. [MDN · Window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage) · [테스트 사전 논의 기록](../../.scratch/test-dictionary/decisions.md)

## 사전용 구성 예문

아래 예문의 기록 저장 화면은 가상이다. 화면의 동작을 판정할 때는 해당 제품이 합의한 요구사항과 API 계약을 근거로 삼는다.

### 저장 재시도

> 저장을 눌렀는데 응답을 받기 전에 연결이 끊겼어. 연결이 돌아와 같은 저장을 다시 보내면 기록은 한 건만 있어야 해.

- **적용 조건**　최초 반영 여부가 불확실한 한 건의 생성 작업을 정해진 재시도 기간 안에 같은 요청 식별자와 같은 저장 내용으로 재시도한다.
- **기대 결과**　작업이 성공한 뒤 저장된 기록은 그 작업에 대해 정확히 한 건이다. 먼저 반영됐던 경우 재전송으로 추가 기록이 생기지 않는다.
- **판단 근거**　제품의 저장 성공 조건과 API의 동일 요청 식별·중복 처리 계약을 확인한다. 결과를 받지 못했다는 사실은 저장이 적용되지 않았다는 근거로 쓸 수 없다. [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) · [Google AIP-155](https://google.aip.dev/155)

### 중복 요청 · 불변 조건 대표 카드

> 저장 버튼을 두 번 눌렀어. 저장이 끝났을 때 같은 기록이 두 개 생기면 안 돼.

- **적용 조건**　같은 초안에 대한 하나의 저장 작업이 진행되는 동안 저장 버튼을 연달아 두 번 누른다.
- **기대 결과**　저장 성공이 확정되면 해당 작업으로 저장된 기록은 한 건이다. 처리 중 상태까지 지킬 기준으로 정하는 제품에서는 ‘한 저장 작업이 만든 기록은 어느 상태에서든 최대 한 건이다’로 범위를 명시할 수 있다. [테스트 사전 논의 기록](../../.scratch/test-dictionary/decisions.md) · [Leslie Lamport · PlusCal Tutorial, Invariants](https://lamport.azurewebsites.net/tla/tutorial/session6.html)
- **판단 근거**　연속 두 번의 클릭을 한 저장 작업으로 취급한다는 제품 합의와 해당 작업의 저장 기록을 사용한다. 같은 내용의 별개 기록을 의도적으로 만드는 동작은 별도 요구사항에 따른다. 실제로 요청이 두 번 전송됐다면 멱등성 카드에서 두 요청이 같은 식별자를 공유하는지와 서버가 보장하는 효과를 확인한다. [테스트 사전 논의 기록](../../.scratch/test-dictionary/decisions.md) · [Google AIP-155](https://google.aip.dev/155)

### 연결 끊김 · 저장 실패 뒤 입력 보존

> 연결이 끊겨 저장 실패가 떴어. 같은 화면에서 다시 시도할 수 있게 내가 쓴 내용이 남아 있어야 해.

- **적용 조건**　연결 끊김으로 저장 실패가 표시됐고 사용자가 같은 입력 화면에 머문다.
- **기대 결과**　실패 표시 직후 입력란의 값이 저장을 누르기 직전과 같다.
- **판단 근거**　합의된 제품 요구사항에 실패 후 입력 보존이 명시되어 있는지 확인한다. 이 예문은 같은 화면에 머무는 범위다. 새로고침·탭 종료 뒤 초안 복원, 보관 기간, 자동 재전송, 서버 저장 성공 표시는 제품이 각각 약속한 조건에 따라 판단한다. [테스트 사전 논의 기록](../../.scratch/test-dictionary/decisions.md) · [Chrome for Developers · Workbox Background Sync](https://developer.chrome.com/docs/workbox/modules/workbox-background-sync)

### 새로고침·탭 종료 · 초안 복원

> 저장에 실패한 뒤 새로고침했더니 쓰던 내용이 사라졌어. 원래 남아 있어야 하는 거야?

- **적용 조건**　저장 실패 뒤 사용자가 페이지를 새로고침하거나 탭을 닫았다가 같은 기록 작성 화면을 다시 연다.
- **기대 결과**　제품이 해당 경우의 초안 복원을 약속했다면 작성하던 내용이 입력란에 다시 표시된다. 새로고침과 탭 종료 가운데 약속한 경우만 기대하며, 약속이 없으면 확인 범위 밖으로 적는다.
- **판단 근거**　제품 요구사항에 명시된 복원 범위와 보관 기간을 확인한다. 브라우저 저장소의 수명은 저장소마다 다르므로 두 경우를 하나로 묶어 판정하지 않는다. [MDN · Window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage) · [MDN · Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

### 연결 복구 · 서버 반영

> 오프라인에서 실패한 저장이 연결이 돌아오면 서버에 저절로 올라가야 해?

- **적용 조건**　연결 끊김으로 저장 요청이 실패했고, 그 뒤 연결이 돌아온다.
- **기대 결과**　제품이 자동 재전송을 약속했다면 보관 기간 안에 저장이 서버에 반영되고, 반영된 기록은 그 작업에 대해 한 건이다. 약속이 없다면 자동 반영은 확인 범위 밖으로 적고, 실패 안내가 다시 저장해야 한다고 알리는지 확인한다.
- **판단 근거**　재전송 대기열을 쓰는지, 어떤 실패를 재시도하는지, 보관 기간이 얼마인지는 제품 요구사항과 구현 계약에서 확인한다. 재전송이 기록을 늘리지 않는지는 불변 조건과 멱등성 기준으로 판단한다. [Chrome for Developers · Workbox Background Sync](https://developer.chrome.com/docs/workbox/modules/workbox-background-sync) · [Google AIP-155](https://google.aip.dev/155)

## 함께 살필 상황과 용어의 경계

| 용어 | 이럴 때 쓴다 | 적용 범위 |
| --- | --- | --- |
| **불변 조건 (Invariant)** | 재시도나 중복 조작을 거쳐도 모든 해당 상태에서 지켜야 할 제약을 말할 때. 예를 들어 한 저장 작업이 만든 기록 수는 최대 한 건이다. | 엄밀하게는 모델에서 도달 가능한 모든 상태에서 참인 조건이다. 완료 시점의 조건은 ‘저장이 성공한 상태라면 기록이 한 건이다’처럼 적용 상태를 문장에 넣을 수 있다. ‘언젠가 저장된다’는 진행에 관한 별도 속성이다. [Leslie Lamport · PlusCal Tutorial, Invariants](https://lamport.azurewebsites.net/tla/tutorial/session6.html) · [Liveness](https://lamport.azurewebsites.net/tla/tutorial/session9.html) |
| **인수 조건 (Acceptance Criteria)** | 사용자가 필요로 하는 결과를 어느 조건에서 충족해야 기능을 받아들일지 합의할 때. 예를 들어 연결이 끊겨 저장에 실패해도 같은 화면에서 작성 내용으로 다시 시도할 수 있어야 한다. | 사용자 스토리의 결과를 확인하는 기준이다. 제품에 적용할 조건과 근거는 해당 스토리나 요구사항에서 확인하고, 구체적인 판정은 테스트 항목에서 정한다. [GOV.UK Service Manual · Acceptance criteria](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories#acceptance-criteria) |
| **패스/페일 기준·체크 (Pass/Fail)** | 특정 시험의 관찰 결과를 보고 통과와 실패를 가를 때. 예를 들어 성공으로 확정된 저장 작업에서 연결된 기록이 한 건이면 통과, 0건이나 2건 이상이면 실패다. | 정해진 적용 조건에서 실제 결과와 기대 결과를 비교하는 판정 규칙이다. 자료를 관찰하지 못했다면 이 규칙만으로 통과를 확정할 수 없다. 한 시험의 통과가 확인해 주는 범위는 그 시험이 다룬 조건이다. [ISTQB CTAL-TA v4.0, §1.2.2](https://istqb.org/?download_id=5745&sdm_process_download=1#page=15) · [§1.3.2](https://istqb.org/?download_id=5745&sdm_process_download=1#page=18) |
| **멱등성 (Idempotency)** | 같은 요청을 여러 번 적용했을 때 서버에 의도한 효과가 한 번 적용했을 때와 같은지 말할 때. 예를 들어 같은 생성 작업을 동일한 요청 ID와 내용으로 다시 보내도 기록을 더 생성하지 않는다. | API의 동일 요청 판별 기준과 키 유효 기간을 따른다. 같은 응답을 반환할지는 별도 계약이며, 멱등성만으로 저장 성공이나 입력란 보존까지 보장되지는 않는다. [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) · [Google AIP-155](https://google.aip.dev/155) |

대표 카드에서 ‘함께 살필 상황’은 **인수 조건**으로 중복 방지 약속을 확인하고, **패스/페일 기준·체크**로 해당 시험의 관찰 결과를 판정하고, **멱등성**으로 요청이 반복될 때 서버의 효과를 살피도록 연결한다. [테스트 사전 논의 기록](../../.scratch/test-dictionary/decisions.md) · [ADR-0004](../adr/0004-situation-card-encyclopedia.md)
