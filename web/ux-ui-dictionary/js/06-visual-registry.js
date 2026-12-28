/* 06-visual-registry.js — 12-Chapter Icon Metadata, Plugin Visual Registry & Fallback Diagram Generator */
(function () {
  "use strict";

  function iconWrap(inner) {
    return (
      '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" ' +
      'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      inner +
      "</svg>"
    );
  }

  /* 12 distinct chapter icons mapped to 4 semantic categories */
  var CHAPTER_META = {
    1: {
      id: 1,
      category: "ux",
      label: "UX 리서치",
      iconSvg: iconWrap(
        '<circle cx="8" cy="8" r="6"></circle>' +
        '<polygon points="10.5,5.5 9,9 5.5,10.5 7,7" fill="currentColor" stroke="none"></polygon>'
      )
    },
    2: {
      id: 2,
      category: "ux",
      label: "화면 구획",
      iconSvg: iconWrap(
        '<rect x="2" y="2.5" width="12" height="11" rx="1.8"></rect>' +
        '<line x1="2" y1="6" x2="14" y2="6"></line>' +
        '<line x1="6" y1="6" x2="6" y2="13.5"></line>'
      )
    },
    3: {
      id: 3,
      category: "ui",
      label: "HUD·공간 UI",
      iconSvg: iconWrap(
        '<circle cx="8" cy="8" r="4.5"></circle>' +
        '<circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none"></circle>' +
        '<line x1="8" y1="1.5" x2="8" y2="3.5"></line>' +
        '<line x1="8" y1="12.5" x2="8" y2="14.5"></line>' +
        '<line x1="1.5" y1="8" x2="3.5" y2="8"></line>' +
        '<line x1="12.5" y1="8" x2="14.5" y2="8"></line>'
      )
    },
    4: {
      id: 4,
      category: "ui",
      label: "UI 컴포넌트",
      iconSvg: iconWrap(
        '<line x1="2" y1="3.5" x2="4" y2="3.5"></line>' +
        '<circle cx="5.8" cy="3.5" r="1.8"></circle>' +
        '<line x1="7.6" y1="3.5" x2="14" y2="3.5"></line>' +
        '<line x1="2" y1="8" x2="8.7" y2="8"></line>' +
        '<circle cx="10.5" cy="8" r="1.8"></circle>' +
        '<line x1="12.3" y1="8" x2="14" y2="8"></line>' +
        '<line x1="2" y1="12.5" x2="4.4" y2="12.5"></line>' +
        '<circle cx="6.2" cy="12.5" r="1.8"></circle>' +
        '<line x1="8" y1="12.5" x2="14" y2="12.5"></line>'
      )
    },
    5: {
      id: 5,
      category: "ui",
      label: "화면 상태",
      iconSvg: iconWrap(
        '<path d="M8 2v2.2M8 11.8V14M3.8 3.8l1.5 1.5M10.7 10.7l1.5 1.5M2 8h2.2M11.8 8H14M3.8 12.2l1.5-1.5M10.7 5.3l1.5-1.5"></path>'
      )
    },
    6: {
      id: 6,
      category: "style",
      label: "레이아웃·그리드",
      iconSvg: iconWrap(
        '<rect x="2" y="2" width="5" height="5" rx="1"></rect>' +
        '<rect x="9" y="2" width="5" height="5" rx="1"></rect>' +
        '<rect x="2" y="9" width="5" height="5" rx="1"></rect>' +
        '<rect x="9" y="9" width="5" height="5" rx="1"></rect>'
      )
    },
    7: {
      id: 7,
      category: "style",
      label: "타이포·시각",
      iconSvg: iconWrap(
        '<path d="M2 13L4.8 4L7.6 13"></path>' +
        '<line x1="3.1" y1="10.2" x2="6.5" y2="10.2"></line>' +
        '<circle cx="11.2" cy="10.9" r="2.1"></circle>' +
        '<line x1="13.3" y1="8.8" x2="13.3" y2="13"></line>' +
        '<circle cx="12.6" cy="3.6" r="1.5" fill="currentColor" stroke="none"></circle>'
      )
    },
    8: {
      id: 8,
      category: "style",
      label: "모션·인터랙션",
      iconSvg: iconWrap(
        '<circle cx="3.3" cy="12.5" r="1.8"></circle>' +
        '<circle cx="12.7" cy="3.5" r="1.8"></circle>' +
        '<path d="M5.1 12.5C9.4 12.5 6.6 3.5 10.9 3.5"></path>'
      )
    },
    9: {
      id: 9,
      category: "sys",
      label: "디자인 시스템",
      iconSvg: iconWrap(
        '<polygon points="8,1.8 14,4.4 8,7 2,4.4"></polygon>' +
        '<polyline points="2,7.8 8,10.5 14,7.8"></polyline>' +
        '<polyline points="2,11.4 8,14.1 14,11.4"></polyline>'
      )
    },
    10: {
      id: 10,
      category: "sys",
      label: "접근성·i18n",
      iconSvg: iconWrap(
        '<circle cx="8" cy="3.5" r="1.4"></circle>' +
        '<path d="M3 6.2h10"></path>' +
        '<path d="M8 6.2v3.6"></path>' +
        '<path d="M5.5 14l2.5-4.2 2.5 4.2"></path>'
      )
    },
    11: {
      id: 11,
      category: "ux",
      label: "UX 심리학",
      iconSvg: iconWrap(
        '<path d="M8 3.2a2.6 2.6 0 0 0-4.4 2.8A2.5 2.5 0 0 0 3.2 10.5a2.6 2.6 0 0 0 4.8 2.3"></path>' +
        '<path d="M8 3.2a2.6 2.6 0 0 1 4.4 2.8 2.5 2.5 0 0 1 .4 4.5 2.6 2.6 0 0 1-4.8 2.3"></path>' +
        '<line x1="8" y1="3.2" x2="8" y2="12.8"></line>'
      )
    },
    12: {
      id: 12,
      category: "sys",
      label: "성능·UX 지표",
      iconSvg: iconWrap(
        '<path d="M2.5 11.5a6 6 0 1 1 11 0"></path>' +
        '<line x1="8" y1="10" x2="11.2" y2="6.8"></line>' +
        '<circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none"></circle>'
      )
    }
  };

  var cardVisuals = {};
  var liveDemos = {};
  var motionPreviews = {};
  var activeCleanup = null;

  function escapeSvgText(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shortTermLabel(term) {
    var clean = String(term || "").replace(/\s*\([^)]*\)\s*/g, " ").trim();
    if (clean.length > 22) {
      return clean.slice(0, 21) + "…";
    }
    return clean || "Concept";
  }

  function getChapterMeta(chapterId) {
    var key = Number(chapterId);
    return CHAPTER_META[key] || CHAPTER_META[1];
  }

  function normalizeIds(termIds) {
    if (Array.isArray(termIds)) return termIds;
    if (typeof termIds === "string" && termIds.trim()) return [termIds];
    return [];
  }

  function registerCardVisual(termIds, renderFn) {
    if (typeof renderFn !== "function") return;
    var ids = normalizeIds(termIds);
    for (var i = 0; i < ids.length; i += 1) {
      var id = ids[i];
      if (typeof id === "string" && id.trim()) {
        cardVisuals[id.trim()] = renderFn;
      }
    }
  }

  function registerLiveDemo(termIds, demoSpec) {
    if (!demoSpec || typeof demoSpec !== "object" || typeof demoSpec.mount !== "function") return;
    var ids = normalizeIds(termIds);
    for (var i = 0; i < ids.length; i += 1) {
      var id = ids[i];
      if (typeof id === "string" && id.trim()) {
        liveDemos[id.trim()] = demoSpec;
      }
    }
  }

  function registerMotionPreview(termIds, motionClass) {
    if (typeof motionClass !== "string" || !motionClass.trim()) return;
    var ids = normalizeIds(termIds);
    var cls = motionClass.trim();
    for (var i = 0; i < ids.length; i += 1) {
      var id = ids[i];
      if (typeof id === "string" && id.trim()) {
        motionPreviews[id.trim()] = cls;
      }
    }
  }

  function hasMotionPreview(entryId) {
    return typeof entryId === "string" && Object.prototype.hasOwnProperty.call(motionPreviews, entryId);
  }

  function getMotionPreviewClass(entryId) {
    return hasMotionPreview(entryId) ? motionPreviews[entryId] : "";
  }

  function getMotionPreviewIds() {
    return Object.keys(motionPreviews);
  }

  function hasLiveDemo(entryId) {
    return typeof entryId === "string" && Object.prototype.hasOwnProperty.call(liveDemos, entryId);
  }

  function getLiveDemo(entryId) {
    return hasLiveDemo(entryId) ? liveDemos[entryId] : null;
  }

  function getLiveDemoIds() {
    return Object.keys(liveDemos);
  }

  function getCardVisualIds() {
    return Object.keys(cardVisuals);
  }

  /* 12 distinct structured fallback SVG archetypes so 100% of terms have a crisp diagram */
  function buildChapterFallbackSvg(entry, meta) {
    var ch = Number(entry && entry.chapter) || 1;
    var label = escapeSvgText(shortTermLabel(entry && entry.term));
    var body = "";

    if (ch === 1) {
      /* Research & Discovery Flow: Observe -> Synthesize -> Validate */
      body =
        '<line x1="48" y1="48" x2="192" y2="48" stroke="var(--cat-accent-border)" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<rect x="26" y="30" width="44" height="36" rx="8" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="48" cy="44" r="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.4"/>' +
        '<line x1="52" y1="48" x2="56" y2="52" stroke="var(--cat-accent)" stroke-width="1.6" stroke-linecap="round"/>' +
        '<rect x="98" y="30" width="44" height="36" rx="8" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.6"/>' +
        '<path d="M111 48h18M120 40v16" stroke="var(--cat-accent)" stroke-width="1.6" stroke-linecap="round"/>' +
        '<rect x="170" y="30" width="44" height="36" rx="8" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<path d="M184 48l5 5 10-10" fill="none" stroke="var(--cat-accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
    } else if (ch === 2) {
      /* App Shell & Navigation Frame */
      body =
        '<rect x="34" y="16" width="172" height="68" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.3"/>' +
        '<rect x="34" y="16" width="172" height="16" rx="8" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)" stroke-width="1"/>' +
        '<circle cx="44" cy="24" r="2.5" fill="var(--cat-accent)"/>' +
        '<rect x="52" y="21.5" width="38" height="5" rx="2.5" fill="var(--cat-accent)" opacity="0.6"/>' +
        '<rect x="40" y="38" width="34" height="40" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.2"/>' +
        '<line x1="46" y1="46" x2="68" y2="46" stroke="var(--cat-accent)" stroke-width="2" stroke-linecap="round"/>' +
        '<line x1="46" y1="54" x2="64" y2="54" stroke="var(--on-surface-muted)" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>' +
        '<line x1="46" y1="62" x2="66" y2="62" stroke="var(--on-surface-muted)" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>' +
        '<rect x="82" y="38" width="116" height="40" rx="4" fill="var(--surface-container)" stroke="var(--border-subtle)" stroke-width="1.2"/>' +
        '<rect x="90" y="45" width="46" height="26" rx="3" fill="var(--surface)" stroke="var(--border-subtle)"/>' +
        '<rect x="142" y="45" width="48" height="26" rx="3" fill="var(--surface)" stroke="var(--border-subtle)"/>';
    } else if (ch === 3) {
      /* HUD / Overlay / Spatial Reticle */
      body =
        '<rect x="36" y="16" width="168" height="68" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>' +
        '<path d="M46 28v-6h8M194 28v-6h-8M46 72v6h8M194 72v6h-8" fill="none" stroke="var(--cat-accent)" stroke-width="1.8" stroke-linecap="round"/>' +
        '<circle cx="120" cy="50" r="18" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.4" stroke-dasharray="4 3"/>' +
        '<circle cx="120" cy="50" r="4" fill="var(--cat-accent)"/>' +
        '<rect x="52" y="28" width="32" height="8" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1"/>' +
        '<rect x="156" y="64" width="32" height="8" rx="4" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1"/>';
    } else if (ch === 4) {
      /* UI Components & Input Controls */
      body =
        '<rect x="34" y="20" width="76" height="24" rx="6" fill="var(--cat-accent)" />' +
        '<rect x="46" y="29" width="52" height="6" rx="3" fill="var(--cat-on-accent, #fff)" opacity="0.9"/>' +
        '<rect x="120" y="20" width="86" height="24" rx="6" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<rect x="132" y="29" width="44" height="6" rx="3" fill="var(--cat-accent)" opacity="0.65"/>' +
        '<rect x="34" y="54" width="44" height="22" rx="11" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="67" cy="65" r="7" fill="var(--cat-accent)"/>' +
        '<rect x="90" y="54" width="116" height="22" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>' +
        '<rect x="98" y="62" width="60" height="6" rx="3" fill="var(--on-surface-muted)" opacity="0.45"/>';
    } else if (ch === 5) {
      /* Screen States & Async Feedback */
      body =
        '<rect x="28" y="24" width="54" height="52" rx="7" fill="var(--surface)" stroke="var(--border-subtle)" stroke-width="1.2"/>' +
        '<rect x="36" y="34" width="38" height="8" rx="4" fill="var(--border-subtle)"/>' +
        '<rect x="36" y="48" width="28" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="36" y="60" width="34" height="6" rx="3" fill="var(--border-subtle)"/>' +
        '<rect x="93" y="24" width="54" height="52" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.6"/>' +
        '<circle cx="120" cy="46" r="10" fill="none" stroke="var(--cat-accent)" stroke-width="2" stroke-dasharray="42 20"/>' +
        '<rect x="106" y="62" width="28" height="5" rx="2.5" fill="var(--cat-accent)" opacity="0.7"/>' +
        '<rect x="158" y="24" width="54" height="52" rx="7" fill="var(--surface)" stroke="var(--cat-accent-border)" stroke-width="1.4"/>' +
        '<path d="M177 50l6 6 12-13" fill="none" stroke="var(--cat-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
    } else if (ch === 6) {
      /* Layout, Grid & Responsive Columns */
      body =
        '<rect x="30" y="18" width="180" height="66" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>' +
        '<rect x="38" y="26" width="52" height="50" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.4"/>' +
        '<rect x="98" y="26" width="50" height="22" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)" stroke-width="1.2"/>' +
        '<rect x="156" y="26" width="46" height="22" rx="5" fill="var(--surface-container)" stroke="var(--border-subtle)" stroke-width="1.2"/>' +
        '<rect x="98" y="54" width="104" height="22" rx="5" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.3"/>';
    } else if (ch === 7) {
      /* Typography, Color & Visual Style */
      body =
        '<rect x="28" y="18" width="90" height="66" rx="8" fill="var(--surface)" stroke="var(--border-subtle)" stroke-width="1.2"/>' +
        '<text x="42" y="56" font-family="var(--font-sans)" font-size="28" font-weight="800" fill="var(--cat-accent)">Aa</text>' +
        '<line x1="42" y1="68" x2="104" y2="68" stroke="var(--border)" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="128" y="18" width="84" height="28" rx="7" fill="var(--cat-accent)" />' +
        '<rect x="128" y="52" width="39" height="32" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.3"/>' +
        '<rect x="173" y="52" width="39" height="32" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1.3"/>';
    } else if (ch === 8) {
      /* Motion, Easing & Interaction Curves */
      body =
        '<rect x="32" y="18" width="176" height="66" rx="8" fill="var(--surface)" stroke="var(--border-subtle)" stroke-width="1.2"/>' +
        '<line x1="46" y1="72" x2="194" y2="72" stroke="var(--border)" stroke-width="1"/>' +
        '<line x1="46" y1="28" x2="46" y2="72" stroke="var(--border)" stroke-width="1"/>' +
        '<path d="M46 72 C84 72, 102 28, 194 28" fill="none" stroke="var(--cat-accent)" stroke-width="2.4" stroke-linecap="round"/>' +
        '<circle cx="46" cy="72" r="4" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="2"/>' +
        '<circle cx="118" cy="48" r="5" fill="var(--cat-accent)" opacity="0.35"/>' +
        '<circle cx="194" cy="28" r="4.5" fill="var(--cat-accent)"/>';
    } else if (ch === 9) {
      /* Design System & Layered Tokens */
      body =
        '<polygon points="120,16 184,36 120,56 56,36" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.6"/>' +
        '<polyline points="56,50 120,70 184,50" fill="none" stroke="var(--cat-accent)" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<polyline points="56,64 120,84 184,64" fill="none" stroke="var(--cat-accent-border)" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<circle cx="120" cy="36" r="5" fill="var(--cat-accent)"/>';
    } else if (ch === 10) {
      /* Accessibility & Contrast / Focus */
      body =
        '<rect x="34" y="20" width="82" height="62" rx="8" fill="var(--cat-accent)" />' +
        '<text x="75" y="57" text-anchor="middle" font-family="var(--font-mono)" font-size="18" font-weight="700" fill="var(--cat-on-accent, #fff)">AA</text>' +
        '<rect x="126" y="20" width="80" height="62" rx="8" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<rect x="138" y="38" width="56" height="26" rx="6" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.4"/>' +
        '<text x="166" y="55" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--cat-accent)">4.5:1</text>';
    } else if (ch === 11) {
      /* UX Psychology & Decision Laws */
      body =
        '<circle cx="72" cy="50" r="24" fill="var(--cat-accent-soft)" stroke="var(--cat-accent)" stroke-width="1.5"/>' +
        '<circle cx="72" cy="50" r="12" fill="var(--surface)" stroke="var(--cat-accent)" stroke-width="1.4"/>' +
        '<circle cx="72" cy="50" r="4.5" fill="var(--cat-accent)"/>' +
        '<path d="M106 50h24" stroke="var(--cat-accent)" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M124 44l6 6-6 6" fill="none" stroke="var(--cat-accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="140" y="26" width="66" height="48" rx="8" fill="var(--surface)" stroke="var(--cat-accent-border)" stroke-width="1.4"/>' +
        '<rect x="150" y="38" width="46" height="10" rx="5" fill="var(--cat-accent)"/>' +
        '<rect x="150" y="54" width="32" height="8" rx="4" fill="var(--border-subtle)"/>';
    } else {
      /* Chapter 12: Perceived Performance & Web Vitals Gauge */
      body =
        '<path d="M56 76 A64 64 0 0 1 184 76" fill="none" stroke="var(--border-subtle)" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M56 76 A64 64 0 0 1 162 34" fill="none" stroke="var(--cat-accent)" stroke-width="10" stroke-linecap="round"/>' +
        '<line x1="120" y1="76" x2="152" y2="44" stroke="var(--on-surface)" stroke-width="2.4" stroke-linecap="round"/>' +
        '<circle cx="120" cy="76" r="5" fill="var(--cat-accent)"/>' +
        '<rect x="92" y="18" width="56" height="14" rx="7" fill="var(--cat-accent-soft)" stroke="var(--cat-accent-border)"/>' +
        '<text x="120" y="28" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--cat-accent)">GOOD</text>';
    }

    return (
      '<svg viewBox="0 0 240 112" width="240" height="112" role="img" aria-label="' +
      label +
      ' 개념 도식" xmlns="http://www.w3.org/2000/svg">' +
      body +
      '<text x="120" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="var(--on-surface-muted)">' +
      label +
      "</text>" +
      "</svg>"
    );
  }

  /* Dictionaries other than UX/UI show a fixed card diagram instead of chapter art and live stages. */
  function usesStaticVisual(entry) {
    return Boolean(entry && entry.dictionary && entry.dictionary !== "ux");
  }

  function renderCardVisual(entry) {
    var safeEntry = entry || { id: "", chapter: 1, term: "" };
    var hasChapterFallback = !safeEntry.dictionary || safeEntry.dictionary === "ux";
    var meta = hasChapterFallback ? getChapterMeta(safeEntry.chapter) : null;
    var customFn =
      typeof safeEntry.id === "string" && Object.prototype.hasOwnProperty.call(cardVisuals, safeEntry.id)
        ? cardVisuals[safeEntry.id]
        : null;

    if (customFn) {
      try {
        var customVisual = customFn(safeEntry, meta);
        if (
          typeof customVisual === "string" &&
          (customVisual.indexOf("<svg") !== -1 || customVisual.indexOf("data-mini-ui") !== -1)
        ) {
          return customVisual;
        }
      } catch (_err) {
        /* Fallback to chapter archetype on custom renderer error */
      }
    }
    return hasChapterFallback ? buildChapterFallbackSvg(safeEntry, meta) : "";
  }

  /* The card's fixed diagram in its frame; moving previews play while it is pointed at. */
  function renderDiagram(entry) {
    var visual = window.UXDictVisuals.renderCardVisual(entry); // 15-svg-drawon-and-polish.js wraps this one
    if (!visual || visual.indexOf('class="scene"') !== -1) return visual; // a scene brings its own frame
    var motion = getMotionPreviewClass(entry.id);
    var category = usesStaticVisual(entry) ? "" : getChapterMeta(entry.chapter).category;
    return '<div class="term-card"' + (category ? ' data-category="' + category + '"' : "") +
      '><div class="term-card-visual" data-visual-stage="' + escapeSvgText(entry.id) + '"' +
      (category ? ' data-category="' + category + '"' : " data-static-visual") +
      (motion ? ' data-motion-preview="' + escapeSvgText(motion) + '"' : "") + ">" + visual + "</div></div>";
  }

  function unmountActiveDemo() {
    if (typeof activeCleanup === "function") {
      try {
        activeCleanup();
      } catch (_err) {
        /* Ignore cleanup errors */
      }
    }
    activeCleanup = null;
  }

  function mountInspectorVisual(container, entry, app) {
    if (!container) return;
    unmountActiveDemo();

    var safeEntry = entry || { id: "", chapter: 1, term: "" };
    var demo = getLiveDemo(safeEntry.id);
    if (usesStaticVisual(safeEntry) && !demo) {
      var visual = renderCardVisual(safeEntry);
      container.innerHTML = visual ? "<div data-visual-stage data-static-visual>" + visual + "</div>" : "";
      return;
    }
    var meta = getChapterMeta(safeEntry.chapter);
    container.setAttribute("data-category", meta.category);
    container.innerHTML = "";

    if (demo) {
      var pg = document.createElement("div");
      pg.setAttribute("data-live-playground", safeEntry.id);
      pg.setAttribute("data-category", meta.category);

      var header = document.createElement("div");
      header.className = "live-pg-header";

      var titleEl = document.createElement("h4");
      titleEl.className = "live-pg-title";
      titleEl.textContent = demo.title || safeEntry.term || "Interactive Demo";

      var badgeEl = document.createElement("span");
      badgeEl.className = "live-pg-badge";
      badgeEl.textContent = demo.badge || "LIVE DEMO";

      header.appendChild(titleEl);
      header.appendChild(badgeEl);

      var bodyEl = document.createElement("div");
      bodyEl.className = "live-pg-body";

      pg.appendChild(header);
      pg.appendChild(bodyEl);
      container.appendChild(pg);

      try {
        var maybeCleanup = demo.mount(bodyEl, safeEntry, app);
        if (typeof maybeCleanup === "function") {
          activeCleanup = maybeCleanup;
        } else if (maybeCleanup && typeof maybeCleanup.cleanup === "function") {
          activeCleanup = function () {
            maybeCleanup.cleanup();
          };
        }
      } catch (_err) {
        container.innerHTML =
          '<div data-visual-stage="' +
          escapeSvgText(safeEntry.id) +
          '" data-category="' +
          escapeSvgText(meta.category) +
          '">' +
          renderCardVisual(safeEntry) +
          "</div>";
      }
      return;
    }

    container.innerHTML =
      '<div data-visual-stage="' +
      escapeSvgText(safeEntry.id) +
      '" data-category="' +
      escapeSvgText(meta.category) +
      '">' +
      renderCardVisual(safeEntry) +
      "</div>";
  }

  window.UXDictVisuals = {
    CHAPTER_META: CHAPTER_META,
    registerCardVisual: registerCardVisual,
    registerLiveDemo: registerLiveDemo,
    registerMotionPreview: registerMotionPreview,
    getChapterMeta: getChapterMeta,
    escapeText: escapeSvgText,
    hasLiveDemo: hasLiveDemo,
    getLiveDemo: getLiveDemo,
    getLiveDemoIds: getLiveDemoIds,
    getCardVisualIds: getCardVisualIds,
    hasCardVisual: function (id) { return Object.prototype.hasOwnProperty.call(cardVisuals, id); },
    hasMotionPreview: hasMotionPreview,
    getMotionPreviewClass: getMotionPreviewClass,
    getMotionPreviewIds: getMotionPreviewIds,
    renderCardVisual: renderCardVisual,
    renderDiagram: renderDiagram,
    usesStaticVisual: usesStaticVisual,
    mountInspectorVisual: mountInspectorVisual,
    unmountActiveDemo: unmountActiveDemo
  };
})();
