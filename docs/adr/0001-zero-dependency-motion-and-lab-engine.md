# Zero-Dependency Motion & Interactive Lab Engine in a Single Offline HTML

Status: accepted

UX/UI 용어 사전 앱을 150/150 고유 카드 도식과 80개+ 인터랙티브 랩으로 고도화하면서, 외부 모션·물리·UI 라이브러리(GSAP, Motion, React 등)나 멀티 파일 번들을 도입하지 않고 단일 오프라인 `file://` HTML 안에 순수 CSS 호버 모션 프리뷰와 경량 `requestAnimationFrame` 기반 `UXDictLab` 엔진을 직접 구축하기로 결정했다.

## Considered Options

- **외부 애니메이션 라이브러리 또는 멀티 파일 번들 전환**: 복잡한 스프링 물리나 제스처 구현은 빨라지지만, 서버 없이 파일 하나만 열어 오프라인으로 즉시 공유·실행하는 단일 HTML 앱의 핵심 배포 특성과 외부 네트워크 의존 0건 계약을 깨뜨린다.
- **카드 목록 상시 루프 애니메이션**: 시각적 주목도는 높지만, 150개 카드 갤러리에서 동시 애니메이션이 스캔 피로(Calm UI 저해)와 스크롤 프레임 저하를 유발한다.

## Consequences

- 갤러리 카드의 모션 프리뷰는 `.term-card:hover` / `:focus-within`에 한정된 순수 CSS `@keyframes`로 구현해 60fps 스크롤과 `prefers-reduced-motion`을 보장한다.
- Inspector 내부의 인터랙티브 랩(스프링 물리, `1x`/`0.25x` 슬로모션, 타임라인, 뷰포트 드래그)은 공통 `UXDictLab` 툴킷과 Vanilla JS로 작성하며, 최종 단일 HTML 크기 상한을 6 MiB(6,291,456바이트) 이내로 관리한다. 처음 상한은 1.5 MiB였다. 두 사전을 합친 번들이 상한에 닿아 3 MiB로 올렸다. 압축 전송 크기(gzip 약 337KB, brotli 약 257KB, 1.56MB 시점)가 정적 배포(Cloudflare)에 무리가 없고, 상한의 목적은 숫자가 아니라 외부 요청 없이 파일 하나로 열리는 것이기 때문이다. 2026-12-29에 3 MiB에서 4 MiB로 다시 올렸다. 개발 사전 카드에 출처를 붙이면 장당 약 1KB가 늘어 남은 112장에 약 111KB가 필요한데 30KB만 남았기 때문이다. 그때 크기는 3.11MB, gzip 약 755KB였다. 2027-01-02에 4 MiB에서 6 MiB로 다시 올렸다. 카드 656장에 3.93MB(gzip 약 993KB)라 약 43장이면 찼다. 코드 줄여 쓰기, 겹치는 자료 빼기, 카드 자료 압축을 재 보니 내려받는 크기는 많아야 6% 줄었고, 카드를 1.5배로 늘린 파일(5.1MB)도 PC 크롬에서 첫 화면까지 36ms에서 42ms로 거의 같았다. 실제 휴대폰은 재지 않았다.
