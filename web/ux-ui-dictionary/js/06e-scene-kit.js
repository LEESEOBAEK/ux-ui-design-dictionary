/* 06e-scene-kit.js — Three card diagrams that explain with several still pictures: look-alikes side by side, one thing step by step, and one rule in different cases.
   The picture is always whole without a click; movement belongs in the card's lab. */
(function () {
  "use strict";

  var visuals = window.UXDictVisuals;
  if (!visuals || typeof visuals.registerCardVisual !== "function") return;

  function rootHtml(entry, body) {
    return '<div class="scene" data-mini-ui="' + visuals.escapeText(entry.id) + '">' + body + "</div>";
  }

  /* groups: [{ title, items: [{ id, name, picture, text, action }] }], in the order things happen; the last group is the outcome.
     Every card in the comparison shows the same scene with its own picture marked.
     isRows: the groups are kinds, not an order — one row each, none of them the outcome. Also what four pictures need to stay readable. */
  function registerComparison(groups, isRows) {
    var ids = groups.flatMap(function (group) { return group.items.map(function (item) { return item.id; }); });
    visuals.registerCardVisual(ids, function (entry) {
      return rootHtml(entry, '<div class="scene-groups' + (isRows ? " is-rows" : "") + '">' + groups.map(function (group) {
        return '<div class="scene-group" style="--scene-items:' + group.items.length + '"><p class="scene-group-title">' + group.title + '</p><div class="scene-items">' +
          group.items.map(function (item) {
            var isCurrent = item.id === entry.id;
            return '<figure class="scene-item' + (isCurrent ? " is-current" : "") + '"><div class="scene-picture" aria-hidden="true">' + item.picture + "</div>" +
              '<figcaption><span class="scene-name">' + (isCurrent ? item.name + ' <span class="scene-here">이 카드</span>'
                : '<button type="button" data-linked-card="' + visuals.escapeText(item.id) + '">' + item.name + "</button>") + "</span>" +
              '<span class="scene-text">' + item.text + "</span><strong>" + item.action + "</strong></figcaption></figure>";
          }).join("") + "</div></div>";
      }).join("") + "</div>");
    });
  }

  /* steps: [{ title, picture, text }]; `note` is what stays true through all of them. */
  function registerSequence(id, steps, note) {
    visuals.registerCardVisual(id, function (entry) {
      return rootHtml(entry, '<ol class="scene-steps">' + steps.map(function (step) {
        return '<li><strong class="scene-name">' + step.title + '</strong><div class="scene-picture" aria-hidden="true">' + step.picture +
          '</div><p class="scene-text">' + step.text + "</p></li>";
      }).join("") + '</ol><p class="scene-note">' + note + "</p>");
    });
  }

  /* cases: [{ title, picture, text }], none of them before another, so no numbers; `lead` is what to know before looking. */
  function registerCases(id, lead, cases) {
    visuals.registerCardVisual(id, function (entry) {
      return rootHtml(entry, '<p class="scene-lead">' + lead + '</p><ul class="scene-cases">' + cases.map(function (item) {
        return '<li><strong class="scene-name">' + item.title + '</strong><div class="scene-picture" aria-hidden="true">' + item.picture +
          '</div><p class="scene-text">' + item.text + "</p></li>";
      }).join("") + "</ul>");
    });
  }

  visuals.sceneKit = { registerComparison: registerComparison, registerSequence: registerSequence, registerCases: registerCases };
})();
