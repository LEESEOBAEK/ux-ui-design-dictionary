# 테스트 사전 4장 · 시험하기

1장에서 정한 기대 결과를 실제 조건에서 확인할 때 무엇을 남겨야 다른 사람이 같은 조건에서 다시 확인할 수 있는지 정리한다. 기록은 **계획한 조건**, **실제 환경과 데이터**, **수행한 조작**, **관찰 결과**로 나눈다. 계획한 조건을 만들지 못했거나 결과를 확인하지 못한 경우도 관찰 결과와 섞지 않고 따로 적는다. 통과·실패 판정은 5장 ‘판정·보고’에 둔다. [테스트 사전 1장 조사 노트](test-dictionary-criteria.md) · [ADR-0004](../adr/0004-situation-card-encyclopedia.md)

## 1차 출처에 문서화된 사례

### 연결 끊김 · Chrome Workbox Background Sync의 시험 절차

- **계획한 조건**　`BackgroundSyncPlugin`이 붙은 경로에서 네트워크가 끊긴 동안 요청을 보내 대기열에 쌓이게 한다. 1장 조사 노트의 연결 끊김 사례와 같은 모듈이다. [Chrome for Developers · Workbox Background Sync](https://developer.chrome.com/docs/workbox/modules/workbox-background-sync)
- **실제 환경과 조작**　문서의 ‘Testing Workbox Background Sync’ 절은 여섯 단계를 안내한다. 페이지를 열어 서비스 워커를 등록하고, 컴퓨터의 네트워크나 웹 서버를 끄고, 대기열에 들어가야 할 요청을 보낸다. 네트워크나 웹 서버를 다시 켠 뒤 DevTools의 Application > Service Workers에서 `workbox-background-sync:<대기열 이름>` 태그로 Sync 버튼을 눌러 `sync` 이벤트를 앞당겨 일으킨다. [Chrome for Developers · Workbox Background Sync](https://developer.chrome.com/docs/workbox/modules/workbox-background-sync)
- **관찰 결과**　요청이 대기열에 들어갔는지는 Application > IndexedDB > `workbox-background-sync` > `requests`에서 확인한다. Sync 뒤에는 실패했던 요청이 네트워크 요청으로 나가고, 재전송에 성공하면 IndexedDB의 대기열이 비어야 한다. [Chrome for Developers · Workbox Background Sync](https://developer.chrome.com/docs/workbox/modules/workbox-background-sync)
- **조건을 만들지 못하는 경우**　문서는 DevTools의 오프라인 체크박스를 쓰지 말라고 경고한다. 그 설정은 페이지의 요청에만 적용되고 서비스 워커 요청은 계속 나가기 때문이다. 이 수단으로 시험했다면 ‘연결 끊김’ 조건이 서비스 워커 요청에는 만들어지지 않았다는 사실을 기록에 남긴다. [Chrome for Developers · Workbox Background Sync](https://developer.chrome.com/docs/workbox/modules/workbox-background-sync)

### 연결 끊김 수단 · Playwright `browserContext.setOffline`

- **계획한 조건**　자동화 시험에서 브라우저 컨텍스트의 네트워크를 오프라인으로 바꾼다. [Playwright · BrowserContext.setOffline](https://playwright.dev/docs/api/class-browsercontext#browser-context-set-offline)
- **실제로 막히는 범위**　오프라인 에뮬레이션은 페이지 이동, `fetch()`, `XMLHttpRequest`, WebSocket처럼 브라우저의 일반 네트워크 경로를 지나는 요청에만 적용된다. 이미 연결된 `RTCPeerConnection`의 WebRTC 트래픽은 계속 오가며, 문서는 WebRTC 연결 끊김을 시험하려면 TURN 서버를 멈추거나 OS 방화벽을 쓰는 등 브라우저 밖에서 연결을 끊으라고 안내한다. 이 절은 서비스 워커 요청을 언급하지 않는다. [Playwright · BrowserContext.setOffline](https://playwright.dev/docs/api/class-browsercontext#browser-context-set-offline)
- **기록에 남길 것**　연결을 끊은 수단과 그 수단이 막는 범위. 시험 대상 요청이 그 범위 밖이면 계획한 조건이 만들어졌다고 기록할 수 없다.

### 연결 끊김 수단 · Chrome DevTools Network 패널의 Offline

- **조작**　Network 패널의 Disable cache 옆 Network throttling 메뉴에서 Offline을 고르면 완전히 오프라인인 상황을 흉내 낸다. 켜져 있는 동안 Network 탭 옆에 경고 아이콘이 표시된다. [Chrome for Developers · Network features reference](https://developer.chrome.com/docs/devtools/network/reference)
- **기록에 남길 것**　이 페이지는 Offline 설정이 서비스 워커 요청에 미치는 범위를 설명하지 않는다. 범위는 위 Workbox 문서의 경고에서 확인했으므로, 수단과 범위의 출처를 함께 적는다.

### 결함 보고에 넘길 정보 · Chromium 버그 보고 지침

- **원문 항목**　문제의 개요, 문제를 다시 일으키는 자세한 단계, 기대 동작, 도움이 되면 스크린샷을 적고, 단순화한 시험 사례를 만들 수 있으면 첨부하라고 안내한다. 최신 Chromium(또는 Chrome Canary) 빌드에서 확인하고, 다른 브라우저에서도 확인해 그 정보를 주라고 한다. [Chromium · Bug Life Cycle and Reporting Guidelines](https://www.chromium.org/for-testers/bug-reporting-guidelines/)
- **이 장에서 쓰는 범위**　실행 기록에서 실패가 관찰되면 시작 상태·조작 순서·사용한 빌드를 뽑아 재현 절차로 옮긴다. 보고 형식과 판정은 5장에서 다룬다. 이 지침은 실제 결과를 기대 동작과 별도 항목으로 나열하지 않고, 재현이 매번 되는지 적으라는 항목도 없다.

## 사전용 구성 예문

아래 기록 저장 화면과 시험 기록은 가상이다. 기대 결과는 해당 제품이 합의한 요구사항에서 가져온다.

### 대표 카드 · 연결을 끊었다 붙인 시험의 기록

> 테스트 환경에서 연결을 끊었다가 다시 붙였어. 무엇을 기록해야 다른 사람도 확인하지?

- **계획한 조건**　저장 요청이 전송된 뒤 응답을 받기 전에 연결이 끊기고, 1분 안에 연결이 돌아온다. 확인할 기대 결과는 1장 `기대 결과` 카드의 ③ 서버 반영과 `불변 조건`의 기록 한 건이다.
- **실제 환경과 데이터**　브라우저와 버전, OS, 앱 빌드, 서버 단계(스테이징), 시험 계정, 초안 내용. 연결은 OS의 네트워크를 꺼서 끊었다.
- **수행한 조작**　저장을 한 번 누르고 요청이 나간 것을 확인한 직후 네트워크를 끔. 40초 뒤 네트워크를 켜고 DevTools에서 Sync를 눌러 재전송을 일으킴.
- **관찰 결과**　재연결 전 IndexedDB 대기열에 요청 한 건, Sync 뒤 대기열이 비고 저장 요청이 한 번 나감, 서버 관리 화면에서 해당 초안의 기록 한 건.
- **확인하지 못한 것**　첫 요청이 끊기기 전에 서버에 반영됐는지는 서버 로그를 볼 권한이 없어 확인하지 못함.

### 조건을 재현하지 못한 기록

> 개발자 도구에서 오프라인을 켰는데 백그라운드 재전송 요청은 그대로 나갔어. 이 시험은 뭐라고 적어야 해?

- **계획한 조건**　서비스 워커의 재전송 요청까지 포함해 연결이 끊긴 상태.
- **실제로 만든 조건**　DevTools Network 패널의 Offline. 페이지 요청만 막혀 서비스 워커 요청은 계속 나갔다.
- **기록**　이 시험은 실행 불가로 적어 계획한 조건을 확인하지 않았음을 밝히고, OS 네트워크나 서버를 끄는 방법으로 다시 시험할 항목으로 남긴다. 관찰한 결과는 실제로 만든 조건의 결과로만 적는다. [Chrome for Developers · Workbox Background Sync](https://developer.chrome.com/docs/workbox/modules/workbox-background-sync)

## 함께 살필 상황과 용어의 경계

| 용어 | 이럴 때 쓴다 | 적용 범위 |
| --- | --- | --- |
| **실행 기록 (Test Log)** | 시험을 실행하며 조건·환경·조작·관찰을 순서대로 남길 때. | 판정 전의 사실 기록이다. 만들지 못한 조건과 확인하지 못한 결과도 적는다. |
| **검증 내역 (Validation) / 테스트 방법** | 변경을 리뷰어에게 넘기며 무엇을 실행해 무엇을 확인했는지 요약할 때. | PR 단위의 요약이다. 실행 기록에서 필요한 부분을 옮긴다. 두 카드는 `헷갈리는 말`로 서로 가리킨다. |
| **재현 절차 (Steps to Reproduce)** | 관찰한 실패를 다른 사람이 따라 일으키게 할 때. | 시작 상태와 행동 순서다. 실행 기록의 조작과 환경에서 뽑는다. |
| **환경 정보 (Environment)** | 결과에 영향을 준 브라우저·OS·빌드·서버 단계를 지정할 때. | 실행 기록의 ‘실제 환경’ 부분이다. |

Mozilla의 버그 작성 지침(firefox-source-docs)은 이동한 주소가 404를 반환해 읽지 못했으므로 인용하지 않았다. 표제어 `실행 기록 (Test Log)`은 이 사전에서 정한 이름이며, 시험 표준 용어집의 정의를 인용한 것은 아니다.
