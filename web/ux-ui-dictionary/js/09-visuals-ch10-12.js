/* 09-visuals-ch10-12.js — Bespoke Card SVGs for Chapters 10–12 */
(function () {
  "use strict";

  var V = window.UXDictVisuals;
  if (!V) return;
  var kit = V.diagramKit;

  /* ========================================================================
     CHAPTER 10: Accessibility (A11y) & Internationalization (i18n)
     ======================================================================== */

  /* ch10-02: WCAG A / AA / AAA */
  V.registerCardVisual("ch10-02-wcag-a-aa-aaa", function () {
    return kit.uxSvg(
      "WCAG A / AA / AAA 3단 계단형 준수 등급 도식",
      '<rect x="28" y="54" width="52" height="34" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="54" y="75" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="800" fill="var(--on-surface-muted)">A</text>' +
        '<rect x="94" y="38" width="52" height="50" rx="6" fill="var(--cat-accent)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="120" y="67" text-anchor="middle" font-family="var(--font-mono)" font-size="12" font-weight="800" fill="var(--cat-on-accent)">AA</text>' +
        '<rect x="160" y="24" width="52" height="64" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="4 2"/>' +
        '<text x="186" y="60" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="800" fill="var(--cat-accent)">AAA</text>' +
        kit.uxCaption("WCAG 2.2 · A / AA / AAA")
    );
  });

  /* ch10-03: Contrast Ratio (4.5:1 vs 3:1) */
  V.registerCardVisual("ch10-03-contrast-ratio", function () {
    return kit.uxSvg(
      "명도 대비 4.5:1 일반 텍스트와 3:1 대형 텍스트 비교",
      '<rect x="24" y="16" width="90" height="68" rx="8" fill="var(--cat-accent)"/>' +
        '<text x="69" y="48" text-anchor="middle" font-family="var(--font-sans)" font-size="22" font-weight="800" fill="var(--cat-on-accent)">Aa</text>' +
        '<rect x="42" y="58" width="54" height="16" rx="8" fill="var(--surface)" opacity="0.95"/>' +
        '<text x="69" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--cat-accent)">4.5:1 AA</text>' +
        '<rect x="126" y="16" width="90" height="68" rx="8" fill="var(--surface)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<text x="171" y="46" text-anchor="middle" font-family="var(--font-sans)" font-size="19" font-weight="800" fill="var(--cat-accent)">UI</text>' +
        '<rect x="142" y="58" width="58" height="16" rx="8" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<text x="171" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--cat-accent)">3.0:1+ UI</text>' +
        kit.uxCaption("NORMAL 4.5:1 · LARGE/UI 3:1")
    );
  });

  /* ch10-04: Semantic HTML */
  V.registerCardVisual("ch10-04-semantic-html", function () {
    return kit.uxSvg(
      "시맨틱 HTML 랜드마크 구조",
      '<rect x="34" y="12" width="172" height="76" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="42" y="18" width="156" height="14" rx="4" fill="var(--cat-accent)" />' +
        '<text x="120" y="28" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">&lt;header&gt;</text>' +
        '<rect x="42" y="36" width="46" height="32" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="65" y="55" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">&lt;nav&gt;</text>' +
        '<rect x="94" y="36" width="104" height="32" rx="4" fill="var(--surface-container)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<text x="146" y="55" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">&lt;main&gt; &lt;article&gt;</text>' +
        '<rect x="42" y="72" width="156" height="11" rx="3" fill="var(--surface-hover)" stroke="var(--border-subtle)"/>' +
        '<text x="120" y="80" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">&lt;footer&gt;</text>' +
        kit.uxCaption("LANDMARK SEMANTIC DOM")
    );
  });

  /* ch10-05: ARIA */
  V.registerCardVisual("ch10-05-aria-aria-label-role-aria-live", function () {
    return kit.uxSvg(
      "ARIA 속성 역할과 보조 기술 전달",
      '<rect x="26" y="22" width="76" height="54" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="36" y="34" width="56" height="16" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)"/>' +
        '<text x="64" y="45" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">role="alert"</text>' +
        '<text x="64" y="64" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">aria-live</text>' +
        '<path d="M106 49h24" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M125 44l5 5-5 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="136" y="22" width="78" height="54" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M156 49c0-6 4-10 9-10M165 56c4-3 4-11 0-14M173 60c7-5 7-17 0-22" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<text x="192" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">AT</text>' +
        kit.uxCaption("WAI-ARIA · SCREEN READER")
    );
  });

  /* ch10-06: Focus Ring & :focus-visible */
  V.registerCardVisual("ch10-06-focus-ring-focus-visible", function () {
    return kit.uxSvg(
      "키보드 포커스 링 :focus-visible 표시",
      '<rect x="28" y="34" width="44" height="24" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="50" y="49" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--on-surface)">Tab</text>' +
        '<path d="M78 46h22" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M95 41l5 5-5 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="108" y="24" width="102" height="44" rx="11" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-dasharray="6 3"/>' +
        '<rect x="115" y="31" width="88" height="30" rx="7" fill="var(--cat-accent)"/>' +
        '<text x="159" y="50" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--cat-on-accent)">Submit</text>' +
        kit.uxCaption(":focus-visible · 2px OUTLINE")
    );
  });

  /* ch10-07: Focus Trap */
  V.registerCardVisual("ch10-07-focus-trap", function () {
    return kit.uxSvg(
      "모달 내부 포커스 트랩 순환 경로",
      '<rect x="26" y="14" width="188" height="72" rx="8" fill="var(--surface-container)" stroke="var(--border-subtle)" stroke-width="1.5"/>' +
        '<rect x="58" y="20" width="124" height="60" rx="8" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="70" y="30" width="38" height="16" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="89" y="41" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">1.Input</text>' +
        '<rect x="132" y="30" width="38" height="16" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="151" y="41" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">2.OK</text>' +
        '<rect x="101" y="56" width="38" height="16" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="120" y="67" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">3.Close</text>' +
        '<path d="M111 38h18M151 48v16h-9M99 64h-10V48" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        kit.uxCaption("MODAL FOCUS LOOP · ESC EXIT")
    );
  });

  /* ch10-08: Skip Link */
  V.registerCardVisual("ch10-08-skip-link", function () {
    return kit.uxSvg(
      "스킵 링크로 네비게이션을 건너뛰어 본문 이동",
      '<rect x="26" y="16" width="188" height="70" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="34" y="23" width="84" height="16" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="76" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">본문 바로가기</text>' +
        '<rect x="34" y="45" width="172" height="12" rx="3" fill="var(--surface-hover)" stroke="var(--border-subtle)" stroke-dasharray="3 2"/>' +
        '<text x="120" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">NAV · MENU · SEARCH (SKIP)</text>' +
        '<rect x="34" y="63" width="172" height="16" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="120" y="74" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">#main-content</text>' +
        '<path d="M122 31 C166 31, 184 44, 184 61" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M179 56l5 6 5-6" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        kit.uxCaption("SKIP NAVIGATION -> #MAIN")
    );
  });

  /* ch10-09: Touch Target Size (24px vs 44px) */
  V.registerCardVisual("ch10-09-touch-target-size", function () {
    return kit.uxSvg(
      "터치 타겟 크기 24px(✕) vs 44px(✓) 히트박스 비교",
      '<circle cx="64" cy="52" r="22" fill="none" stroke="var(--danger)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.65"/>' +
        '<rect x="52" y="40" width="24" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<path d="M60 48l8 8M68 48l-8 8" fill="none" stroke="var(--danger)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<text x="64" y="88" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--danger)">24px ✕</text>' +
        '<rect x="138" y="30" width="44" height="44" rx="8" fill="var(--cat-accent)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M153 52l5 5 10-10" fill="none" stroke="var(--cat-on-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="160" y="88" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="800" fill="var(--cat-accent)">44px ✓</text>' +
        kit.uxCaption("MIN HITBOX ≥ 44×44px")
    );
  });

  /* ch10-11: RTL (Right-to-Left) mirrored layout */
  V.registerCardVisual("ch10-11-rtl-right-to-left", function () {
    return kit.uxSvg(
      "LTR과 RTL 좌우 반전 레이아웃 비교",
      '<rect x="20" y="18" width="84" height="66" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="62" y="31" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">LTR →</text>' +
        '<rect x="28" y="38" width="18" height="38" rx="3" fill="var(--surface-hover)" stroke="var(--border-subtle)"/>' +
        '<rect x="52" y="38" width="44" height="10" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="52" y="53" width="32" height="8" rx="3" fill="var(--border-subtle)"/>' +
        '<path d="M111 46h18M124 41l5 5-5 5M129 57h-18M116 52l-5 5 5 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="136" y="18" width="84" height="66" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="178" y="31" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">← RTL</text>' +
        '<rect x="194" y="38" width="18" height="38" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="144" y="38" width="44" height="10" rx="3" fill="var(--cat-accent)" opacity="0.55"/>' +
        '<rect x="156" y="53" width="32" height="8" rx="3" fill="var(--cat-accent)" opacity="0.35"/>' +
        kit.uxCaption("dir=\"rtl\" · MIRRORED FLOW")
    );
  });

  /* ch10-12: Text Expansion (short label expanding 200%) */
  V.registerCardVisual("ch10-12-text-expansion", function () {
    return kit.uxSvg(
      "다국어 번역 시 텍스트 200% 팽창 대응 도식",
      '<rect x="26" y="18" width="76" height="24" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="64" y="33" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--on-surface)">EN: Save</text>' +
        '<text x="112" y="33" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">100%</text>' +
        '<rect x="26" y="52" width="152" height="28" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="102" y="70" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--cat-accent)">DE: Änderungen speichern</text>' +
        '<rect x="184" y="55" width="34" height="22" rx="11" fill="var(--cat-accent)"/>' +
        '<text x="201" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">200%</text>' +
        kit.uxCaption("FLEXIBLE WIDTH · +30~200%")
    );
  });

  /* ch10-13: Accessible Name & Alt Text — the same icon button read without and with a name */
  V.registerCardVisual("ch10-13-accessible-name-alt-text", function () {
    return kit.uxSvg(
      "Accessible Name: 이름 없는 X 아이콘 버튼은 '버튼'으로만, 이름을 준 버튼은 '닫기, 버튼'으로 읽힘",
      '<rect x="26" y="16" width="24" height="24" rx="5" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<path d="M33 23l10 10M43 23l-10 10" stroke="var(--danger)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M58 28h24M77 24l5 4-5 4" fill="none" stroke="var(--on-surface-muted)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="90" y="18" width="124" height="20" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="152" y="31" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--danger)">"버튼"</text>' +
        '<rect x="26" y="52" width="24" height="24" rx="5" fill="var(--cat-accent)"/>' +
        '<path d="M33 59l10 10M43 59l-10 10" stroke="var(--cat-on-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M58 64h24M77 60l5 4-5 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="90" y="54" width="124" height="20" rx="10" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="152" y="67" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">"닫기, 버튼"</text>' +
        kit.uxCaption("NAME = WHAT IT DOES · 4.1.2 / 1.1.1")
    );
  });

  /* ch10-14: Keyboard Navigation & Tab Order — Tab walks components in DOM order, arrows move inside a tab list */
  V.registerCardVisual("ch10-14-keyboard-navigation-tab-order", function () {
    return kit.uxSvg(
      "Keyboard Navigation: Tab은 화면 순서대로 버튼 1·2·탭 목록으로 이동하고, 탭 목록 안에서는 방향키로 이동",
      '<rect x="14" y="20" width="34" height="22" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="31" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">Tab</text>' +
        '<rect x="62" y="20" width="34" height="22" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="79" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">1</text>' +
        '<rect x="110" y="20" width="34" height="22" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="127" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">2</text>' +
        '<path d="M49 31h11M98 31h10M146 31h12" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="160" y="16" width="66" height="30" rx="6" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="4 2"/>' +
        '<text x="193" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">3 tablist</text>' +
        '<rect x="70" y="58" width="44" height="20" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="92" y="71" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">tab 0</text>' +
        '<rect x="118" y="58" width="44" height="20" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="140" y="71" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">tab -1</text>' +
        '<rect x="166" y="58" width="44" height="20" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="188" y="71" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">tab -1</text>' +
        '<path d="M193 47v9" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="2 2"/>' +
        '<text x="40" y="72" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">← →</text>' +
        kit.uxCaption("TAB = DOM ORDER · ARROWS INSIDE")
    );
  });

  /* ch10-15: Reflow & Zoom — long lines overflow sideways vs one column at 320 CSS px */
  V.registerCardVisual("ch10-15-reflow-zoom", function () {
    return kit.uxSvg(
      "Reflow & Zoom: 400% 확대에서 글줄이 화면 밖으로 넘쳐 가로 스크롤이 생기는 화면과 320 CSS px 폭에 한 열로 다시 배치된 화면",
      '<rect x="14" y="14" width="80" height="72" rx="6" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.5"/>' +
        kit.placeholderLine(22, 24, 96, 0.5) + kit.placeholderLine(22, 34, 96, 0.5) + kit.placeholderLine(22, 44, 96, 0.5) +
        kit.placeholderLine(22, 54, 96, 0.5) +
        '<rect x="20" y="78" width="40" height="4" rx="2" fill="var(--danger)"/>' +
        '<rect x="146" y="14" width="56" height="72" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        kit.placeholderLine(152, 22, 40, 0.5) + kit.placeholderLine(152, 30, 40, 0.5) + kit.placeholderLine(152, 38, 28, 0.5) +
        '<rect x="152" y="48" width="40" height="12" rx="3" fill="var(--cat-accent)"/>' +
        kit.placeholderLine(152, 66, 40, 0.5) + kit.placeholderLine(152, 74, 32, 0.5) +
        '<rect x="196" y="22" width="3" height="40" rx="1.5" fill="var(--cat-accent)"/>' +
        '<path d="M122 70h18M135 66l5 4-5 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        kit.uxCaption("2D SCROLL → ONE COLUMN AT 320px")
    );
  });

  /* ch10-16: Locale Formatting — one instant shown on different days by locale and time zone */
  V.registerCardVisual("ch10-16-locale-formatting", function () {
    return kit.uxSvg(
      "Locale Formatting: 같은 시각 하나가 서울에서는 3월 1일, 로스앤젤레스에서는 2월 28일, 베를린에서는 1.3.2026으로 로케일과 시간대에 맞춰 표시됨",
      '<rect x="14" y="30" width="72" height="40" rx="7" fill="var(--cat-accent)"/>' +
        '<text x="50" y="47" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">1 instant</text>' +
        '<text x="50" y="60" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">Intl</text>' +
        '<path d="M88 50h16M104 26v48M104 26h14M104 50h14M104 74h14" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="120" y="16" width="106" height="20" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="173" y="29" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">ko-KR · 3월 1일</text>' +
        '<rect x="120" y="40" width="106" height="20" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="173" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--danger)">en-US LA · Feb 28</text>' +
        '<rect x="120" y="64" width="106" height="20" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="173" y="77" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">de-DE · 1.3.2026</text>' +
        kit.uxCaption("LOCALE + TIME ZONE")
    );
  });

  /* ch10-17: Pluralization & Message Format — "1 items" vs CLDR plural categories */
  V.registerCardVisual("ch10-17-pluralization-message-format", function () {
    return kit.uxSvg(
      "Pluralization: '1 items'처럼 s를 붙인 문구 대신 CLDR 복수 범주 zero·one·two·few·many·other 중 언어에 맞는 범주로 문장을 고름. 영어는 one과 other",
      '<rect x="20" y="16" width="70" height="22" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="55" y="31" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--danger)">1 items</text>' +
        '<path d="M96 27h24M115 23l5 4-5 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="126" y="16" width="94" height="22" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="173" y="31" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">1 item · 2 items</text>' +
        '<rect x="20" y="56" width="30" height="20" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="35" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--on-surface-muted)">zero</text>' +
        '<rect x="54" y="56" width="30" height="20" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="69" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--cat-on-accent)">one</text>' +
        '<rect x="88" y="56" width="30" height="20" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="103" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--on-surface-muted)">two</text>' +
        '<rect x="122" y="56" width="30" height="20" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="137" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--on-surface-muted)">few</text>' +
        '<rect x="156" y="56" width="30" height="20" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="171" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--on-surface-muted)">many</text>' +
        '<rect x="190" y="56" width="30" height="20" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="205" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--cat-on-accent)">other</text>' +
        kit.uxCaption("CLDR PLURAL CATEGORIES · EN = one / other")
    );
  });

  /* ch10-18: Logical Properties — margin-inline-start follows the text start in LTR and RTL */
  V.registerCardVisual("ch10-18-logical-properties", function () {
    return kit.uxSvg(
      "Logical Properties: margin-inline-start 여백이 LTR 화면에서는 아이콘 왼쪽, RTL 화면에서는 아이콘 오른쪽, 곧 글이 시작하는 쪽에 붙음",
      '<rect x="14" y="18" width="98" height="52" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="63" y="31" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">LTR →</text>' +
        '<rect x="20" y="40" width="12" height="20" rx="2" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-dasharray="2 2"/>' +
        '<rect x="34" y="42" width="16" height="16" rx="3" fill="var(--cat-accent)"/>' +
        kit.placeholderLine(56, 46, 48, 0.5) + kit.placeholderLine(56, 54, 34, 0.5) +
        '<rect x="128" y="18" width="98" height="52" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="177" y="31" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">← RTL</text>' +
        '<rect x="208" y="40" width="12" height="20" rx="2" fill="var(--surface)" stroke="var(--cat-accent)" stroke-dasharray="2 2"/>' +
        '<rect x="190" y="42" width="16" height="16" rx="3" fill="var(--cat-accent)"/>' +
        kit.placeholderLine(136, 46, 48, 0.5) + kit.placeholderLine(150, 54, 34, 0.5) +
        '<text x="120" y="86" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">margin-inline-start</text>' +
        kit.uxCaption("INLINE START = WHERE TEXT BEGINS")
    );
  });

  /* ========================================================================
     CHAPTER 11: UX Psychology & Behavioral Principles
     ======================================================================== */

  /* ch11-01: Fitts's Law (large/near vs small/far) */
  V.registerCardVisual("ch11-01-fitts-s-law", function () {
    return kit.uxSvg(
      "피츠의 법칙: 가까운 큰 타겟과 먼 작은 타겟 비교",
      '<circle cx="42" cy="68" r="7" fill="var(--on-surface)"/>' +
        '<path d="M49 65 L86 52" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<rect x="88" y="34" width="54" height="36" rx="8" fill="var(--cat-accent)"/>' +
        '<text x="115" y="55" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="800" fill="var(--cat-on-accent)">LARGE</text>' +
        '<path d="M47 62 L192 26" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<rect x="194" y="18" width="20" height="20" rx="4" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="204" y="31" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--danger)">S</text>' +
        '<text x="184" y="50" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Far · Small</text>' +
        kit.uxCaption("MT = a + b · log2(2D / W)")
    );
  });

  /* ch11-02: Thumb Zone (phone heat zones: easy/stretch/hard) */
  V.registerCardVisual("ch11-02-thumb-zone", function () {
    return kit.uxSvg(
      "모바일 한 손 엄지 영역 히트맵",
      '<defs><clipPath id="ch11-thumb-clip"><rect x="86" y="14" width="68" height="76" rx="10"/></clipPath></defs>' +
        '<rect x="82" y="10" width="76" height="84" rx="13" fill="var(--surface)" stroke="var(--on-surface-muted)" stroke-width="1.5"/>' +
        '<rect x="86" y="14" width="68" height="76" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1"/>' +
        '<g clip-path="url(#ch11-thumb-clip)">' +
        '<circle cx="154" cy="90" r="64" fill="var(--warning-soft)" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<circle cx="154" cy="90" r="38" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.5"/>' +
        '<path d="M112 88 A42 42 0 0 1 154 48" fill="none" stroke="var(--success)" stroke-width="2.2" stroke-linecap="round"/>' +
        '</g>' +
        '<rect x="108" y="16" width="24" height="3" rx="1.5" fill="var(--on-surface-muted)" opacity="0.7"/>' +
        '<text x="106" y="33" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--danger)">Hard</text>' +
        '<text x="128" y="80" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--success)">Easy</text>' +
        kit.uxCaption("EASY · STRETCH · HARD")
    );
  });

  /* ch11-03: Hick's Law (log curve) */
  V.registerCardVisual("ch11-03-hick-s-law", function () {
    return kit.uxSvg(
      "힉의 법칙: 선택지 수에 따른 의사결정 시간 로그 곡선",
      '<rect x="30" y="14" width="180" height="72" rx="8" fill="var(--surface)" stroke="var(--border-subtle)" stroke-width="1.5"/>' +
        '<line x1="48" y1="74" x2="196" y2="74" stroke="var(--border)" stroke-width="1.5"/>' +
        '<line x1="48" y1="24" x2="48" y2="74" stroke="var(--border)" stroke-width="1.5"/>' +
        '<path d="M48 74 Q64 36, 118 30 T194 25" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="72" cy="48" r="3.5" fill="var(--cat-accent)"/>' +
        '<circle cx="144" cy="28" r="3.5" fill="var(--cat-accent)"/>' +
        '<text x="54" y="31" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">RT</text>' +
        '<text x="182" y="70" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">n</text>' +
        kit.uxCaption("RT = a + b · log2(n + 1)")
    );
  });

  /* ch11-04: Miller's Law & Chunking (4-4-4-4) */
  V.registerCardVisual("ch11-04-miller-s-law-chunking", function () {
    return kit.uxSvg(
      "밀러의 법칙과 청킹 4-4-4-4 분할",
      '<rect x="26" y="18" width="188" height="22" rx="5" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<text x="120" y="32" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--on-surface-muted)">4829103847561920</text>' +
        '<path d="M120 42v9M116 48l4 4 4-4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="22" y="56" width="44" height="26" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="44" y="72" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--cat-accent)">4829</text>' +
        '<rect x="72" y="56" width="44" height="26" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="94" y="72" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--cat-accent)">1038</text>' +
        '<rect x="122" y="56" width="44" height="26" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="144" y="72" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--cat-accent)">4756</text>' +
        '<rect x="172" y="56" width="44" height="26" rx="5" fill="var(--cat-accent)"/>' +
        '<text x="194" y="72" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--cat-on-accent)">1920</text>' +
        kit.uxCaption("CHUNKING · 4-4-4-4")
    );
  });

  /* ch11-06: Doherty Threshold (400ms threshold + flow/drop zones) */
  V.registerCardVisual("ch11-06-doherty-threshold", function () {
    return kit.uxSvg(
      "도허티 임계값 400ms 몰입 구간과 이탈 구간 도식",
      '<rect x="24" y="22" width="106" height="58" rx="4" fill="var(--cat-accent-soft)"/>' +
        '<rect x="130" y="22" width="86" height="58" rx="4" fill="var(--danger-soft)"/>' +
        '<path d="M26 34 C66 32, 102 34, 130 40 C154 46, 178 68, 214 76" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<line x1="130" y1="20" x2="130" y2="82" stroke="var(--warning)" stroke-width="2.2" stroke-dasharray="4 2"/>' +
        '<circle cx="130" cy="40" r="3.5" fill="var(--warning)"/>' +
        '<text x="76" y="66" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="800" fill="var(--cat-accent)">FLOW</text>' +
        '<text x="174" y="42" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--danger)">DROP</text>' +
        '<text x="130" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--warning)">400ms</text>' +
        kit.uxCaption("DOHERTY THRESHOLD ≤ 400ms")
    );
  });

  /* ch11-07: Progressive Disclosure */
  V.registerCardVisual("ch11-07-progressive-disclosure", function () {
    return kit.uxSvg(
      "점진적 공개 단계별 정보 확장",
      '<rect x="24" y="16" width="192" height="22" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="36" y="30" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent)">1. 핵심 옵션</text>' +
        '<text x="204" y="30" text-anchor="end" font-family="var(--font-mono)" font-size="9" fill="var(--cat-on-accent)">▾</text>' +
        '<rect x="34" y="43" width="182" height="20" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="46" y="56" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">2. 고급 설정 펼치기</text>' +
        '<rect x="44" y="68" width="172" height="18" rx="5" fill="var(--surface)" stroke="var(--border-subtle)" stroke-dasharray="3 2"/>' +
        '<text x="56" y="80" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">3. 전문가 세부 옵션</text>' +
        kit.uxCaption("CORE FIRST · EXPAND ON DEMAND")
    );
  });

  /* ch11-11: Zeigarnik Effect (70% progress bar) */
  V.registerCardVisual("ch11-11-zeigarnik-effect", function () {
    return kit.uxSvg(
      "자이가르닉 효과: 70% 미완료 진행률 표시줄",
      '<rect x="26" y="20" width="188" height="62" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="38" y="38" font-family="var(--font-sans)" font-size="10" font-weight="700" fill="var(--on-surface)">프로필 완성도</text>' +
        '<text x="202" y="38" text-anchor="end" font-family="var(--font-mono)" font-size="11" font-weight="800" fill="var(--cat-accent)">70%</text>' +
        '<rect x="38" y="48" width="164" height="12" rx="6" fill="var(--surface-hover)" stroke="var(--border-subtle)"/>' +
        '<rect x="38" y="48" width="115" height="12" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="38" y="73" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">1단계만 남음 · 미완료 기억 효과</text>' +
        kit.uxCaption("ZEIGARNIK · 70% COMPLETE")
    );
  });

  /* ch11-12: Peak-End Rule curve */
  V.registerCardVisual("ch11-12-peak-end-rule", function () {
    return kit.uxSvg(
      "절정-종결 법칙 감정 곡선",
      '<rect x="24" y="14" width="192" height="72" rx="8" fill="var(--surface)" stroke="var(--border-subtle)" stroke-width="1.5"/>' +
        '<line x1="36" y1="68" x2="204" y2="68" stroke="var(--border-subtle)" stroke-width="1"/>' +
        '<path d="M38 58 C62 60, 82 64, 108 26 C126 26, 146 66, 168 58 C182 54, 192 38, 200 32" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="108" cy="26" r="5" fill="var(--cat-accent)"/>' +
        '<text x="108" y="44" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="800" fill="var(--cat-accent)">PEAK</text>' +
        '<circle cx="200" cy="32" r="5" fill="var(--success)"/>' +
        '<text x="192" y="25" text-anchor="end" font-family="var(--font-mono)" font-size="8.5" font-weight="800" fill="var(--success)">END</text>' +
        kit.uxCaption("PEAK MOMENT + FINAL IMPRESSION")
    );
  });

  /* ch11-13: Von Restorff Effect (1 highlighted card among muted cards) */
  V.registerCardVisual("ch11-13-von-restorff-effect", function () {
    return kit.uxSvg(
      "폰 레스토프 고립 효과: 강조된 추천 카드",
      '<rect x="22" y="26" width="56" height="58" rx="7" fill="var(--surface)" stroke="var(--border-subtle)" stroke-width="1.5"/>' +
        '<rect x="32" y="38" width="36" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="32" y="50" width="26" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="86" y="16" width="68" height="68" rx="8" fill="var(--cat-accent)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="101" y="24" width="38" height="12" rx="6" fill="var(--surface)" opacity="0.95"/>' +
        '<text x="120" y="33" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="800" fill="var(--cat-accent)">BEST</text>' +
        '<rect x="98" y="44" width="44" height="7" rx="3.5" fill="var(--cat-on-accent)" opacity="0.9"/>' +
        '<rect x="98" y="57" width="32" height="7" rx="3.5" fill="var(--cat-on-accent)" opacity="0.65"/>' +
        '<rect x="162" y="26" width="56" height="58" rx="7" fill="var(--surface)" stroke="var(--border-subtle)" stroke-width="1.5"/>' +
        '<rect x="172" y="38" width="36" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="172" y="50" width="26" height="6" rx="3" fill="var(--border-subtle)"/>' +
        kit.uxCaption("VON RESTORFF · ISOLATION")
    );
  });

  /* ch11-15: Dark Pattern (Don't asymmetric vs Do symmetric) */
  V.registerCardVisual("ch11-15-dark-pattern", function () {
    return kit.uxSvg(
      "다크 패턴 비대칭 유도(Don't)와 공정한 대칭 선택(Do) 2단 비교",
      '<rect x="20" y="22" width="196" height="30" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="32" y="40.5" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--danger)">✕</text>' +
        '<rect x="46" y="27" width="114" height="20" rx="4" fill="var(--danger)"/>' +
        '<text x="103" y="40.5" text-anchor="middle" font-family="var(--font-sans)" font-size="9" font-weight="800" fill="var(--on-danger)">계속 유료 구독</text>' +
        '<text x="188" y="40" text-anchor="middle" font-family="var(--font-sans)" font-size="9" fill="var(--on-surface-muted)" opacity="0.48">취소</text>' +
        '<rect x="20" y="58" width="196" height="30" rx="6" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.5"/>' +
        '<text x="32" y="76.5" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--success)">✓</text>' +
        '<rect x="46" y="63" width="76" height="20" rx="4" fill="var(--surface)" stroke="var(--success)" stroke-width="1.5"/>' +
        '<text x="84" y="76.5" text-anchor="middle" font-family="var(--font-sans)" font-size="9" font-weight="700" fill="var(--on-surface)">유지</text>' +
        '<rect x="130" y="63" width="76" height="20" rx="4" fill="var(--surface)" stroke="var(--success)" stroke-width="1.5"/>' +
        '<text x="168" y="76.5" text-anchor="middle" font-family="var(--font-sans)" font-size="9" font-weight="700" fill="var(--on-surface)">해지</text>' +
        kit.uxCaption("ASYMMETRIC VS FAIR CHOICE")
    );
  });

  /* ========================================================================
     CHAPTER 12: Perceived Performance & Core Web Vitals
     ======================================================================== */

  /* ch12-01: LCP (<= 2.5s) */
  V.registerCardVisual("ch12-01-lcp-largest-contentful-paint", function () {
    return kit.uxSvg(
      "LCP 최대 콘텐츠 렌더링 2.5초 이내 양호 기준",
      '<rect x="26" y="16" width="84" height="56" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="34" y="24" width="68" height="28" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="68" y="41" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="800" fill="var(--cat-on-accent)">HERO LCP</text>' +
        '<rect x="34" y="58" width="44" height="6" rx="3" fill="var(--cat-accent)" opacity="0.45"/>' +
        '<rect x="122" y="24" width="92" height="16" rx="8" fill="var(--success-soft)" stroke="var(--success-border)"/>' +
        '<text x="168" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--success)">GOOD ≤ 2.5s</text>' +
        '<rect x="122" y="48" width="92" height="12" rx="6" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<rect x="122" y="48" width="56" height="12" rx="6" fill="var(--success)"/>' +
        '<rect x="178" y="48" width="20" height="12" fill="var(--warning)"/>' +
        '<rect x="198" y="48" width="16" height="12" rx="6" fill="var(--danger)"/>' +
        kit.uxCaption("LCP · LOADING ≤ 2.5s")
    );
  });

  /* ch12-09: Lazy Loading — first-screen images load now, images below the fold wait */
  V.registerCardVisual("ch12-09-lazy-loading", function () {
    return kit.uxSvg(
      "첫 화면 이미지는 바로 받고 화면 아래 이미지와 코드는 가까워질 때 받는 지연 로딩",
      '<rect x="26" y="10" width="96" height="42" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="33" y="16" width="82" height="30" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="74" y="34.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--cat-on-accent)">대표 이미지</text>' +
        '<line x1="20" y1="57" x2="220" y2="57" stroke="var(--on-surface-muted)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text x="140" y="34.5" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">바로 받기</text>' +
        '<rect x="26" y="63" width="45" height="25" rx="4" fill="none" stroke="var(--on-surface-muted)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<rect x="77" y="63" width="45" height="25" rx="4" fill="none" stroke="var(--on-surface-muted)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<text x="48.5" y="78.5" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">이미지</text>' +
        '<text x="99.5" y="78.5" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">코드</text>' +
        '<text x="140" y="78.5" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface-muted)">가까워지면 받기</text>' +
        kit.uxCaption("첫 화면 먼저 · 나머지는 나중에")
    );
  });

  /* ch12-02: INP (<= 200ms) */
  V.registerCardVisual("ch12-02-inp-interaction-to-next-paint", function () {
    return kit.uxSvg(
      "INP 입력에서 다음 페인트까지 200ms 이내 기준",
      '<rect x="22" y="30" width="46" height="32" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="45" y="49" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--cat-on-accent)">CLICK</text>' +
        '<line x1="70" y1="46" x2="168" y2="46" stroke="var(--cat-accent)" stroke-width="2.2" stroke-dasharray="4 2"/>' +
        '<rect x="86" y="22" width="66" height="18" rx="9" fill="var(--success-soft)" stroke="var(--success-border)"/>' +
        '<text x="119" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--success)">≤ 200ms</text>' +
        '<rect x="170" y="30" width="48" height="32" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="194" y="49" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--cat-accent)">PAINT</text>' +
        kit.uxCaption("INP · RESPONSIVENESS ≤ 200ms")
    );
  });

  /* ch12-08: Long Task — a click waits behind one long task vs runs between short tasks */
  V.registerCardVisual("ch12-08-long-task", function () {
    return kit.uxSvg(
      "긴 작업 하나가 끝날 때까지 기다리는 클릭과 쪼갠 작업 사이에서 바로 처리되는 클릭 비교",
      '<line x1="66" y1="12" x2="66" y2="88" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<text x="71" y="19" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">클릭</text>' +
        '<rect x="22" y="25" width="44" height="20" rx="3" fill="var(--on-surface-muted)" opacity="0.35"/>' +
        '<rect x="66" y="25" width="104" height="20" rx="3" fill="var(--danger)"/>' +
        '<text x="118" y="38.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--on-danger)">50ms 초과</text>' +
        '<rect x="174" y="25" width="44" height="20" rx="3" fill="var(--cat-accent)"/>' +
        '<text x="196" y="38.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--cat-on-accent)">반응</text>' +
        '<rect x="22" y="60" width="22" height="20" rx="3" fill="var(--success)" opacity="0.55"/>' +
        '<rect x="47" y="60" width="22" height="20" rx="3" fill="var(--success)" opacity="0.55"/>' +
        '<rect x="72" y="60" width="44" height="20" rx="3" fill="var(--cat-accent)"/>' +
        '<text x="94" y="73.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--cat-on-accent)">반응</text>' +
        '<rect x="119" y="60" width="22" height="20" rx="3" fill="var(--success)" opacity="0.55"/>' +
        '<rect x="144" y="60" width="22" height="20" rx="3" fill="var(--success)" opacity="0.55"/>' +
        '<rect x="169" y="60" width="22" height="20" rx="3" fill="var(--success)" opacity="0.55"/>' +
        kit.uxCaption("긴 작업 → 쪼개서 양보")
    );
  });

  /* ch12-03: CLS (<= 0.1 shifting box diagram) */
  V.registerCardVisual("ch12-03-cls-cumulative-layout-shift", function () {
    return kit.uxSvg(
      "CLS 누적 레이아웃 이동 박스 밀림 도식",
      '<rect x="26" y="16" width="84" height="68" rx="7" fill="var(--surface)" stroke="var(--danger-border)" stroke-width="1.5"/>' +
        '<rect x="34" y="23" width="68" height="18" rx="4" fill="var(--warning-soft)" stroke="var(--warning)" stroke-dasharray="3 2"/>' +
        '<text x="68" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--warning)">AD INJECT</text>' +
        '<path d="M68 43v10M64 49l4 4 4-4" fill="none" stroke="var(--danger)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="34" y="56" width="68" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger)"/>' +
        '<text x="68" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--danger)">SHIFT!</text>' +
        '<rect x="130" y="16" width="84" height="68" rx="7" fill="var(--surface)" stroke="var(--success-border)" stroke-width="1.5"/>' +
        '<rect x="138" y="23" width="68" height="18" rx="4" fill="var(--surface-container)" stroke="var(--border)"/>' +
        '<text x="172" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">RESERVED</text>' +
        '<rect x="138" y="56" width="68" height="20" rx="4" fill="var(--success-soft)" stroke="var(--success)"/>' +
        '<text x="172" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--success)">CLS ≤ 0.1</text>' +
        kit.uxCaption("SHIFTING VS RESERVED SLOT")
    );
  });

  /* ch12-04: Perceived Performance */
  V.registerCardVisual("ch12-04-perceived-performance", function () {
    return kit.uxSvg(
      "체감 성능: 빈 화면 대비 스켈레톤 즉각 피드백",
      '<rect x="24" y="18" width="84" height="64" rx="7" fill="var(--surface)" stroke="var(--border-subtle)" stroke-width="1.5"/>' +
        '<circle cx="66" cy="46" r="10" fill="none" stroke="var(--border)" stroke-width="2.2" stroke-dasharray="16 14"/>' +
        '<text x="66" y="72" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Wait 2.0s</text>' +
        '<rect x="132" y="18" width="84" height="64" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="142" y="27" width="64" height="14" rx="4" fill="var(--cat-accent)" opacity="0.35"/>' +
        '<rect x="142" y="46" width="46" height="8" rx="4" fill="var(--cat-accent)" opacity="0.55"/>' +
        '<text x="174" y="72" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">Feels 0.8s</text>' +
        kit.uxCaption("PERCEIVED SPEED · SKELETON")
    );
  });

  /* ch12-05: Prefetching / Optimistic Navigation */
  V.registerCardVisual("ch12-05-prefetching-optimistic-navigation", function () {
    return kit.uxSvg(
      "호버 시 다음 화면 데이터를 미리 불러오는 프리페칭",
      '<rect x="24" y="24" width="66" height="48" rx="7" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="57" y="45" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">HOVER</text>' +
        '<text x="57" y="59" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Link</text>' +
        '<path d="M96 42h46" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="4 2"/>' +
        '<path d="M137 37l5 5-5 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="119" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">prefetch</text>' +
        '<rect x="148" y="24" width="68" height="48" rx="7" fill="var(--cat-accent)"/>' +
        '<text x="182" y="45" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="800" fill="var(--cat-on-accent)">CACHED</text>' +
        '<text x="182" y="59" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--cat-on-accent)">0ms Open</text>' +
        kit.uxCaption("PREFETCH -> INSTANT NAV")
    );
  });

  /* ch12-10: Stale-While-Revalidate — the stored response shows first, the fresh one replaces it */
  V.registerCardVisual("ch12-10-stale-while-revalidate", function () {
    return kit.uxSvg(
      "저장된 옛 응답을 먼저 보여 주고 뒤에서 새 응답을 받아 바꾸는 흐름",
      '<rect x="20" y="16" width="76" height="34" rx="6" fill="var(--surface)" stroke="var(--on-surface-muted)" stroke-width="1.5" stroke-dasharray="4 2"/>' +
        '<text x="58" y="30" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">바로 보임</text>' +
        '<text x="58" y="43" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface)">저장된 12건</text>' +
        '<path d="M102 33h36M133 28l5 5-5 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="144" y="16" width="76" height="34" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="182" y="30" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--cat-on-accent)">조금 뒤</text>' +
        '<text x="182" y="43" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--cat-on-accent)">새로 받은 15건</text>' +
        '<path d="M58 54v22h20M162 76h20V56M177 61l5-5 5 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<rect x="80" y="65" width="80" height="22" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="120" y="79" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">뒤에서 요청</text>' +
        kit.uxCaption("옛 것 먼저 → 뒤에서 갱신")
    );
  });

  /* ch12-11: Progressive Rendering / Streaming — ready parts paint first, the slow part fills in later */
  V.registerCardVisual("ch12-11-progressive-rendering-streaming", function () {
    return kit.uxSvg(
      "제목과 본문이 먼저 보이고 느린 추천 영역은 자리 표시 뒤에 채워지는 점진 렌더링",
      '<rect x="20" y="14" width="56" height="72" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="26" y="20" width="44" height="12" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="26" y="36" width="44" height="18" rx="3" fill="none" stroke="var(--on-surface-muted)" stroke-width="1.2" stroke-dasharray="3 2"/>' +
        '<rect x="26" y="58" width="44" height="22" rx="3" fill="none" stroke="var(--on-surface-muted)" stroke-width="1.2" stroke-dasharray="3 2"/>' +
        '<path d="M80 50h8M85 46l4 4-4 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="92" y="14" width="56" height="72" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="98" y="20" width="44" height="12" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="98" y="36" width="44" height="18" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="98" y="58" width="44" height="22" rx="3" fill="none" stroke="var(--on-surface-muted)" stroke-width="1.2" stroke-dasharray="3 2"/>' +
        '<text x="120" y="72" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">대기</text>' +
        '<path d="M152 50h8M157 46l4 4-4 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="164" y="14" width="56" height="72" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="170" y="20" width="44" height="12" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="170" y="36" width="44" height="18" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="170" y="58" width="44" height="22" rx="3" fill="var(--cat-accent)"/>' +
        kit.uxCaption("준비된 부분부터 보이기")
    );
  });

  /* ch12-06: FOUC / FOUT */
  V.registerCardVisual("ch12-06-fouc-fout", function () {
    return kit.uxSvg(
      "FOUC와 FOUT 폰트·스타일 깜빡임 전환 도식",
      '<rect x="24" y="20" width="80" height="60" rx="7" fill="var(--surface)" stroke="var(--warning-border)" stroke-width="1.5" stroke-dasharray="4 2"/>' +
        '<text x="64" y="52" text-anchor="middle" font-family="serif" font-size="22" fill="var(--on-surface-muted)">Aa</text>' +
        '<text x="64" y="70" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--warning)">Fallback</text>' +
        '<path d="M110 50h20M125 45l5 5-5 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="136" y="20" width="80" height="60" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="176" y="52" text-anchor="middle" font-family="var(--font-sans)" font-size="22" font-weight="800" fill="var(--cat-accent)">Aa</text>' +
        '<text x="176" y="70" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Webfont</text>' +
        kit.uxCaption("font-display: swap · FOUT")
    );
  });

  /* ch12-07: Jank / Frame Drop (60fps 16.6ms frame drop bars) */
  V.registerCardVisual("ch12-07-jank-frame-drop", function () {
    return kit.uxSvg(
      "60fps 16.6ms 프레임 예산 초과 쟁크 막대 그래프",
      '<line x1="22" y1="48" x2="218" y2="48" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text x="216" y="42" text-anchor="end" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--warning)">16.6ms</text>' +
        '<rect x="28" y="55" width="18" height="29" rx="3" fill="var(--success)"/>' +
        '<rect x="52" y="57" width="18" height="27" rx="3" fill="var(--success)"/>' +
        '<rect x="76" y="52" width="18" height="32" rx="3" fill="var(--success)"/>' +
        '<rect x="100" y="20" width="28" height="64" rx="3.5" fill="var(--danger)"/>' +
        '<text x="114" y="38" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--on-danger)">DROP</text>' +
        '<rect x="134" y="54" width="18" height="30" rx="3" fill="var(--success)"/>' +
        '<rect x="158" y="28" width="22" height="56" rx="3.5" fill="var(--danger)"/>' +
        '<rect x="186" y="55" width="18" height="29" rx="3" fill="var(--success)"/>' +
        kit.uxCaption("JANK · >16.6ms FRAME DROP")
    );
  });

  /* ch12-12: Performance Budget — builds grow until one crosses the limit and is stopped */
  V.registerCardVisual("ch12-12-performance-budget", function () {
    return kit.uxSvg(
      "빌드마다 커지는 파일 크기가 정한 한도를 넘으면 멈추는 성능 예산",
      '<line x1="22" y1="36" x2="218" y2="36" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text x="24" y="30" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--warning)">예산 한도</text>' +
        '<rect x="34" y="58" width="30" height="28" rx="3" fill="var(--success)"/>' +
        '<rect x="78" y="51" width="30" height="35" rx="3" fill="var(--success)"/>' +
        '<rect x="122" y="42" width="30" height="44" rx="3" fill="var(--success)"/>' +
        '<rect x="166" y="16" width="46" height="70" rx="3.5" fill="var(--danger)"/>' +
        '<text x="189" y="58" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--on-danger)">멈춤</text>' +
        kit.uxCaption("한도를 넘으면 빌드에서 막기")
    );
  });

  /* --- Migrated Ch10–Ch11 Card Diagrams (from 14-labs-ch10-12.js) --- */

  /* ch10-01: A11y (Accessibility) — 4 Inclusive Pillars */
  V.registerCardVisual("ch10-01-a11y-accessibility", function () {
    return kit.uxSvg(
      "접근성 A11y 4대 영역(시각·청각·운동·인지) 포용 도식",
      '<circle cx="120" cy="48" r="22" fill="var(--cat-accent)" />' +
        '<circle cx="120" cy="38" r="4" fill="var(--cat-on-accent)"/>' +
        '<path d="M108 45h24M120 45v11M113 62l7-8 7 8" fill="none" stroke="var(--cat-on-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="20" y="18" width="56" height="22" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="48" y="32" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">VISION</text>' +
        '<rect x="164" y="18" width="56" height="22" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="192" y="32" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">HEARING</text>' +
        '<rect x="20" y="56" width="56" height="22" rx="6" fill="var(--surface)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<text x="48" y="70" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">MOTOR</text>' +
        '<rect x="164" y="56" width="56" height="22" rx="6" fill="var(--surface)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<text x="192" y="70" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">COGNITIVE</text>' +
        '<path d="M76 29l23 11M164 29l-23 11M76 67l23-11M164 67l-23-11" stroke="var(--cat-accent-border)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        kit.uxCaption("A11Y · ACCESS FOR EVERYONE")
    );
  });

  /* ch10-10: i18n / l10n — Single Codebase to Localized Regions */
  V.registerCardVisual("ch10-10-i18n-l10n", function () {
    return kit.uxSvg(
      "국제화 i18n 코어에서 다국어 현지화 l10n 분기 도식",
      '<rect x="22" y="20" width="70" height="58" rx="8" fill="var(--cat-accent)" />' +
        '<circle cx="57" cy="40" r="11" fill="none" stroke="var(--cat-on-accent)" stroke-width="1.5"/>' +
        '<ellipse cx="57" cy="40" rx="5.5" ry="11" fill="none" stroke="var(--cat-on-accent)" stroke-width="1.5"/>' +
        '<line x1="46" y1="40" x2="68" y2="40" stroke="var(--cat-on-accent)" stroke-width="1.5"/>' +
        '<text x="57" y="68" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="800" fill="var(--cat-on-accent)">i18n</text>' +
        '<path d="M94 49h24M118 26v46M118 26h14M118 49h14M118 72h14" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="134" y="16" width="84" height="20" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="176" y="29" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">ko-KR · ₩12,000</text>' +
        '<rect x="134" y="39" width="84" height="20" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="176" y="52" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">en-US · $9.99</text>' +
        '<rect x="134" y="62" width="84" height="20" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="176" y="75" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">de-DE · 9,99 €</text>' +
        kit.uxCaption("I18N ARCHITECTURE -> L10N")
    );
  });

  /* ch11-05: Jakob's Law — Familiar Patterns Across Sites */
  V.registerCardVisual("ch11-05-jakob-s-law", function () {
    return kit.uxSvg(
      "제이콥의 법칙: 익숙한 타 사이트 패턴 전이 도식",
      '<rect x="20" y="18" width="52" height="36" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="20" y="18" width="52" height="10" rx="5" fill="var(--surface-hover)"/>' +
        '<circle cx="28" cy="23" r="2.2" fill="var(--on-surface-muted)"/>' +
        '<rect x="52" y="21" width="14" height="4" rx="2" fill="var(--border)"/>' +
        '<rect x="34" y="42" width="52" height="36" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="34" y="42" width="52" height="10" rx="5" fill="var(--surface-hover)"/>' +
        '<circle cx="42" cy="47" r="2.2" fill="var(--on-surface-muted)"/>' +
        '<rect x="66" y="45" width="14" height="4" rx="2" fill="var(--border)"/>' +
        '<path d="M94 49h24M113 44l5 5-5 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="126" y="20" width="92" height="60" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="126" y="20" width="92" height="15" rx="7" fill="var(--cat-accent)"/>' +
        '<circle cx="137" cy="27.5" r="3" fill="var(--cat-on-accent)"/>' +
        '<rect x="188" y="25" width="20" height="5" rx="2.5" fill="var(--cat-on-accent)"/>' +
        '<text x="172" y="56" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--cat-accent)">FAMILIAR UI</text>' +
        '<text x="172" y="70" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Zero Learning Curve</text>' +
        kit.uxCaption("JAKOB'S LAW · CONVENTION")
    );
  });

  /* ch11-08: Cognitive Load — Overload vs Focused Clarity */
  V.registerCardVisual("ch11-08-cognitive-load", function () {
    return kit.uxSvg(
      "인지 부하 과부하 화면과 정리된 저부하 화면 비교",
      '<rect x="20" y="16" width="92" height="68" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" stroke-width="1.5"/>' +
        '<rect x="28" y="24" width="34" height="10" rx="3" fill="var(--danger)" opacity="0.65"/>' +
        '<rect x="66" y="24" width="38" height="10" rx="3" fill="var(--danger)" opacity="0.45"/>' +
        '<rect x="28" y="38" width="22" height="10" rx="3" fill="var(--danger)" opacity="0.5"/>' +
        '<rect x="54" y="38" width="24" height="10" rx="3" fill="var(--danger)" opacity="0.7"/>' +
        '<rect x="82" y="38" width="22" height="10" rx="3" fill="var(--danger)" opacity="0.4"/>' +
        '<rect x="28" y="52" width="76" height="10" rx="3" fill="var(--danger)" opacity="0.35"/>' +
        '<text x="66" y="77" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--danger)">HIGH LOAD</text>' +
        '<rect x="128" y="16" width="92" height="68" rx="7" fill="var(--success-soft)" stroke="var(--success-border)" stroke-width="1.5"/>' +
        '<rect x="138" y="28" width="72" height="14" rx="4" fill="var(--success)"/>' +
        '<rect x="138" y="48" width="48" height="10" rx="4" fill="var(--success)" opacity="0.4"/>' +
        '<text x="174" y="77" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--success)">LOW LOAD</text>' +
        kit.uxCaption("REDUCE EXTRANEOUS LOAD")
    );
  });

  /* ch11-09: Friction / Positive Friction */
  V.registerCardVisual("ch11-09-friction-positive-friction", function () {
    return kit.uxSvg(
      "일반 마찰 제거와 위험 동작의 긍정적 마찰 확인 단계",
      '<rect x="20" y="22" width="198" height="26" rx="6" fill="var(--surface)" stroke="var(--success-border)" stroke-width="1.5"/>' +
        '<text x="32" y="38.5" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--success)">FAST</text>' +
        '<line x1="68" y1="35" x2="170" y2="35" stroke="var(--success)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M165 30l5 5-5 5" fill="none" stroke="var(--success)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="208" y="38.5" text-anchor="end" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">1-Tap</text>' +
        '<rect x="20" y="54" width="198" height="32" rx="6" fill="var(--warning-soft)" stroke="var(--warning-border)" stroke-width="1.5"/>' +
        '<text x="30" y="73.5" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--warning)">DEL</text>' +
        '<line x1="60" y1="70" x2="86" y2="70" stroke="var(--warning)" stroke-width="1.5"/>' +
        '<rect x="88" y="59" width="70" height="22" rx="5" fill="var(--warning)"/>' +
        '<text x="123" y="73.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--on-warning)">CONFIRM?</text>' +
        '<line x1="160" y1="70" x2="188" y2="70" stroke="var(--warning)" stroke-width="1.5"/>' +
        '<circle cx="196" cy="70" r="6" fill="var(--danger)"/>' +
        kit.uxCaption("REMOVE NOISE · GUARD RISK")
    );
  });

  /* ch11-10: Tesler's Law — Complexity Balance Scale */
  V.registerCardVisual("ch11-10-tesler-s-law", function () {
    return kit.uxSvg(
      "테슬러의 법칙: 시스템이 복잡성을 흡수하는 시소 저울 도식",
      '<polygon points="120,66 108,86 132,86" fill="var(--surface-container)" stroke="var(--border)" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<line x1="36" y1="54" x2="204" y2="74" stroke="var(--on-surface-muted)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<rect x="34" y="28" width="52" height="22" rx="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="60" y="42.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--cat-accent)">USER</text>' +
        '<rect x="136" y="34" width="76" height="34" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="174" y="54.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="800" fill="var(--cat-on-accent)">SYSTEM</text>' +
        kit.uxCaption("TESLER'S LAW · SHIFT TO SYSTEM")
    );
  });

  /* ch11-14: Aesthetic-Usability Effect */
  V.registerCardVisual("ch11-14-aesthetic-usability-effect", function () {
    return kit.uxSvg(
      "심미적 사용성 효과: 정돈된 UI가 더 쉽게 인식되는 비교",
      '<rect x="22" y="18" width="88" height="66" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="30" y="25" width="48" height="9" fill="var(--border-subtle)"/>' +
        '<rect x="36" y="40" width="60" height="7" fill="var(--border-subtle)"/>' +
        '<rect x="28" y="55" width="40" height="14" fill="var(--border)"/>' +
        '<text x="66" y="79" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Cluttered</text>' +
        '<rect x="130" y="18" width="88" height="66" rx="10" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="142" y="28" width="44" height="7" rx="3.5" fill="var(--cat-accent)"/>' +
        '<rect x="142" y="40" width="64" height="6" rx="3" fill="var(--cat-accent)" opacity="0.45"/>' +
        '<rect x="142" y="53" width="64" height="15" rx="7.5" fill="var(--cat-accent)"/>' +
        '<text x="174" y="63" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="800" fill="var(--cat-on-accent)">FEELS EASY ★</text>' +
        kit.uxCaption("POLISHED UI -> HIGHER TRUST")
    );
  });
})();
