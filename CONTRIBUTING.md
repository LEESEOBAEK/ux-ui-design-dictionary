# 기여 가이드 (Contributing Guide)

**UX/UI 및 디자인 실무 용어 사전**에 관심을 갖고 기여해 주셔서 감사합니다!
이 저장소는 Python 3 표준 라이브러리만으로 단일 오프라인 HTML 앱을 빌드·검증하는 Zero-Dependency 프로젝트입니다.

## 핵심 설계 계약 (반드시 유지)

모든 변경 사항은 아래 4가지 계약을 만족해야 합니다([ADR-0001](docs/adr/0001-zero-dependency-motion-and-lab-engine.md) 참고).

1. **Zero-Dependency**: 빌드된 HTML 앱(`docs/references/ux-ui-design-dictionary.html`) 내부에는 외부 CDN, 폰트, 스크립트, 이미지 요청이 **0건**이어야 합니다.
2. **번들 상한**: 단일 HTML 파일 크기는 **`<= 1.50 MiB`** (`1,572,864 bytes`) 이하여야 합니다.
3. **접근성 & 모션 규약**:
   - WCAG 2.2 AA 대비비와 시맨틱 컬러 토큰(`--surface`, `--on-surface`, `--primary`, `--on-primary` 등)을 사용합니다.
   - `transition: all` 및 `vh`/`dvh` 단위 사용을 금지합니다.
   - 3단계 `prefers-reduced-motion` 정책(Tier 1 안전망 / Tier 2 오버레이 페이드 / Tier 3 포커스·색상 피드백 유지)을 준수합니다.
4. **단일 진실 공급원(SSOT)**: 용어 정의는 `docs/references/ux-ui-design-dictionary.md`가 원본이며, 메타데이터와 1차 출처는 `data/audit/`에서 관리합니다.

## 로컬 빌드 · 검증 · 테스트

Python 3만 설치되어 있으면 추가 패키지 설치 없이 바로 실행할 수 있습니다.

```bash
# 1. 단일 오프라인 HTML 빌드
python scripts/build_dictionary_html.py

# 2. 전체 계약 검증 (외부 요청 0건, 번들 크기, 접근성, 모션, 랩 게이트)
python scripts/validate_dictionary_html.py --mode all

# 3. 단위 테스트 실행
python -m unittest discover -s tests -q
```

## 기여 절차

1. 저장소를 포크(Fork)하고 작업 브랜치를 생성합니다.
2. 변경 목적에 따라 아래 경로를 수정합니다.
   - **용어 추가·보정**: `docs/references/ux-ui-design-dictionary.md` 및 `data/audit/manifest.json`, 해당 `data/audit/domain-*.json`
   - **앱 UI / 랩 / 도식 개선**: `web/ux-ui-dictionary/template.html`, `styles/`, `js/`
   - **문서·스크린샷 자산**: `README.md`, `docs/assets/` (앱 HTML 내부와 분리 관리)
3. 위의 빌드·검증·테스트 3종 명령을 모두 실행해 통과를 확인합니다.
4. Pull Request 템플릿에 맞춰 PR을 제출해 주세요. `main`에 병합되면 GitHub Actions(`pages.yml`)가 자동으로 검증 및 GitHub Pages 배포를 수행합니다.
