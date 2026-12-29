/* 03c-ask-back.js — When a search finds no card, show the closest situations to pick from */
(function () {
  "use strict";

  if (!window.UXDictApp) return;

  // Wait until typing stops, so the choices do not change with every letter.
  var TYPING_PAUSE_MS = 400;
  var SITUATIONS_SHOWN = 2;
  var CARDS_SHOWN = 3;

  window.UXDictApp.registerModule("askBack", function (app) {
    var panel = document.getElementById("ask-back");
    var question = document.getElementById("ask-back-question");
    var choices = document.getElementById("ask-back-choices");
    var noneBtn = document.getElementById("ask-back-none");
    var againBtn = document.getElementById("ask-back-again");
    if (!panel || !question || !choices || !noneBtn || !againBtn) return;

    var askedQuery = "";
    var cards = [];
    var timer = null;

    function renderChoices() {
      noneBtn.hidden = false;
      againBtn.hidden = true;
      question.innerHTML = '<p class="ask-back-step">딱 맞는 카드는 없어요</p>' +
        '<h2 class="ask-back-title">' + (cards.length > 1 ? "이 중에 비슷한 상황이 있나요?" : "혹시 이런 상황인가요?") + "</h2>";
      choices.innerHTML = cards.map(function (card, index) {
        return '<button class="ask-back-choice" type="button" data-ask-back-choice="' + index + '">' +
          card.fields["상황 문장"].slice(0, SITUATIONS_SHOWN).map(function (text) {
            return "<span>" + app.renderInlineMarkdown(text) + "</span>";
          }).join("") + "</button>";
      }).join("");
    }

    function renderNotFound() {
      noneBtn.hidden = true;
      againBtn.hidden = false;
      choices.innerHTML = "";
      question.innerHTML = '<h2 class="ask-back-title">맞는 카드를 찾지 못했어요</h2>' +
        '<p class="ask-back-step">아래 요청문으로 쓰는 AI에게 물어보거나, 상황을 다르게 적어 보세요.</p>';
    }

    function show(query) {
      var next = window.rankDictionarySituations.askBackCards(query, app.browse.allEntries).slice(0, CARDS_SHOWN);
      var same = query === askedQuery && next.length === cards.length && next.every(function (card, index) { return card === cards[index]; });
      askedQuery = query;
      if (!same) {
        cards = next;
        if (cards.length) renderChoices();
      }
      panel.hidden = !cards.length;
    }

    function sync() {
      window.clearTimeout(timer);
      var query = (app.state.searchQuery || "").trim();
      if (!query || app.getResults().pool.length) {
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

    choices.addEventListener("click", function (event) {
      var choice = event.target.closest("[data-ask-back-choice]");
      if (choice) app.openCard(cards[Number(choice.dataset.askBackChoice)]);
    });
    noneBtn.addEventListener("click", function () {
      renderNotFound();
      againBtn.focus();
    });
    againBtn.addEventListener("click", function () {
      renderChoices();
      noneBtn.focus();
    });

    app.subscribe(sync);
    sync();
  });
})();
