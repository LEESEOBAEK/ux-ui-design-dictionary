/* 03c-ask-back.js — When a search finds no card, ask about the closest situations one at a time */
(function () {
  "use strict";

  if (!window.UXDictApp) return;

  // Wait until typing stops, so the question does not change with every letter.
  var TYPING_PAUSE_MS = 400;
  var SITUATIONS_SHOWN = 2;

  window.UXDictApp.registerModule("askBack", function (app) {
    var panel = document.getElementById("ask-back");
    var question = document.getElementById("ask-back-question");
    var yesBtn = document.getElementById("ask-back-yes");
    var noBtn = document.getElementById("ask-back-no");
    var againBtn = document.getElementById("ask-back-again");
    var resultsEl = document.getElementById("situation-results");
    var emptyStateEl = document.getElementById("empty-state");
    if (!panel || !question || !yesBtn || !noBtn || !againBtn || !resultsEl || !emptyStateEl) return;

    var askedQuery = "";
    var cards = [];
    var step = 0;
    var timer = null;

    function renderQuestion() {
      var card = cards[step];
      yesBtn.hidden = !card;
      noBtn.hidden = !card;
      againBtn.hidden = Boolean(card);
      if (!card) {
        question.innerHTML = '<h2 class="ask-back-title">맞는 카드를 찾지 못했어요</h2>' +
          '<p class="ask-back-step">아래 요청문으로 쓰는 AI에게 물어보거나, 상황을 다르게 적어 보세요.</p>';
        return;
      }
      question.innerHTML = '<p class="ask-back-step">딱 맞는 카드는 없어서 하나씩 여쭤볼게요 · ' + (step + 1) + " / " + cards.length + "</p>" +
        '<h2 class="ask-back-title">혹시 이런 상황인가요?</h2><ul class="ask-back-situations">' +
        card.fields["상황 문장"].slice(0, SITUATIONS_SHOWN).map(function (text) {
          return "<li>" + app.renderInlineMarkdown(text) + "</li>";
        }).join("") + "</ul>";
    }

    function show(query) {
      var next = window.rankDictionarySituations.askBackCards(query, app.getSearchableEntries());
      var same = query === askedQuery && next.length === cards.length && next.every(function (card, index) { return card === cards[index]; });
      askedQuery = query;
      if (!same) {
        cards = next;
        step = 0;
        if (cards.length) renderQuestion();
      }
      panel.hidden = !cards.length;
      if (cards.length) emptyStateEl.hidden = true;
    }

    function sync() {
      window.clearTimeout(timer);
      var query = (app.state.searchQuery || "").trim();
      if (!query || !resultsEl.hidden || app.getFilteredEntries().length) {
        panel.hidden = true;
        askedQuery = "";
        return;
      }
      // Opening a card or changing a filter keeps the same search, so there is no typing to wait for.
      if (query === askedQuery) {
        show(query);
        return;
      }
      panel.hidden = true;
      timer = window.setTimeout(function () { show(query); }, TYPING_PAUSE_MS);
    }

    yesBtn.addEventListener("click", function () { app.openCard(cards[step]); });
    noBtn.addEventListener("click", function () {
      step += 1;
      renderQuestion();
      if (!cards[step]) againBtn.focus();
    });
    againBtn.addEventListener("click", function () {
      step = 0;
      renderQuestion();
      noBtn.focus();
    });

    app.subscribe(sync);
    sync();
  });
})();
