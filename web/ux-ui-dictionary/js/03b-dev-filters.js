/* 03b-dev-filters.js — Shared situational workflow bar (dev/research/test) and dev domain/core/lab chips */
(function () {
  "use strict";

  var app = window.UXDictApp;
  if (!app || typeof app.registerModule !== "function") return;

  var DOMAIN_ORDER = ["코어", "AI", "FE", "보안", "DB", "BE", "인프라", "모바일"];

  function initDevFilters(appInstance) {
    var wfEl = document.getElementById("dev-workflow-pills");
    var domEl = document.getElementById("dev-domain-filters");
    if (!wfEl || !domEl) return;

    function render() {
      var st = appInstance.state;
      var dictId = st.dictionaryId;
      var isDev = dictId === "dev";
      /* Top workflow pill bar is unified into the left 2-level situational tree SNB (Variant B). */
      wfEl.hidden = true;
      domEl.hidden = !isDev;
      wfEl.innerHTML = "";

      if (!isDev) return;

      var devDict = appInstance.getDictionary("dev");
      var devEntries = (devDict && devDict.entries) || [];
      var counts = {};
      var labCount = 0;
      var coreCount = 0;
      for (var i = 0; i < devEntries.length; i += 1) {
        var e = devEntries[i];
        var doms = (e.fields && e.fields["분야"]) || [];
        for (var j = 0; j < doms.length; j += 1) {
          counts[doms[j]] = (counts[doms[j]] || 0) + 1;
        }
        if (e.fields && e.fields["중요도"] === "핵심") coreCount += 1;
        if (window.UXDictVisuals && window.UXDictVisuals.hasLiveDemo(e.id)) labCount += 1;
      }

      var domChips = ['<button type="button" class="filter-pill' + (st.selectedDomain === "all" ? " is-active" : "") + '" data-dev-domain="all" aria-pressed="' + (st.selectedDomain === "all" ? "true" : "false") + '">전체 <span class="filter-pill-count tabular-nums">' + devEntries.length + "</span></button>"];
      for (var d = 0; d < DOMAIN_ORDER.length; d += 1) {
        var name = DOMAIN_ORDER[d];
        if (!counts[name]) continue;
        var on = st.selectedDomain === name;
        domChips.push(
          '<button type="button" class="filter-pill' + (on ? " is-active" : "") + '" data-dev-domain="' + appInstance.escapeHtml(name) + '" aria-pressed="' + (on ? "true" : "false") + '">' +
          appInstance.escapeHtml(name) + ' <span class="filter-pill-count tabular-nums">' + counts[name] + "</span></button>"
        );
      }

      domChips.push('<span class="dev-filter-sep" aria-hidden="true"></span>');
      domChips.push(
        '<button type="button" class="filter-pill' + (st.onlyCore ? " is-active" : "") + '" data-dev-core aria-pressed="' + (st.onlyCore ? "true" : "false") + '">' +
        '핵심만 <span class="filter-pill-count tabular-nums">' + coreCount + "</span></button>"
      );
      domChips.push(
        '<button type="button" class="filter-pill filter-pill--lab' + (st.onlyLabs ? " is-active" : "") + '" data-dev-labs aria-pressed="' + (st.onlyLabs ? "true" : "false") + '">' +
        '랩만 보기 <span class="filter-pill-count tabular-nums">' + labCount + "</span></button>"
      );
      domEl.innerHTML = domChips.join("");
    }

    wfEl.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-workflow-step], [data-dev-wf]");
      if (!btn) return;
      var id = Number(btn.getAttribute("data-workflow-step") || btn.getAttribute("data-dev-wf"));
      var next = appInstance.state.selectedWorkflow === id ? null : id;
      appInstance.setState({ selectedWorkflow: next, selectedChapter: null });
    });

    domEl.addEventListener("click", function (ev) {
      var domBtn = ev.target.closest("[data-dev-domain]");
      if (domBtn) {
        appInstance.setState({ selectedDomain: domBtn.getAttribute("data-dev-domain") || "all" });
        return;
      }
      if (ev.target.closest("[data-dev-core]")) {
        appInstance.setState({ onlyCore: !appInstance.state.onlyCore });
        return;
      }
      if (ev.target.closest("[data-dev-labs]")) {
        appInstance.setState({ onlyLabs: !appInstance.state.onlyLabs });
      }
    });

    appInstance.subscribe(render);
    render();
  }

  app.registerModule("devFilters", initDevFilters);
})();
