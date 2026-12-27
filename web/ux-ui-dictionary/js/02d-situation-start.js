/* 02d-situation-start.js — Example situations above the cards that fill the one search field */
(function (root) {
  "use strict";

  root.UXDictApp.registerModule("situationStart", function (app) {
    var examples = document.getElementById("situation-examples");
    var searchInput = document.getElementById("inline-search");
    if (!examples || !searchInput) return;

    examples.addEventListener("click", function (event) {
      var button = event.target.closest("[data-situation-example]");
      if (!button) return;
      app.setState({ searchQuery: button.dataset.situationExample });
      searchInput.focus();
    });
  });
})(window);
