/* 03a-group-tabs.js — The large fields as tabs, and the fields inside the chosen one */
(function () {
  "use strict";

  if (!window.UXDictApp) return;

  // A tab that opens onto a handful of cards reads as broken; 「모든 분야」 still reaches those fields.
  var MIN_CARDS = 10;
  var AREAS_SHOWN = 8;

  window.UXDictApp.registerModule("groupTabs", function (app) {
    var tabs = document.getElementById("group-tabs");
    var row = document.getElementById("group-areas");
    if (!tabs || !row) return;

    var escapeHtml = function (value) { return app.escapeHtml(value); };
    var axes = app.browse.axes;
    var totals = countOf(app.browse.allEntries, {}, "group", axes.groups);

    function countOf(pool, filters, key, items) {
      return app.browse.count(pool, filters, key, items.map(function (item) { return item.id; }));
    }

    function buttonHtml(key, id, name, count, chosen) {
      return '<button type="button" data-' + key + '="' + escapeHtml(id) + '" aria-pressed="' + chosen + '"' +
        (count === 0 && !chosen ? " disabled" : "") + ">" + escapeHtml(name) +
        (count === null ? "" : " <small>" + count + '<span class="sr-only">장</span></small>') +
        (key === "area" && chosen ? ' <span aria-hidden="true">×</span>' : "") + "</button>";
    }

    /* Redrawing keeps the focused button and how far the reader has scrolled the row. */
    function redraw(holder, key, html) {
      var active = holder.contains(document.activeElement) ? document.activeElement.dataset[key] : undefined;
      var left = holder.scrollLeft;
      holder.innerHTML = html;
      holder.scrollLeft = left;
      if (active === undefined) return;
      var next = Array.from(holder.querySelectorAll("button")).find(function (button) { return button.dataset[key] === active; });
      // A field shown only while it was chosen goes away with the choice; its neighbour takes the focus.
      (next || holder.lastElementChild).focus({ preventScroll: true });
    }

    function render() {
      var filters = app.state.filters;
      var pool = app.getResults().pool;
      var group = filters.group || "";
      var groups = axes.groups.filter(function (item, index) { return totals[index] >= MIN_CARDS || item.id === group; });
      var counts = countOf(pool, filters, "group", groups);
      redraw(tabs, "group", buttonHtml("group", "", "전체", null, !group) + groups.map(function (item, index) {
        return buttonHtml("group", item.id, item.name, counts[index], item.id === group);
      }).join(""));

      var areas = axes.areas.filter(function (area) { return area.group === group; });
      var areaCounts = countOf(pool, filters, "area", areas);
      areas = areas.map(function (area, index) { return { id: area.id, name: area.name, count: areaCounts[index] }; })
        .filter(function (area) { return area.count || area.id === filters.area; })
        .sort(function (a, b) { return b.count - a.count; });
      var shown = areas.filter(function (area, index) { return index < AREAS_SHOWN || area.id === filters.area; });
      row.hidden = !areas.length;
      redraw(row, "area", shown.map(function (area) {
        return buttonHtml("area", area.id, area.name, area.count, area.id === filters.area);
      }).join("") + (areas.length > shown.length
        ? '<button type="button" class="group-areas-more" data-open-field-picker>' + (areas.length - shown.length) + "개 더</button>" : ""));
    }

    tabs.addEventListener("click", function (event) {
      var button = event.target.closest("[data-group]");
      if (!button) return;
      row.scrollLeft = 0;
      app.setFilter("group", button.dataset.group || null);
      tabs.querySelector('[aria-pressed="true"]').scrollIntoView({ block: "nearest", inline: "center" });
    });
    row.addEventListener("click", function (event) {
      var button = event.target.closest("[data-area]");
      if (button) app.setFilter("area", app.state.filters.area === button.dataset.area ? null : button.dataset.area);
    });

    var lastPool = null;
    var lastFilters = null;
    function sync() {
      var results = app.getResults();
      if (results.pool === lastPool && results.filters === lastFilters) return;
      lastPool = results.pool;
      lastFilters = results.filters;
      render();
    }

    app.subscribe(sync);
    sync();
  });
})();
