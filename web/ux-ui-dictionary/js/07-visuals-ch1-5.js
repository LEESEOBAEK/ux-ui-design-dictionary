/* 07-visuals-ch1-5.js — Bespoke Card SVG Diagrams (Chapters 1–5) */
(function () {
  "use strict";

  var V = window.UXDictVisuals;
  if (!V || typeof V.registerCardVisual !== "function") {
    return;
  }

  function svgWrap(ariaLabel, body) {
    return (
      '<svg viewBox="0 0 240 112" width="240" height="112" role="img" aria-label="' +
      ariaLabel +
      '" xmlns="http://www.w3.org/2000/svg">' +
      body +
      "</svg>"
    );
  }

  /* ==========================================================================
     PART A. BESPOKE INLINE SVG CARD VISUALS (CHAPTERS 1–5)
     ========================================================================== */

  /* --- Chapter 1: UX Research & Structure --- */

  V.registerCardVisual("ch01-01-ia-information-architecture", function () {
    return svgWrap(
      "IA 정보 구조 트리 도식",
      '<path d="M120 30v14M64 44h112M64 44v12M120 44v12M176 44v12M48 76v10M80 76v10M160 76v10M192 76v10M48 76h32M160 76h32" fill="none" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<rect x="90" y="12" width="60" height="18" rx="5" fill="var(--cat-accent)"/>' +
        '<text x="120" y="24" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">HOME</text>' +
        '<rect x="42" y="56" width="44" height="18" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="98" y="56" width="44" height="18" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="154" y="56" width="44" height="18" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="64" y="68" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--cat-accent)">L1</text>' +
        '<text x="120" y="68" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--cat-accent)">L1</text>' +
        '<text x="176" y="68" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--cat-accent)">L1</text>' +
        '<rect x="36" y="86" width="24" height="12" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/>' +
        '<rect x="68" y="86" width="24" height="12" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/>' +
        '<rect x="148" y="86" width="24" height="12" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/>' +
        '<rect x="180" y="86" width="24" height="12" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/>'
    );
  });

  V.registerCardVisual("ch01-02-user-flow", function () {
    return svgWrap(
      "User Flow 사용자 흐름 도식",
      '<line x1="56" y1="42" x2="94" y2="42" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<line x1="138" y1="42" x2="176" y2="42" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M116 60v22h60" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<rect x="18" y="29" width="38" height="26" rx="13" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="37" y="45" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Start</text>' +
        '<polygon points="116,24 138,42 116,60 94,42" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="116" y="45" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">?</text>' +
        '<rect x="176" y="29" width="46" height="26" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="199" y="45" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">Goal</text>' +
        '<rect x="176" y="70" width="46" height="22" rx="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="199" y="84" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Retry</text>'
    );
  });

  V.registerCardVisual("ch01-03-happy-path-edge-case", function () {
    return svgWrap(
      "Happy Path와 Edge Case 분기 도식",
      '<line x1="36" y1="36" x2="204" y2="36" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<path d="M98 36 C112 36, 114 78, 134 78 L184 78" fill="none" stroke="var(--danger)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<circle cx="36" cy="36" r="7" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<circle cx="98" cy="36" r="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<circle cx="204" cy="36" r="8" fill="var(--cat-accent)"/>' +
        '<path d="M200 36l3 3 5-6" fill="none" stroke="var(--cat-on-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="150" y="66" width="56" height="22" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="178" y="80" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--danger)">Edge</text>' +
        '<text x="120" y="21" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">HAPPY PATH</text>'
    );
  });

  V.registerCardVisual("ch01-05-user-journey-map", function () {
    return svgWrap(
      "User Journey Map 감정 곡선 도식",
      '<line x1="24" y1="54" x2="216" y2="54" stroke="var(--border-subtle)" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<path d="M32 46 C64 26, 94 26, 120 74 C146 92, 178 30, 208 26" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="32" cy="46" r="4" fill="var(--cat-accent)"/>' +
        '<circle cx="76" cy="31" r="4" fill="var(--cat-accent)"/>' +
        '<circle cx="126" cy="79" r="5" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<circle cx="208" cy="26" r="4.5" fill="var(--cat-accent)"/>' +
        '<text x="126" y="99" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--danger)">Pain Point</text>'
    );
  });

  V.registerCardVisual("ch01-08-wireframe", function () {
    return svgWrap(
      "Wireframe 로우파이 초안 도식",
      '<rect x="28" y="20" width="156" height="78" rx="6" fill="var(--surface)" stroke="var(--on-surface-muted)" stroke-width="1.5" stroke-dasharray="4 2" opacity="0.75"/>' +
        '<line x1="28" y1="35" x2="184" y2="35" stroke="var(--on-surface-muted)" stroke-width="1.5" opacity="0.75"/>' +
        '<circle cx="38" cy="27.5" r="2.2" fill="var(--on-surface-muted)" opacity="0.75"/>' +
        '<circle cx="46" cy="27.5" r="2.2" fill="var(--on-surface-muted)" opacity="0.5"/>' +
        '<rect x="38" y="43" width="64" height="44" rx="3" fill="var(--surface-container)" stroke="var(--on-surface-muted)" stroke-width="1.5" opacity="0.75"/>' +
        '<line x1="38" y1="43" x2="102" y2="87" stroke="var(--on-surface-muted)" stroke-width="1" opacity="0.75"/>' +
        '<line x1="102" y1="43" x2="38" y2="87" stroke="var(--on-surface-muted)" stroke-width="1" opacity="0.75"/>' +
        '<rect x="112" y="45" width="62" height="8" rx="2" fill="var(--on-surface-muted)" opacity="0.5"/>' +
        '<rect x="112" y="58" width="52" height="5" rx="2" fill="var(--on-surface-muted)" opacity="0.38"/>' +
        '<rect x="112" y="67" width="42" height="5" rx="2" fill="var(--on-surface-muted)" opacity="0.32"/>' +
        '<rect x="112" y="77" width="40" height="10" rx="3" fill="none" stroke="var(--on-surface-muted)" stroke-width="1.5" opacity="0.75"/>'
    );
  });

  V.registerCardVisual("ch01-09-mockup", function () {
    return svgWrap(
      "Mockup 하이파이 시안 도식",
      '<rect x="38" y="14" width="164" height="84" rx="8" fill="var(--surface-elevated)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<rect x="38" y="14" width="164" height="18" rx="8" fill="var(--cat-accent-soft)"/>' +
        '<circle cx="50" cy="23" r="3" fill="var(--cat-accent)"/>' +
        '<rect x="48" y="40" width="66" height="46" rx="6" fill="var(--cat-accent)" opacity="0.88"/>' +
        '<circle cx="81" cy="60" r="10" fill="var(--cat-on-accent)" opacity="0.35"/>' +
        '<rect x="124" y="42" width="64" height="9" rx="3" fill="var(--on-surface)" opacity="0.85"/>' +
        '<rect x="124" y="56" width="50" height="5" rx="2.5" fill="var(--on-surface-muted)" opacity="0.5"/>' +
        '<rect x="124" y="65" width="40" height="5" rx="2.5" fill="var(--on-surface-muted)" opacity="0.38"/>' +
        '<rect x="124" y="75" width="46" height="12" rx="6" fill="var(--cat-accent)"/>'
    );
  });

  V.registerCardVisual("ch01-15-funnel-drop-off", function () {
    return svgWrap(
      "Funnel과 Drop-off 전환 도식",
      '<polygon points="34,16 176,16 164,34 46,34" fill="var(--cat-accent)" opacity="0.9"/>' +
        '<polygon points="48,38 162,38 150,56 60,56" fill="var(--cat-accent)" opacity="0.68"/>' +
        '<polygon points="62,60 148,60 136,78 74,78" fill="var(--cat-accent)" opacity="0.46"/>' +
        '<polygon points="76,82 134,82 126,98 84,98" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M160 47h30l-5-4M190 47l-5 4" fill="none" stroke="var(--danger)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="206" y="50" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--danger)">-42%</text>' +
        '<text x="105" y="28" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent)">100%</text>' +
        '<text x="105" y="93" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">18%</text>'
    );
  });

  /* --- Chapter 2: Screen Structure & Navigation --- */

  function navFrameSvg(highlight, label) {
    var gnbOn = highlight === "gnb";
    var lnbOn = highlight === "lnb";
    var snbOn = highlight === "snb";
    var fnbOn = highlight === "fnb";
    var gnbFill = gnbOn ? "var(--cat-accent)" : "var(--surface-container)";
    var snbFill = snbOn ? "var(--cat-accent-soft)" : "var(--surface-container)";
    var fnbFill = fnbOn ? "var(--cat-accent)" : "var(--surface-container)";
    var gnbDetail = gnbOn
      ? '<circle cx="44" cy="31" r="3" fill="var(--cat-on-accent)"/>' +
        '<rect x="54" y="28.5" width="22" height="5" rx="2.5" fill="var(--cat-on-accent)"/>' +
        '<rect x="82" y="28.5" width="20" height="5" rx="2.5" fill="var(--cat-on-accent)" opacity="0.55"/>' +
        '<rect x="108" y="28.5" width="20" height="5" rx="2.5" fill="var(--cat-on-accent)" opacity="0.55"/>' +
        '<rect x="158" y="28" width="16" height="6" rx="3" fill="var(--cat-on-accent)" opacity="0.85"/>'
      : '<circle cx="44" cy="31" r="2.5" fill="var(--on-surface-muted)" opacity="0.55"/>' +
        '<rect x="54" y="29" width="18" height="4" rx="2" fill="var(--border)"/>' +
        '<rect x="78" y="29" width="18" height="4" rx="2" fill="var(--border-subtle)"/>';
    var midDetail = lnbOn
      ? '<rect x="36" y="40" width="144" height="13" rx="3.5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="40" y="43" width="32" height="7" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="78" y="44.5" width="24" height="4" rx="2" fill="var(--cat-accent)" opacity="0.45"/>' +
        '<rect x="108" y="44.5" width="24" height="4" rx="2" fill="var(--cat-accent)" opacity="0.45"/>' +
        '<rect x="36" y="56" width="144" height="22" rx="4" fill="var(--surface-container)" stroke="var(--border-subtle)" stroke-width="1"/>'
      : '<rect x="36" y="41" width="40" height="37" rx="4" fill="' +
        snbFill +
        '" stroke="' +
        (snbOn ? "var(--cat-accent)" : "var(--border-subtle)") +
        '" stroke-width="' +
        (snbOn ? "1.5" : "1") +
        '"/>' +
        (snbOn
          ? '<rect x="39" y="45" width="3" height="8" rx="1.5" fill="var(--cat-accent)"/>' +
            '<rect x="45" y="45" width="27" height="8" rx="2.5" fill="var(--cat-accent)"/>' +
            '<rect x="45" y="57" width="22" height="5" rx="2" fill="var(--cat-accent)" opacity="0.45"/>' +
            '<rect x="45" y="66" width="25" height="5" rx="2" fill="var(--cat-accent)" opacity="0.35"/>'
          : '<rect x="42" y="47" width="24" height="4" rx="2" fill="var(--border)"/>' +
            '<rect x="42" y="56" width="20" height="4" rx="2" fill="var(--border-subtle)"/>' +
            '<rect x="42" y="65" width="22" height="4" rx="2" fill="var(--border-subtle)"/>') +
        '<rect x="81" y="41" width="99" height="37" rx="4" fill="var(--surface-container)" stroke="var(--border-subtle)" stroke-width="1"/>';
    var fnbDetail = fnbOn
      ? '<rect x="44" y="85.5" width="24" height="4" rx="2" fill="var(--cat-on-accent)"/>' +
        '<rect x="76" y="85.5" width="20" height="4" rx="2" fill="var(--cat-on-accent)" opacity="0.7"/>' +
        '<rect x="104" y="85.5" width="20" height="4" rx="2" fill="var(--cat-on-accent)" opacity="0.7"/>' +
        '<circle cx="164" cy="87.5" r="2.5" fill="var(--cat-on-accent)" opacity="0.85"/>' +
        '<circle cx="172" cy="87.5" r="2.5" fill="var(--cat-on-accent)" opacity="0.55"/>'
      : '<rect x="44" y="86" width="22" height="3.5" rx="1.5" fill="var(--border-subtle)"/>' +
        '<rect x="150" y="86" width="22" height="3.5" rx="1.5" fill="var(--border-subtle)"/>';
    return svgWrap(
      label + " 위치 도식",
      '<rect x="32" y="23" width="152" height="72" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="32" y="23" width="152" height="15" rx="6" fill="' +
        gnbFill +
        '" stroke="var(--border-subtle)" stroke-width="1"/>' +
        gnbDetail +
        midDetail +
        '<rect x="32" y="81" width="152" height="14" rx="5" fill="' +
        fnbFill +
        '" stroke="var(--border-subtle)" stroke-width="1"/>' +
        fnbDetail +
        '<text x="108" y="108" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">' +
        label +
        "</text>"
    );
  }

  V.registerCardVisual("ch02-01-app-shell", function () {
    return svgWrap(
      "App Shell 고정 프레임 도식",
      '<rect x="34" y="12" width="172" height="86" rx="8" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="34" y="12" width="172" height="16" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="38" y="32" width="34" height="62" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="78" y="32" width="122" height="62" rx="5" fill="var(--surface-container)" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 3"/>' +
        '<text x="139" y="66" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--on-surface-muted)">DYNAMIC VIEW</text>'
    );
  });

  V.registerCardVisual("ch02-03-gnb-global-navigation-bar", function () {
    return navFrameSvg("gnb", "GNB · TOP");
  });
  V.registerCardVisual("ch02-04-lnb-local-navigation-bar", function () {
    return navFrameSvg("lnb", "LNB · SUB");
  });
  V.registerCardVisual("ch02-05-snb-side-navigation-bar", function () {
    return navFrameSvg("snb", "SNB · SIDE");
  });
  V.registerCardVisual("ch02-06-fnb-footer-navigation-bar", function () {
    return navFrameSvg("fnb", "FNB · FOOTER");
  });

  V.registerCardVisual("ch02-07-hero-section", function () {
    return svgWrap(
      "Hero Section 히어로 영역 도식",
      '<rect x="26" y="14" width="188" height="84" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="38" y="26" width="72" height="11" rx="3" fill="var(--on-surface)" opacity="0.88"/>' +
        '<rect x="38" y="42" width="84" height="6" rx="2.5" fill="var(--on-surface-muted)" opacity="0.5"/>' +
        '<rect x="38" y="52" width="66" height="6" rx="2.5" fill="var(--on-surface-muted)" opacity="0.4"/>' +
        '<rect x="38" y="67" width="46" height="17" rx="5" fill="var(--cat-accent)"/>' +
        '<rect x="90" y="67" width="32" height="17" rx="5" fill="var(--surface-container)" stroke="var(--border)"/>' +
        '<rect x="134" y="24" width="68" height="62" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="168" cy="55" r="14" fill="var(--cat-accent)" opacity="0.28"/>'
    );
  });

  V.registerCardVisual("ch02-08-above-the-fold", function () {
    return svgWrap(
      "Above the Fold 첫 화면 기준선 도식",
      '<rect x="34" y="16" width="144" height="86" rx="7" fill="var(--surface-container)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="34" y="16" width="144" height="48" rx="7" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="44" y="25" width="66" height="8" rx="2.5" fill="var(--on-surface)" opacity="0.88"/>' +
        '<rect x="44" y="37" width="50" height="5" rx="2" fill="var(--on-surface-muted)" opacity="0.5"/>' +
        '<rect x="44" y="46" width="42" height="12" rx="4" fill="var(--cat-accent)"/>' +
        '<rect x="122" y="25" width="46" height="32" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<rect x="44" y="72" width="124" height="9" rx="3" fill="var(--on-surface-muted)" opacity="0.22"/>' +
        '<rect x="44" y="86" width="88" height="8" rx="3" fill="var(--on-surface-muted)" opacity="0.16"/>' +
        '<line x1="20" y1="64" x2="192" y2="64" stroke="var(--cat-accent)" stroke-width="2.2" stroke-dasharray="5 3"/>' +
        '<text x="212" y="67" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">FOLD</text>'
    );
  });

  V.registerCardVisual("ch02-09-master-detail-split-view", function () {
    return svgWrap(
      "Master-Detail 2단 분할 도식",
      '<rect x="28" y="14" width="184" height="84" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<line x1="94" y1="14" x2="94" y2="98" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="36" y="24" width="50" height="14" rx="4" fill="var(--surface-container)"/>' +
        '<rect x="36" y="44" width="50" height="16" rx="4" fill="var(--cat-accent)"/>' +
        '<rect x="36" y="66" width="50" height="14" rx="4" fill="var(--surface-container)"/>' +
        '<rect x="104" y="24" width="96" height="12" rx="3" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="104" y="44" width="96" height="44" rx="5" fill="var(--surface-container)" stroke="var(--border-subtle)"/>'
    );
  });

  V.registerCardVisual("ch02-10-canvas-outliner-inspector", function () {
    return svgWrap(
      "Canvas Outliner Inspector 3분할 도식",
      '<rect x="18" y="22" width="204" height="72" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="24" y="28" width="44" height="60" rx="4" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<rect x="29" y="35" width="28" height="5" rx="2" fill="var(--on-surface-muted)" opacity="0.6"/>' +
        '<rect x="34" y="45" width="29" height="6" rx="2" fill="var(--cat-accent)"/>' +
        '<rect x="34" y="56" width="24" height="5" rx="2" fill="var(--on-surface-muted)" opacity="0.4"/>' +
        '<rect x="29" y="66" width="26" height="5" rx="2" fill="var(--on-surface-muted)" opacity="0.4"/>' +
        '<rect x="74" y="28" width="90" height="60" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="96" y="42" width="46" height="32" rx="3" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="93" y="39" width="5" height="5" rx="1" fill="var(--cat-accent)"/>' +
        '<rect x="140" y="39" width="5" height="5" rx="1" fill="var(--cat-accent)"/>' +
        '<rect x="93" y="72" width="5" height="5" rx="1" fill="var(--cat-accent)"/>' +
        '<rect x="140" y="72" width="5" height="5" rx="1" fill="var(--cat-accent)"/>' +
        '<rect x="170" y="28" width="46" height="60" rx="4" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<line x1="176" y1="44" x2="210" y2="44" stroke="var(--border)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="198" cy="44" r="3.5" fill="var(--cat-accent)"/>' +
        '<line x1="176" y1="60" x2="210" y2="60" stroke="var(--border)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="188" cy="60" r="3.5" fill="var(--cat-accent)"/>' +
        '<rect x="176" y="72" width="34" height="8" rx="2.5" fill="var(--border-subtle)"/>' +
        '<text x="46" y="107" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Tree</text>' +
        '<text x="119" y="107" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">Canvas</text>' +
        '<text x="193" y="107" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Props</text>'
    );
  });

  V.registerCardVisual("ch02-11-breadcrumb", function () {
    return svgWrap(
      "Breadcrumb 경로 탐색 도식",
      '<rect x="22" y="38" width="46" height="24" rx="6" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<text x="45" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Home</text>' +
        '<path d="M75 46l5 4-5 4" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="87" y="38" width="56" height="24" rx="6" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<text x="115" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Project</text>' +
        '<path d="M150 46l5 4-5 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="162" y="38" width="56" height="24" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="190" y="53" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Detail</text>'
    );
  });

  V.registerCardVisual("ch02-12-tab-bar-bottom-navigation", function () {
    return svgWrap(
      "모바일 하단 Tab Bar 도식",
      '<rect x="70" y="10" width="100" height="92" rx="12" fill="var(--surface)" stroke="var(--on-surface-muted)" stroke-width="1.5" opacity="0.9"/>' +
        '<rect x="106" y="15" width="28" height="3" rx="1.5" fill="var(--border)"/>' +
        '<rect x="78" y="24" width="84" height="22" rx="5" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<circle cx="89" cy="35" r="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1"/>' +
        '<rect x="99" y="31" width="44" height="4" rx="2" fill="var(--on-surface-muted)" opacity="0.55"/>' +
        '<rect x="99" y="38" width="30" height="3.5" rx="1.5" fill="var(--on-surface-muted)" opacity="0.35"/>' +
        '<rect x="78" y="51" width="84" height="19" rx="5" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<rect x="86" y="57" width="52" height="4" rx="2" fill="var(--on-surface-muted)" opacity="0.4"/>' +
        '<line x1="70" y1="75" x2="170" y2="75" stroke="var(--border)" stroke-width="1"/>' +
        '<rect x="76" y="80" width="24" height="16" rx="8" fill="var(--cat-accent)"/>' +
        '<circle cx="88" cy="88" r="3.2" fill="var(--cat-on-accent)"/>' +
        '<rect x="109" y="84" width="8" height="8" rx="2" fill="var(--on-surface-muted)" opacity="0.55"/>' +
        '<circle cx="133" cy="88" r="4" fill="var(--on-surface-muted)" opacity="0.55"/>' +
        '<rect x="148" y="84" width="10" height="8" rx="4" fill="var(--on-surface-muted)" opacity="0.55"/>'
    );
  });

  V.registerCardVisual("ch02-13-segmented-control", function () {
    return svgWrap(
      "Segmented Control 전환 바 도식",
      '<rect x="22" y="34" width="196" height="38" rx="10" fill="var(--surface-container)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="27" y="39" width="62" height="28" rx="7" fill="var(--cat-accent)" stroke="var(--cat-accent-border)" stroke-width="1"/>' +
        '<circle cx="41" cy="53" r="3" fill="var(--cat-on-accent)" opacity="0.9"/>' +
        '<text x="64" y="56.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--cat-on-accent)">Day</text>' +
        '<text x="122" y="56.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="var(--on-surface-muted)">Week</text>' +
        '<line x1="152" y1="45" x2="152" y2="61" stroke="var(--border-subtle)" stroke-width="1.5"/>' +
        '<text x="184" y="56.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="var(--on-surface-muted)">Month</text>'
    );
  });

  V.registerCardVisual("ch02-14-command-palette-cmd-k", function () {
    return svgWrap(
      "Command Palette Cmd+K 오버레이 도식",
      '<rect x="28" y="14" width="184" height="84" rx="8" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<rect x="46" y="20" width="148" height="72" rx="8" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<line x1="46" y1="42" x2="194" y2="42" stroke="var(--border-subtle)" stroke-width="1"/>' +
        '<text x="58" y="34" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">&gt; Search...</text>' +
        '<rect x="160" y="25" width="26" height="12" rx="3" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<text x="173" y="34" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">⌘K</text>' +
        '<rect x="54" y="48" width="132" height="14" rx="4" fill="var(--cat-accent-soft)"/>' +
        '<rect x="54" y="68" width="102" height="10" rx="3" fill="var(--border-subtle)"/>'
    );
  });

  V.registerCardVisual("ch02-15-stepper-wizard", function () {
    return svgWrap(
      "Stepper Wizard 단계 진행 도식",
      '<line x1="56" y1="48" x2="120" y2="48" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<line x1="120" y1="48" x2="184" y2="48" stroke="var(--border-subtle)" stroke-width="2.2"/>' +
        '<circle cx="56" cy="48" r="13" fill="var(--cat-accent)"/>' +
        '<path d="M51 48l3.5 3.5L61 44.5" fill="none" stroke="var(--cat-on-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="120" cy="48" r="13" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<text x="120" y="52" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--cat-accent)">2</text>' +
        '<circle cx="184" cy="48" r="13" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="184" y="52" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="600" fill="var(--on-surface-muted)">3</text>'
    );
  });

  /* --- Chapter 3: HUD, Spatial UI & Overlays --- */

  V.registerCardVisual("ch03-01-hud-heads-up-display", function () {
    return svgWrap(
      "HUD 헤즈업 디스플레이 도식",
      '<rect x="26" y="14" width="188" height="84" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="36" y="22" width="52" height="8" rx="4" fill="var(--cat-accent)"/>' +
        '<rect x="36" y="33" width="36" height="5" rx="2.5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1"/>' +
        '<circle cx="192" cy="34" r="12" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="192" cy="34" r="2.5" fill="var(--cat-accent)"/>' +
        '<circle cx="120" cy="56" r="14" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<circle cx="120" cy="56" r="2.5" fill="var(--cat-accent)"/>' +
        '<rect x="164" y="76" width="40" height="12" rx="4" fill="var(--surface-container)" stroke="var(--cat-accent-border)"/>' +
        '<text x="184" y="85" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">30/90</text>'
    );
  });

  V.registerCardVisual("ch03-02-diegetic-ui-ui", function () {
    return svgWrap(
      "Diegetic UI 장비 홀로그램 도식",
      '<path d="M36 74 L94 46 L116 56 L60 86 Z" fill="var(--surface-container)" stroke="var(--on-surface-muted)" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<path d="M94 46 L124 34 L132 42 L116 56 Z" fill="var(--border)" opacity="0.6"/>' +
        '<path d="M128 38 L164 26 L164 62 L128 48 Z" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<rect x="136" y="34" width="44" height="22" rx="4" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="142" y="40" width="22" height="5" rx="2" fill="var(--cat-accent)"/>' +
        '<text x="169" y="51" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="800" fill="var(--cat-accent)">24</text>' +
        '<text x="120" y="103" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">IN-WORLD HOLOGRAM</text>'
    );
  });

  V.registerCardVisual("ch03-03-non-diegetic-ui", function () {
    return svgWrap(
      "Non-diegetic UI 화면 외곽 고정 HUD 도식",
      '<rect x="26" y="24" width="188" height="68" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="34" y="32" width="54" height="8" rx="4" fill="var(--cat-accent)"/>' +
        '<rect x="34" y="43" width="38" height="5" rx="2.5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1"/>' +
        '<circle cx="192" cy="44" r="11" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="192" cy="44" r="2.5" fill="var(--cat-accent)"/>' +
        '<rect x="152" y="72" width="52" height="14" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="178" y="82" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent)">30/90</text>' +
        '<text x="120" y="106" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface-muted)">SCREEN OVERLAY</text>'
    );
  });

  V.registerCardVisual("ch03-04-spatial-ui-ui", function () {
    return svgWrap(
      "Spatial UI 3D 오브젝트 위 웨이포인트 도식",
      '<path d="M26 84 L74 56 L166 56 L214 84 Z" fill="var(--surface-container)" stroke="var(--border-subtle)" stroke-width="1.5"/>' +
        '<polygon points="120,46 140,56 140,76 120,86 100,76 100,56" fill="var(--surface-elevated)" stroke="var(--on-surface-muted)" stroke-width="1.5"/>' +
        '<line x1="120" y1="66" x2="120" y2="86" stroke="var(--border)" stroke-width="1"/>' +
        '<line x1="100" y1="56" x2="120" y2="66" stroke="var(--border)" stroke-width="1"/>' +
        '<line x1="140" y1="56" x2="120" y2="66" stroke="var(--border)" stroke-width="1"/>' +
        '<rect x="98" y="28" width="44" height="7" rx="3.5" fill="var(--border-subtle)"/>' +
        '<rect x="98" y="28" width="30" height="7" rx="3.5" fill="var(--cat-accent)"/>' +
        '<polygon points="120,42 114,36 126,36" fill="var(--cat-accent)"/>' +
        '<text x="158" y="35" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">42m</text>' +
        '<text x="120" y="104" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">3D SPACE PIN</text>'
    );
  });

  V.registerCardVisual("ch03-05-meta-ui-ui", function () {
    return svgWrap(
      "Meta UI 화면 가장자리 피격 비네팅 도식",
      '<rect x="26" y="24" width="188" height="68" rx="8" fill="var(--surface)" stroke="var(--danger)" stroke-width="2.2"/>' +
        '<path d="M26 42 Q42 42 44 24" fill="none" stroke="var(--danger)" stroke-width="5" opacity="0.45" stroke-linecap="round"/>' +
        '<path d="M214 42 Q198 42 196 24" fill="none" stroke="var(--danger)" stroke-width="5" opacity="0.45" stroke-linecap="round"/>' +
        '<path d="M26 74 Q42 74 44 92" fill="none" stroke="var(--danger)" stroke-width="5" opacity="0.45" stroke-linecap="round"/>' +
        '<path d="M214 74 Q198 74 196 92" fill="none" stroke="var(--danger)" stroke-width="5" opacity="0.45" stroke-linecap="round"/>' +
        '<circle cx="120" cy="58" r="13" fill="none" stroke="var(--on-surface-muted)" stroke-width="1.5" stroke-dasharray="3 3"/>' +
        '<circle cx="120" cy="58" r="2.5" fill="var(--danger)"/>' +
        '<circle cx="52" cy="52" r="3" fill="var(--danger)" opacity="0.6"/>' +
        '<circle cx="188" cy="64" r="3.5" fill="var(--danger)" opacity="0.5"/>' +
        '<text x="120" y="106" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--danger)">DAMAGE VIGNETTE</text>'
    );
  });

  V.registerCardVisual("ch03-06-modal-dialog", function () {
    return svgWrap(
      "Modal Dialog 중앙 팝업 도식",
      '<rect x="28" y="14" width="184" height="84" rx="8" fill="var(--on-surface)" opacity="0.16"/>' +
        '<rect x="56" y="24" width="128" height="64" rx="8" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="68" y="34" width="66" height="8" rx="3" fill="var(--on-surface)" opacity="0.8"/>' +
        '<rect x="68" y="47" width="96" height="5" rx="2.5" fill="var(--on-surface-muted)" opacity="0.45"/>' +
        '<rect x="116" y="65" width="26" height="13" rx="4" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<rect x="146" y="65" width="28" height="13" rx="4" fill="var(--cat-accent)"/>'
    );
  });

  V.registerCardVisual("ch03-07-alert-dialog", function () {
    return svgWrap(
      "Alert Dialog 경고 모달 도식",
      '<rect x="28" y="14" width="184" height="84" rx="8" fill="var(--on-surface)" opacity="0.18"/>' +
        '<rect x="56" y="22" width="128" height="68" rx="8" fill="var(--surface-elevated)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<polygon points="76,34 86,50 66,50" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<line x1="76" y1="39" x2="76" y2="45" stroke="var(--danger)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="94" y="36" width="74" height="8" rx="3" fill="var(--on-surface)" opacity="0.85"/>' +
        '<rect x="94" y="48" width="60" height="5" rx="2.5" fill="var(--on-surface-muted)" opacity="0.45"/>' +
        '<rect x="112" y="67" width="28" height="13" rx="4" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<rect x="144" y="67" width="30" height="13" rx="4" fill="var(--danger)"/>'
    );
  });

  V.registerCardVisual("ch03-08-drawer-side-sheet", function () {
    return svgWrap(
      "Drawer Side Sheet 슬라이드 패널 도식",
      '<rect x="28" y="14" width="184" height="84" rx="8" fill="var(--on-surface)" opacity="0.14"/>' +
        '<rect x="132" y="14" width="80" height="84" rx="7" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="142" y="26" width="42" height="7" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="142" y="42" width="58" height="10" rx="3" fill="var(--surface-container)"/>' +
        '<rect x="142" y="58" width="58" height="10" rx="3" fill="var(--surface-container)"/>' +
        '<rect x="142" y="74" width="44" height="10" rx="3" fill="var(--surface-container)"/>' +
        '<path d="M110 56h14M119 51l5 5-5 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'
    );
  });

  V.registerCardVisual("ch03-09-bottom-sheet", function () {
    return svgWrap(
      "Bottom Sheet 모바일 하단 시트 도식",
      '<rect x="74" y="10" width="92" height="92" rx="12" fill="var(--on-surface)" opacity="0.14" stroke="var(--border)" stroke-width="1.5"/>' +
        '<path d="M74 52a10 10 0 0 1 10-10h72a10 10 0 0 1 10 10v40a10 10 0 0 1-10 10H84a10 10 0 0 1-10-10z" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="108" y="48" width="24" height="4" rx="2" fill="var(--cat-accent)"/>' +
        '<rect x="86" y="60" width="68" height="10" rx="3" fill="var(--surface-container)"/>' +
        '<rect x="86" y="76" width="52" height="10" rx="3" fill="var(--cat-accent-soft)"/>'
    );
  });

  V.registerCardVisual("ch03-10-popover-dropdown", function () {
    return svgWrap(
      "Popover Dropdown 오버레이 메뉴 도식",
      '<rect x="44" y="16" width="68" height="22" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="72" y="30" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent)">Menu</text>' +
        '<path d="M97 25l4 4 4-4" fill="none" stroke="var(--cat-on-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="44" y="44" width="112" height="54" rx="7" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="52" y="52" width="96" height="13" rx="4" fill="var(--cat-accent-soft)"/>' +
        '<rect x="52" y="70" width="76" height="7" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="52" y="83" width="62" height="7" rx="3" fill="var(--border-subtle)"/>'
    );
  });

  V.registerCardVisual("ch03-11-tooltip", function () {
    return svgWrap(
      "Tooltip 호버 말풍선 도식",
      '<rect x="64" y="18" width="112" height="28" rx="6" fill="var(--on-surface)"/>' +
        '<polygon points="120,52 114,45 126,45" fill="var(--on-surface)"/>' +
        '<text x="120" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--surface)">Save (⌘S)</text>' +
        '<rect x="102" y="60" width="36" height="28" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="120" cy="74" r="5" fill="var(--cat-accent)"/>'
    );
  });

  V.registerCardVisual("ch03-12-toast-snackbar", function () {
    return svgWrap(
      "Toast Snackbar 비차단 알림 도식",
      '<rect x="30" y="14" width="180" height="84" rx="8" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<rect x="44" y="62" width="152" height="26" rx="7" fill="var(--on-surface)"/>' +
        '<circle cx="58" cy="75" r="5" fill="var(--cat-dot)"/>' +
        '<rect x="68" y="72" width="66" height="6" rx="3" fill="var(--surface)" opacity="0.85"/>' +
        '<text x="172" y="78" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-dot)">UNDO</text>'
    );
  });

  V.registerCardVisual("ch03-13-banner", function () {
    return svgWrap(
      "Banner 상단 공지 배너 도식",
      '<rect x="28" y="14" width="184" height="84" rx="8" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<rect x="28" y="14" width="184" height="22" rx="7" fill="var(--cat-accent)"/>' +
        '<circle cx="42" cy="25" r="4" fill="var(--cat-on-accent)"/>' +
        '<rect x="52" y="22" width="108" height="6" rx="3" fill="var(--cat-on-accent)" opacity="0.9"/>' +
        '<path d="M196 22l6 6M202 22l-6 6" stroke="var(--cat-on-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="40" y="48" width="160" height="38" rx="5" fill="var(--surface-container)"/>'
    );
  });

  V.registerCardVisual("ch03-14-scrim-backdrop", function () {
    return svgWrap(
      "Scrim Backdrop 3레이어 반투명 막 도식",
      '<rect x="22" y="24" width="106" height="68" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="30" y="34" width="52" height="7" rx="2.5" fill="var(--on-surface-muted)" opacity="0.4"/>' +
        '<rect x="30" y="47" width="76" height="5" rx="2" fill="var(--border-subtle)"/>' +
        '<rect x="30" y="57" width="62" height="5" rx="2" fill="var(--border-subtle)"/>' +
        '<rect x="54" y="20" width="110" height="74" rx="7" fill="var(--on-surface)" opacity="0.34"/>' +
        '<line x1="64" y1="90" x2="112" y2="24" stroke="var(--surface)" stroke-width="1" opacity="0.25"/>' +
        '<line x1="88" y1="90" x2="136" y2="24" stroke="var(--surface)" stroke-width="1" opacity="0.25"/>' +
        '<line x1="112" y1="90" x2="156" y2="30" stroke="var(--surface)" stroke-width="1" opacity="0.25"/>' +
        '<rect x="98" y="26" width="114" height="64" rx="8" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="110" y="36" width="60" height="7" rx="2.5" fill="var(--on-surface)" opacity="0.85"/>' +
        '<rect x="110" y="49" width="84" height="5" rx="2" fill="var(--on-surface-muted)" opacity="0.4"/>' +
        '<rect x="150" y="65" width="48" height="16" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="174" y="76" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent)">MODAL</text>'
    );
  });

  V.registerCardVisual("ch03-15-fab-floating-action-button", function () {
    return svgWrap(
      "FAB 플로팅 액션 버튼 도식",
      '<rect x="44" y="12" width="152" height="88" rx="8" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<rect x="56" y="24" width="128" height="14" rx="4" fill="var(--surface-container)"/>' +
        '<rect x="56" y="44" width="128" height="14" rx="4" fill="var(--surface-container)"/>' +
        '<rect x="56" y="64" width="84" height="14" rx="4" fill="var(--surface-container)"/>' +
        '<circle cx="174" cy="78" r="15" fill="var(--cat-accent)"/>' +
        '<path d="M174 71v14M167 78h14" stroke="var(--cat-on-accent)" stroke-width="2.2" stroke-linecap="round"/>'
    );
  });

  V.registerCardVisual("ch03-17-pip-picture-in-picture", function () {
    return svgWrap(
      "PIP 화면 속 화면 오버레이 도식",
      '<rect x="28" y="14" width="184" height="84" rx="8" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<rect x="40" y="24" width="96" height="8" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="40" y="38" width="84" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="134" y="52" width="68" height="38" rx="6" fill="var(--cat-accent)" stroke="var(--surface)" stroke-width="2.2"/>' +
        '<polygon points="164,65 175,71 164,77" fill="var(--cat-on-accent)"/>'
    );
  });

  V.registerCardVisual("ch03-18-crosshair-reticle", function () {
    return svgWrap(
      "Crosshair Reticle 조준점 도식",
      '<circle cx="120" cy="56" r="28" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="120" cy="56" r="14" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<line x1="120" y1="18" x2="120" y2="38" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<line x1="120" y1="74" x2="120" y2="94" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<line x1="82" y1="56" x2="102" y2="56" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<line x1="138" y1="56" x2="158" y2="56" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="120" cy="56" r="3.5" fill="var(--cat-accent)"/>'
    );
  });

  V.registerCardVisual("ch03-19-minimap-radar-waypoint", function () {
    return svgWrap(
      "Minimap Radar Waypoint 탐색 도식",
      '<circle cx="120" cy="56" r="36" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="120" cy="56" r="22" fill="none" stroke="var(--cat-accent-border)" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<path d="M120 56 L146 31 A36 36 0 0 1 156 56 Z" fill="var(--cat-accent-soft)"/>' +
        '<polygon points="120,46 126,62 120,58 114,62" fill="var(--cat-accent)"/>' +
        '<circle cx="142" cy="40" r="4" fill="var(--danger)"/>'
    );
  });

  /* --- Chapter 4: UI Components --- */

  V.registerCardVisual("ch04-01-cta-call-to-action", function () {
    return svgWrap(
      "CTA 핵심 행동 버튼 도식",
      '<rect x="34" y="16" width="172" height="80" rx="8" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<rect x="52" y="28" width="90" height="8" rx="3" fill="var(--on-surface)" opacity="0.75"/>' +
        '<rect x="52" y="42" width="128" height="5" rx="2.5" fill="var(--border-subtle)"/>' +
        '<rect x="52" y="58" width="94" height="24" rx="7" fill="var(--cat-accent)"/>' +
        '<text x="99" y="73" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent)">PRIMARY CTA</text>' +
        '<rect x="154" y="62" width="36" height="16" rx="5" fill="var(--surface-container)" stroke="var(--border-subtle)"/>'
    );
  });

  V.registerCardVisual("ch04-02-button-hierarchy", function () {
    return svgWrap(
      "Button Hierarchy 4단계 버튼 위계 도식",
      '<rect x="24" y="26" width="88" height="28" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="68" y="43.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--cat-on-accent)">Primary</text>' +
        '<rect x="128" y="26" width="88" height="28" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="172" y="43.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--cat-accent)">Secondary</text>' +
        '<rect x="24" y="64" width="88" height="28" rx="6" fill="transparent" stroke="var(--border)" stroke-dasharray="3 2"/>' +
        '<text x="68" y="81.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="var(--on-surface-muted)">Ghost</text>' +
        '<rect x="128" y="64" width="88" height="28" rx="6" fill="var(--danger)"/>' +
        '<text x="172" y="81.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--on-danger)">Delete</text>'
    );
  });

  V.registerCardVisual("ch04-03-combobox-autocomplete", function () {
    return svgWrap(
      "Combobox Autocomplete 검색형 선택창 도식",
      '<rect x="40" y="14" width="160" height="24" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="52" y="29" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface)">mod|</text>' +
        '<rect x="40" y="42" width="160" height="54" rx="6" fill="var(--surface-elevated)" stroke="var(--border-subtle)"/>' +
        '<rect x="46" y="48" width="148" height="18" rx="4" fill="var(--cat-accent-soft)"/>' +
        '<text x="54" y="60" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Modal / Dialog</text>' +
        '<text x="54" y="82" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Modern Grid</text>'
    );
  });

  V.registerCardVisual("ch04-04-checkbox-radio-switch-toggle", function () {
    return svgWrap(
      "Checkbox Radio Switch 컨트롤 비교 도식",
      '<rect x="32" y="34" width="22" height="22" rx="5" fill="var(--cat-accent)"/>' +
        '<path d="M38 45l3.5 3.5 7-7" fill="none" stroke="var(--cat-on-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="43" y="74" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Check</text>' +
        '<circle cx="118" cy="45" r="11" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<circle cx="118" cy="45" r="5" fill="var(--cat-accent)"/>' +
        '<text x="118" y="74" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Radio</text>' +
        '<rect x="172" y="34" width="40" height="22" rx="11" fill="var(--cat-accent)"/>' +
        '<circle cx="201" cy="45" r="7.5" fill="var(--surface)"/>' +
        '<text x="192" y="74" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">Switch</text>'
    );
  });

  V.registerCardVisual("ch04-05-slider-range-slider", function () {
    return svgWrap(
      "Slider와 Range Slider 도식",
      '<rect x="32" y="32" width="176" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="32" y="32" width="106" height="6" rx="3" fill="var(--cat-accent)"/>' +
        '<circle cx="138" cy="35" r="8" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<rect x="32" y="72" width="176" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="74" y="72" width="88" height="6" rx="3" fill="var(--cat-accent)"/>' +
        '<circle cx="74" cy="75" r="8" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<circle cx="162" cy="75" r="8" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="2.2"/>'
    );
  });

  V.registerCardVisual("ch04-06-chip-tag-badge-pill", function () {
    return svgWrap(
      "Chip Tag Badge Pill 비교 도식",
      '<rect x="22" y="28" width="86" height="24" rx="12" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="65" y="43.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">Filter ×</text>' +
        '<rect x="120" y="28" width="58" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="149" y="43.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="600" fill="var(--on-surface-muted)">Tag</text>' +
        '<rect x="190" y="28" width="26" height="24" rx="12" fill="var(--danger)"/>' +
        '<text x="203" y="43.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--on-danger)">9+</text>' +
        '<rect x="60" y="66" width="120" height="24" rx="12" fill="var(--cat-accent)"/>' +
        '<text x="120" y="81.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent)">CAPSULE PILL</text>'
    );
  });

  V.registerCardVisual("ch04-07-card", function () {
    return svgWrap(
      "Card 컴포넌트 구조 도식",
      '<rect x="54" y="12" width="132" height="88" rx="9" fill="var(--surface-elevated)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<rect x="62" y="20" width="116" height="32" rx="5" fill="var(--cat-accent-soft)"/>' +
        '<rect x="62" y="59" width="72" height="7" rx="3" fill="var(--on-surface)" opacity="0.82"/>' +
        '<rect x="62" y="71" width="104" height="5" rx="2.5" fill="var(--border-subtle)"/>' +
        '<rect x="140" y="81" width="38" height="12" rx="4" fill="var(--cat-accent)"/>'
    );
  });

  V.registerCardVisual("ch04-08-data-table-data-grid", function () {
    return svgWrap(
      "Data Table 정렬 표 도식",
      '<rect x="26" y="14" width="188" height="84" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="26" y="14" width="188" height="20" rx="6" fill="var(--cat-accent-soft)"/>' +
        '<line x1="26" y1="34" x2="214" y2="34" stroke="var(--cat-accent-border)"/>' +
        '<line x1="26" y1="55" x2="214" y2="55" stroke="var(--border-subtle)"/>' +
        '<line x1="26" y1="76" x2="214" y2="76" stroke="var(--border-subtle)"/>' +
        '<line x1="94" y1="14" x2="94" y2="98" stroke="var(--border-subtle)"/>' +
        '<line x1="158" y1="14" x2="158" y2="98" stroke="var(--border-subtle)"/>' +
        '<text x="40" y="27" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">NAME ↓</text>' +
        '<rect x="168" y="40" width="34" height="10" rx="5" fill="var(--cat-accent)"/>' +
        '<rect x="168" y="61" width="34" height="10" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)"/>'
    );
  });

  V.registerCardVisual("ch04-10-accordion-collapsible", function () {
    return svgWrap(
      "Accordion 펼침 접힘 도식",
      '<rect x="34" y="14" width="172" height="18" rx="4" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<rect x="34" y="36" width="172" height="38" rx="5" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="44" y="44" width="66" height="6" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="44" y="56" width="136" height="5" rx="2.5" fill="var(--border-subtle)"/>' +
        '<rect x="44" y="64" width="104" height="5" rx="2.5" fill="var(--border-subtle)"/>' +
        '<path d="M188 49l4-4 4 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="34" y="78" width="172" height="18" rx="4" fill="var(--surface)" stroke="var(--border-subtle)"/>'
    );
  });

  V.registerCardVisual("ch04-11-avatar-avatar-group", function () {
    return svgWrap(
      "Avatar Group 겹침 프로필 도식",
      '<circle cx="72" cy="56" r="18" fill="var(--cat-accent)" stroke="var(--surface)" stroke-width="2.2"/>' +
        '<circle cx="102" cy="56" r="18" fill="var(--cat-accent-soft)" stroke="var(--surface)" stroke-width="2.2"/>' +
        '<circle cx="132" cy="56" r="18" fill="var(--cat-dot)" stroke="var(--surface)" stroke-width="2.2"/>' +
        '<circle cx="162" cy="56" r="18" fill="var(--surface-container)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="72" y="60" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--cat-on-accent)">AK</text>' +
        '<text x="102" y="60" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--cat-accent)">JY</text>' +
        '<text x="162" y="60" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--on-surface-muted)">+4</text>'
    );
  });

  V.registerCardVisual("ch04-12-carousel", function () {
    return svgWrap(
      "Carousel 좌우 슬라이드 도식",
      '<rect x="18" y="26" width="38" height="52" rx="6" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<rect x="64" y="16" width="112" height="68" rx="8" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="184" y="26" width="38" height="52" rx="6" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<circle cx="108" cy="94" r="3.5" fill="var(--border)"/>' +
        '<rect x="116" y="90.5" width="14" height="7" rx="3.5" fill="var(--cat-accent)"/>' +
        '<circle cx="138" cy="94" r="3.5" fill="var(--border)"/>'
    );
  });

  /* --- Chapter 5: Screen States & Feedback --- */

  V.registerCardVisual("ch05-01-empty-state", function () {
    return svgWrap(
      "Empty State 빈 상태 안내 도식",
      '<rect x="44" y="14" width="152" height="84" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<circle cx="120" cy="38" r="13" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<line x1="114" y1="38" x2="126" y2="38" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="82" y="58" width="76" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="90" y="71" width="60" height="16" rx="5" fill="var(--cat-accent)"/>' +
        '<text x="120" y="82" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">+ NEW</text>'
    );
  });

  V.registerCardVisual("ch05-02-loading-state-spinner", function () {
    return svgWrap(
      "Loading Spinner 로딩 상태 도식",
      '<circle cx="120" cy="46" r="20" fill="none" stroke="var(--border-subtle)" stroke-width="4.5"/>' +
        '<path d="M120 26 A20 20 0 0 1 140 46" fill="none" stroke="var(--cat-accent)" stroke-width="4.5" stroke-linecap="round"/>' +
        '<rect x="64" y="80" width="112" height="8" rx="4" fill="var(--border-subtle)"/>' +
        '<rect x="64" y="80" width="68" height="8" rx="4" fill="var(--cat-accent)"/>'
    );
  });

  V.registerCardVisual("ch05-03-skeleton-ui", function () {
    return svgWrap(
      "Skeleton UI 스켈레톤 쉬머 도식",
      '<rect x="30" y="16" width="180" height="80" rx="8" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<circle cx="58" cy="44" r="14" fill="var(--border-subtle)"/>' +
        '<rect x="82" y="32" width="106" height="10" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<rect x="82" y="48" width="80" height="8" rx="4" fill="var(--border-subtle)"/>' +
        '<rect x="44" y="70" width="152" height="12" rx="4" fill="var(--cat-accent-soft)"/>'
    );
  });

  V.registerCardVisual("ch05-04-error-state-fallback-ui", function () {
    return svgWrap(
      "Error State와 Fallback Retry 도식",
      '<rect x="34" y="18" width="150" height="80" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<circle cx="109" cy="40" r="12" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<path d="M104 35l10 10M114 35l-10 10" stroke="var(--danger)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<rect x="75" y="57" width="68" height="5" rx="2.5" fill="var(--danger)" opacity="0.45"/>' +
        '<rect x="77" y="69" width="64" height="20" rx="5" fill="var(--danger)"/>' +
        '<text x="109" y="82.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--on-danger)">RETRY</text>'
    );
  });

  V.registerCardVisual("ch05-06-optimistic-ui", function () {
    return svgWrap(
      "Optimistic UI 선반영 및 롤백 도식",
      '<rect x="24" y="26" width="64" height="36" rx="8" fill="var(--cat-accent)"/>' +
        '<text x="56" y="47" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent)">♥ +1 NOW</text>' +
        '<path d="M94 44h52M140 39l6 5-6 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="152" y="26" width="64" height="36" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="184" y="47" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--on-surface-muted)">SERVER</text>' +
        '<path d="M184 68 C184 90, 56 90, 56 68" fill="none" stroke="var(--danger)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text x="120" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--danger)">Rollback on Error</text>'
    );
  });

  V.registerCardVisual("ch05-07-interactive-states", function () {
    return svgWrap(
      "Interactive States 6종 상태 도식",
      '<rect x="22" y="18" width="58" height="28" rx="6" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="51" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface)">Default</text>' +
        '<rect x="91" y="18" width="58" height="28" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<text x="120" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--cat-accent)">Hover</text>' +
        '<rect x="160" y="18" width="58" height="28" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<text x="189" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Focus</text>' +
        '<rect x="22" y="58" width="58" height="28" rx="6" fill="var(--cat-accent)"/>' +
        '<text x="51" y="75" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">Active</text>' +
        '<rect x="91" y="58" width="58" height="28" rx="6" fill="var(--surface-container)" stroke="var(--border-subtle)" opacity="0.55"/>' +
        '<text x="120" y="75" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--on-surface-muted)">Disabled</text>' +
        '<rect x="160" y="58" width="58" height="28" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="189" y="75" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">Selected</text>'
    );
  });

  V.registerCardVisual("ch05-08-indeterminate-state", function () {
    return svgWrap(
      "Indeterminate 불확정 체크박스 도식",
      '<rect x="52" y="18" width="20" height="20" rx="5" fill="var(--cat-accent)"/>' +
        '<line x1="57" y1="28" x2="67" y2="28" stroke="var(--cat-on-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<rect x="82" y="24" width="90" height="8" rx="3" fill="var(--on-surface)" opacity="0.8"/>' +
        '<path d="M62 38v42M62 56h18M62 80h18" fill="none" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="82" y="48" width="16" height="16" rx="4" fill="var(--cat-accent)"/>' +
        '<path d="M86 56l2.5 2.5 5-5" fill="none" stroke="var(--cat-on-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="106" y="53" width="66" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="82" y="72" width="16" height="16" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="106" y="77" width="54" height="6" rx="3" fill="var(--border-subtle)"/>'
    );
  });

  V.registerCardVisual("ch05-09-inline-validation", function () {
    return svgWrap(
      "Inline Validation 실시간 필드 검증 도식",
      '<rect x="34" y="16" width="172" height="26" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="44" y="32" font-family="var(--font-mono)" font-size="8.5" fill="var(--danger)">user@invalid</text>' +
        '<text x="36" y="53" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--danger)">! 올바른 이메일 형식이 아닙니다</text>' +
        '<rect x="34" y="66" width="172" height="26" rx="6" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.5"/>' +
        '<text x="44" y="82" font-family="var(--font-mono)" font-size="8.5" fill="var(--success)">user@design.io</text>' +
        '<path d="M188 79l3 3 6-6" fill="none" stroke="var(--success)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'
    );
  });

  V.registerCardVisual("ch05-10-dirty-state-unsaved-changes-guard", function () {
    return svgWrap(
      "Dirty State 미저장 이탈 보호 도식",
      '<rect x="30" y="20" width="154" height="74" rx="8" fill="var(--surface)" stroke="var(--warning)" stroke-width="1.5"/>' +
        '<circle cx="46" cy="36" r="5" fill="var(--warning)"/>' +
        '<text x="58" y="39.5" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--warning)">Unsaved</text>' +
        '<rect x="42" y="50" width="128" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="42" y="61" width="76" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="114" y="68" width="60" height="19" rx="5" fill="var(--warning)"/>' +
        '<text x="144" y="81" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-warning)">GUARD</text>'
    );
  });

  /* --- Migrated Ch1–Ch4 Card Diagrams (from 10-labs-ch1-4.js) --- */

  /* 1. Persona */
  V.registerCardVisual("ch01-04-persona", function () {
    return svgWrap(
      "Persona 대표 사용자 프로필 도식",
      '<rect x="24" y="18" width="160" height="78" rx="8" fill="var(--surface)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<circle cx="56" cy="46" r="14" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="56" cy="41" r="5" fill="var(--cat-accent)"/>' +
        '<path d="M45 56a11 11 0 0 1 22 0" fill="var(--cat-accent)"/>' +
        '<rect x="36" y="68" width="40" height="16" rx="8" fill="var(--cat-accent)"/>' +
        '<text x="56" y="79.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent)">PM</text>' +
        '<rect x="86" y="28" width="56" height="7" rx="3" fill="var(--on-surface)" opacity="0.82"/>' +
        '<rect x="86" y="42" width="86" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="86" y="42" width="64" height="6" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="86" y="54" width="86" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="86" y="54" width="42" height="6" rx="3" fill="var(--cat-dot)"/>' +
        '<rect x="86" y="68" width="40" height="18" rx="5" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.5"/>' +
        '<path d="M100 77l3.5 3.5 7-7" fill="none" stroke="var(--success)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="132" y="68" width="40" height="18" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<path d="M148 73l8 8M156 73l-8 8" fill="none" stroke="var(--danger)" stroke-width="2.2" stroke-linecap="round"/>'
    );
  });

  /* 2. JTBD (Jobs To Be Done) */
  V.registerCardVisual("ch01-06-jtbd-jobs-to-be-done", function () {
    return svgWrap(
      "JTBD 상황 동기 결과 구조 도식",
      '<line x1="72" y1="54" x2="90" y2="54" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M86 50l4 4-4 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<line x1="150" y1="54" x2="168" y2="54" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M164 50l4 4-4 4" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="16" y="28" width="56" height="52" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="44" y="45" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">WHEN</text>' +
        '<rect x="26" y="54" width="36" height="5" rx="2.5" fill="var(--border-subtle)"/>' +
        '<rect x="30" y="64" width="28" height="5" rx="2.5" fill="var(--border-subtle)"/>' +
        '<rect x="92" y="24" width="56" height="60" rx="8" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="120" y="43" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">JOB</text>' +
        '<circle cx="120" cy="62" r="10" fill="var(--cat-accent)"/>' +
        '<path d="M116 62h8M120 58v8" stroke="var(--cat-on-accent)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="168" y="28" width="56" height="52" rx="7" fill="var(--cat-accent)"/>' +
        '<text x="196" y="47" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-on-accent)">OUTCOME</text>' +
        '<path d="M188 62l5 5 11-11" fill="none" stroke="var(--cat-on-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
    );
  });

  /* 3. Mental Model */
  V.registerCardVisual("ch01-07-mental-model", function () {
    return svgWrap(
      "Mental Model 사용자 기대와 시스템 모델 일치 도식",
      '<circle cx="62" cy="52" r="28" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="54" cy="46" r="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="71" cy="46" r="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="62" cy="62" r="5" fill="var(--cat-accent)"/>' +
        '<path d="M58 46h8M56 50l4 8M68 50l-4 8" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="62" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">USER MIND</text>' +
        '<path d="M98 48h44M136 43l6 5-6 5M142 58H98M104 53l-6 5 6 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="148" y="24" width="64" height="56" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="156" y="34" width="48" height="10" rx="3" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<rect x="156" y="50" width="22" height="20" rx="3" fill="var(--surface-container)" stroke="var(--border-subtle)"/>' +
        '<rect x="182" y="50" width="22" height="20" rx="3" fill="var(--cat-accent)"/>' +
        '<text x="180" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="var(--on-surface-muted)">SYSTEM UI</text>'
    );
  });

  /* 4. Prototype */
  V.registerCardVisual("ch01-10-prototype", function () {
    return svgWrap(
      "Prototype 인터랙티브 화면 연결 도식",
      '<rect x="26" y="20" width="72" height="74" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="35" y="30" width="54" height="14" rx="4" fill="var(--surface-container)"/>' +
        '<rect x="35" y="50" width="42" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="35" y="66" width="54" height="18" rx="5" fill="var(--cat-accent)"/>' +
        '<circle cx="89" cy="75" r="4.5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<path d="M94 75 C118 75, 118 38, 140 38" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-dasharray="4 2"/>' +
        '<path d="M135 33l6 5-6 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="142" y="20" width="72" height="74" rx="8" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="151" y="30" width="54" height="16" rx="4" fill="var(--cat-accent-soft)"/>' +
        '<rect x="151" y="52" width="54" height="18" rx="4" fill="var(--surface-container)"/>' +
        '<text x="178" y="85" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">CLICK</text>'
    );
  });

  /* 5. Card Sorting / Tree Testing */
  V.registerCardVisual("ch01-11-card-sorting-tree-testing", function () {
    return svgWrap(
      "Card Sorting 카드 분류와 Tree Testing 도식",
      '<rect x="18" y="20" width="58" height="74" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="24" y="26" width="46" height="7" rx="2" fill="var(--cat-accent)"/>' +
        '<rect x="24" y="39" width="46" height="14" rx="3" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<rect x="24" y="57" width="46" height="14" rx="3" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<rect x="24" y="75" width="46" height="13" rx="3" fill="var(--surface-container)"/>' +
        '<rect x="84" y="20" width="58" height="74" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="90" y="26" width="46" height="7" rx="2" fill="var(--cat-dot)"/>' +
        '<rect x="90" y="39" width="46" height="14" rx="3" fill="var(--cat-accent)"/>' +
        '<rect x="90" y="57" width="46" height="14" rx="3" fill="var(--surface-container)"/>' +
        '<path d="M148 56h14M157 51l5 5-5 5" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M168 30v54M168 42h14M168 62h14M168 82h14" fill="none" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<rect x="182" y="34" width="38" height="15" rx="3" fill="var(--surface)" stroke="var(--border)"/>' +
        '<rect x="182" y="54" width="38" height="15" rx="3" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M196 61.5l3 3 6-6" fill="none" stroke="var(--cat-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="182" y="74" width="38" height="15" rx="3" fill="var(--surface)" stroke="var(--border)"/>'
    );
  });

  /* 6. Usability Testing */
  V.registerCardVisual("ch01-12-usability-testing", function () {
    return svgWrap(
      "Usability Testing 과업 관찰 테스트 도식",
      '<rect x="20" y="20" width="112" height="74" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="30" y="29" width="92" height="42" rx="4" fill="var(--surface-container)"/>' +
        '<circle cx="76" cy="50" r="11" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<polygon points="74,46 83,54 77,55 75,60" fill="var(--cat-accent)"/>' +
        '<text x="76" y="86" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface-muted)">TASK · 18s</text>' +
        '<rect x="142" y="20" width="76" height="74" rx="7" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="180" y="35" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">OBSERVE</text>' +
        '<path d="M152 48l3 3 6-6" fill="none" stroke="var(--success)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="166" y="45" width="42" height="5" rx="2.5" fill="var(--border-subtle)"/>' +
        '<path d="M152 63l3 3 6-6" fill="none" stroke="var(--success)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="166" y="60" width="36" height="5" rx="2.5" fill="var(--border-subtle)"/>' +
        '<path d="M153 76l6 6M159 76l-6 6" stroke="var(--danger)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<rect x="166" y="76" width="40" height="5" rx="2.5" fill="var(--danger-soft)"/>'
    );
  });

  /* 7. Heuristic Evaluation */
  V.registerCardVisual("ch01-13-heuristic-evaluation", function () {
    return svgWrap(
      "Heuristic Evaluation 10대 원칙 전문가 점검 도식",
      '<rect x="24" y="18" width="122" height="78" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="34" y="28" width="102" height="14" rx="3.5" fill="var(--cat-accent-soft)"/>' +
        '<rect x="34" y="48" width="52" height="18" rx="4" fill="var(--surface-container)"/>' +
        '<rect x="92" y="48" width="44" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<text x="114" y="60.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--danger)">S3</text>' +
        '<rect x="34" y="72" width="102" height="14" rx="3.5" fill="var(--surface-container)"/>' +
        '<circle cx="176" cy="52" r="22" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<line x1="191" y1="68" x2="208" y2="86" stroke="var(--cat-accent)" stroke-width="4" stroke-linecap="round"/>' +
        '<text x="176" y="57" text-anchor="middle" font-family="var(--font-mono)" font-size="13" font-weight="800" fill="var(--cat-accent)">10</text>'
    );
  });

  /* 8. Onboarding */
  V.registerCardVisual("ch01-14-onboarding", function () {
    return svgWrap(
      "Onboarding 첫 실행 단계 안내 도식",
      '<rect x="24" y="18" width="192" height="78" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="36" y="28" width="72" height="58" rx="6" fill="var(--surface-container)"/>' +
        '<rect x="44" y="36" width="56" height="18" rx="4" fill="var(--cat-accent)"/>' +
        '<text x="72" y="48.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent)">1 / 3</text>' +
        '<rect x="44" y="60" width="46" height="5" rx="2.5" fill="var(--border)"/>' +
        '<rect x="44" y="70" width="36" height="5" rx="2.5" fill="var(--border-subtle)"/>' +
        '<rect x="118" y="28" width="86" height="58" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="132" cy="42" r="5" fill="var(--cat-accent)"/>' +
        '<rect x="142" y="39" width="50" height="6" rx="3" fill="var(--cat-accent)"/>' +
        '<circle cx="132" cy="57" r="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="142" y="54" width="42" height="6" rx="3" fill="var(--on-surface-muted)" opacity="0.5"/>' +
        '<circle cx="132" cy="72" r="5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="142" y="69" width="34" height="6" rx="3" fill="var(--border)"/>'
    );
  });

  /* 9. TTV (Time to Value) */
  V.registerCardVisual("ch01-16-ttv-time-to-value", function () {
    return svgWrap(
      "TTV 핵심 가치 도달 시간 단축 도식",
      '<line x1="26" y1="62" x2="214" y2="62" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="30" y="37" width="84" height="8" rx="4" fill="var(--cat-accent)"/>' +
        '<circle cx="30" cy="41" r="5" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="2.2"/>' +
        '<polygon points="122,28 125.5,36 134,36 127,41.5 129.5,50 122,45 114.5,50 117,41.5 110,36 118.5,36" fill="var(--cat-accent)"/>' +
        '<text x="158" y="44" font-family="var(--font-mono)" font-size="9.5" font-weight="800" fill="var(--cat-accent)">AHA!</text>' +
        '<rect x="30" y="75" width="142" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<line x1="30" y1="78" x2="172" y2="78" stroke="var(--on-surface-muted)" stroke-width="2.2" stroke-dasharray="5 3" opacity="0.7"/>' +
        '<text x="196" y="81.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="600" fill="var(--on-surface-muted)">SLOW</text>'
    );
  });

  /* 10. Chrome / Chrome-less */
  V.registerCardVisual("ch02-02-chrome-chrome-less", function () {
    return svgWrap(
      "Chrome과 Chrome-less 몰입 화면 비교 도식",
      '<rect x="20" y="14" width="90" height="74" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="20" y="14" width="90" height="14" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<rect x="24" y="31" width="18" height="44" rx="3" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<rect x="46" y="31" width="60" height="44" rx="3" fill="var(--surface-container)"/>' +
        '<rect x="20" y="78" width="90" height="10" rx="4" fill="var(--cat-accent-soft)"/>' +
        '<text x="65" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">CHROME</text>' +
        '<rect x="130" y="14" width="90" height="74" rx="7" fill="var(--cat-accent)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="175" cy="51" r="14" fill="var(--cat-on-accent)" opacity="0.25"/>' +
        '<polygon points="171,44 184,51 171,58" fill="var(--cat-on-accent)"/>' +
        '<text x="175" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">CHROME-LESS</text>'
    );
  });

  /* 11. Pagination / Infinite Scroll / Load More */
  V.registerCardVisual("ch02-16-pagination-infinite-scroll-load-more", function () {
    return svgWrap(
      "Pagination과 Infinite Scroll 탐색 비교 도식",
      '<rect x="18" y="22" width="94" height="74" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="26" y="30" width="78" height="9" rx="3" fill="var(--surface-container)"/>' +
        '<rect x="26" y="43" width="78" height="9" rx="3" fill="var(--surface-container)"/>' +
        '<rect x="26" y="56" width="78" height="9" rx="3" fill="var(--surface-container)"/>' +
        '<rect x="28" y="72" width="18" height="16" rx="3.5" fill="var(--cat-accent)"/>' +
        '<text x="37" y="83.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-on-accent)">1</text>' +
        '<rect x="50" y="72" width="18" height="16" rx="3.5" fill="var(--surface-container)" stroke="var(--border)"/>' +
        '<text x="59" y="83.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">2</text>' +
        '<rect x="72" y="72" width="18" height="16" rx="3.5" fill="var(--surface-container)" stroke="var(--border)"/>' +
        '<text x="81" y="83.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">3</text>' +
        '<rect x="128" y="22" width="94" height="74" rx="7" fill="var(--surface)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<g class="mp-target">' +
        '<rect x="136" y="30" width="78" height="11" rx="3" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)"/>' +
        '<rect x="136" y="45" width="78" height="11" rx="3" fill="var(--cat-accent-soft)"/>' +
        '<rect x="136" y="60" width="78" height="11" rx="3" fill="var(--surface-container)"/>' +
        '</g>' +
        '<text x="175" y="87" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">∞ MORE</text>'
    );
  });

  /* 12. Floating Toolbar / Context Menu */
  V.registerCardVisual("ch03-16-floating-toolbar-context-menu", function () {
    return svgWrap(
      "Floating Toolbar와 Context Menu 문맥 도구 도식",
      '<rect x="22" y="20" width="196" height="76" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="34" y="58" width="66" height="11" rx="3" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<rect x="34" y="74" width="88" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="32" y="28" width="88" height="23" rx="6" fill="var(--on-surface)"/>' +
        '<text x="48" y="43" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="800" fill="var(--surface)">B</text>' +
        '<text x="69" y="43" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-style="italic" fill="var(--surface)">I</text>' +
        '<text x="98" y="43" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-dot)">LINK</text>' +
        '<rect x="136" y="34" width="70" height="54" rx="6" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="142" y="40" width="58" height="15" rx="3.5" fill="var(--cat-accent-soft)"/>' +
        '<text x="150" y="51" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">Copy</text>' +
        '<rect x="142" y="61" width="44" height="6" rx="2.5" fill="var(--border-subtle)"/>' +
        '<rect x="142" y="72" width="52" height="6" rx="2.5" fill="var(--border-subtle)"/>'
    );
  });

  /* 13. Virtualized List */
  V.registerCardVisual("ch04-09-virtualized-list", function () {
    return svgWrap(
      "Virtualized List 뷰포트 가상화 렌더링 도식",
      '<rect x="28" y="14" width="84" height="88" rx="6" fill="var(--surface-container)" stroke="var(--border)" stroke-dasharray="3 2"/>' +
        '<g class="mp-target">' +
        '<rect x="22" y="32" width="96" height="44" rx="6" fill="var(--surface-elevated)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="30" y="39" width="80" height="7" rx="2.5" fill="var(--cat-accent)"/>' +
        '<rect x="30" y="50" width="80" height="7" rx="2.5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<rect x="30" y="61" width="80" height="7" rx="2.5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '</g>' +
        '<rect x="132" y="26" width="82" height="32" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<text x="173" y="39" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--on-surface-muted)">DOM</text>' +
        '<text x="173" y="52" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="800" fill="var(--cat-accent)">12 / 10k</text>' +
        '<rect x="132" y="64" width="82" height="24" rx="6" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<text x="173" y="79.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface-muted)">VIEWPORT</text>'
    );
  });

  /* --- Migrated Ch5 Card Diagram (from 11-labs-ch5-8.js) --- */

  V.registerCardVisual("ch05-05-partial-state", function () {
    return svgWrap(
      "Partial State 정상 위젯과 격리된 실패 위젯 재시도 도식",
      '<rect x="18" y="22" width="62" height="68" rx="7" fill="var(--surface)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<circle cx="32" cy="36" r="6" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.5"/>' +
        '<path d="M29 36l2 2 4-4" fill="none" stroke="var(--success)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="44" y="33" width="26" height="6" rx="3" fill="var(--cat-accent)" opacity="0.7"/>' +
        '<rect x="26" y="51" width="46" height="8" rx="3" fill="var(--cat-accent-soft)"/>' +
        '<rect x="26" y="65" width="34" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="89" y="22" width="62" height="68" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.5" class="mp-target"/>' +
        '<circle cx="120" cy="40" r="10" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.5"/>' +
        '<line x1="120" y1="35" x2="120" y2="41" stroke="var(--danger)" stroke-width="1.5" stroke-linecap="round"/>' +
        '<circle cx="120" cy="45" r="1.2" fill="var(--danger)"/>' +
        '<rect x="97" y="57" width="46" height="18" rx="4.5" fill="var(--danger)"/>' +
        '<text x="120" y="69.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-danger)">RETRY</text>' +
        '<rect x="160" y="22" width="62" height="68" rx="7" fill="var(--surface)" stroke="var(--cat-accent-border)" stroke-width="1.5"/>' +
        '<circle cx="174" cy="36" r="6" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.5"/>' +
        '<path d="M171 36l2 2 4-4" fill="none" stroke="var(--success)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="186" y="33" width="26" height="6" rx="3" fill="var(--cat-accent)" opacity="0.7"/>' +
        '<rect x="168" y="51" width="46" height="8" rx="3" fill="var(--cat-accent-soft)"/>' +
        '<rect x="168" y="65" width="38" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<text x="120" y="104" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--on-surface-muted)">2 OK · 1 Isolated</text>'
    );
  });
})();
