/* 03b-dev-filters.js — 5-step AI workflow bar and domain/core/lab filter chips for Developer Dictionary */
(function () {
  "use strict";

  var app = window.UXDictApp;
  if (!app || typeof app.registerModule !== "function") return;

  var WORKFLOWS = [
    { id: 1, num: "01", title: "요청·설계", chapters: [1, 6] },
    { id: 2, num: "02", title: "구현·수정", chapters: [2, 3] },
    { id: 3, num: "03", title: "검증·리뷰", chapters: [4] },
    { id: 4, num: "04", title: "배포·복구", chapters: [5] },
    { id: 5, num: "05", title: "지시 규칙·다의어", chapters: [7, 8] }
  ];

  var DOMAIN_ORDER = ["코어", "AI", "FE", "보안", "DB", "BE", "인프라", "모바일"];

  function initDevFilters(appInstance) {
    var wfEl = document.getElementById("dev-workflow-pills");
    var domEl = document.getElementById("dev-domain-filters");
    var resetBtn = document.getElementById("meta-reset-btn");
    if (!wfEl || !domEl) return;

    function getDevEntries() {
      var dict = appInstance.getDictionary("dev");
      return (dict && dict.entries) || [];
    }

    function render() {
      var st = appInstance.state;
      var isDev = st.dictionaryId === "dev";
      wfEl.hidden = !isDev;
      domEl.hidden = !isDev;
      if (!isDev) return;

      var entries = getDevEntries();
      var wfHtml = WORKFLOWS.map(function (wf) {
        var count = entries.filter(function (e) { return wf.chapters.indexOf(e.chapter) !== -1; }).length;
        var active = st.selectedDevWorkflow === wf.id;
        return '<button type="button" class="stage-pill' + (active ? " is-active" : "") + '" data-dev-wf="' + wf.id + '" aria-pressed="' + (active ? "true" : "false") + '">' +
          '<span class="stage-pill-num">' + wf.num + "</span>" +
          '<span class="stage-pill-title">' + appInstance.escapeHtml(wf.title) + "</span>" +
          '<span class="filter-pill-count tabular-nums">' + count + "</span></button>";
      }).join("");
      wfEl.innerHTML = wfHtml;

      var counts = {};
      var labCount = 0;
      var coreCount = 0;
      for (var i = 0; i < entries.length; i += 1) {
        var e = entries[i];
        var doms = (e.fields && e.fields["분야"]) || [];
        for (var j = 0; j < doms.length; j += 1) {
          counts[doms[j]] = (counts[doms[j]] || 0) + 1;
        }
        if (e.fields && e.fields["중요도"] === "핵심") coreCount += 1;
        if (window.UXDictVisuals && window.UXDictVisuals.hasLiveDemo(e.id)) labCount += 1;
      }

      var domChips = ['<button type="button" class="filter-pill' + (st.selectedDomain === "all" ? " is-active" : "") + '" data-dev-domain="all" aria-pressed="' + (st.selectedDomain === "all" ? "true" : "false") + '">전체 <span class="filter-pill-count tabular-nums">' + entries.length + "</span></button>"];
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

      if (resetBtn && (st.selectedDevWorkflow !== null || st.selectedDomain !== "all" || st.onlyCore || st.onlyLabs)) {
        resetBtn.hidden = false;
      }
    }

    wfEl.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-dev-wf]");
      if (!btn) return;
      var id = Number(btn.getAttribute("data-dev-wf"));
      var next = appInstance.state.selectedDevWorkflow === id ? null : id;
      appInstance.setState({ selectedDevWorkflow: next, selectedChapter: null });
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
