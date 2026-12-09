/* Shared drawing kit for card diagrams: class-styled helpers for the developer (06c) and research (06d)
   dictionaries, and inline-styled helpers for UX chapter diagrams (07–09). */
(function () {
  "use strict";

  var visuals = window.UXDictVisuals;
  if (!visuals) return;

  function path(points, style) {
    return '<path class="dev-diagram-line ' + (style || "") + '" d="' + points + '"/>';
  }

  function label(x, y, text, style) {
    return "<text" + (style ? ' class="' + style + '"' : "") + ' x="' + x + '" y="' + y + '">' + text + "</text>";
  }

  function box(x, y, width, height, style) {
    return '<rect class="dev-diagram-box ' + (style || "") + '" x="' + x + '" y="' + y +
      '" width="' + width + '" height="' + height + '" rx="7"/>';
  }

  function node(x, y, width, text, style) {
    return box(x, y, width, 28, style) + label(x + width / 2, y + 18, text);
  }

  function dot(x, y, style) {
    return '<circle class="dev-diagram-box ' + (style || "") + '" cx="' + x + '" cy="' + y + '" r="6"/>';
  }

  /* Horizontal arrow from x1 to x2; the head points at x2 in either direction. */
  function arrow(x1, y, x2, style) {
    var side = x1 < x2 ? x2 - 5 : x2 + 5;
    return path("M" + x1 + " " + y + "H" + x2 + " M" + side + " " + (y - 4) + "L" + x2 + " " + y +
      "L" + side + " " + (y + 4), style);
  }

  /* Vertical arrow from y1 to y2; the head points at y2 in either direction. */
  function varrow(x, y1, y2, style) {
    var side = y1 < y2 ? y2 - 5 : y2 + 5;
    return path("M" + x + " " + y1 + "V" + y2 + " M" + (x - 4) + " " + side + "L" + x + " " + y2 +
      "L" + (x + 4) + " " + side, style);
  }

  /* Bent (L-shaped) arrow from (x1, y1) to (x2, y2). orientation: "hv" (default) or "vh". */
  function elbowArrow(x1, y1, x2, y2, orientation, style) {
    if (orientation === "vh") {
      var hSide = x1 < x2 ? x2 - 5 : x2 + 5;
      return path("M" + x1 + " " + y1 + "V" + y2 + "H" + x2 + " M" + hSide + " " + (y2 - 4) +
        "L" + x2 + " " + y2 + "L" + hSide + " " + (y2 + 4), style);
    }
    var vSide = y1 < y2 ? y2 - 5 : y2 + 5;
    return path("M" + x1 + " " + y1 + "H" + x2 + "V" + y2 + " M" + (x2 - 4) + " " + vSide +
      "L" + x2 + " " + y2 + "L" + (x2 + 4) + " " + vSide, style);
  }

  /* Circle/ring for nested or overlapping inclusion diagrams. */
  function ring(cx, cy, r, style) {
    return '<circle class="dev-diagram-box research-diagram-ring ' + (style || "") +
      '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
  }

  /* Compact table grid with optional accented header row (default true). */
  function grid(x, y, colWidths, rowHeight, rows, headerAccent) {
    var totalW = 0;
    for (var c = 0; c < colWidths.length; c++) totalW += colWidths[c];
    var totalH = rowHeight * rows.length;
    var out = box(x, y, totalW, totalH);
    if (headerAccent !== false && rows.length > 0) {
      out += '<rect class="dev-diagram-box dev-accent" x="' + x + '" y="' + y +
        '" width="' + totalW + '" height="' + rowHeight + '" rx="4"/>';
    }
    var cx = x;
    for (var i = 0; i < colWidths.length - 1; i++) {
      cx += colWidths[i];
      out += path("M" + cx + " " + y + "V" + (y + totalH));
    }
    for (var r = 1; r < rows.length; r++) {
      out += path("M" + x + " " + (y + r * rowHeight) + "H" + (x + totalW));
    }
    for (var rr = 0; rr < rows.length; rr++) {
      var cellX = x;
      for (var cc = 0; cc < rows[rr].length && cc < colWidths.length; cc++) {
        var cellText = rows[rr][cc];
        if (cellText !== "") {
          out += label(cellX + colWidths[cc] / 2, y + rr * rowHeight + rowHeight / 2 + 4, cellText,
            rr === 0 ? "research-diagram-cell-head" : "research-diagram-cell");
        }
        cellX += colWidths[cc];
      }
    }
    return out;
  }

  /* Bidirectional tradeoff axis with left/right labels and an optional marker (0..1). */
  function tradeoff(x, y, width, leftLabel, rightLabel, markerRatio, style) {
    var x2 = x + width;
    var out = path("M" + x + " " + y + "H" + x2 +
      " M" + (x + 5) + " " + (y - 4) + "L" + x + " " + y + "L" + (x + 5) + " " + (y + 4) +
      " M" + (x2 - 5) + " " + (y - 4) + "L" + x2 + " " + y + "L" + (x2 - 5) + " " + (y + 4), style);
    if (typeof markerRatio === "number") {
      out += dot(Math.round(x + width * markerRatio), y, "dev-accent");
    }
    if (leftLabel) out += label(x + 28, y - 10, leftLabel, "research-diagram-note");
    if (rightLabel) out += label(x2 - 28, y - 10, rightLabel, "research-diagram-note");
    return out;
  }

  /* Consistent source-mark label ("예시 · 사례" or "예시 · 구성 예문") for example-bearing diagrams. */
  function sourceMark(kind, x, y) {
    return label(x == null ? 140 : x, y == null ? 136 : y, "예시 · " + kind, "research-diagram-source");
  }

  /* Developer composite diagrams: each returns a draw callback for register(). */

  function flow(a, b, c, foot, cStyle) {
    return function () {
      return node(12, 42, 74, a) + arrow(88, 56, 101) +
        node(103, 42, 74, b) + arrow(179, 56, 192) +
        node(194, 42, 74, c, cStyle || "dev-accent") +
        (foot ? label(140, 108, foot) : "");
    };
  }

  function split(top, left, right, lStyle, rStyle) {
    return function () {
      return node(68, 17, 144, top) +
        path("M140 45v20H74v16 M140 65h66v16") +
        node(18, 81, 112, left, lStyle) +
        node(150, 81, 112, right, rStyle || "dev-accent");
    };
  }

  function group(title, a, b, outTitle, c, d) {
    return function () {
      return box(16, 16, 134, 110, "dev-accent") +
        label(83, 36, title) +
        node(28, 48, 110, a) +
        node(28, 84, 110, b) +
        label(212, 36, outTitle) +
        node(164, 48, 98, c) +
        node(164, 84, 98, d);
    };
  }

  function checklist(title, items, out, outStyle) {
    return function () {
      var ys = items.length === 2 ? [66, 96] : [58, 81, 104];
      var outCls = outStyle || "dev-accent";
      var body = box(20, 18, 134, 106) + label(87, 38, title);
      for (var i = 0; i < items.length; i++) {
        var y = ys[i];
        body += path("M34 " + (y - 4) + "l4 4 7-8", "dev-accent") + label(98, y, items[i]);
      }
      return body + arrow(158, 71, 180, outCls) + node(184, 57, 78, out, outCls);
    };
  }

  function pair(lTitle, lSub, rTitle, rSub, lStyle, rStyle, foot) {
    return function () {
      return box(18, 22, 112, 78, lStyle) +
        label(74, 50, lTitle) + label(74, 76, lSub) +
        box(150, 22, 112, 78, rStyle || "dev-accent") +
        label(206, 50, rTitle) + label(206, 76, rSub) +
        (foot ? label(140, 122, foot) : "");
    };
  }

  function gate(left, mid, right, downLabel, midStyle) {
    return function () {
      var cls = midStyle || "dev-accent";
      return node(14, 43, 68, left) + arrow(85, 57, 102) +
        '<path class="dev-diagram-box ' + cls + '" d="M140 25l30 32-30 32-30-32z"/>' +
        label(140, 61, mid) +
        arrow(174, 57, 192, cls) +
        node(196, 43, 70, right) +
        path("M140 89v16m-4-5 4 5 4-5") +
        label(140, 123, downLabel);
    };
  }

  function stack(title, rows, foot) {
    return function () {
      var body = label(140, 22, title);
      for (var i = 0; i < rows.length; i++) {
        var y = 32 + i * 28;
        body += box(38, y, 204, 22, rows[i][1]) + label(140, y + 15, rows[i][0]);
      }
      return body + (foot ? label(140, 128, foot) : "");
    };
  }

  function tri(center, a, b, c) {
    return function () {
      return node(84, 16, 112, center, "dev-accent") +
        path("M140 44v20 M48 64h184 M48 64v18 M140 64v18 M232 64v18") +
        node(10, 82, 76, a) + node(102, 82, 76, b) + node(194, 82, 76, c);
    };
  }

  /* UX chapter diagrams (07–09) style with inline attributes and theme variables instead of classes. */

  /* Grey 4px text placeholder line; fill defaults to the muted text color. */
  function placeholderLine(x, y, width, opacity, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + width + '" height="4" rx="2" fill="' +
      (fill || "var(--on-surface-muted)") + '" opacity="' + opacity + '"/>';
  }

  /* Surface-filled list row outline (rx 4, 1.5px stroke). */
  function listRow(x, y, width, height, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + width + '" height="' + height +
      '" rx="4" fill="var(--surface)" stroke="' + stroke + '" stroke-width="1.5"/>';
  }

  /* 2×2 dot grip handle with its top-left dot at (x, y). */
  function gripHandle(x, y) {
    var out = "";
    for (var row = 0; row < 2; row++) {
      for (var col = 0; col < 2; col++) {
        out += '<circle cx="' + (x + col * 4) + '" cy="' + (y + row * 4) + '" r="1.3" fill="var(--on-surface-muted)"/>';
      }
    }
    return out;
  }

  /* Labeled horizontal bar: mono name at labelX, accent bar from barX, value text after the bar. */
  function labeledBar(labelX, barX, y, width, name, value, opacity) {
    return '<text x="' + labelX + '" y="' + (y + 11) +
      '" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--on-surface-muted)">' + name + "</text>" +
      '<rect x="' + barX + '" y="' + y + '" width="' + width + '" height="14" rx="4" fill="var(--cat-accent)" opacity="' + opacity + '"/>' +
      '<text x="' + (barX + 6 + width) + '" y="' + (y + 11) +
      '" font-family="var(--font-mono)" font-size="8.5" fill="var(--cat-accent)">' + value + "</text>";
  }

  function escapeAttr(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 240×112 UX chapter diagram frame; the aria-label is attribute-escaped. */
  function uxSvg(ariaLabel, body) {
    return (
      '<svg viewBox="0 0 240 112" width="240" height="112" role="img" aria-label="' +
      escapeAttr(ariaLabel) +
      '" xmlns="http://www.w3.org/2000/svg">' +
      body +
      "</svg>"
    );
  }

  /* Centered muted caption on the bottom line of a UX chapter diagram. */
  function uxCaption(text) {
    return (
      '<text x="120" y="103" text-anchor="middle" font-family="var(--font-mono)" ' +
      'font-size="9" font-weight="600" fill="var(--on-surface-muted)">' +
      text +
      "</text>"
    );
  }

  /* Chapter 2 navigation-frame diagram with one region (gnb, lnb, snb, fnb) highlighted. */
  function navFrame(highlight, label) {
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
    return uxSvg(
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

  /* Chapter 6 accent block (16px tall). */
  function accentBlock(x, y, w) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="16" rx="3" fill="var(--cat-accent)" opacity="0.32" stroke="var(--cat-accent)" stroke-width="1"/>';
  }

  /* Chapter 6 row of `count` equal grid tracks. */
  function gridTracks(x, y, count, w) {
    var out = "";
    for (var i = 0; i < count; i += 1) {
      out += '<rect x="' + (x + i * (w + 4)) + '" y="' + y + '" width="' + w + '" height="34" rx="3" fill="var(--cat-accent)" opacity="0.3" stroke="var(--cat-accent)" stroke-width="1"/>';
    }
    return out;
  }

  /* Chapter 6 phone frame with an address bar and a first-screen section of the given height. */
  function viewportPhone(x, label, sectionHeight, fits) {
    return (
      '<rect x="' + x + '" y="8" width="64" height="84" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
      '<rect x="' + (x + 4) + '" y="12" width="56" height="12" rx="3" fill="var(--on-surface-muted)" opacity="0.3"/>' +
      '<text x="' + (x + 32) + '" y="21" text-anchor="middle" font-family="var(--font-mono)" font-size="7.5" fill="var(--on-surface-muted)">주소창</text>' +
      '<rect x="' + (x + 4) + '" y="26" width="56" height="' + sectionHeight + '" rx="3" fill="var(--cat-accent)" opacity="0.18" stroke="var(--cat-accent)" stroke-width="1" stroke-dasharray="3 2"/>' +
      '<rect x="' + (x + 12) + '" y="' + (26 + sectionHeight - 14) + '" width="40" height="10" rx="5" fill="var(--cat-accent)" opacity="' + (fits ? "0.85" : "0.35") + '"/>' +
      '<text x="' + (x + 32) + '" y="' + (fits ? 104 : 108) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--cat-accent)">' + label + "</text>"
    );
  }

  /* Registers a 280×142 diagram for the card "<dictionaryId>:<term>". */
  function register(dictionaryId, term, description, draw, svgClass) {
    visuals.registerCardVisual(dictionaryId + ":" + term, function () {
      return '<svg class="dev-diagram' + (svgClass ? " " + svgClass : "") +
        '" viewBox="0 0 280 142" width="280" height="142" role="img" aria-label="' +
        description + '">' + draw() + "</svg>";
    });
  }

  visuals.diagramKit = {
    path: path,
    label: label,
    box: box,
    node: node,
    dot: dot,
    arrow: arrow,
    varrow: varrow,
    elbowArrow: elbowArrow,
    ring: ring,
    grid: grid,
    tradeoff: tradeoff,
    sourceMark: sourceMark,
    register: register,
    placeholderLine: placeholderLine,
    listRow: listRow,
    gripHandle: gripHandle,
    labeledBar: labeledBar,
    flow: flow,
    split: split,
    group: group,
    checklist: checklist,
    pair: pair,
    gate: gate,
    stack: stack,
    tri: tri,
    uxSvg: uxSvg,
    uxCaption: uxCaption,
    navFrame: navFrame,
    accentBlock: accentBlock,
    gridTracks: gridTracks,
    viewportPhone: viewportPhone
  };
})();
