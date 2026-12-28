/* 03b-field-picker.js — 「분야 찾기」: seven groups and a name search, holding only fields that have cards now */
(function () {
  "use strict";

  if (!window.UXDictApp) return;

  var PAGE = 12;

  function nameKey(text) {
    return text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  }

  window.UXDictApp.registerModule("fieldPicker", function (app) {
    var openButton = document.getElementById("field-picker-btn");
    var dialog = document.getElementById("field-picker");
    var search = document.getElementById("field-picker-search");
    var scope = document.getElementById("field-picker-scope");
    var reset = document.getElementById("field-picker-reset");
    var closeButton = document.getElementById("field-picker-close");
    var list = document.getElementById("field-picker-list");
    if (!openButton || !dialog || typeof dialog.showModal !== "function") return;

    var escapeHtml = function (value) { return app.escapeHtml(value); };
    var axes = app.browse.axes;
    var available = [];
    var openGroup = "";
    var shown = PAGE;
    var choice; // undefined while nothing is chosen, null for 「분야 해제」
    var opener = openButton;

    /* Every field is offered here, so the chosen large field does not narrow the list. */
    function readAvailable() {
      var filters = window.createDictionaryBrowse.without(app.state.filters, "group");
      var counts = app.browse.count(app.getResults().pool, filters, "area", axes.areas.map(function (area) { return area.id; }));
      available = axes.areas.map(function (area, index) { return Object.assign({ count: counts[index] }, area); })
        .filter(function (area) { return area.count > 0; });
    }

    function rowsHtml(areas) {
      return areas.slice(0, shown).map(function (area) {
        var chosen = app.state.filters.area === area.id;
        return '<button type="button" class="field-row" data-area="' + escapeHtml(area.id) + '" aria-pressed="' + chosen + '"><span><strong>' +
          (chosen ? "✓ " : "") + escapeHtml(area.name) + "</strong><small>" + escapeHtml(area.definition) + "</small></span><em>" + area.count + "장</em></button>";
      }).join("") + (areas.length > shown
        ? '<button type="button" class="text-btn field-more" data-more>분야 더 보기 · ' + (areas.length - shown) + "개 남음</button>" : "");
    }

    function render() {
      var key = nameKey(search.value);
      var groups = axes.groups.map(function (group) {
        return { id: group.id, name: group.name, areas: available.filter(function (area) { return area.group === group.id; }) };
      }).filter(function (group) { return group.areas.length; });
      var matches = groups.flatMap(function (group) {
        return group.areas.filter(function (area) { return nameKey(area.name).includes(key) || nameKey(group.name).includes(key); });
      });
      var narrowed = app.state.searchQuery || Object.keys(app.state.filters).some(function (name) { return name !== "area" && name !== "group"; });
      scope.textContent = (narrowed ? "지금 조건에서 " : "") + "고를 수 있는 분야 " + available.length + "개" + (key ? " · 찾은 분야 " + matches.length + "개" : "");
      reset.hidden = !app.state.filters.group;
      if (!available.length) {
        list.innerHTML = "<p>지금 조건에 맞는 카드가 없어요. 검색어나 필터를 바꿔 보세요.</p>";
      } else if (!matches.length) {
        list.innerHTML = '<p>이름이 맞는 분야가 없어요.</p><button type="button" class="secondary-btn" data-clear>분야 이름 지우기</button>';
      } else if (key) {
        list.innerHTML = rowsHtml(matches);
      } else {
        list.innerHTML = groups.map(function (group) {
          var open = group.id === openGroup;
          return '<button type="button" class="field-group" data-group="' + escapeHtml(group.id) + '" aria-expanded="' + open + '"><span><strong>' +
            escapeHtml(group.name) + "</strong><small>" + escapeHtml(group.areas.slice(0, 3).map(function (area) { return area.name; }).join(" · ")) +
            "</small></span><em>" + group.areas.length + "개 " + (open ? "−" : "＋") + "</em></button>" + (open ? rowsHtml(group.areas) : "");
        }).join("");
      }
    }

    function open() {
      choice = undefined;
      search.value = "";
      shown = PAGE;
      var current = app.browse.area(app.state.filters.area);
      openGroup = app.state.filters.group || "";
      readAvailable();
      if (current) {
        var index = available.filter(function (area) { return area.group === openGroup; }).findIndex(function (area) { return area.id === current.id; });
        shown = Math.max(PAGE, index + 1);
      }
      render();
      dialog.showModal();
      var chosen = list.querySelector('[aria-pressed="true"]');
      if (chosen) chosen.scrollIntoView({ block: "center" });
      else list.scrollTop = 0;
    }

    /* Applied after the dialog's own history step is gone, so the condition lands on the list's step. */
    function finish() {
      if (dialog.open) dialog.close();
      if (choice !== undefined) {
        // The large field comes along, so the tabs always show where the list is.
        var filters = window.createDictionaryBrowse.without(app.state.filters, "group");
        app.setFilters(choice ? Object.assign(filters, { group: app.browse.area(choice).group, area: choice }) : filters);
      }
      (opener.isConnected ? opener : openButton).focus();
      choice = undefined;
    }

    function leave() {
      if ((window.history.state || {}).picker) window.history.back();
      else finish();
    }

    document.addEventListener("click", function (event) {
      var button = event.target.closest("[data-open-field-picker]");
      if (!button) return;
      opener = button;
      try {
        // One history step, so Back on a phone closes the picker instead of leaving the site.
        window.history.pushState(Object.assign({}, window.history.state, { picker: true }), "");
      } catch (_err) {
        /* Some browsers refuse history changes on file://; the picker still closes on its own */
      }
      open();
    });
    window.addEventListener("popstate", function () {
      if (dialog.open) finish();
      else if ((window.history.state || {}).picker) open();
    });
    dialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      leave();
    });
    closeButton.addEventListener("click", leave);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) leave();
    });
    reset.addEventListener("click", function () {
      choice = null;
      leave();
    });
    search.addEventListener("input", function () {
      shown = PAGE;
      render();
      list.scrollTop = 0;
    });
    list.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.area) {
        choice = button.dataset.area;
        leave();
      } else if (button.dataset.group) {
        openGroup = openGroup === button.dataset.group ? "" : button.dataset.group;
        shown = PAGE;
        render();
        var group = list.querySelector('[data-group="' + button.dataset.group + '"]');
        group.focus({ preventScroll: true });
        group.scrollIntoView({ block: openGroup ? "start" : "nearest" });
      } else if (button.dataset.more !== undefined) {
        var before = shown;
        shown += PAGE;
        render();
        list.querySelectorAll(".field-row")[before].focus();
      } else {
        search.value = "";
        render();
        search.focus();
      }
    });
  });
})();
