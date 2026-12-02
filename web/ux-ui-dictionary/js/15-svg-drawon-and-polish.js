/* 15-svg-drawon-and-polish.js — pathLength="1" SVG Stroke Draw-On for 14 Core Flow/Curve/Cycle Diagrams */
(function () {
  "use strict";

  var DRAW_ON_TARGET_IDS = {
    "ch01-02-user-flow": true,
    "ch01-03-happy-path-edge-case": true,
    "ch01-05-user-journey-map": true,
    "ch01-15-funnel-drop-off": true,
    "ch02-15-stepper-wizard": true,
    "ch08-02-easing-timing-function": true,
    "ch08-03-spring-physics": true,
    "ch08-04-choreography-stagger": true,
    "ch08-08-debounce-throttle": true,
    "ch10-07-focus-trap": true,
    "ch11-06-doherty-threshold": true,
    "ch12-01-lcp-largest-contentful-paint": true,
    "ch12-02-inp-interaction-to-next-paint": true,
    "ch12-07-jank-frame-drop": true
  };

  /* Supplemental trajectory paths for target cards composed solely of bars/rects */
  var SUPPLEMENTAL_PATHS = {
    "ch08-04-choreography-stagger": {
      placement: "start",
      markup:
        '<path pathLength="1" class="ux-draw-path" style="--ux-draw-idx:0;" ' +
        'd="M22 25 L52 45 L82 65 L112 85" fill="none" stroke="var(--cat-accent)" ' +
        'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>'
    },
    "ch12-01-lcp-largest-contentful-paint": {
      placement: "end",
      markup:
        '<path pathLength="1" class="ux-draw-path" style="--ux-draw-idx:0;" ' +
        'd="M26 84 L178 84" fill="none" stroke="var(--success)" ' +
        'stroke-width="1.8" stroke-linecap="round"/>' +
        '<path pathLength="1" class="ux-draw-path" style="--ux-draw-idx:1;" ' +
        'd="M110 44 L122 32" fill="none" stroke="var(--cat-accent)" ' +
        'stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>'
    }
  };

  var STROKE_ELEMENT_RE = /<(path|polyline|line)\b([^>]*?)(\/?)>/gi;

  function appendClassAttr(attrs, className) {
    if (/\bclass\s*=\s*"([^"]*)"/i.test(attrs)) {
      return attrs.replace(/\bclass\s*=\s*"([^"]*)"/i, function (_m, existing) {
        if ((" " + existing + " ").indexOf(" " + className + " ") !== -1) {
          return 'class="' + existing + '"';
        }
        return 'class="' + (existing ? existing + " " : "") + className + '"';
      });
    }
    if (/\bclass\s*=\s*'([^']*)'/i.test(attrs)) {
      return attrs.replace(/\bclass\s*=\s*'([^']*)'/i, function (_m, existing) {
        if ((" " + existing + " ").indexOf(" " + className + " ") !== -1) {
          return "class='" + existing + "'";
        }
        return "class='" + (existing ? existing + " " : "") + className + "'";
      });
    }
    return attrs + ' class="' + className + '"';
  }

  function appendStyleVar(attrs, idx) {
    var decl = "--ux-draw-idx:" + idx + ";";
    if (/\bstyle\s*=\s*"([^"]*)"/i.test(attrs)) {
      return attrs.replace(/\bstyle\s*=\s*"([^"]*)"/i, function (_m, existing) {
        var trimmed = existing.trim();
        var sep = trimmed && trimmed.charAt(trimmed.length - 1) !== ";" ? ";" : "";
        return 'style="' + trimmed + sep + decl + '"';
      });
    }
    return attrs + ' style="' + decl + '"';
  }

  function enhanceDrawOnSvg(svgStr, entryId) {
    if (typeof svgStr !== "string" || svgStr.indexOf("<svg") === -1) {
      return svgStr;
    }

    var drawIndex = 0;
    var enhanced = svgStr.replace(STROKE_ELEMENT_RE, function (full, tag, rawAttrs, selfClose) {
      var attrs = rawAttrs || "";
      /* Only animate elements that carry a visible stroke */
      if (!/\bstroke\s*=/i.test(attrs) || /\bstroke\s*=\s*["']none["']/i.test(attrs)) {
        return full;
      }
      if (!/\bpathLength\s*=/i.test(attrs)) {
        attrs = ' pathLength="1"' + attrs;
      }
      attrs = appendClassAttr(attrs, "ux-draw-path");
      attrs = appendStyleVar(attrs, drawIndex);
      drawIndex += 1;
      return "<" + tag + attrs + selfClose + ">";
    });

    if (drawIndex === 0 && Object.prototype.hasOwnProperty.call(SUPPLEMENTAL_PATHS, entryId)) {
      var sup = SUPPLEMENTAL_PATHS[entryId];
      if (sup.placement === "start") {
        enhanced = enhanced.replace(/(<svg\b[^>]*>)/i, "$1" + sup.markup);
      } else {
        enhanced = enhanced.replace(/<\/svg>/i, sup.markup + "</svg>");
      }
    }

    enhanced = enhanced.replace(/<svg\b([^>]*)>/i, function (full, attrs) {
      if (/\bdata-svg-drawon\s*=/i.test(attrs)) return full;
      return '<svg data-svg-drawon="true"' + attrs + ">";
    });

    return enhanced;
  }

  if (window.UXDictVisuals && typeof window.UXDictVisuals.renderCardVisual === "function") {
    var baseRenderCardVisual = window.UXDictVisuals.renderCardVisual;
    window.UXDictVisuals.renderCardVisual = function (entry) {
      var svg = baseRenderCardVisual(entry);
      if (entry && typeof entry.id === "string" && DRAW_ON_TARGET_IDS[entry.id]) {
        return enhanceDrawOnSvg(svg, entry.id);
      }
      return svg;
    };
  }
})();
