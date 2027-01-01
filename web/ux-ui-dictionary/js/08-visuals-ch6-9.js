/* 08-visuals-ch6-9.js — Bespoke SVG Card Visuals for Chapters 6–9 */
(function () {
  "use strict";

  if (!window.UXDictVisuals) return;
  var V = window.UXDictVisuals;
  var kit = V.diagramKit;

  /* ========================================================================
     CHAPTER 6: Layout, Grid & Responsive (18 bespoke SVG diagrams)
     ======================================================================== */

  /* 6.1 12-Column Grid (Columns / Gutters / Margins) */
  V.registerCardVisual("ch06-01-grid-system-column-gutter-margin", function () {
    var cols = "";
    for (var i = 0; i < 12; i += 1) {
      var x = 28 + i * 15.5;
      cols +=
        '<rect x="' +
        x.toFixed(1) +
        '" y="18" width="11.5" height="68" rx="1.5" fill="var(--cat-accent)" opacity="0.22" stroke="var(--cat-accent)" stroke-width="1"/>';
    }
    return kit.uxSvg(
      "12-Column Grid: Margin, Column, Gutter 구조",
      '<rect x="14" y="14" width="212" height="76" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="14" y="14" width="14" height="76" rx="2" fill="var(--cat-accent-soft)" opacity="0.7"/>' +
        '<rect x="212" y="14" width="14" height="76" rx="2" fill="var(--cat-accent-soft)" opacity="0.7"/>' +
        cols +
        '<line x1="14" y1="98" x2="28" y2="98" stroke="var(--on-surface-muted)" stroke-width="1.5"/>' +
        '<text x="21" y="108" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Margin</text>' +
        '<text x="120" y="108" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">12 Columns + Gutters</text>'
    );
  });

  /* 6.2 4px / 8px Spacing Scale */
  V.registerCardVisual("ch06-02-4px-8px-spacing-scale", function () {
    var steps = [
      { lbl: "4", w: 6, x: 24 },
      { lbl: "8", w: 12, x: 42 },
      { lbl: "16", w: 22, x: 66 },
      { lbl: "24", w: 32, x: 100 },
      { lbl: "32", w: 42, x: 144 },
      { lbl: "48", w: 28, x: 196 }
    ];
    var bars = "";
    for (var i = 0; i < steps.length; i += 1) {
      var s = steps[i];
      var h = 12 + i * 9;
      var y = 80 - h;
      bars +=
        '<rect x="' +
        s.x +
        '" y="' +
        y +
        '" width="' +
        s.w +
        '" height="' +
        h +
        '" rx="3" fill="var(--cat-accent)" opacity="' +
        (0.32 + i * 0.12).toFixed(2) +
        '" stroke="var(--cat-accent)" stroke-width="1"/>' +
        '<text x="' +
        (s.x + s.w / 2).toFixed(1) +
        '" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">' +
        s.lbl +
        "</text>";
    }
    return kit.uxSvg(
      "4px / 8px Spacing Scale 시각 리듬",
      '<line x1="18" y1="80" x2="226" y2="80" stroke="var(--border)" stroke-width="1.5"/>' +
        bars +
        '<text x="120" y="107" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--cat-accent)">4px / 8px Base Unit</text>'
    );
  });

  /* 6.3 Responsive vs Adaptive Design */
  V.registerCardVisual("ch06-03-responsive-vs-adaptive-design", function () {
    return kit.uxSvg(
      "Responsive 유동형 vs Adaptive 고정 단계 비교",
      '<rect x="14" y="16" width="98" height="72" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="22" y="28" width="82" height="16" rx="3" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1"/>' +
        '<rect x="22" y="50" width="38" height="28" rx="3" fill="var(--cat-accent)" opacity="0.28"/>' +
        '<rect x="66" y="50" width="38" height="28" rx="3" fill="var(--cat-accent)" opacity="0.28"/>' +
        '<path d="M18 22h90" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<text x="63" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Responsive (Fluid)</text>' +
        '<rect x="128" y="22" width="34" height="66" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="133" y="30" width="24" height="16" rx="2" fill="var(--cat-accent-soft)"/>' +
        '<rect x="133" y="50" width="24" height="28" rx="2" fill="var(--border-subtle)"/>' +
        '<rect x="170" y="16" width="56" height="72" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="176" y="24" width="44" height="16" rx="2" fill="var(--cat-accent-soft)"/>' +
        '<rect x="176" y="45" width="20" height="36" rx="2" fill="var(--border-subtle)"/>' +
        '<rect x="200" y="45" width="20" height="36" rx="2" fill="var(--border-subtle)"/>' +
        '<text x="177" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">Adaptive (Snaps)</text>'
    );
  });

  /* 6.4 Breakpoint */
  V.registerCardVisual("ch06-04-breakpoint", function () {
    return kit.uxSvg(
      "Breakpoint 뷰포트 너비 기준점 640px, 768px, 1024px",
      '<rect x="18" y="18" width="204" height="62" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="18" y="18" width="136" height="62" rx="6" fill="var(--cat-accent-soft)" opacity="0.45"/>' +
        '<rect x="18" y="18" width="76" height="62" rx="6" fill="var(--cat-accent-soft)" opacity="0.85"/>' +
        '<line x1="94" y1="12" x2="94" y2="86" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<line x1="154" y1="12" x2="154" y2="86" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<text x="56" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">SM</text>' +
        '<text x="124" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">MD</text>' +
        '<text x="188" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface-muted)">LG+</text>' +
        '<text x="94" y="101" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">640px</text>' +
        '<text x="154" y="101" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">1024px</text>'
    );
  });

  /* 6.5 Mobile-First */
  V.registerCardVisual("ch06-05-mobile-first", function () {
    return kit.uxSvg(
      "Mobile-First 모바일에서 태블릿·데스크톱으로 점진 확장",
      '<rect x="20" y="34" width="32" height="52" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="25" y="42" width="22" height="14" rx="2" fill="var(--cat-accent)"/>' +
        '<rect x="25" y="60" width="22" height="18" rx="2" fill="var(--surface)" stroke="var(--cat-accent-border)"/>' +
        '<path d="M58 60h12m-4-4 4 4-4 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="76" y="24" width="52" height="62" rx="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="82" y="32" width="40" height="14" rx="2" fill="var(--cat-accent)" opacity="0.65"/>' +
        '<rect x="82" y="50" width="18" height="28" rx="2" fill="var(--cat-accent-soft)"/>' +
        '<rect x="104" y="50" width="18" height="28" rx="2" fill="var(--cat-accent-soft)"/>' +
        '<path d="M134 60h12m-4-4 4 4-4 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="152" y="16" width="70" height="70" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="158" y="24" width="58" height="14" rx="2" fill="var(--cat-accent-soft)"/>' +
        '<rect x="158" y="42" width="16" height="36" rx="2" fill="var(--border-subtle)"/>' +
        '<rect x="178" y="42" width="18" height="36" rx="2" fill="var(--border-subtle)"/>' +
        '<rect x="200" y="42" width="16" height="36" rx="2" fill="var(--border-subtle)"/>' +
        '<text x="120" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">375px → 768px → 1280px</text>'
    );
  });

  /* 6.6 Safe Area (Phone Notch + Home Indicator) */
  V.registerCardVisual("ch06-06-safe-area", function () {
    return kit.uxSvg(
      "Safe Area 모바일 노치와 하단 홈 인디케이터 안전 영역",
      '<rect x="82" y="8" width="76" height="96" rx="14" fill="var(--surface)" stroke="var(--on-surface)" stroke-width="1.5"/>' +
        '<rect x="104" y="13" width="32" height="6" rx="3" fill="var(--on-surface)"/>' +
        '<rect x="86" y="10" width="68" height="15" rx="6" fill="var(--danger)" opacity="0.22"/>' +
        '<rect x="86" y="88" width="68" height="13" rx="6" fill="var(--danger)" opacity="0.22"/>' +
        '<rect x="88" y="27" width="64" height="59" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<text x="120" y="59" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">SAFE AREA</text>' +
        '<rect x="105" y="95" width="30" height="3" rx="1.5" fill="var(--on-surface)"/>' +
        '<text x="42" y="21" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--danger)">inset-top</text>' +
        '<line x1="65" y1="18" x2="84" y2="18" stroke="var(--danger)" stroke-width="1"/>' +
        '<text x="198" y="97" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--danger)">inset-bot</text>' +
        '<line x1="156" y1="95" x2="173" y2="95" stroke="var(--danger)" stroke-width="1"/>'
    );
  });

  /* 6.7 Full-bleed */
  V.registerCardVisual("ch06-07-full-bleed", function () {
    return kit.uxSvg(
      "Full-bleed 좌우 여백 없이 화면 끝까지 채우는 배치",
      '<rect x="24" y="12" width="192" height="84" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<line x1="46" y1="12" x2="46" y2="96" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 2"/>' +
        '<line x1="194" y1="12" x2="194" y2="96" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 2"/>' +
        '<rect x="46" y="18" width="148" height="10" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="24" y="34" width="192" height="36" fill="var(--cat-accent)" opacity="0.82"/>' +
        '<text x="120" y="55" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--cat-on-accent, #fff)">EDGE TO EDGE (100%)</text>' +
        '<rect x="46" y="76" width="148" height="12" rx="3" fill="var(--border-subtle)"/>' +
        '<text x="120" y="108" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Breaks container margin</text>'
    );
  });

  /* 6.8 Sticky / Fixed Positioning */
  V.registerCardVisual("ch06-08-sticky-fixed-positioning", function () {
    return kit.uxSvg(
      "Sticky 스크롤 임계점 고정 vs Fixed 뷰포트 상시 고정",
      '<rect x="18" y="14" width="92" height="74" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="22" y="18" width="84" height="14" rx="3" fill="var(--cat-accent)"/>' +
        '<text x="64" y="28" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent, #fff)">STICKY TOP</text>' +
        '<rect x="26" y="38" width="76" height="12" rx="2" fill="var(--border-subtle)"/>' +
        '<rect x="26" y="54" width="76" height="12" rx="2" fill="var(--border-subtle)"/>' +
        '<rect x="26" y="70" width="54" height="10" rx="2" fill="var(--border-subtle)"/>' +
        '<text x="64" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">Sticky</text>' +
        '<rect x="130" y="14" width="92" height="74" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="138" y="22" width="76" height="12" rx="2" fill="var(--border-subtle)"/>' +
        '<rect x="138" y="38" width="76" height="12" rx="2" fill="var(--border-subtle)"/>' +
        '<rect x="138" y="54" width="60" height="12" rx="2" fill="var(--border-subtle)"/>' +
        '<circle cx="206" cy="72" r="11" fill="var(--cat-accent)"/>' +
        '<text x="206" y="75" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent, #fff)">+</text>' +
        '<text x="176" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">Fixed (Viewport)</text>'
    );
  });

  /* 6.9 Bento Grid */
  V.registerCardVisual("ch06-09-bento-grid", function () {
    return kit.uxSvg(
      "Bento Grid 다양한 크기의 둥근 모듈 격자 배치",
      '<rect x="24" y="12" width="92" height="52" rx="8" fill="var(--cat-accent)" opacity="0.88"/>' +
        '<rect x="122" y="12" width="44" height="24" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="172" y="12" width="44" height="52" rx="8" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="122" y="40" width="44" height="24" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="24" y="70" width="44" height="26" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="74" y="70" width="142" height="26" rx="8" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<text x="120" y="108" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface-muted)">Bento Grid</text>'
    );
  });

  /* 6.10 Masonry Grid */
  V.registerCardVisual("ch06-10-masonry-grid", function () {
    return kit.uxSvg(
      "Masonry Grid 높이가 다른 카드를 빈틈없이 쌓는 격자",
      '<rect x="26" y="12" width="56" height="36" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="26" y="54" width="56" height="40" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="92" y="12" width="56" height="54" rx="5" fill="var(--cat-accent)" opacity="0.82"/>' +
        '<rect x="92" y="72" width="56" height="22" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<rect x="158" y="12" width="56" height="24" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="158" y="42" width="56" height="52" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="120" y="107" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">Variable-Height Masonry</text>'
    );
  });

  /* 6.11 Aspect Ratio (16:9 / 4:3 / 1:1) */
  V.registerCardVisual("ch06-11-aspect-ratio", function () {
    return kit.uxSvg(
      "Aspect Ratio 16:9, 4:3, 1:1 비율 비교",
      '<rect x="16" y="28" width="80" height="45" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<line x1="16" y1="28" x2="96" y2="73" stroke="var(--cat-accent)" stroke-width="1" stroke-dasharray="3 2"/>' +
        '<text x="56" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--cat-accent)">16:9</text>' +
        '<rect x="106" y="25" width="64" height="48" rx="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="138" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--on-surface)">4:3</text>' +
        '<rect x="180" y="25" width="46" height="46" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="203" y="52" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--on-surface-muted)">1:1</text>' +
        '<text x="120" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Prevents CLS layout shift</text>'
    );
  });

  /* 6.12 Z-index / Stacking Context */
  V.registerCardVisual("ch06-12-z-index-stacking-context", function () {
    return kit.uxSvg(
      "Z-index Stacking Context 레이어 쌓임 순서",
      '<polygon points="120,66 192,82 120,98 48,82" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<polygon points="120,48 192,64 120,80 48,64" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<polygon points="120,30 192,46 120,62 48,46" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<polygon points="120,12 192,28 120,44 48,28" fill="var(--cat-accent)"/>' +
        '<text x="202" y="31" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Toast</text>' +
        '<text x="202" y="49" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface)">Modal</text>' +
        '<text x="202" y="67" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Sticky</text>' +
        '<text x="202" y="85" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Base</text>'
    );
  });

  /* 6.13 Flexbox vs Grid — one-direction flex lines vs two-direction grid tracks */
  V.registerCardVisual("ch06-13-flexbox-vs-grid", function () {
    return kit.uxSvg(
      "Flexbox vs Grid: 플렉스는 줄마다 따로 나누고 그리드는 행과 열을 함께 맞춤",
      '<rect x="12" y="14" width="104" height="66" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        kit.accentBlock(18, 22, 26) + kit.accentBlock(48, 22, 40) + kit.accentBlock(92, 22, 18) +
        kit.accentBlock(18, 44, 52) + kit.accentBlock(74, 44, 36) +
        kit.accentBlock(18, 62, 92) +
        '<path d="M18 40h92" stroke="var(--on-surface-muted)" stroke-width="1" stroke-dasharray="2 2"/>' +
        '<text x="64" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">flex · 한 방향</text>' +
        '<rect x="124" y="14" width="104" height="66" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        kit.accentBlock(130, 22, 28) + kit.accentBlock(162, 22, 28) + kit.accentBlock(194, 22, 28) +
        kit.accentBlock(130, 42, 28) + kit.accentBlock(162, 42, 28) + kit.accentBlock(194, 42, 28) +
        kit.accentBlock(130, 62, 28) + kit.accentBlock(162, 62, 28) +
        '<path d="M160 18v58M192 18v58" stroke="var(--cat-accent)" stroke-width="1" stroke-dasharray="2 2"/>' +
        '<text x="176" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">grid · 행 × 열</text>'
    );
  });

  /* 6.14 Auto-fit Grid — the same minmax() rule yields 4 tracks wide, 2 tracks narrow */
  V.registerCardVisual("ch06-14-auto-fit-grid", function () {
    return kit.uxSvg(
      "Auto-fit Grid: 같은 minmax 규칙으로 넓으면 4칸, 좁으면 2칸",
      '<rect x="12" y="18" width="132" height="50" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        kit.gridTracks(18, 26, 4, 27.5) +
        '<text x="78" y="80" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">4칸</text>' +
        '<rect x="160" y="18" width="68" height="50" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        kit.gridTracks(166, 26, 2, 26) +
        '<text x="194" y="80" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">2칸</text>' +
        '<text x="120" y="100" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">repeat(auto-fit, minmax(16rem, 1fr))</text>'
    );
  });

  /* 6.15 Container Query — one viewport, the card follows its parent's width */
  V.registerCardVisual("ch06-15-container-query", function () {
    return kit.uxSvg(
      "Container Query: 같은 카드가 넓은 본문에서는 가로, 좁은 사이드바에서는 세로 배치",
      '<rect x="10" y="10" width="220" height="74" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="18" y="18" width="136" height="58" rx="4" fill="var(--cat-accent-soft)" opacity="0.5" stroke="var(--cat-accent-border)" stroke-width="1" stroke-dasharray="3 2"/>' +
        '<rect x="26" y="28" width="120" height="38" rx="4" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="32" y="34" width="40" height="26" rx="2" fill="var(--cat-accent)" opacity="0.4"/>' +
        '<rect x="78" y="36" width="60" height="6" rx="3" fill="var(--on-surface-muted)" opacity="0.5"/>' +
        '<rect x="78" y="48" width="44" height="6" rx="3" fill="var(--on-surface-muted)" opacity="0.35"/>' +
        '<rect x="162" y="18" width="60" height="58" rx="4" fill="var(--cat-accent-soft)" opacity="0.5" stroke="var(--cat-accent-border)" stroke-width="1" stroke-dasharray="3 2"/>' +
        '<rect x="170" y="24" width="44" height="46" rx="4" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="175" y="29" width="34" height="18" rx="2" fill="var(--cat-accent)" opacity="0.4"/>' +
        '<rect x="175" y="52" width="34" height="5" rx="2.5" fill="var(--on-surface-muted)" opacity="0.5"/>' +
        '<rect x="175" y="61" width="24" height="5" rx="2.5" fill="var(--on-surface-muted)" opacity="0.35"/>' +
        '<text x="86" y="98" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">본문 컨테이너</text>' +
        '<text x="192" y="98" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">사이드바</text>' +
        '<text x="120" y="109" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">@container · 부모 너비 기준</text>'
    );
  });

  /* 6.16 Fluid Size — clamp(): flat at the minimum, rising with the viewport, flat at the maximum */
  V.registerCardVisual("ch06-16-fluid-size", function () {
    return kit.uxSvg(
      "Fluid Size: clamp()로 글자 크기가 최소값과 최대값 사이에서 화면 폭에 따라 연속으로 커짐",
      '<path d="M30 14v66h190" fill="none" stroke="var(--border)" stroke-width="1.5"/>' +
        '<path d="M30 66H76L170 26H220" fill="none" stroke="var(--cat-accent)" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M30 66h46M170 26h50" stroke="var(--cat-accent)" stroke-width="5" opacity="0.25" stroke-linecap="round"/>' +
        '<text x="34" y="60" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--cat-accent)">최소 1.5rem</text>' +
        '<text x="216" y="20" text-anchor="end" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--cat-accent)">최대 3rem</text>' +
        '<text x="128" y="56" font-family="var(--font-mono)" font-size="8" fill="var(--on-surface-muted)">선호값 1rem + 2.5vw</text>' +
        '<text x="24" y="48" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--on-surface-muted)" transform="rotate(-90 24 48)">글자 크기</text>' +
        '<text x="216" y="90" text-anchor="end" font-family="var(--font-mono)" font-size="8" fill="var(--on-surface-muted)">화면 폭 →</text>' +
        '<text x="120" y="106" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">clamp(최소, 선호, 최대)</text>'
    );
  });

  /* 6.17 Viewport Units — 100vh overflows under an expanded address bar, 100svh fits */
  V.registerCardVisual("ch06-17-viewport-units", function () {
    return kit.uxSvg(
      "Viewport Units: 주소창이 펼쳐지면 100vh 첫 화면의 아래 버튼이 화면 밖으로 밀리고 100svh는 화면 안에 맞음",
      kit.viewportPhone(36, "100vh", 78, false) +
        '<path d="M36 92h64" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="104" y="100" font-family="var(--font-mono)" font-size="8" fill="var(--on-surface-muted)">잘림</text>' +
        kit.viewportPhone(140, "100svh", 62, true)
    );
  });

  /* 6.18 Overflow / Scroll Container — a wide child spills out of the page vs scrolls inside its own box */
  V.registerCardVisual("ch06-18-overflow-scroll-container", function () {
    return kit.uxSvg(
      "Overflow / Scroll Container: 넓은 표가 화면 밖으로 넘쳐 가로 스크롤이 생기는 경우와 표를 감싼 상자 안에서만 스크롤되는 경우",
      '<rect x="14" y="10" width="72" height="80" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="20" y="22" width="60" height="6" rx="3" fill="var(--on-surface-muted)" opacity="0.4"/>' +
        '<rect x="20" y="36" width="96" height="30" rx="3" fill="var(--cat-accent)" opacity="0.3" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M86 36v30" stroke="var(--cat-accent)" stroke-width="1" stroke-dasharray="2 2"/>' +
        '<rect x="20" y="74" width="48" height="6" rx="3" fill="var(--on-surface-muted)" opacity="0.4"/>' +
        '<text x="50" y="104" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">visible · 화면 밖</text>' +
        '<rect x="144" y="10" width="72" height="80" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="150" y="22" width="60" height="6" rx="3" fill="var(--on-surface-muted)" opacity="0.4"/>' +
        '<rect x="150" y="34" width="60" height="36" rx="3" fill="none" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="153" y="37" width="54" height="24" rx="2" fill="var(--cat-accent)" opacity="0.3"/>' +
        '<rect x="153" y="64" width="54" height="3" rx="1.5" fill="var(--border)"/>' +
        '<rect x="153" y="64" width="22" height="3" rx="1.5" fill="var(--cat-accent)"/>' +
        '<rect x="150" y="76" width="48" height="6" rx="3" fill="var(--on-surface-muted)" opacity="0.4"/>' +
        '<text x="180" y="104" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">overflow-x: auto</text>'
    );
  });

  /* ========================================================================
     CHAPTER 7: Typography, Color & Visual Style (13 bespoke SVG diagrams)
     ======================================================================== */

  /* 7.1 Visual Hierarchy */
  V.registerCardVisual("ch07-01-visual-hierarchy", function () {
    return kit.uxSvg(
      "Visual Hierarchy 크기·굵기·대비에 따른 시선 흐름",
      '<rect x="24" y="14" width="192" height="84" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<circle cx="40" cy="33" r="8" fill="var(--cat-accent)"/>' +
        '<text x="40" y="36" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent, #fff)">1</text>' +
        '<rect x="56" y="25" width="128" height="15" rx="4" fill="var(--on-surface)"/>' +
        '<circle cx="40" cy="57" r="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="40" y="60" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">2</text>' +
        '<rect x="56" y="52" width="102" height="9" rx="3" fill="var(--on-surface-muted)" opacity="0.75"/>' +
        '<circle cx="40" cy="79" r="6" fill="var(--surface-container)" stroke="var(--border)"/>' +
        '<text x="40" y="82" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">3</text>' +
        '<rect x="56" y="76" width="72" height="6" rx="3" fill="var(--border)"/>'
    );
  });

  /* 7.2 Type Scale */
  V.registerCardVisual("ch07-02-type-scale", function () {
    return kit.uxSvg(
      "Type Scale Display, Heading, Body, Caption 폰트 크기 단계",
      '<text x="24" y="38" font-family="var(--font-sans)" font-size="24" font-weight="800" fill="var(--cat-accent)">Aa</text>' +
        '<text x="68" y="36" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Display 32px</text>' +
        '<text x="24" y="61" font-family="var(--font-sans)" font-size="18" font-weight="700" fill="var(--on-surface)">Aa</text>' +
        '<text x="68" y="59" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Heading 22px</text>' +
        '<text x="24" y="80" font-family="var(--font-sans)" font-size="13" font-weight="500" fill="var(--on-surface)">Aa</text>' +
        '<text x="68" y="79" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Body 15px</text>' +
        '<text x="24" y="96" font-family="var(--font-sans)" font-size="10" font-weight="500" fill="var(--on-surface-muted)">Aa</text>' +
        '<text x="68" y="95" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Caption 12px</text>' +
        '<line x1="172" y1="22" x2="214" y2="22" stroke="var(--cat-accent)" stroke-width="5" stroke-linecap="round"/>' +
        '<line x1="172" y1="45" x2="204" y2="45" stroke="var(--cat-accent)" stroke-width="4" stroke-linecap="round" opacity="0.75"/>' +
        '<line x1="172" y1="67" x2="196" y2="67" stroke="var(--cat-accent)" stroke-width="3" stroke-linecap="round" opacity="0.55"/>' +
        '<line x1="172" y1="88" x2="188" y2="88" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round" opacity="0.4"/>'
    );
  });

  /* 7.3 Line Height */
  V.registerCardVisual("ch07-03-line-height-leading", function () {
    return kit.uxSvg(
      "Line Height 행간 1.5x 수직 간격 도식",
      '<rect x="24" y="16" width="192" height="72" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="34" y="28" width="136" height="10" rx="3" fill="var(--on-surface)" opacity="0.8"/>' +
        '<rect x="34" y="38" width="136" height="12" fill="var(--cat-accent-soft)"/>' +
        '<rect x="34" y="50" width="122" height="10" rx="3" fill="var(--on-surface)" opacity="0.8"/>' +
        '<rect x="34" y="60" width="122" height="12" fill="var(--cat-accent-soft)"/>' +
        '<rect x="34" y="72" width="94" height="10" rx="3" fill="var(--on-surface)" opacity="0.5"/>' +
        '<line x1="184" y1="38" x2="184" y2="50" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<line x1="179" y1="38" x2="189" y2="38" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<line x1="179" y1="50" x2="189" y2="50" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="198" y="47" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">1.5x</text>' +
        '<text x="120" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Body Leading 1.4 ~ 1.6</text>'
    );
  });

  /* 7.4 Letter Spacing */
  V.registerCardVisual("ch07-04-letter-spacing-tracking", function () {
    return kit.uxSvg(
      "Letter Spacing 제목 좁은 자간 vs 라벨 넓은 자간",
      '<rect x="20" y="20" width="200" height="32" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="32" y="40" font-family="var(--font-sans)" font-size="14" font-weight="800" letter-spacing="-0.6" fill="var(--on-surface)">HEADING</text>' +
        '<line x1="56" y1="24" x2="64" y2="24" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M58 22l-2 2 2 2M62 22l2 2-2 2" fill="none" stroke="var(--cat-accent)" stroke-width="1" stroke-linecap="round"/>' +
        '<text x="208" y="40" text-anchor="end" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">-0.02em</text>' +
        '<rect x="20" y="58" width="200" height="36" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="32" y="81" font-family="var(--font-sans)" font-size="11" font-weight="700" letter-spacing="4.2" fill="var(--cat-accent)">LABEL</text>' +
        '<line x1="42" y1="66" x2="54" y2="66" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M45 63.5l-3 2.5 3 2.5M51 63.5l3 2.5-3 2.5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<text x="208" y="80" text-anchor="end" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">+0.08em</text>' +
        '<text x="120" y="106" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Tracking ↔</text>'
    );
  });

  /* 7.5 Measure (45–75ch / CJK <=40) */
  V.registerCardVisual("ch07-05-measure", function () {
    return kit.uxSvg(
      "Measure 최적 행 길이 영문 45-75자 / 한글 40자 이내",
      '<rect x="22" y="14" width="196" height="68" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="34" y="24" width="132" height="48" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<line x1="42" y1="36" x2="156" y2="36" stroke="var(--on-surface)" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="42" y1="48" x2="152" y2="48" stroke="var(--on-surface)" stroke-width="3" stroke-linecap="round" opacity="0.8"/>' +
        '<line x1="42" y1="60" x2="128" y2="60" stroke="var(--on-surface)" stroke-width="3" stroke-linecap="round" opacity="0.6"/>' +
        '<line x1="170" y1="36" x2="208" y2="36" stroke="var(--danger)" stroke-width="2.2" stroke-dasharray="2 2"/>' +
        '<text x="189" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--danger)">Too</text>' +
        '<text x="189" y="64" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--danger)">wide</text>' +
        '<text x="120" y="99" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">45–75ch (CJK ≤40)</text>'
    );
  });

  /* 7.6 Truncation & Ellipsis */
  V.registerCardVisual("ch07-06-truncation-ellipsis", function () {
    return kit.uxSvg(
      "Truncation & Ellipsis 말줄임표 및 line-clamp 처리",
      '<rect x="22" y="16" width="196" height="28" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="34" y="34" font-family="var(--font-sans)" font-size="11" font-weight="600" fill="var(--on-surface)">Very long title text</text>' +
        '<rect x="168" y="21" width="42" height="18" rx="4" fill="var(--cat-accent-soft)"/>' +
        '<text x="189" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="12" font-weight="800" fill="var(--cat-accent)">...</text>' +
        '<rect x="22" y="52" width="196" height="38" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<line x1="34" y1="64" x2="196" y2="64" stroke="var(--on-surface-muted)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<line x1="34" y1="76" x2="156" y2="76" stroke="var(--on-surface-muted)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<text x="176" y="80" font-family="var(--font-mono)" font-size="11" font-weight="800" fill="var(--cat-accent)">...</text>' +
        '<text x="120" y="104" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">line-clamp &amp; text-overflow</text>'
    );
  });

  /* 7.7 Tabular Figures */
  V.registerCardVisual("ch07-07-tabular-figures-tabular-nums", function () {
    var boxes = "";
    var digits = ["1", "2", ":", "4", "8"];
    for (var i = 0; i < digits.length; i += 1) {
      var x = 44 + i * 31;
      boxes +=
        '<rect x="' +
        x +
        '" y="22" width="26" height="36" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="' +
        (x + 13) +
        '" y="46" text-anchor="middle" font-family="var(--font-mono)" font-size="18" font-weight="800" fill="var(--cat-accent)">' +
        digits[i] +
        "</text>";
    }
    return kit.uxSvg(
      "Tabular Figures 동일 폭 숫자 정렬",
      boxes +
        '<line x1="44" y1="68" x2="194" y2="68" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="120" y="84" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface)">Equal Advance Width</text>' +
        '<text x="120" y="100" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">font-variant-numeric: tabular-nums</text>'
    );
  });

  /* 7.8 Semantic Color */
  V.registerCardVisual("ch07-08-semantic-color", function () {
    return kit.uxSvg(
      "Semantic Color 역할 기반 색상 체계",
      '<rect x="18" y="18" width="44" height="54" rx="6" fill="var(--primary)"/>' +
        '<text x="40" y="86" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">Primary</text>' +
        '<rect x="70" y="18" width="44" height="54" rx="6" fill="var(--success)"/>' +
        '<text x="92" y="86" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">Success</text>' +
        '<rect x="122" y="18" width="44" height="54" rx="6" fill="var(--warning)"/>' +
        '<text x="144" y="86" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">Warning</text>' +
        '<rect x="174" y="18" width="48" height="54" rx="6" fill="var(--danger)"/>' +
        '<text x="198" y="86" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">Danger</text>' +
        '<text x="120" y="103" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Role-based Color Tokens</text>'
    );
  });

  /* 7.9 Surface / On-Surface */
  V.registerCardVisual("ch07-09-surface-on-surface", function () {
    return kit.uxSvg(
      "Surface와 On-Surface Light/Dark 대비 쌍",
      '<rect x="20" y="24" width="92" height="66" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<rect x="30" y="33" width="22" height="4" rx="2" fill="#94a3b8"/>' +
        '<text x="66" y="58" text-anchor="middle" font-family="var(--font-sans)" font-size="19" font-weight="800" fill="#0f172a">Aa</text>' +
        '<text x="66" y="79" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="#334155">LIGHT</text>' +
        '<rect x="128" y="24" width="92" height="66" rx="8" fill="#0f172a" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="138" y="33" width="22" height="4" rx="2" fill="#475569"/>' +
        '<text x="174" y="58" text-anchor="middle" font-family="var(--font-sans)" font-size="19" font-weight="800" fill="#f8fafc">Aa</text>' +
        '<text x="174" y="79" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="#cbd5e1">DARK</text>' +
        '<text x="120" y="105" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Surface ↔ On-Surface</text>'
    );
  });

  /* 7.10 Elevation */
  V.registerCardVisual("ch07-10-elevation", function () {
    return kit.uxSvg(
      "Elevation 0에서 3단계 고도감과 그림자 깊이",
      '<rect x="20" y="54" width="42" height="32" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="41" y="74" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">L0</text>' +
        '<rect x="74" y="44" width="42" height="32" rx="5" fill="var(--on-surface)" opacity="0.08"/>' +
        '<rect x="72" y="40" width="42" height="32" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="93" y="60" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface)">L1</text>' +
        '<rect x="130" y="34" width="42" height="32" rx="5" fill="var(--on-surface)" opacity="0.14"/>' +
        '<rect x="126" y="28" width="42" height="32" rx="5" fill="var(--surface-elevated)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<text x="147" y="48" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">L2</text>' +
        '<rect x="186" y="25" width="42" height="32" rx="5" fill="var(--on-surface)" opacity="0.22"/>' +
        '<rect x="180" y="16" width="42" height="32" rx="5" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="201" y="36" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">L3</text>' +
        '<text x="120" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Shadow + Tonal Surface</text>'
    );
  });

  /* 7.11 Glassmorphism */
  V.registerCardVisual("ch07-11-glassmorphism", function () {
    return kit.uxSvg(
      "Glassmorphism 반투명 유리 질감과 배경 블러",
      '<defs><linearGradient id="d69-glass-g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#1d4ed8"/><stop offset="55%" stop-color="#7e22ce"/><stop offset="100%" stop-color="#d97706"/>' +
        "</linearGradient></defs>" +
        '<rect x="20" y="22" width="200" height="68" rx="8" fill="url(#d69-glass-g)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<circle cx="58" cy="44" r="16" fill="#38bdf8" opacity="0.8"/>' +
        '<circle cx="182" cy="68" r="18" fill="#fb7185" opacity="0.8"/>' +
        '<rect x="42" y="32" width="156" height="48" rx="8" fill="rgba(15,23,42,0.48)" stroke="rgba(248,250,252,0.75)" stroke-width="1.5"/>' +
        '<rect x="54" y="43" width="68" height="7" rx="3.5" fill="#f8fafc" opacity="0.92"/>' +
        '<rect x="54" y="56" width="96" height="5" rx="2.5" fill="#e2e8f0" opacity="0.72"/>' +
        '<rect x="148" y="43" width="38" height="16" rx="4" fill="rgba(15,23,42,0.55)" stroke="rgba(248,250,252,0.5)"/>' +
        '<text x="167" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="#f8fafc">BLUR</text>' +
        '<text x="120" y="105" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">backdrop-filter</text>'
    );
  });

  /* 7.12 Skeuomorphism / Flat / Neumorphism */
  V.registerCardVisual("ch07-12-skeuomorphism-flat-neumorphism", function () {
    return kit.uxSvg(
      "Skeuomorphism, Flat, Neumorphism 스타일 비교",
      '<rect x="16" y="22" width="62" height="62" rx="6" fill="#e2e8f0" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="25" y="33" width="44" height="40" rx="8" fill="#0f172a" opacity="0.22"/>' +
        '<rect x="24" y="31" width="44" height="40" rx="8" fill="var(--cat-accent)" stroke="#334155" stroke-width="1.5"/>' +
        '<rect x="28" y="34" width="36" height="13" rx="4" fill="#f8fafc" opacity="0.32"/>' +
        '<text x="47" y="100" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Skeuo</text>' +
        '<rect x="89" y="22" width="62" height="62" rx="6" fill="var(--surface-container)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="100" y="42" width="40" height="22" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="120" y="100" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">Flat</text>' +
        '<rect x="162" y="22" width="62" height="62" rx="6" fill="#e2e8f0" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="174" y="34" width="42" height="42" rx="11" fill="#94a3b8" opacity="0.55"/>' +
        '<rect x="170" y="30" width="42" height="42" rx="11" fill="#e2e8f0" stroke="#f8fafc" stroke-width="2.2"/>' +
        '<circle cx="191" cy="51" r="9" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.5"/>' +
        '<text x="193" y="100" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Neuro</text>'
    );
  });

  /* 7.13 Whitespace / Negative Space */
  V.registerCardVisual("ch07-13-whitespace-negative-space", function () {
    return kit.uxSvg(
      "Whitespace 여유 공간으로 시선 집중 유도",
      '<rect x="24" y="12" width="192" height="80" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="24" y="12" width="192" height="80" rx="8" fill="none" stroke="var(--cat-accent-border)" stroke-width="1" stroke-dasharray="4 3"/>' +
        '<rect x="74" y="34" width="92" height="12" rx="4" fill="var(--cat-accent)"/>' +
        '<rect x="90" y="54" width="60" height="7" rx="3.5" fill="var(--on-surface-muted)" opacity="0.5"/>' +
        '<path d="M120 14v16M120 74v16M28 52h40M172 52h40" stroke="var(--cat-accent)" stroke-width="1" stroke-dasharray="2 2"/>' +
        '<text x="120" y="105" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Breathing Room &amp; Focus</text>'
    );
  });

  /* 7.14 Reference Point */
  V.registerCardVisual("ch07-14-reference-point", function () {
    return kit.uxSvg(
      "이번 달 72점을 지난달 65점, 목표 80점과 한 줄에서 견주는 도식",
      '<text x="128" y="36" text-anchor="middle" font-family="var(--font-sans)" font-size="22" font-weight="800" fill="var(--cat-accent)">72</text>' +
        '<rect x="40" y="52" width="160" height="10" rx="5" fill="var(--border-subtle)"/>' +
        '<rect x="40" y="52" width="88" height="10" rx="5" fill="var(--cat-accent)"/>' +
        '<path d="M100 46v22" stroke="var(--on-surface-muted)" stroke-width="2"/>' +
        '<path d="M160 46v22" stroke="var(--on-surface)" stroke-width="2"/>' +
        '<text x="100" y="82" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface)">지난달 65</text>' +
        '<text x="160" y="82" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface)">목표 80</text>'
    );
  });

  /* ========================================================================
     CHAPTER 8: Motion & Micro-interaction (15 bespoke SVG diagrams)
     ======================================================================== */

  /* 8.1 Micro-interaction */
  V.registerCardVisual("ch08-01-micro-interaction", function () {
    return kit.uxSvg(
      "Micro-interaction 버튼 클릭과 즉각적인 체크 피드백",
      '<rect x="24" y="34" width="70" height="34" rx="17" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<circle cx="41" cy="51" r="11" fill="var(--border)"/>' +
        '<path d="M104 51h26m-5-5 5 5-5 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="140" y="34" width="76" height="34" rx="17" fill="var(--cat-accent)"/>' +
        '<circle cx="199" cy="51" r="11" fill="var(--cat-on-accent, #fff)"/>' +
        '<path d="M194 51l3 3 6-6" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M199 23v-6M214 29l4-4M184 29l-4-4" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<text x="120" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Trigger → Rules → Feedback</text>'
    );
  });

  /* 8.2 Easing / Timing Function */
  V.registerCardVisual("ch08-02-easing-timing-function", function () {
    return kit.uxSvg(
      "Easing cubic-bezier 가속 감속 곡선",
      '<rect x="30" y="14" width="180" height="72" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<line x1="48" y1="76" x2="192" y2="24" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="3 3"/>' +
        '<path d="M48 76 C62 28, 114 24, 192 24" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<line x1="48" y1="76" x2="68" y2="30" stroke="var(--cat-accent)" stroke-width="1" opacity="0.6"/>' +
        '<circle cx="68" cy="30" r="3" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="48" cy="76" r="3.5" fill="var(--cat-accent)"/>' +
        '<circle cx="192" cy="24" r="3.5" fill="var(--cat-accent)"/>' +
        '<text x="120" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">cubic-bezier ease-out</text>'
    );
  });

  /* 8.3 Spring Physics */
  V.registerCardVisual("ch08-03-spring-physics", function () {
    return kit.uxSvg(
      "Spring Physics 탄성과 감쇠 오버슈트 곡선",
      '<rect x="24" y="22" width="192" height="66" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<line x1="38" y1="50" x2="202" y2="50" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 2"/>' +
        '<path d="M38 80 C56 80, 66 26, 90 32 C110 37, 116 60, 136 53 C152 47, 162 48, 200 50" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="90" cy="32" r="3.5" fill="var(--cat-accent)"/>' +
        '<text x="114" y="34" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">peak</text>' +
        '<text x="120" y="104" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface-muted)">Stiffness &amp; Damping</text>'
    );
  });

  /* 8.4 Choreography & Stagger */
  V.registerCardVisual("ch08-04-choreography-stagger", function () {
    return kit.uxSvg(
      "Choreography & Stagger 시차 등장 타임라인",
      '<rect x="22" y="18" width="90" height="14" rx="4" fill="var(--cat-accent)"/>' +
        '<rect x="52" y="38" width="90" height="14" rx="4" fill="var(--cat-accent)" opacity="0.75"/>' +
        '<rect x="82" y="58" width="90" height="14" rx="4" fill="var(--cat-accent)" opacity="0.52"/>' +
        '<rect x="112" y="78" width="90" height="14" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="120" y="28" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">+0ms</text>' +
        '<text x="150" y="48" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">+40ms</text>' +
        '<text x="180" y="68" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">+80ms</text>' +
        '<text x="120" y="106" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--cat-accent)">Staggered Entrance</text>'
    );
  });

  /* 8.5 Affordance & Signifier */
  V.registerCardVisual("ch08-05-affordance-signifier", function () {
    return kit.uxSvg(
      "Affordance & Signifier 드래그 핸들과 버튼 단서",
      '<rect x="26" y="24" width="188" height="44" rx="8" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="42" cy="39" r="2.2" fill="var(--cat-accent)"/>' +
        '<circle cx="50" cy="39" r="2.2" fill="var(--cat-accent)"/>' +
        '<circle cx="42" cy="46" r="2.2" fill="var(--cat-accent)"/>' +
        '<circle cx="50" cy="46" r="2.2" fill="var(--cat-accent)"/>' +
        '<circle cx="42" cy="53" r="2.2" fill="var(--cat-accent)"/>' +
        '<circle cx="50" cy="53" r="2.2" fill="var(--cat-accent)"/>' +
        '<rect x="64" y="38" width="84" height="8" rx="4" fill="var(--on-surface)" opacity="0.7"/>' +
        '<rect x="64" y="51" width="54" height="6" rx="3" fill="var(--border)"/>' +
        '<rect x="160" y="35" width="42" height="22" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="181" y="49" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent, #fff)">Drag</text>' +
        '<text x="120" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">6-Dot Grip = Visual Signifier</text>'
    );
  });

  /* 8.6 Gesture */
  V.registerCardVisual("ch08-06-gesture", function () {
    return kit.uxSvg(
      "Gesture 스와이프 및 핀치 터치 제스처",
      '<rect x="20" y="18" width="94" height="66" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<circle cx="44" cy="51" r="9" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M56 51h40m-7-6 7 6-7 6" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="67" y="98" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">Swipe</text>' +
        '<rect x="126" y="18" width="94" height="66" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<circle cx="154" cy="64" r="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="192" cy="36" r="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M162 58l22-16M148 68l-8 6M198 32l8-6" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<text x="173" y="98" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface-muted)">Pinch-Zoom</text>'
    );
  });

  /* 8.7 Haptic Feedback */
  V.registerCardVisual("ch08-07-haptic-feedback", function () {
    return kit.uxSvg(
      "Haptic Feedback 기기 미세 진동 파형",
      '<rect x="96" y="16" width="48" height="72" rx="10" fill="var(--surface)" stroke="var(--on-surface)" stroke-width="1.5"/>' +
        '<circle cx="120" cy="52" r="10" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="120" cy="52" r="3.5" fill="var(--cat-accent)"/>' +
        '<path d="M84 36c-6 8-6 24 0 32M72 28c-9 12-9 36 0 48" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M156 36c6 8 6 24 0 32M168 28c9 12 9 36 0 48" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<text x="120" y="103" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Tactile Vibration Pulse</text>'
    );
  });

  /* 8.8 Debounce vs Throttle Timeline */
  V.registerCardVisual("ch08-08-debounce-throttle", function () {
    return kit.uxSvg(
      "Debounce 입력 종료 후 1회 실행 vs Throttle 일정 간격 실행",
      '<text x="18" y="25" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Input</text>' +
        '<line x1="62" y1="22" x2="222" y2="22" stroke="var(--border)" stroke-width="1"/>' +
        '<circle cx="72" cy="22" r="3" fill="var(--on-surface-muted)"/>' +
        '<circle cx="84" cy="22" r="3" fill="var(--on-surface-muted)"/>' +
        '<circle cx="96" cy="22" r="3" fill="var(--on-surface-muted)"/>' +
        '<circle cx="110" cy="22" r="3" fill="var(--on-surface-muted)"/>' +
        '<circle cx="152" cy="22" r="3" fill="var(--on-surface-muted)"/>' +
        '<circle cx="164" cy="22" r="3" fill="var(--on-surface-muted)"/>' +
        '<text x="18" y="54" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Debounce</text>' +
        '<line x1="62" y1="51" x2="222" y2="51" stroke="var(--border)" stroke-width="1"/>' +
        '<circle cx="132" cy="51" r="4.5" fill="var(--cat-accent)"/>' +
        '<circle cx="188" cy="51" r="4.5" fill="var(--cat-accent)"/>' +
        '<text x="18" y="84" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--success)">Throttle</text>' +
        '<line x1="62" y1="81" x2="222" y2="81" stroke="var(--border)" stroke-width="1"/>' +
        '<circle cx="72" cy="81" r="4" fill="var(--success)"/>' +
        '<circle cx="110" cy="81" r="4" fill="var(--success)"/>' +
        '<circle cx="152" cy="81" r="4" fill="var(--success)"/>' +
        '<text x="120" y="104" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Event Rate Limiting</text>'
    );
  });

  /* 8.9 Reduced Motion */
  V.registerCardVisual("ch08-09-reduced-motion-prefers-reduced-motion", function () {
    return kit.uxSvg(
      "Reduced Motion 큰 이동 대신 페이드 전환",
      '<rect x="18" y="18" width="90" height="62" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<path d="M32 62 C48 28, 72 28, 92 62" fill="none" stroke="var(--danger)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<line x1="30" y1="26" x2="96" y2="72" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="63" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--danger)">Large Motion</text>' +
        '<rect x="132" y="18" width="90" height="62" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="148" y="34" width="22" height="30" rx="4" fill="var(--cat-accent)" opacity="0.25"/>' +
        '<rect x="166" y="34" width="22" height="30" rx="4" fill="var(--cat-accent)" opacity="0.6"/>' +
        '<rect x="184" y="34" width="22" height="30" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="177" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Cross-Fade</text>'
    );
  });

  /* 8.10 Duration & Motion Token — short / medium / long bars mapped to named tokens */
  V.registerCardVisual("ch08-10-duration-motion-token", function () {
    return kit.uxSvg(
      "Duration & Motion Token: 짧게 100ms, 보통 250ms, 길게 400ms를 이름 붙인 토큰으로 관리",
      '<rect x="12" y="12" width="216" height="72" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        kit.labeledBar(22, 72, 20, 30, "short", "100ms", 0.9) +
        kit.labeledBar(22, 72, 40, 75, "medium", "250ms", 0.65) +
        kit.labeledBar(22, 72, 60, 120, "long", "400ms", 0.4) +
        '<text x="120" y="100" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">작은 피드백일수록 짧게</text>'
    );
  });

  /* 8.11 View Transition — old snapshot cross-fades to new, one named element carries over */
  V.registerCardVisual("ch08-11-view-transition", function () {
    return kit.uxSvg(
      "View Transition: 이전 화면의 썸네일이 같은 이름의 새 화면 대표 이미지로 이어지고 나머지는 크로스페이드",
      '<rect x="14" y="14" width="86" height="70" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" opacity="0.7"/>' +
        '<rect x="22" y="24" width="24" height="18" rx="3" fill="var(--cat-accent)"/>' +
        kit.placeholderLine(50, 27, 40, 0.5) + kit.placeholderLine(22, 50, 68, 0.4) + kit.placeholderLine(22, 60, 68, 0.4) +
        '<text x="57" y="98" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">old</text>' +
        '<rect x="140" y="14" width="86" height="70" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="148" y="22" width="70" height="34" rx="3" fill="var(--cat-accent)"/>' +
        kit.placeholderLine(148, 62, 70, 0.5) + kit.placeholderLine(148, 72, 50, 0.5) +
        '<text x="183" y="98" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">new</text>' +
        '<path d="M46 33 C88 30, 112 32, 146 38" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<path d="M141 38l6 0-3-5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="120" y="108" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--on-surface-muted)">view-transition-name: hero</text>'
    );
  });

  /* 8.12 Scroll-driven Animation — progress bar follows the scroll position, not time */
  V.registerCardVisual("ch08-12-scroll-driven-animation", function () {
    return kit.uxSvg(
      "Scroll-driven Animation: 스크롤한 만큼 위쪽 진행 막대가 차오름",
      '<rect x="60" y="12" width="120" height="80" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="60" y="12" width="120" height="5" rx="2" fill="var(--cat-accent-soft)"/>' +
        '<rect x="60" y="12" width="72" height="5" rx="2" fill="var(--cat-accent)"/>' +
        kit.placeholderLine(70, 26, 90, 0.4) + kit.placeholderLine(70, 36, 90, 0.4) + kit.placeholderLine(70, 46, 70, 0.4) +
        kit.placeholderLine(70, 58, 90, 0.4) + kit.placeholderLine(70, 68, 80, 0.4) +
        '<rect x="170" y="22" width="4" height="64" rx="2" fill="var(--border)"/>' +
        '<rect x="170" y="54" width="4" height="18" rx="2" fill="var(--cat-accent)"/>' +
        '<text x="22" y="40" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">60%</text>' +
        '<text x="190" y="66" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">scroll</text>' +
        '<text x="120" y="106" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">animation-timeline: scroll()</text>'
    );
  });

  /* 8.13 Hover vs Touch Input — the hover-only button vs an always-visible button for touch */
  V.registerCardVisual("ch08-13-hover-vs-touch-input", function () {
    return kit.uxSvg(
      "Hover vs Touch Input: 마우스는 행 위에 올리면 더보기 버튼이 나타나고, 터치에서는 같은 버튼이 처음부터 보임",
      kit.listRow(16, 22, 92, 18, "var(--border)") + kit.placeholderLine(24, 29, 44, 0.5) +
        kit.listRow(16, 46, 92, 18, "var(--cat-accent)") + kit.placeholderLine(24, 53, 44, 0.5) +
        kit.listRow(16, 70, 92, 18, "var(--border)") + kit.placeholderLine(24, 77, 44, 0.5) +
        '<circle cx="96" cy="55" r="5" fill="var(--cat-accent)"/>' +
        '<path d="M88 58l0 14 4-4 4 7 3-2-4-6 6 0z" fill="var(--on-surface)" stroke="var(--surface)" stroke-width="1"/>' +
        '<text x="62" y="104" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--on-surface-muted)">(hover: hover)</text>' +
        kit.listRow(132, 22, 92, 18, "var(--border)") + kit.placeholderLine(140, 29, 44, 0.5) +
        kit.listRow(132, 46, 92, 18, "var(--border)") + kit.placeholderLine(140, 53, 44, 0.5) +
        kit.listRow(132, 70, 92, 18, "var(--border)") + kit.placeholderLine(140, 77, 44, 0.5) +
        '<circle cx="212" cy="31" r="5" fill="var(--cat-accent)"/>' +
        '<circle cx="212" cy="55" r="5" fill="var(--cat-accent)"/>' +
        '<circle cx="212" cy="79" r="5" fill="var(--cat-accent)"/>' +
        '<text x="178" y="104" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--cat-accent)">(hover: none)</text>'
    );
  });

  /* 8.14 Drag and Drop — a lifted row, the insertion line, and up/down buttons as the non-drag alternative */
  V.registerCardVisual("ch08-14-drag-and-drop", function () {
    return kit.uxSvg(
      "Drag and Drop: 끌어 올린 행이 반투명하게 따라오고 들어갈 자리에 삽입선이 보이며, 위로·아래로 버튼으로도 옮길 수 있음",
      kit.listRow(40, 14, 120, 18, "var(--border)") + kit.gripHandle(47, 21) + kit.placeholderLine(60, 21, 60, 0.5) +
        kit.listRow(40, 62, 120, 18, "var(--border)") + kit.gripHandle(47, 69) + kit.placeholderLine(60, 69, 60, 0.5) +
        kit.listRow(40, 86, 120, 18, "var(--border)") + kit.gripHandle(47, 93) + kit.placeholderLine(60, 93, 60, 0.5) +
        '<line x1="40" y1="58" x2="160" y2="58" stroke="var(--cat-accent)" stroke-width="2"/>' +
        '<circle cx="40" cy="58" r="3" fill="var(--cat-accent)"/>' +
        '<rect x="54" y="32" width="120" height="18" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5" opacity="0.85"/>' +
        kit.gripHandle(61, 39) + kit.placeholderLine(74, 39, 60, 0.7, "var(--cat-accent)") +
        '<rect x="186" y="30" width="22" height="20" rx="4" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M192 43l5-6 5 6" fill="none" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="186" y="54" width="22" height="20" rx="4" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M192 61l5 6 5-6" fill="none" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="197" y="88" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--on-surface-muted)">no drag</text>'
    );
  });

  /* 8.15 Swipe Action / Pull-to-Refresh — a row slid open to reveal actions, the system back edge, and a pull indicator */
  V.registerCardVisual("ch08-15-swipe-action-pull-to-refresh", function () {
    return kit.uxSvg(
      "Swipe Action / Pull-to-Refresh: 행을 밀면 삭제 버튼이 드러나고, 화면 가장자리는 시스템 뒤로 가기 영역으로 비워 두며, 맨 위에서 당기면 새로고침 표시가 내려옴",
      '<rect x="70" y="6" width="100" height="100" rx="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="71" y="7" width="9" height="98" fill="var(--on-surface-muted)" opacity="0.15"/>' +
        '<rect x="160" y="7" width="9" height="98" fill="var(--on-surface-muted)" opacity="0.15"/>' +
        '<circle cx="120" cy="20" r="6" fill="none" stroke="var(--cat-accent)" stroke-width="2" stroke-dasharray="20 8"/>' +
        '<rect x="84" y="34" width="72" height="16" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/>' +
        '<rect x="84" y="56" width="72" height="16" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="66" y="56" width="58" height="16" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/>' +
        kit.placeholderLine(72, 62, 34, 0.5) +
        '<text x="140" y="67" text-anchor="middle" font-family="var(--font-mono)" font-size="7.5" font-weight="700" fill="var(--surface)">삭제</text>' +
        '<rect x="84" y="78" width="72" height="16" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/>' +
        '<text x="36" y="40" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--on-surface-muted)">pull</text>' +
        '<path d="M36 46l0 10m-3-3l3 3 3-3" fill="none" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="36" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="8" fill="var(--on-surface-muted)">edge = back</text>' +
        '<text x="204" y="67" text-anchor="middle" font-family="var(--font-mono)" font-size="8" font-weight="700" fill="var(--cat-accent)">swipe</text>'
    );
  });

  /* ========================================================================
     CHAPTER 9: Design System & Handoff (9 bespoke SVG diagrams)
     ======================================================================== */

  /* 9.1 Design System */
  V.registerCardVisual("ch09-01-design-system", function () {
    return kit.uxSvg(
      "Design System 토큰, 컴포넌트, 가이드라인 통합 SSOT",
      '<rect x="78" y="36" width="84" height="34" rx="8" fill="var(--cat-accent)"/>' +
        '<text x="120" y="56" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="800" fill="var(--cat-on-accent, #fff)">SSOT</text>' +
        '<rect x="18" y="12" width="52" height="22" rx="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="44" y="26" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--cat-accent)">Tokens</text>' +
        '<rect x="170" y="12" width="52" height="22" rx="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="196" y="26" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--cat-accent)">UI Kit</text>' +
        '<rect x="18" y="74" width="52" height="22" rx="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="44" y="88" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--cat-accent)">Docs</text>' +
        '<rect x="170" y="74" width="52" height="22" rx="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="196" y="88" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--cat-accent)">Code</text>' +
        '<path d="M70 28l12 10M170 28l-12 10M70 78l12-10M170 78l-12-10" stroke="var(--cat-accent)" stroke-width="1.5"/>'
    );
  });

  /* 9.2 Design Token 3-Tier */
  V.registerCardVisual("ch09-02-design-token", function () {
    return kit.uxSvg(
      "Design Token Primitive, Semantic, UI 3계층 체인",
      '<rect x="14" y="26" width="60" height="52" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<circle cx="44" cy="44" r="9" fill="var(--cat-accent)"/>' +
        '<text x="44" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--on-surface)">Raw</text>' +
        '<path d="M77 52h11m-4-4 4 4-4 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="90" y="26" width="60" height="52" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="104" y="37" width="32" height="12" rx="6" fill="var(--cat-accent)" opacity="0.85"/>' +
        '<text x="120" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--cat-accent)">Role</text>' +
        '<path d="M153 52h11m-4-4 4 4-4 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="166" y="26" width="60" height="52" rx="7" fill="var(--cat-accent)"/>' +
        '<rect x="178" y="37" width="36" height="13" rx="4" fill="var(--cat-on-accent)" opacity="0.9"/>' +
        '<text x="196" y="69" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="800" fill="var(--cat-on-accent)">UI</text>' +
        '<text x="120" y="99" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Primitive → Semantic → UI</text>'
    );
  });

  /* ch09-10: Token Tier — components read one semantic token; a theme only repoints it at another primitive */
  V.registerCardVisual("ch09-10-token-tier", function () {
    return kit.uxSvg(
      "Token Tier: 컴포넌트 토큰 button-bg는 늘 의미 토큰 action-bg를 읽고, action-bg는 라이트 테마에서 원시 토큰 blue-600, 다크 테마에서 blue-300을 가리킴",
      '<rect x="14" y="16" width="66" height="28" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="25" cy="30" r="5" fill="var(--cat-accent)"/>' +
        '<text x="55" y="33" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">blue-600</text>' +
        '<rect x="14" y="58" width="66" height="28" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 2"/>' +
        '<circle cx="25" cy="72" r="5" fill="var(--cat-accent)" opacity="0.4"/>' +
        '<text x="55" y="75" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">blue-300</text>' +
        '<path d="M102 45L84 32M84 38v-6h6" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M102 57L84 70" fill="none" stroke="var(--on-surface-muted)" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 3"/>' +
        '<path d="M84 64v6h6" fill="none" stroke="var(--on-surface-muted)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="98" y="28" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">light</text>' +
        '<text x="98" y="80" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">dark</text>' +
        '<rect x="102" y="37" width="54" height="28" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="129" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">action-bg</text>' +
        '<path d="M172 51h-12M165 47l-5 4 5 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="174" y="37" width="54" height="28" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="201" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">button-bg</text>' +
        kit.uxCaption("THEME REPOINTS THE MIDDLE TIER")
    );
  });

  /* 9.3 Variant & Prop */
  V.registerCardVisual("ch09-03-variant-prop", function () {
    return kit.uxSvg(
      "Variant & Prop 크기와 스타일 조합 매트릭스",
      '<text x="20" y="34" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">solid</text>' +
        '<rect x="56" y="22" width="44" height="18" rx="4" fill="var(--cat-accent)"/>' +
        '<rect x="110" y="20" width="52" height="22" rx="5" fill="var(--cat-accent)"/>' +
        '<rect x="172" y="18" width="54" height="26" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="20" y="68" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">ghost</text>' +
        '<rect x="56" y="56" width="44" height="18" rx="4" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="110" y="54" width="52" height="22" rx="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="172" y="52" width="54" height="26" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="78" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">sm</text>' +
        '<text x="136" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">md</text>' +
        '<text x="199" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">lg</text>'
    );
  });

  /* 9.4 Slot */
  V.registerCardVisual("ch09-04-slot", function () {
    return kit.uxSvg(
      "Slot 컴포넌트 내부 확장 지점",
      '<rect x="24" y="16" width="192" height="70" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="34" y="26" width="40" height="50" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<text x="54" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Icon</text>' +
        '<rect x="82" y="26" width="76" height="50" rx="5" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<text x="120" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface)">Children</text>' +
        '<rect x="166" y="26" width="40" height="50" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<text x="186" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">End</text>' +
        '<text x="120" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Composable Slot Regions</text>'
    );
  });

  /* ch09-11: Headless Component — library behaviour plus your own styles make the finished menu */
  V.registerCardVisual("ch09-11-headless-component", function () {
    return kit.uxSvg(
      "Headless Component: 라이브러리가 역할·키보드·포커스 동작만 주는 꾸밈 없는 메뉴에 우리 스타일을 더해 완성된 메뉴가 됨",
      '<rect x="14" y="14" width="76" height="72" rx="6" fill="none" stroke="var(--on-surface-muted)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text x="52" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">role="menu"</text>' +
        '<text x="52" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">↑ ↓ Esc</text>' +
        '<text x="52" y="74" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">focus</text>' +
        '<path d="M97 50h10M102 45v10" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="114" y="36" width="34" height="28" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="131" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">CSS</text>' +
        '<path d="M154 47h9M154 53h9" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="170" y="14" width="56" height="72" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        kit.placeholderLine(178, 25, 36, 0.5) +
        '<rect x="174" y="38" width="48" height="18" rx="4" fill="var(--cat-accent)"/>' +
        kit.placeholderLine(178, 45, 30, 1, "var(--cat-on-accent)") +
        kit.placeholderLine(178, 69, 34, 0.5) +
        kit.uxCaption("BEHAVIOR FROM LIBRARY · LOOK IS YOURS")
    );
  });

  /* 9.5 Atomic Design (5 Stages) */
  V.registerCardVisual("ch09-05-atomic-design", function () {
    return kit.uxSvg(
      "Atomic Design Atom, Molecule, Organism, Template, Page 5단계",
      '<circle cx="24" cy="52" r="8" fill="var(--cat-accent)"/>' +
        '<path d="M36 52h10m-3-3 3 3-3 3" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<circle cx="62" cy="46" r="5.5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="72" cy="57" r="5.5" fill="var(--cat-accent)" opacity="0.75"/>' +
        '<path d="M82 52h10m-3-3 3 3-3 3" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="96" y="38" width="28" height="28" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="101" y="44" width="8" height="7" rx="1.5" fill="var(--cat-accent)"/>' +
        '<rect x="112" y="44" width="7" height="7" rx="1.5" fill="var(--cat-accent)" opacity="0.5"/>' +
        '<path d="M128 52h10m-3-3 3 3-3 3" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="142" y="32" width="30" height="40" rx="4" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<rect x="147" y="38" width="20" height="7" rx="2" fill="var(--border-subtle)"/>' +
        '<rect x="147" y="49" width="20" height="16" rx="2" fill="var(--border-subtle)"/>' +
        '<path d="M176 52h10m-3-3 3 3-3 3" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="190" y="32" width="32" height="40" rx="4" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="195" y="38" width="22" height="7" rx="2" fill="var(--cat-accent)"/>' +
        '<rect x="195" y="49" width="22" height="16" rx="2" fill="var(--cat-accent-soft)"/>' +
        '<text x="24" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Atom</text>' +
        '<text x="68" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Mol</text>' +
        '<text x="110" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Org</text>' +
        '<text x="157" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Tmpl</text>' +
        '<text x="206" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">Page</text>'
    );
  });

  /* 9.6 Design Handoff */
  V.registerCardVisual("ch09-06-design-handoff", function () {
    return kit.uxSvg(
      "Design Handoff 디자인 시안에서 코드 구현으로 전달",
      '<rect x="20" y="22" width="76" height="56" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="42" cy="42" r="7" fill="var(--cat-accent)"/>' +
        '<rect x="54" y="37" width="32" height="10" rx="3" fill="var(--surface)" stroke="var(--cat-accent-border)"/>' +
        '<rect x="34" y="56" width="52" height="10" rx="3" fill="var(--surface)"/>' +
        '<path d="M104 50h30m-6-6 6 6-6 6" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="142" y="22" width="78" height="56" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="181" y="54" text-anchor="middle" font-family="var(--font-mono)" font-size="13" font-weight="800" fill="var(--cat-accent)">&lt;/&gt;</text>' +
        '<text x="58" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Design Spec</text>' +
        '<text x="181" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Production</text>'
    );
  });

  /* 9.7 Redline / Spec */
  V.registerCardVisual("ch09-07-redline-spec", function () {
    return kit.uxSvg(
      "Redline / Spec 픽셀 간격과 수치 명세 표기",
      '<rect x="34" y="22" width="172" height="58" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="54" y="36" width="132" height="30" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<line x1="34" y1="51" x2="54" y2="51" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="44" y="47" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--danger)">16</text>' +
        '<line x1="120" y1="22" x2="120" y2="36" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="134" y="32" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--danger)">12px</text>' +
        '<line x1="54" y1="88" x2="186" y2="88" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="120" y="101" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--danger)">w: 132px · r: 6px</text>'
    );
  });

  /* 9.8 Design-Code Parity / Drift */
  V.registerCardVisual("ch09-08-design-code-parity-drift", function () {
    return kit.uxSvg(
      "Design-Code Parity 일치 vs Drift 어긋남 비교",
      '<rect x="20" y="18" width="88" height="60" rx="7" fill="var(--surface)" stroke="var(--success)" stroke-width="1.5"/>' +
        '<rect x="32" y="34" width="26" height="26" rx="5" fill="var(--success)" opacity="0.8"/>' +
        '<text x="64" y="51" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="800" fill="var(--success)">=</text>' +
        '<rect x="70" y="34" width="26" height="26" rx="5" fill="var(--success)" opacity="0.8"/>' +
        '<text x="64" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--success)">Parity</text>' +
        '<rect x="132" y="18" width="88" height="60" rx="7" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<rect x="142" y="30" width="26" height="26" rx="5" fill="var(--cat-accent)" opacity="0.7"/>' +
        '<text x="176" y="51" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="800" fill="var(--danger)">≠</text>' +
        '<rect x="184" y="40" width="26" height="26" rx="12" fill="var(--danger)" opacity="0.65"/>' +
        '<text x="176" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--danger)">Drift</text>'
    );
  });

  /* ch09-12: Component Deprecation — old and new overlap between the notice (minor) and the removal (major) */
  V.registerCardVisual("ch09-12-component-deprecation", function () {
    return kit.uxSvg(
      "Component Deprecation: v2.4에서 옛 컴포넌트에 @deprecated를 달고 새 컴포넌트와 함께 두었다가 v3.0에서 옛 컴포넌트를 제거함",
      '<path d="M82 14v58M184 14v58" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="3 3"/>' +
        '<rect x="14" y="20" width="68" height="18" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="48" y="32" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">OldModal</text>' +
        '<rect x="82" y="20" width="102" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5" stroke-dasharray="4 2"/>' +
        '<text x="133" y="32" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--danger)">@deprecated</text>' +
        '<path d="M201 25l8 8M209 25l-8 8" fill="none" stroke="var(--danger)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="82" y="48" width="144" height="18" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="154" y="60" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">Modal</text>' +
        '<text x="82" y="85" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">v2.4</text>' +
        '<text x="184" y="85" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">v3.0</text>' +
        kit.uxCaption("NOTICE IN MINOR · REMOVAL IN MAJOR")
    );
  });

  /* 9.9 Storybook */
  V.registerCardVisual("ch09-09-storybook", function () {
    return kit.uxSvg(
      "Storybook 컴포넌트 상태별 독립 문서화",
      '<rect x="20" y="14" width="200" height="74" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="20" y="14" width="54" height="74" rx="7" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<rect x="28" y="26" width="38" height="7" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="28" y="40" width="32" height="6" rx="3" fill="var(--border)"/>' +
        '<rect x="28" y="52" width="36" height="6" rx="3" fill="var(--border)"/>' +
        '<rect x="28" y="64" width="28" height="6" rx="3" fill="var(--border)"/>' +
        '<rect x="96" y="34" width="96" height="32" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="144" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Isolated Story</text>' +
        '<text x="120" y="103" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Component Sandbox</text>'
    );
  });
})();
