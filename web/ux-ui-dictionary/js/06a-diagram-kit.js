/* Shared drawing kit for card diagrams in the developer (06c) and research (06d) dictionaries. */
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
    register: register
  };
})();
