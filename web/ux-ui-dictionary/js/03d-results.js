/* 03d-results.js — The card list, by topic in a large field, and what to try when nothing fits */
(function () {
  "use strict";

  if (!window.UXDictApp) return;

  var PAGE = 12;

  window.UXDictApp.registerModule("results", function (app) {
    var escapeHtml = function (value) { return app.escapeHtml(value); };
    var split = document.getElementById("browse-split");
    var list = document.getElementById("result-list");
    var countEl = document.getElementById("results-count");
    var shownEl = document.getElementById("results-shown");
    var emptyEl = document.getElementById("empty-state");
    var emptyDesc = document.getElementById("empty-state-desc");
    var emptyActions = document.getElementById("empty-state-actions");
    if (!list) return;

    var limit = PAGE;
    var openTopics = new Set();
    var lastOpenId = null;
    var drawnEntries = null;
    var drawnHits = null;

    /* The matched words of a situation, marked. Overlaps come as letter pairs from the situation search. */
    function matchHtml(match) {
      if ((match.kind === "별칭" || match.kind === "표제어") && !match.overlap.length) return "<mark>" + escapeHtml(match.text) + "</mark>";
      var characters = Array.from(match.text.normalize("NFC"));
      var letters = [];
      characters.forEach(function (character, index) { if (/[\p{L}\p{N}]/u.test(character)) letters.push(index); });
      var marked = new Set();
      for (var i = 1; i < letters.length; i += 1) {
        if (!match.overlap.includes((characters[letters[i - 1]] + characters[letters[i]]).toLowerCase())) continue;
        for (var j = letters[i - 1]; j <= letters[i]; j += 1) marked.add(j);
      }
      return characters.map(function (character, index) {
        return (marked.has(index) && !marked.has(index - 1) ? "<mark>" : "") + escapeHtml(character) +
          (marked.has(index) && !marked.has(index + 1) ? "</mark>" : "");
      }).join("");
    }

    app.renderMatch = matchHtml;

    /* Why this card is here: its home field, the chosen field it also serves, and its tool. */
    app.renderAreaLine = function (entry) {
      var filters = app.state.filters;
      var home = app.browse.area((entry.areas || [])[0]);
      if (!home) return "";
      var closest = filters.product || filters.area || filters.group ? app.browse.closestArea(entry, filters) : home;
      var common = filters.product && closest && app.browse.isCommon(entry, filters);
      return '<span class="card-area">' + escapeHtml((common ? "공통 · " : "") + home.name +
        (closest && closest !== home ? " · " + closest.name + "에서도 사용" : "") +
        (entry.tools || []).map(function (id) { return " · " + app.getFilterLabel("tool", id); }).join("")) + "</span>";
    };

    app.renderTermTitle = function (entry) {
      var name = entry.term.replace(/`/g, "");
      var cut = name.indexOf(" (");
      return cut < 0 ? escapeHtml(name) : escapeHtml(name.slice(0, cut)) + " <small>" + escapeHtml(name.slice(cut + 1)) + "</small>";
    };

    function cardHtml(entry) {
      var match = app.getResults().hits.get(entry);
      // Inside a chosen field its own name would repeat on every card; only cards from elsewhere say where they belong.
      var own = app.state.filters.area && entry.areas[0] === app.state.filters.area && !(entry.tools || []).length;
      return '<button type="button" class="result-card" data-card-id="' + escapeHtml(entry.id) + '">' + (own ? "" : app.renderAreaLine(entry)) +
        "<strong>" + app.renderTermTitle(entry) + '</strong><span class="result-desc">' +
        (match ? matchHtml(match) : app.renderInlineMarkdown(entry.description)) + "</span></button>";
    }

    /* Folding one card away saves nothing, so a topic folds only when it hides two or more. */
    function foldedLength(topic) {
      var shown = app.isWide() ? 3 : 1;
      return topic.entries.length > shown + 1 ? shown : topic.entries.length;
    }

    function shownLength(topic, index) {
      return openTopics.has(index) ? topic.entries.length : foldedLength(topic);
    }

    function topicHtml(topic, index) {
      var folded = foldedLength(topic);
      var open = openTopics.has(index);
      var id = "topic-" + index;
      return '<section class="result-topic" aria-labelledby="' + id + '"><h2 id="' + id + '">' + escapeHtml(topic.title) +
        " <small>" + topic.entries.length + "장</small></h2>" + topic.entries.slice(0, shownLength(topic, index)).map(cardHtml).join("") +
        (folded < topic.entries.length ? '<button type="button" class="text-btn result-more" data-topic="' + index + '" aria-expanded="' + open +
          '" aria-describedby="' + id + '">' + (open ? "접기" : topic.entries.length - folded + "장 더 보기") + "</button>" : "") + "</section>";
    }

    function neighborsHtml(neighbors) {
      return neighbors.length ? '<p class="result-neighbors">이웃 말 · ' +
        neighbors.map(function (item) { return escapeHtml(item.term); }).join(" · ") + "</p>" : "";
    }

    function renderEmpty(results) {
      var filters = app.state.filters;
      emptyDesc.textContent = results.pool.length
        ? "검색어는 그대로 두고, 아래 조건 하나를 풀면 카드를 볼 수 있어요."
        : "상황을 다르게 적거나 짧은 낱말로 찾아 보세요.";
      var undo = results.pool.length ? Object.keys(filters).map(function (key) {
        var next = window.createDictionaryBrowse.without(filters, key);
        var count = app.browse.select(results.pool, next, true).length;
        return count ? '<button type="button" class="secondary-btn" data-remove-filter="' + key + '">' +
          escapeHtml(app.getFilterLabel(key, filters[key])) + " 해제 · " + count + "장</button>" : "";
      }).join("") : "";
      if (results.pool.length && !undo) {
        emptyDesc.textContent = "하나만 풀어서는 카드가 나오지 않아요.";
        undo = '<button type="button" class="secondary-btn" data-remove-filter="all">조건 모두 해제 · ' + results.pool.length + "장</button>";
      }
      emptyActions.innerHTML = undo + (app.state.searchQuery.trim() ? '<button type="button" class="secondary-btn" data-clear-search>검색어 지우기</button>' : "");
    }

    var dismissedResults = null;
    function conversionChoices(results) {
      if (results === dismissedResults || app.state.filters.area) return "";
      var choices = results.meanings;
      if (choices.length < 2) return "";
      return '<div class="conversion-choices" role="group" aria-label="전환의 뜻 선택"><strong>어떤 전환을 찾으세요?</strong>' +
        choices.map(function (choice) {
          return '<button type="button" class="secondary-btn" data-conversion="' + escapeHtml(choice.id) + '">' + escapeHtml(choice.label) + '</button>';
        }).join("") + '<button type="button" class="text-btn" data-dismiss-conversion>선택 취소</button></div>';
    }

    function render() {
      var results = app.getResults();
      var entries = results.entries;
      split.toggleAttribute("data-empty", !entries.length);
      countEl.textContent = (results.query ? "검색 결과 " : Object.keys(app.state.filters).length ? "관련 카드 " : "전체 카드 ") + entries.length + "장";
      var shown = results.topics
        ? results.topics.reduce(function (sum, topic, index) { return sum + shownLength(topic, index); }, 0)
        : Math.min(limit, entries.length);
      shownEl.textContent = entries.length > shown ? shown + "장 표시" : "";
      list.hidden = !entries.length;
      emptyEl.hidden = entries.length > 0;
      if (!entries.length) {
        list.innerHTML = "";
        renderEmpty(results);
        return;
      }
      if (results.topics) {
        list.innerHTML = results.topics.map(topicHtml).join("");
        return;
      }
      list.innerHTML = conversionChoices(results) + entries.slice(0, limit).map(cardHtml).join("") +
        (entries.length > limit ? '<button type="button" class="text-btn result-more" data-more>카드 더 보기 · ' + (entries.length - limit) + "장 남음</button>" : "") +
        neighborsHtml(results.neighbors);
    }

    function markOpen() {
      var openId = app.getShownId();
      list.querySelectorAll("[data-card-id]").forEach(function (button) {
        if (button.dataset.cardId === openId) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      });
    }

    /* Redraws in place: same scroll position, and focus stays on the same card. */
    function redraw() {
      var focused = list.contains(document.activeElement) ? document.activeElement.dataset.cardId : "";
      var scrollTop = list.scrollTop;
      render();
      markOpen();
      list.scrollTop = scrollTop;
      var card = focused && cardButton(focused);
      if (card) card.focus({ preventScroll: true });
    }

    function cardButton(id) {
      return Array.from(list.querySelectorAll("[data-card-id]")).find(function (button) { return button.dataset.cardId === id; });
    }

    /* Unfolds the topic that hides this card. Returns whether the list has to be drawn again. */
    function unfoldFor(id) {
      var topics = app.getResults().topics;
      if (!topics || !id) return false;
      return topics.some(function (topic, index) {
        var place = topic.entries.findIndex(function (entry) { return entry.id === id; });
        if (place < shownLength(topic, index)) return false;
        openTopics.add(index);
        return true;
      });
    }

    /* The list's button for a card, brought out of a folded topic if need be. */
    app.findListCard = function (id) {
      if (unfoldFor(id)) redraw();
      return cardButton(id);
    };

    function sync() {
      var results = app.getResults();
      var changed = results.entries !== drawnEntries || results.hits !== drawnHits;
      var isNewList = changed;
      if (changed) {
        limit = PAGE;
        openTopics.clear();
        lastOpenId = null;
        list.scrollTop = 0;
      }
      // Stepping to a card past the drawn part draws up to it, so the list can show it and take focus back.
      var openIndex = results.entries.findIndex(function (entry) { return entry.id === app.state.activeTermId; });
      if (!results.topics && openIndex >= limit) {
        limit = Math.ceil((openIndex + 1) / PAGE) * PAGE;
        changed = true;
      }
      if (app.state.activeTermId !== lastOpenId) {
        lastOpenId = app.state.activeTermId;
        if (unfoldFor(lastOpenId)) changed = true;
      }
      if (changed) {
        drawnEntries = results.entries;
        drawnHits = results.hits;
        render();
      }
      markOpen();
      // A search from the sticky header can start far down the page; new results are read from the first one.
      if (isNewList && split.getBoundingClientRect().top < 0) split.scrollIntoView({ block: "start", behavior: "instant" });
    }

    list.addEventListener("click", function (event) {
      var choice = event.target.closest("[data-conversion]");
      if (choice) {
        app.openCard(app.getEntryById(choice.dataset.conversion));
        return;
      }
      if (event.target.closest("[data-dismiss-conversion]")) {
        dismissedResults = app.getResults();
        list.querySelector(".conversion-choices").remove();
        list.querySelector("[data-card-id]").focus();
        return;
      }
      var card = event.target.closest("[data-card-id]");
      if (card) {
        // Choosing the card already on screen moves into it; otherwise the reader keeps their place in the list.
        var alreadyShown = app.isWide() && card.dataset.cardId === app.getShownId();
        app.openCard(app.getEntryById(card.dataset.cardId));
        if (alreadyShown) app.emit("detail:focus");
      } else if (event.target.closest("[data-topic]")) {
        var index = Number(event.target.closest("[data-topic]").dataset.topic);
        var topic = app.getResults().topics[index];
        var opening = !openTopics.has(index);
        if (opening) openTopics.add(index);
        else openTopics.delete(index);
        redraw();
        // Unfolding moves on to the first card that appeared; folding goes back to the topic's button.
        var next = opening ? cardButton(topic.entries[foldedLength(topic)].id) : list.querySelector('[data-topic="' + index + '"]');
        next.focus({ preventScroll: opening });
        if (!opening) next.scrollIntoView({ block: "nearest" });
      } else if (event.target.closest("[data-more]")) {
        var before = limit;
        var scrollTop = list.scrollTop;
        limit += PAGE;
        render();
        markOpen();
        list.scrollTop = scrollTop;
        list.querySelectorAll("[data-card-id]")[before].focus({ preventScroll: true });
      }
    });
    emptyActions.addEventListener("click", function (event) {
      var remove = event.target.closest("[data-remove-filter]");
      if (remove) app.removeFilter(remove.dataset.removeFilter);
      else if (event.target.closest("[data-clear-search]")) app.search("");
      else return;
      document.getElementById("inline-search").focus();
    });

    app.on("layout:change", function () {
      if (app.getResults().topics) redraw();
      else markOpen();
    });
    app.subscribe(sync);
    sync();
  });
})();
