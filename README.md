# UX/UI 및 디자인 실무 용어 사전 (Interactive Reference)

> **Zero-dependency, single-file offline HTML interactive reference for 150 UX/UI & product design terms.**  
> Includes 12 chapters, a 6-stage development workflow HUD, 55 live HTML/CSS mini UI cards, 96 interactive parameter labs, and a prompt builder—built with pure HTML, CSS, and Vanilla JS.

실무 UX/UI·프로덕트 디자인 용어 150개를 단순 텍스트 정의에 그치지 않고, **직접 만져보는 미니 UI 카드와 실시간 시뮬레이터 랩**으로 익힐 수 있는 단일 오프라인 HTML 레퍼런스 앱입니다.

- **라이브 데모**: [https://leeseobaek.github.io/ux-ui-design-dictionary/](https://leeseobaek.github.io/ux-ui-design-dictionary/)
- **오프라인 단일 HTML 다운로드**: [ux-ui-design-dictionary.html](https://leeseobaek.github.io/ux-ui-design-dictionary/ux-ui-design-dictionary.html) (우클릭 → 다른 이름으로 저장 후 브라우저에서 `file://`로 즉시 실행)

---

## 주요 특징

- **150개 실무 용어 · 12개 챕터 · 205개 1차 출처**: Apple HIG, Material Design 3, W3C WCAG/WAI-ARIA, NN/g, MDN, web.dev 등 1차 표준 문서를 기준으로 검수·교정된 용어 체계
- **6단계 개발 프로세스 HUD**: 문제 정의 → 흐름 설계 → 뼈대·4대 상태 → 디자인 토큰 → 스펙 확정 → 수직 슬라이스 구현 단계별 핵심 용어 필터링
- **55개 인터랙티브 HTML/CSS 미니 UI 카드 + 95개 SVG 도해 (150/150 고유 카드 도식)**: 갤러리 카드 상단에서 토글·탭·토스트·스켈레톤·상태 전이를 바로 체험
- **96개 인터랙티브 랩 (`UXDictLab`)**: Inspector 내부에서 슬라이더·드래그·토글·`1x`/`0.25x` 슬로모션으로 스프링 물리, 이징, 타이포 스케일, 대비비, 레이아웃 규칙을 조작하고 실시간 CSS/스펙 수치를 복사
- **다중 탐색 뷰 & 넓게 보기 데모 스테이지**: 2열 갤러리 / 집중 1열 / 표(Table) 뷰 전환, `⌘K`/`Ctrl+K` 커맨드 팔레트, Inspector 넓게 보기 데모 스테이지 지원
- **프롬프트 빌더**: 선택한 용어와 랩 스펙 수치를 조합해 디자인 리뷰·구현 요청용 프롬프트를 원클릭 복사
- **Zero-Dependency & 3단계 `prefers-reduced-motion`**: 외부 CDN·폰트·라이브러리 요청 0건, 단일 HTML 번들 `<= 1.50 MiB`, 전정 유발 모션 제거(Tier 1)·페이드 완화(Tier 2)·포커스/상태 피드백 유지(Tier 3)의 접근성 모션 정책 준수

---

## 로컬 빌드 · 검증 · 테스트

Python 3 표준 라이브러리만 사용하므로 `pip install`이나 Node.js 번들러가 필요하지 않습니다.

```bash
# 1. 단일 오프라인 HTML 빌드 (docs/references/ux-ui-design-dictionary.html 생성)
python scripts/build_dictionary_html.py

# 2. 전체 계약 검증 (인라인 데이터, 외부 의존 0건, 번들 크기 <= 1.50 MiB, 접근성/모션/랩 게이트)
python scripts/validate_dictionary_html.py --mode all

# 3. 단위 테스트 실행
python -m unittest discover -s tests -q
```

빌드가 완료되면 `docs/references/ux-ui-design-dictionary.html` 파일을 브라우저로 직접 열어 오프라인으로 사용할 수 있습니다.

---

## 저장소 구조

```text
.
├── docs/
│   ├── adr/
│   │   └── 0001-zero-dependency-motion-and-lab-engine.md
│   └── references/
│       ├── ux-ui-design-dictionary.md        # 용어 원문 마크다운 (Single Source of Truth)
│       └── ux-ui-design-dictionary.html      # 빌드된 단일 오프라인 HTML 앱
├── data/
│   └── audit/                                # 매니페스트 및 4개 도메인 검수·출처 메타데이터 JSON
├── web/
│   └── ux-ui-dictionary/
│       ├── template.html                     # HTML 셸 템플릿 (인라인 파비콘·OG 메타 포함)
│       ├── styles/                           # 번호순 CSS 모듈 (01-tokens.css ~ 16b-mini-ui-ch6-7.css)
│       └── js/                               # 번호순 Vanilla JS 모듈 (01-state.js ~ 99-bootstrap.js)
├── scripts/
│   ├── extract_dictionary_manifest.py        # 마크다운 파서 및 매니페스트 추출기
│   ├── build_dictionary_html.py              # 단일 HTML 인라인 번들러
│   └── validate_dictionary_html.py           # Zero-Dependency·접근성·모션·랩 계약 검증기
├── tests/
│   └── test_validate_dictionary_html.py      # 빌드·검증 파이프라인 단위 테스트
├── .github/
│   └── workflows/
│       └── pages.yml                         # CI 검증 및 GitHub Pages 자동 배포
├── GLOSSARY.md                               # 앱 도메인 용어 정의
└── LICENSE                                   # MIT License
```

---

## 용어 추가 및 기여 가이드

1. **용어 원문 수정**: `docs/references/ux-ui-design-dictionary.md`의 해당 챕터 표에 용어·설명과 1차 출처 URL을 추가합니다.
2. **검수 메타데이터 갱신**: `data/audit/manifest.json` 및 해당 도메인 JSON(`data/audit/domain-*.json`)에 항목 메타데이터와 출처를 반영합니다.
3. **시각 도식 / 인터랙티브 랩 추가** (선택): `web/ux-ui-dictionary/js/`의 시각 레지스트리·랩 모듈과 `styles/`에 카드 도식 또는 라이브 랩을 등록합니다.
   - 외부 네트워크 요청(`https://` 스크립트/스타일/폰트/이미지) 금지
   - `transition: all` 금지, `prefers-reduced-motion` 3단계 정책 및 시맨틱 컬러 토큰 준수
4. **로컬 빌드 및 검증**:
   ```bash
   python scripts/build_dictionary_html.py
   python scripts/validate_dictionary_html.py --mode all
   python -m unittest discover -s tests -q
   ```
5. 모든 검증과 테스트가 통과하면 Pull Request를 열어 주세요. `main` 브랜치에 병합되면 GitHub Actions가 자동으로 빌드·검증 후 GitHub Pages에 배포합니다.

---

## 라이선스

[MIT License](LICENSE) © 2026 LEESEOBAEK
