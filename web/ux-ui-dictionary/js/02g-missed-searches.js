/* 02g-missed-searches.js — Keeps the searches that seem to have found nothing, on this device only, when the reader agrees to it */
(function (root) {
  "use strict";

  var STORAGE_KEY = "uxdict.missedSearches.v1";
  var SETTLED_MS = 1500; // a shorter stop is still typing
  var REWORDED_WITHIN_MS = 60000; // later than this, the next search is more likely about something else
  var ROWS_KEPT = 200;
  var REASONS = {
    empty: "맞는 카드가 안 나옴",
    none: "비슷한 상황에서 「여기 없어요」를 누름",
    reworded: "카드를 안 열고 말을 바꿔 다시 찾음"
  };

  /* One search is the other with letters added or taken off. The last letter may differ: Korean changes it while typing. */
  function isStillTyping(before, after) {
    var shorter = Math.min(before.length, after.length);
    var same = 0;
    while (same < shorter && before[same] === after[same]) same += 1;
    return same > 0 && same >= shorter - 1;
  }

  /* No DOM, so tests run it directly. `store` reads and writes { on, rows }; the newest row is last. */
  function createMissedSearches(store, now) {
    var last = null;

    function load() {
      var saved = store.read();
      return { on: Boolean(saved && saved.on), rows: saved && Array.isArray(saved.rows) ? saved.rows : [] };
    }

    function change(edit) {
      var saved = load();
      edit(saved);
      saved.rows = saved.rows.slice(-ROWS_KEPT);
      store.write(saved);
    }

    function remove(query) {
      change(function (saved) { saved.rows = saved.rows.filter(function (row) { return row.query !== query; }); });
    }

    function add(search, reason) {
      change(function (saved) {
        saved.rows = saved.rows.filter(function (row) { return row.query !== search.query; });
        saved.rows.push({ query: search.query, reason: reason, shown: search.shown });
      });
      search.kept = true;
    }

    function patch(query, values) {
      change(function (saved) {
        saved.rows.forEach(function (row) { if (row.query === query) Object.assign(row, values); });
      });
    }

    return {
      load: load,
      remove: remove,
      clear: function () { change(function (saved) { saved.rows = []; }); },
      turn: function (on) {
        last = null;
        change(function (saved) { saved.on = on; });
      },

      /* The reader stopped at this search. `shown` names the first cards, `empty` says no card fits. */
      settle: function (query, shown, empty) {
        if (query.length < 2 || (last && last.query === query)) return;
        var before = last;
        last = { query: query, shown: shown, at: now(), opened: false, kept: false, answers: null };
        if (before && !before.opened) {
          if (isStillTyping(before.query, query)) {
            if (before.kept) remove(before.query);
            last.answers = before.answers;
          } else if (last.at - before.at <= REWORDED_WITHIN_MS) {
            if (!before.kept) add(before, "reworded");
            last.answers = before.query;
          }
          if (last.answers) patch(last.answers, { next: query });
        }
        if (empty) add(last, "empty");
      },

      open: function (term) {
        if (!last || last.opened) return;
        last.opened = true;
        if (last.kept) patch(last.query, { opened: term });
        if (last.answers) patch(last.answers, { opened: term });
      },

      noneFits: function () {
        if (last && last.kept) patch(last.query, { reason: "none" });
      }
    };
  }

  function describe(row) {
    return [REASONS[row.reason] || REASONS.empty]
      .concat(row.next ? "다시 찾은 말: " + row.next : [], row.opened ? "연 카드: " + row.opened : []);
  }

  function buildReport(rows) {
    return "못 찾은 말 " + rows.length + "개\n\n" + rows.map(function (row, index) {
      return [(index + 1) + ". " + row.query]
        .concat(describe(row), row.shown.length ? "먼저 나온 카드: " + row.shown.join(", ") : [])
        .join("\n   - ");
    }).join("\n");
  }

  createMissedSearches.buildReport = buildReport;

  if (typeof module === "object" && module.exports) {
    module.exports = createMissedSearches;
    return;
  }

  root.UXDictApp.registerModule("missedSearches", function (app) {
    var panel = document.getElementById("missed-panel");
    var openButton = document.getElementById("missed-open-btn");
    var note = document.getElementById("missed-open-note");
    var toggle = document.getElementById("missed-toggle");
    var emptyNote = document.getElementById("missed-empty");
    var list = document.getElementById("missed-list");
    var actions = document.getElementById("missed-actions");
    var copyButton = document.getElementById("missed-copy");
    var clearButton = document.getElementById("missed-clear");
    var noneButton = document.getElementById("ask-back-none");
    if (!panel || !openButton || !note || !toggle || !emptyNote || !list || !actions || !copyButton || !clearButton) return;

    var missed = createMissedSearches({
      read: function () { return app.readStorage(STORAGE_KEY, null); },
      write: function (value) { app.writeStorage(STORAGE_KEY, value); }
    }, Date.now);
    var timer = null;
    var waiting = "";
    var openedId = app.state.activeTermId;

    function render() {
      var saved = missed.load();
      toggle.checked = saved.on;
      note.textContent = (saved.on ? "켜짐" : "꺼짐") + (saved.rows.length ? " · " + saved.rows.length + "개" : "");
      emptyNote.hidden = saved.rows.length > 0;
      emptyNote.textContent = saved.on ? "아직 모인 말이 없어요." : "켜면 그때부터 모아요.";
      actions.hidden = !saved.rows.length;
      list.innerHTML = saved.rows.slice().reverse().map(function (row) {
        return "<li><div><strong>" + app.escapeHtml(row.query) + "</strong>" +
          describe(row).map(function (line) { return "<small>" + app.escapeHtml(line) + "</small>"; }).join("") +
          '</div><button type="button" class="text-btn" data-missed-remove="' + app.escapeHtml(row.query) +
          '" aria-label="' + app.escapeHtml(row.query) + ' 빼기">빼기</button></li>';
      }).join("");
    }

    function settleNow() {
      window.clearTimeout(timer);
      if (!waiting || !missed.load().on) return;
      var results = app.getResults();
      missed.settle(waiting, results.entries.slice(0, 3).map(function (entry) { return entry.term; }), !results.pool.length);
      waiting = "";
      render();
    }

    function sync() {
      var query = (app.state.searchQuery || "").trim();
      if (query !== sync.query) {
        sync.query = query;
        waiting = query;
        window.clearTimeout(timer);
        if (query) timer = window.setTimeout(settleNow, SETTLED_MS);
      }
      if (app.state.activeTermId === openedId) return;
      openedId = app.state.activeTermId;
      if (!openedId || !query || !missed.load().on) return;
      settleNow();
      missed.open(app.getEntryById(openedId).term);
      render();
    }

    openButton.addEventListener("click", function () {
      render();
      panel.showPopover();
    });
    panel.addEventListener("beforetoggle", function (event) {
      if (event.newState === "open") app.placeUnderMenu(panel);
    });
    toggle.addEventListener("change", function () {
      missed.turn(toggle.checked);
      render();
    });
    list.addEventListener("click", function (event) {
      var button = event.target.closest("[data-missed-remove]");
      if (!button) return;
      missed.remove(button.dataset.missedRemove);
      render();
      (list.querySelector("button") || toggle).focus();
    });
    copyButton.addEventListener("click", function () {
      app.copyToClipboard(buildReport(missed.load().rows), function (ok) {
        app.showToast(ok ? "못 찾은 말을 복사했습니다." : "복사가 막혔습니다. 브라우저의 복사 권한을 확인해 주세요.", ok ? "success" : "info");
      });
    });
    clearButton.addEventListener("click", function () {
      if (!window.confirm("모은 말을 모두 지울까요? 되돌릴 수 없어요.")) return;
      missed.clear();
      render();
      toggle.focus();
    });
    if (noneButton) noneButton.addEventListener("click", function () {
      settleNow();
      if (missed.load().on) missed.noneFits();
      render();
    });

    app.subscribe(sync);
    sync();
    render();

    /* The first visit asks once. Closing the question without a choice counts as no. */
    var question = document.getElementById("missed-question");
    if (!question || typeof question.showModal !== "function" || app.readStorage(STORAGE_KEY, null)) return;
    missed.turn(false);
    if (!app.readStorage(STORAGE_KEY, null)) return; // nothing can be kept here, so there is nothing to ask
    question.addEventListener("close", function () {
      if (question.returnValue !== "yes") return;
      missed.turn(true);
      render();
      app.showToast("이제 못 찾은 말을 이 기기에 모아요. 「더 보기」에서 볼 수 있어요.", "success");
    });
    question.showModal();
  });
})(typeof window === "undefined" ? globalThis : window);
