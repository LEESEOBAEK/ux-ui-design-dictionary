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
    labeledBar: labeledBar
  };
})();
