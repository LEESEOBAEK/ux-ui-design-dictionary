/* 16b-mini-ui-ch6-7.js — Real HTML/CSS Interactive Mini UI Cards (Ch06–07, 21 terms) */
(function () {
  "use strict";

  if (!window.UXDictVisuals || typeof window.UXDictVisuals.registerCardVisual !== "function") {
    return;
  }

  var V = window.UXDictVisuals;

  function buildCols(count) {
    var html = "";
    for (var i = 0; i < count; i += 1) {
      html += '<i class="mui67-grid-col" aria-hidden="true"></i>';
    }
    return html;
  }

  /* ========================================================================
     CH06: 레이아웃·그리드 (8개)
     ======================================================================== */

  /* 1. Grid System: 4col / 6col / 12col */
  V.registerCardVisual("ch06-01-grid-system-column-gutter-margin", function () {
    return (
      '<div data-mini-ui="ch06-01-grid-system-column-gutter-margin" class="mui67 mui67-grid" data-cols="12">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-grid-frame">' +
            '<div class="mui67-grid-overlay">' + buildCols(12) + "</div>" +
            '<div class="mui67-grid-content">' +
              '<div class="mui67-grid-hero" data-grid-label>12 cols · gutter 4px</div>' +
              '<div class="mui67-grid-card"></div>' +
              '<div class="mui67-grid-card"></div>' +
              '<div class="mui67-grid-card"></div>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="컬럼 수 전환">' +
          '<button type="button" class="mui67-btn" data-mini-act="grid-cols" data-val="4" aria-pressed="false">4col</button>' +
          '<button type="button" class="mui67-btn" data-mini-act="grid-cols" data-val="6" aria-pressed="false">6col</button>' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="grid-cols" data-val="12" aria-pressed="true">12col</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 2. 4px / 8px Spacing Scale */
  V.registerCardVisual("ch06-02-4px-8px-spacing-scale", function () {
    return (
      '<div data-mini-ui="ch06-02-4px-8px-spacing-scale" class="mui67 mui67-space" data-space="8">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-space-shell">' +
            '<div class="mui67-space-card">' +
              '<div class="mui67-space-dot" data-space-badge>8</div>' +
              '<div class="mui67-space-lines">' +
                '<span class="mui67-space-title">Spacing Token</span>' +
                '<span class="mui67-space-sub" data-space-spec>pad 8px · gap 8px</span>' +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="간격 토큰 선택">' +
          '<button type="button" class="mui67-btn" data-mini-act="space-scale" data-val="4" aria-pressed="false">4px</button>' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="space-scale" data-val="8" aria-pressed="true">8px</button>' +
          '<button type="button" class="mui67-btn" data-mini-act="space-scale" data-val="16" aria-pressed="false">16px</button>' +
          '<button type="button" class="mui67-btn" data-mini-act="space-scale" data-val="24" aria-pressed="false">24px</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 3. Full-bleed vs Boxed */
  V.registerCardVisual("ch06-07-full-bleed", function () {
    return (
      '<div data-mini-ui="ch06-07-full-bleed" class="mui67 mui67-bleed" data-bleed="full">' +
        '<div class="mui67-bleed-viewport">' +
          '<div class="mui67-bleed-guides" aria-hidden="true"></div>' +
          '<div class="mui67-bleed-banner">' +
            '<span class="mui67-bleed-label">Hero Banner</span>' +
            '<span class="mui67-bleed-tag" data-bleed-tag>100% Edge</span>' +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="배너 여백 모드">' +
          '<button type="button" class="mui67-btn" data-mini-act="bleed-mode" data-val="boxed" aria-pressed="false">Boxed</button>' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="bleed-mode" data-val="full" aria-pressed="true">Full-bleed</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 4. Sticky / Fixed Positioning */
  V.registerCardVisual("ch06-08-sticky-fixed-positioning", function () {
    return (
      '<div data-mini-ui="ch06-08-sticky-fixed-positioning" class="mui67 mui67-sticky">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-sticky-box" data-mini-act="sticky-scroll" data-sticky-scroller tabindex="0" aria-label="스크롤 체험 영역">' +
            '<div class="mui67-sticky-hdr">' +
              "<span>position: sticky</span>" +
              '<span class="mui67-sticky-pin">top: 0</span>' +
            "</div>" +
            '<div class="mui67-sticky-list">' +
              '<div class="mui67-sticky-row"><strong>01. Overview</strong><span>스크롤해보세요</span></div>' +
              '<div class="mui67-sticky-row"><strong>02. Tokens</strong><span>헤더 고정 유지</span></div>' +
              '<div class="mui67-sticky-row"><strong>03. Components</strong><span>상단 부착</span></div>' +
              '<div class="mui67-sticky-row"><strong>04. Motion</strong><span>컨텍스트 유지</span></div>' +
              '<div class="mui67-sticky-row"><strong>05. Release</strong><span>끝까지 도달</span></div>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls">' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="sticky-jump" data-dir="down">↓ 스크롤 체험</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 5. Bento Grid */
  V.registerCardVisual("ch06-09-bento-grid", function () {
    return (
      '<div data-mini-ui="ch06-09-bento-grid" class="mui67 mui67-bento">' +
        '<div class="mui67-bento-grid">' +
          '<button type="button" class="mui67-bento-cell mui67-bento-kpi is-picked" data-mini-act="bento-focus">' +
            '<span class="mui67-bento-kicker">Uptime</span>' +
            '<span class="mui67-bento-num">99.98%</span>' +
            '<span class="mui67-bento-delta">▲ +0.4%</span>' +
          "</button>" +
          '<button type="button" class="mui67-bento-cell" data-mini-act="bento-focus">' +
            '<span class="mui67-bento-kicker">Velocity</span>' +
            '<span class="mui67-bento-bars" aria-hidden="true">' +
              '<span style="height:40%"></span>' +
              '<span style="height:64%"></span>' +
              '<span style="height:52%"></span>' +
              '<span style="height:82%"></span>' +
              '<span style="height:100%"></span>' +
            "</span>" +
          "</button>" +
          '<button type="button" class="mui67-bento-cell mui67-bento-icon" data-mini-act="bento-focus" aria-label="빠른 실행">⌘</button>' +
          '<button type="button" class="mui67-bento-cell mui67-bento-wide" data-mini-act="bento-focus">' +
            '<span class="mui67-bento-kicker">Sync</span>' +
            '<span class="mui67-bento-meter"><i></i></span>' +
            '<span class="mui67-bento-kicker">72%</span>' +
          "</button>" +
        "</div>" +
      "</div>"
    );
  });

  /* 6. Masonry Grid */
  V.registerCardVisual("ch06-10-masonry-grid", function () {
    return (
      '<div data-mini-ui="ch06-10-masonry-grid" class="mui67 mui67-masonry">' +
        '<div class="mui67-masonry-cols" role="group" aria-label="3열 핀터레스트형 메이슨리 그리드">' +
          '<div class="mui67-masonry-col">' +
            '<div class="mui67-masonry-pin mui67-pin-h1"><div class="mui67-masonry-img mui67-masonry-img--a"></div><div class="mui67-masonry-cap"></div></div>' +
            '<div class="mui67-masonry-pin mui67-pin-h2"><div class="mui67-masonry-img mui67-masonry-img--b"></div><div class="mui67-masonry-cap"></div></div>' +
          "</div>" +
          '<div class="mui67-masonry-col">' +
            '<div class="mui67-masonry-pin mui67-pin-h3"><div class="mui67-masonry-img mui67-masonry-img--c"></div><div class="mui67-masonry-cap"></div></div>' +
            '<div class="mui67-masonry-pin mui67-pin-h4"><div class="mui67-masonry-img mui67-masonry-img--d"></div><div class="mui67-masonry-cap"></div></div>' +
          "</div>" +
          '<div class="mui67-masonry-col">' +
            '<div class="mui67-masonry-pin mui67-pin-h5"><div class="mui67-masonry-img mui67-masonry-img--e"></div><div class="mui67-masonry-cap"></div></div>' +
            '<div class="mui67-masonry-pin mui67-pin-h6"><div class="mui67-masonry-img mui67-masonry-img--f"></div><div class="mui67-masonry-cap"></div></div>' +
          "</div>" +
        "</div>" +
      "</div>"
    );
  });

  /* 7. Aspect Ratio */
  V.registerCardVisual("ch06-11-aspect-ratio", function () {
    return (
      '<div data-mini-ui="ch06-11-aspect-ratio" class="mui67 mui67-aspect" data-ratio="16-9">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-aspect-box">' +
            '<span class="mui67-aspect-val" data-aspect-val>16:9</span>' +
            '<span class="mui67-aspect-sub">aspect-ratio</span>' +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="화면 비율 선택">' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="aspect-mode" data-val="16-9" aria-pressed="true">16:9</button>' +
          '<button type="button" class="mui67-btn" data-mini-act="aspect-mode" data-val="4-3" aria-pressed="false">4:3</button>' +
          '<button type="button" class="mui67-btn" data-mini-act="aspect-mode" data-val="1-1" aria-pressed="false">1:1</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 8. Z-Index & Stacking Context */
  V.registerCardVisual("ch06-12-z-index-stacking-context", function () {
    return (
      '<div data-mini-ui="ch06-12-z-index-stacking-context" class="mui67 mui67-z">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-z-deck">' +
            '<button type="button" class="mui67-z-card" data-mini-act="z-raise" data-layer="1">' +
              '<span class="mui67-z-head"><span>z: 1</span><span class="mui67-z-pill" data-z-pill>Base</span></span>' +
              '<span class="mui67-z-sub">클릭해 맨 위로</span>' +
            "</button>" +
            '<button type="button" class="mui67-z-card" data-mini-act="z-raise" data-layer="2">' +
              '<span class="mui67-z-head"><span>z: 10</span><span class="mui67-z-pill" data-z-pill>Card</span></span>' +
              '<span class="mui67-z-sub">클릭해 맨 위로</span>' +
            "</button>" +
            '<button type="button" class="mui67-z-card is-top" data-mini-act="z-raise" data-layer="3">' +
              '<span class="mui67-z-head"><span>z: 30</span><span class="mui67-z-pill" data-z-pill>TOP</span></span>' +
              '<span class="mui67-z-sub">최상단 레이어</span>' +
            "</button>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  });

  /* ========================================================================
     CH07: 타이포·시각 스타일 (13개 전원)
     ======================================================================== */

  /* 9. Visual Hierarchy */
  V.registerCardVisual("ch07-01-visual-hierarchy", function () {
    return (
      '<div data-mini-ui="ch07-01-visual-hierarchy" class="mui67 mui67-hier">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-hier-card">' +
            '<span class="mui67-hier-kicker">NEW RELEASE</span>' +
            '<div class="mui67-hier-title">Pro Workspace</div>' +
            '<span class="mui67-hier-meta">월 ₩19,000 · 팀 5석 · 실시간 협업</span>' +
            '<div class="mui67-hier-actions">' +
              '<button type="button" class="mui67-hier-cta" data-mini-act="noop">시작하기</button>' +
              '<button type="button" class="mui67-hier-ghost" data-mini-act="noop">요금 비교</button>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  });

  /* 10. Type Scale (20px / 14px / 11px) */
  V.registerCardVisual("ch07-02-type-scale", function () {
    return (
      '<div data-mini-ui="ch07-02-type-scale" class="mui67 mui67-scale">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-scale-list">' +
            '<div class="mui67-scale-row"><span class="mui67-scale-tag">20px</span><span class="mui67-scale-h1">H1 Headline</span></div>' +
            '<div class="mui67-scale-row"><span class="mui67-scale-tag">14px</span><span class="mui67-scale-body">Body 본문 가독성 기준</span></div>' +
            '<div class="mui67-scale-row"><span class="mui67-scale-tag">11px</span><span class="mui67-scale-cap">Caption · 보조 메타 정보</span></div>' +
          "</div>" +
        "</div>" +
      "</div>"
    );
  });

  /* 11. Line Height / Leading (1.1 vs 1.6) */
  V.registerCardVisual("ch07-03-line-height-leading", function () {
    return (
      '<div data-mini-ui="ch07-03-line-height-leading" class="mui67 mui67-lh" data-lh="relaxed">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-lh-card">' +
            '<p class="mui67-lh-text">적절한 행간은 시선이 다음 줄로 자연스럽게 이동하게 돕고 장문 피로도를 크게 줄여줍니다.</p>' +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="행간 선택">' +
          '<button type="button" class="mui67-btn" data-mini-act="line-height" data-val="tight" aria-pressed="false">1.1 답답</button>' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="line-height" data-val="relaxed" aria-pressed="true">1.6 권장</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 12. Letter Spacing / Tracking (-0.03em / 0 / +0.12em) */
  V.registerCardVisual("ch07-04-letter-spacing-tracking", function () {
    return (
      '<div data-mini-ui="ch07-04-letter-spacing-tracking" class="mui67 mui67-ls" data-ls="normal">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-ls-card">' +
            '<div class="mui67-ls-sample">DESIGN SYSTEM</div>' +
            '<div class="mui67-ls-meta" data-ls-spec>letter-spacing: 0em</div>' +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="자간 선택">' +
          '<button type="button" class="mui67-btn" data-mini-act="letter-spacing" data-val="tight" aria-pressed="false">-0.03em</button>' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="letter-spacing" data-val="normal" aria-pressed="true">0</button>' +
          '<button type="button" class="mui67-btn" data-mini-act="letter-spacing" data-val="wide" aria-pressed="false">+0.12em</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 13. Measure (45ch vs 95ch) */
  V.registerCardVisual("ch07-05-measure", function () {
    return (
      '<div data-mini-ui="ch07-05-measure" class="mui67 mui67-measure" data-measure="opt">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-measure-sheet">' +
            '<div class="mui67-measure-col">' +
              '<p class="mui67-measure-p">한 줄의 길이가 45~75자 사이일 때 눈이 줄바꿈 지점을 놓치지 않고 편안하게 문장을 읽습니다.</p>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="행 길이 선택">' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="measure-mode" data-val="opt" aria-pressed="true">45ch 최적</button>' +
          '<button type="button" class="mui67-btn" data-mini-act="measure-mode" data-val="wide" aria-pressed="false">95ch 과다</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 14. Truncation / Ellipsis */
  V.registerCardVisual("ch07-06-truncation-ellipsis", function () {
    return (
      '<div data-mini-ui="ch07-06-truncation-ellipsis" class="mui67 mui67-trunc" data-expanded="false">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-trunc-card">' +
            '<div class="mui67-trunc-kicker">text-overflow: ellipsis</div>' +
            '<p class="mui67-trunc-text">디자인 시스템 v4.2 멀티 브랜드 다크 모드 토큰 통합 마이그레이션 가이드</p>' +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls">' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="trunc-toggle" aria-pressed="false">펼치기</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 15. Tabular Figures (tabular-nums) */
  V.registerCardVisual("ch07-07-tabular-figures-tabular-nums", function () {
    return (
      '<div data-mini-ui="ch07-07-tabular-figures-tabular-nums" class="mui67 mui67-tab" data-tabular="on">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-tab-card">' +
            '<div class="mui67-tab-row"><span>Plan A</span><span class="mui67-tab-num">1,111.00</span></div>' +
            '<div class="mui67-tab-row"><span>Plan B</span><span class="mui67-tab-num">8,888.00</span></div>' +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="등폭 숫자 토글">' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="tabular-toggle" data-val="on" aria-pressed="true">tabular ON</button>' +
          '<button type="button" class="mui67-btn" data-mini-act="tabular-toggle" data-val="off" aria-pressed="false">OFF</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 16. Semantic Color */
  V.registerCardVisual("ch07-08-semantic-color", function () {
    return (
      '<div data-mini-ui="ch07-08-semantic-color" class="mui67 mui67-sem">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-sem-grid">' +
            '<div class="mui67-sem-badge mui67-sem-badge--success"><span>Success</span><span class="mui67-sem-code">AA</span></div>' +
            '<div class="mui67-sem-badge mui67-sem-badge--warning"><span>Warning</span><span class="mui67-sem-code">AA</span></div>' +
            '<div class="mui67-sem-badge mui67-sem-badge--danger"><span>Danger</span><span class="mui67-sem-code">AA</span></div>' +
            '<div class="mui67-sem-badge mui67-sem-badge--info"><span>Info</span><span class="mui67-sem-code">AA</span></div>' +
          "</div>" +
        "</div>" +
      "</div>"
    );
  });

  /* 17. Surface / On-Surface */
  V.registerCardVisual("ch07-09-surface-on-surface", function () {
    return (
      '<div data-mini-ui="ch07-09-surface-on-surface" class="mui67 mui67-surf">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-surf-pair">' +
            '<div class="mui67-surf-card mui67-surf-card--light">' +
              '<span class="mui67-surf-tag">Light Surface</span>' +
              '<span class="mui67-surf-heading">On-Surface</span>' +
              '<span class="mui67-surf-ratio">17.8:1 AAA</span>' +
            "</div>" +
            '<div class="mui67-surf-card mui67-surf-card--dark">' +
              '<span class="mui67-surf-tag">Dark Surface</span>' +
              '<span class="mui67-surf-heading">On-Surface</span>' +
              '<span class="mui67-surf-ratio">16.2:1 AAA</span>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  });

  /* 18. Elevation (Lv.0 / Lv.2 / Lv.4) */
  V.registerCardVisual("ch07-10-elevation", function () {
    return (
      '<div data-mini-ui="ch07-10-elevation" class="mui67 mui67-elev" data-elev="2">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-elev-card">' +
            '<span class="mui67-elev-title">Elevated Card</span>' +
            '<span class="mui67-elev-spec" data-elev-spec>Lv.2 · 6dp</span>' +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="고도 단계 선택">' +
          '<button type="button" class="mui67-btn" data-mini-act="elev-level" data-val="0" aria-pressed="false">Lv.0</button>' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="elev-level" data-val="2" aria-pressed="true">Lv.2</button>' +
          '<button type="button" class="mui67-btn" data-mini-act="elev-level" data-val="4" aria-pressed="false">Lv.4</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 19. Glassmorphism (Full-bleed Orbs + Real backdrop-filter) */
  V.registerCardVisual("ch07-11-glassmorphism", function () {
    return (
      '<div data-mini-ui="ch07-11-glassmorphism" class="mui67 mui67-glass" data-glass-bg="dark">' +
        '<span class="mui67-glass-orb mui67-glass-orb--1" aria-hidden="true"></span>' +
        '<span class="mui67-glass-orb mui67-glass-orb--2" aria-hidden="true"></span>' +
        '<div class="mui67-stage">' +
          '<div class="mui67-glass-pane">' +
            '<span class="mui67-glass-title">Frosted Glass</span>' +
            '<span class="mui67-glass-spec">blur(12px) saturate(160%)</span>' +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="유리 배경 밝기 전환">' +
          '<button type="button" class="mui67-btn" data-mini-act="glass-bg" data-val="light" aria-pressed="false">밝은 배경</button>' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="glass-bg" data-val="dark" aria-pressed="true">어두운 배경</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 20. Skeuomorphism / Flat / Neumorphism */
  V.registerCardVisual("ch07-12-skeuomorphism-flat-neumorphism", function () {
    return (
      '<div data-mini-ui="ch07-12-skeuomorphism-flat-neumorphism" class="mui67 mui67-style" data-style="neuro">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-style-widget">' +
            '<span class="mui67-style-knob" aria-hidden="true">●</span>' +
            '<div class="mui67-style-copy">' +
              '<span class="mui67-style-name" data-style-name>Neumorphism</span>' +
              '<span class="mui67-style-desc" data-style-desc>Dual soft shadow</span>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="시각 스타일 전환">' +
          '<button type="button" class="mui67-btn" data-mini-act="style-mode" data-val="skeuo" aria-pressed="false">Skeuo</button>' +
          '<button type="button" class="mui67-btn" data-mini-act="style-mode" data-val="flat" aria-pressed="false">Flat</button>' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="style-mode" data-val="neuro" aria-pressed="true">Neuro</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* 21. Whitespace / Negative Space */
  V.registerCardVisual("ch07-13-whitespace-negative-space", function () {
    return (
      '<div data-mini-ui="ch07-13-whitespace-negative-space" class="mui67 mui67-ws" data-ws="airy">' +
        '<div class="mui67-stage">' +
          '<div class="mui67-ws-card">' +
            '<span class="mui67-ws-title">Editorial Balance</span>' +
            '<span class="mui67-ws-sub">여백이 시선과 고급감을 만듭니다</span>' +
          "</div>" +
        "</div>" +
        '<div class="mui67-controls" role="group" aria-label="여백 밀도 전환">' +
          '<button type="button" class="mui67-btn" data-mini-act="ws-mode" data-val="tight" aria-pressed="false">밀집 4px</button>' +
          '<button type="button" class="mui67-btn is-active" data-mini-act="ws-mode" data-val="airy" aria-pressed="true">여유 16px</button>' +
        "</div>" +
      "</div>"
    );
  });

  /* ========================================================================
     Single Delegated Click Handler (capture phase so it runs before #term-list)
     ======================================================================== */

  function setGroupActive(root, actName, activeBtn) {
    var btns = root.querySelectorAll('[data-mini-act="' + actName + '"]');
    for (var i = 0; i < btns.length; i += 1) {
      var isCurrent = btns[i] === activeBtn;
      btns[i].classList.toggle("is-active", isCurrent);
      btns[i].setAttribute("aria-pressed", isCurrent ? "true" : "false");
    }
  }

  document.addEventListener(
    "click",
    function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== "function") return;
      var btn = target.closest("[data-mini-act]");
      if (!btn) return;
      var root = btn.closest("[data-mini-ui]");
      if (!root || !root.classList.contains("mui67")) return;

      var act = btn.getAttribute("data-mini-act");
      var val = btn.getAttribute("data-val") || "";

      if (act === "grid-cols") {
        root.setAttribute("data-cols", val);
        setGroupActive(root, act, btn);
        var gridLabel = root.querySelector("[data-grid-label]");
        if (gridLabel) {
          var gMap = { "4": "4 cols · gutter 8px", "6": "6 cols · gutter 6px", "12": "12 cols · gutter 4px" };
          gridLabel.textContent = gMap[val] || val + " cols";
        }
        return;
      }

      if (act === "space-scale") {
        root.setAttribute("data-space", val);
        setGroupActive(root, act, btn);
        var badge = root.querySelector("[data-space-badge]");
        var spec = root.querySelector("[data-space-spec]");
        if (badge) badge.textContent = val;
        if (spec) spec.textContent = "pad " + val + "px · gap " + val + "px";
        return;
      }

      if (act === "bleed-mode") {
        root.setAttribute("data-bleed", val);
        setGroupActive(root, act, btn);
        var tag = root.querySelector("[data-bleed-tag]");
        if (tag) tag.textContent = val === "boxed" ? "Margin 22px" : "100% Edge";
        return;
      }

      if (act === "sticky-jump") {
        var scroller = root.querySelector("[data-sticky-scroller]");
        if (!scroller) return;
        var atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 6;
        var nextTop = atBottom ? 0 : scroller.scrollHeight;
        if (typeof scroller.scrollTo === "function") {
          scroller.scrollTo({ top: nextTop, behavior: "smooth" });
        } else {
          scroller.scrollTop = nextTop;
        }
        btn.textContent = atBottom ? "↓ 스크롤 체험" : "↑ 맨 위로";
        return;
      }

      if (act === "bento-focus") {
        var cells = root.querySelectorAll(".mui67-bento-cell");
        for (var c = 0; c < cells.length; c += 1) {
          cells[c].classList.toggle("is-picked", cells[c] === btn);
        }
        return;
      }

      if (act === "aspect-mode") {
        root.setAttribute("data-ratio", val);
        setGroupActive(root, act, btn);
        var ratioEl = root.querySelector("[data-aspect-val]");
        if (ratioEl) ratioEl.textContent = val.replace("-", ":");
        return;
      }

      if (act === "z-raise") {
        var cards = root.querySelectorAll(".mui67-z-card");
        var defaultPills = { "1": "Base", "2": "Card", "3": "Modal" };
        for (var z = 0; z < cards.length; z += 1) {
          var isTop = cards[z] === btn;
          cards[z].classList.toggle("is-top", isTop);
          var pill = cards[z].querySelector("[data-z-pill]");
          if (pill) {
            var layer = cards[z].getAttribute("data-layer") || "1";
            pill.textContent = isTop ? "TOP" : defaultPills[layer] || "Layer";
          }
        }
        return;
      }

      if (act === "line-height") {
        root.setAttribute("data-lh", val);
        setGroupActive(root, act, btn);
        return;
      }

      if (act === "letter-spacing") {
        root.setAttribute("data-ls", val);
        setGroupActive(root, act, btn);
        var lsSpec = root.querySelector("[data-ls-spec]");
        if (lsSpec) {
          var lsMap = { tight: "letter-spacing: -0.03em", normal: "letter-spacing: 0em", wide: "letter-spacing: +0.12em" };
          lsSpec.textContent = lsMap[val] || "letter-spacing: 0em";
        }
        return;
      }

      if (act === "measure-mode") {
        root.setAttribute("data-measure", val);
        setGroupActive(root, act, btn);
        return;
      }

      if (act === "trunc-toggle") {
        var expanded = root.getAttribute("data-expanded") === "true";
        var nextExpanded = !expanded;
        root.setAttribute("data-expanded", nextExpanded ? "true" : "false");
        btn.setAttribute("aria-pressed", nextExpanded ? "true" : "false");
        btn.textContent = nextExpanded ? "접기" : "펼치기";
        return;
      }

      if (act === "tabular-toggle") {
        root.setAttribute("data-tabular", val);
        setGroupActive(root, act, btn);
        return;
      }

      if (act === "elev-level") {
        root.setAttribute("data-elev", val);
        setGroupActive(root, act, btn);
        var elevSpec = root.querySelector("[data-elev-spec]");
        if (elevSpec) {
          var elevMap = { "0": "Lv.0 · 0dp", "2": "Lv.2 · 6dp", "4": "Lv.4 · 16dp" };
          elevSpec.textContent = elevMap[val] || "Lv." + val;
        }
        return;
      }

      if (act === "glass-bg") {
        root.setAttribute("data-glass-bg", val);
        setGroupActive(root, act, btn);
        return;
      }

      if (act === "style-mode") {
        root.setAttribute("data-style", val);
        setGroupActive(root, act, btn);
        var styleName = root.querySelector("[data-style-name]");
        var styleDesc = root.querySelector("[data-style-desc]");
        var styleInfo = {
          skeuo: ["Skeuomorphism", "Glossy bevel · depth"],
          flat: ["Flat Design", "Solid fill · 0 shadow"],
          neuro: ["Neumorphism", "Dual soft shadow"]
        };
        var pair = styleInfo[val];
        if (pair) {
          if (styleName) styleName.textContent = pair[0];
          if (styleDesc) styleDesc.textContent = pair[1];
        }
        return;
      }

      if (act === "ws-mode") {
        root.setAttribute("data-ws", val);
        setGroupActive(root, act, btn);
      }
    },
    true
  );
})();
