## 변경 요약

<!-- 무엇을 왜 변경했는지 2~3줄로 요약해 주세요. -->

## 변경 유형

- [ ] 용어 원문 추가 / 1차 출처 보정 (`docs/references/ux-ui-design-dictionary.md`, `data/audit/`)
- [ ] 인터랙티브 랩 / 미니 UI 카드 추가·개선 (`web/ux-ui-dictionary/`)
- [ ] UX/UI · 접근성 · 반응형 개선
- [ ] 문서 / CI / 테스트 개선

## 필수 계약 체크리스트

- [ ] **Zero-Dependency 유지**: HTML 앱 내부에 외부 CDN·폰트·스크립트·이미지 요청이 없습니다.
- [ ] **번들 크기 제한**: 단일 HTML 번들 크기가 4 MiB(4,194,304바이트) 이하입니다.
- [ ] **모션 & 토큰 규약**: `transition: all` 및 `vh`/`dvh` 단위 미사용, 3단계 `prefers-reduced-motion` 및 시맨틱 컬러 토큰을 준수합니다.
- [ ] **로컬 검증 4종 통과(`python scripts/check.py`로 한 번에)**:
  - `python scripts/build_dictionary_html.py`
  - `python scripts/validate_dictionary_html.py --mode all`
  - `python scripts/check_classification.py`
  - `python -m unittest discover -s tests -q`
