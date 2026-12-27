(function () {
  "use strict";

  var THEME_KEY = "uxdict.theme.v1";
  var currentTheme = "";
  try {
    var theme = JSON.parse(window.localStorage.getItem(THEME_KEY));
    if (theme === "light" || theme === "dark") {
      currentTheme = theme;
      document.documentElement.setAttribute("data-theme", theme);
    }
  } catch (error) {
    // Blocked or broken storage: keep following the device.
  }

  var themeBtn = document.querySelector("[data-theme-toggle]");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = currentTheme === "dark" ? "light" : "dark";
      currentTheme = next;
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem(THEME_KEY, JSON.stringify(next));
      } catch (error) {
        // Ignore storage block.
      }
    });
  }

  var dataEl = document.getElementById("ncs-jobs-data");
  if (!dataEl) return;
  var DATA = JSON.parse(dataEl.textContent || "{}");
  var JOBS = DATA.jobs || [];
  var TAX = DATA.taxonomy || { big: {}, mid: {}, small: {} };
  var GROUPS = DATA.groups || [];

  var PAGE_SIZE = 100;
  var STATUS_RANK = { "순서 준비됨": 0, "용어만 있음": 1, "준비 중": 2 };

  var byCode = {};
  var groupMembers = {};
  GROUPS.forEach(function (g) {
    var set = {};
    g.members.forEach(function (c) { set[c] = true; });
    groupMembers[g.id] = set;
  });

  function normalize(text) {
    return String(text || "").toLowerCase().replace(/\s+/g, "");
  }

  JOBS.forEach(function (job) {
    byCode[job.code] = job;
    job._display = job.shortName || job.ncsName;
    job._normShort = normalize(job.shortName);
    job._normNcs = normalize(job.ncsName);
    job._normTasks = (job.tasks || []).map(normalize);
  });

  var state = {
    tab: "all",
    query: "",
    big: "",
    mid: "",
    small: "",
    selected: "",
    limit: PAGE_SIZE,
  };

  var searchInput = document.querySelector("[data-search-input]");
  var clearSearchBtn = document.querySelector("[data-clear-search]");
  var tabButtons = document.querySelectorAll("[data-tab]");
  var taxonomyRow = document.querySelector("[data-taxonomy-row]");
  var bigSelect = document.querySelector("[data-filter-big]");
  var midSelect = document.querySelector("[data-filter-mid]");
  var smallSelect = document.querySelector("[data-filter-small]");
  var resetFiltersBtn = document.querySelector("[data-reset-filters]");
  var researchBanner = document.querySelector("[data-research-banner]");
  var workspace = document.querySelector("[data-workspace]");
  var resultCount = document.querySelector("[data-result-count]");
  var emptyState = document.querySelector("[data-empty-state]");
  var emptyMessage = document.querySelector("[data-empty-message]");
  var resetAllBtn = document.querySelector("[data-reset-all]");
  var jobListEl = document.querySelector("[data-job-list]");
  var listMoreWrap = document.querySelector("[data-list-more]");
  var loadMoreBtn = document.querySelector("[data-load-more]");
  var detailEmpty = document.querySelector("[data-detail-empty]");
  var detailContent = document.querySelector("[data-detail-content]");
  var quickLinksEl = document.querySelector("[data-quick-links]");

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function statusClass(status) {
    if (status === "순서 준비됨") return "tag tag-ready";
    if (status === "용어만 있음") return "tag tag-terms";
    return "tag tag-wait";
  }

  function jobPath(code) {
    var b = TAX.big[code.slice(0, 2)] || "";
    var m = TAX.mid[code.slice(0, 4)] || "";
    var s = TAX.small[code.slice(0, 6)] || "";
    return [b, m, s].filter(Boolean).join(" › ");
  }

  function populateSelect(selectEl, placeholder, entries, selected) {
    var html = '<option value="">' + escapeHtml(placeholder) + "</option>";
    entries.forEach(function (pair) {
      var sel = pair[0] === selected ? " selected" : "";
      html += '<option value="' + escapeHtml(pair[0]) + '"' + sel + ">" + escapeHtml(pair[1]) + "</option>";
    });
    selectEl.innerHTML = html;
    selectEl.disabled = entries.length === 0;
  }

  function syncTaxonomySelects() {
    var bigEntries = Object.keys(TAX.big).sort().map(function (c) { return [c, TAX.big[c]]; });
    populateSelect(bigSelect, "전체 대분류", bigEntries, state.big);

    var midEntries = state.big
      ? Object.keys(TAX.mid).filter(function (c) { return c.indexOf(state.big) === 0; }).sort().map(function (c) { return [c, TAX.mid[c]]; })
      : [];
    if (!state.big || !TAX.mid[state.mid] || state.mid.indexOf(state.big) !== 0) state.mid = "";
    populateSelect(midSelect, "전체 중분류", midEntries, state.mid);

    var smallEntries = state.mid
      ? Object.keys(TAX.small).filter(function (c) { return c.indexOf(state.mid) === 0; }).sort().map(function (c) { return [c, TAX.small[c]]; })
      : [];
    if (!state.mid || !TAX.small[state.small] || state.small.indexOf(state.mid) !== 0) state.small = "";
    populateSelect(smallSelect, "전체 소분류", smallEntries, state.small);

    resetFiltersBtn.hidden = !(state.big || state.mid || state.small);
  }

  function filterJobs() {
    var q = normalize(state.query);
    var members = groupMembers[state.tab] || null;
    var matched = [];

    for (var i = 0; i < JOBS.length; i += 1) {
      var job = JOBS[i];
      if (!q && members && !members[job.code]) continue;
      if (state.big && job.code.indexOf(state.big) !== 0) continue;
      if (state.mid && job.code.indexOf(state.mid) !== 0) continue;
      if (state.small && job.code.indexOf(state.small) !== 0) continue;

      var matchRank = 0;
      if (q) {
        var inShort = job._normShort && job._normShort.indexOf(q) >= 0;
        var inNcs = job._normNcs.indexOf(q) >= 0;
        var inCode = job.code.indexOf(q) >= 0;
        var inTask = false;
        if (!inShort && !inNcs && !inCode) {
          for (var t = 0; t < job._normTasks.length; t += 1) {
            if (job._normTasks[t].indexOf(q) >= 0) {
              inTask = true;
              break;
            }
          }
        }
        if (!inShort && !inNcs && !inCode && !inTask) continue;
        matchRank = inShort ? 0 : inNcs || inCode ? 1 : 2;
      }
      matched.push({ job: job, rank: matchRank });
    }

    matched.sort(function (a, b) {
      if (a.rank !== b.rank) return a.rank - b.rank;
      var sa = STATUS_RANK[a.job.status];
      var sb = STATUS_RANK[b.job.status];
      if (sa !== sb) return sa - sb;
      return a.job.code < b.job.code ? -1 : a.job.code > b.job.code ? 1 : 0;
    });
    return matched.map(function (item) { return item.job; });
  }

  function renderQuickLinks() {
    var featured = JOBS.filter(function (j) { return j.status !== "준비 중"; });
    if (!featured.length) {
      quickLinksEl.innerHTML = "";
      return;
    }
    quickLinksEl.innerHTML = featured.map(function (job) {
      return (
        '<a class="related-link" href="#job=' + escapeHtml(job.code) + '" data-job-link="' + escapeHtml(job.code) + '">' +
        "<strong>" + escapeHtml(job._display) + "</strong>" +
        '<span class="' + statusClass(job.status) + '">' + escapeHtml(job.status) + "</span></a>"
      );
    }).join("");
  }

  function renderList() {
    var isResearch = state.tab === "research" && !state.query.trim();
    researchBanner.hidden = !isResearch;
    workspace.hidden = isResearch;
    taxonomyRow.hidden = isResearch;

    tabButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.tab === state.tab));
    });
    clearSearchBtn.hidden = !state.query;

    if (isResearch) return;

    var matched = filterJobs();
    var total = matched.length;
    var shown = matched.slice(0, state.limit);

    if (total === 0) {
      resultCount.textContent = "찾은 직무 0개";
      emptyState.hidden = false;
      emptyMessage.textContent = state.query.trim()
        ? "‘" + state.query.trim() + "’에 맞는 직무를 찾지 못했습니다."
        : "고른 분류에 맞는 직무를 찾지 못했습니다.";
      jobListEl.innerHTML = "";
      listMoreWrap.hidden = true;
      return;
    }

    emptyState.hidden = true;
    resultCount.textContent = total === JOBS.length
      ? "전체 직무 " + total + "개"
      : "찾은 직무 " + total + "개";

    jobListEl.innerHTML = shown.map(function (job) {
      var subParts = [];
      if (job.shortName && job.shortName !== job.ncsName) subParts.push("NCS " + job.ncsName);
      subParts.push(TAX.big[job.code.slice(0, 2)] || "");
      var current = state.selected === job.code ? ' aria-current="true"' : "";
      return (
        '<li><a class="job-item-link" href="#job=' + escapeHtml(job.code) + '" data-job-link="' + escapeHtml(job.code) + '" data-status="' + escapeHtml(job.status) + '"' + current + ">" +
        '<span class="job-item-title"><strong>' + escapeHtml(job._display) + "</strong>" +
        '<span class="job-item-sub">' + escapeHtml(subParts.filter(Boolean).join(" · ")) + "</span></span>" +
        '<span class="job-item-foot"><span class="' + statusClass(job.status) + '">' + escapeHtml(job.status) + '</span><span class="job-item-sub">할 일 ' + (job.tasks ? job.tasks.length : 0) + "</span></span>" +
        "</a></li>"
      );
    }).join("");

    if (total > shown.length) {
      listMoreWrap.hidden = false;
      loadMoreBtn.textContent = "더 보기 (" + shown.length + " / " + total + ")";
    } else {
      listMoreWrap.hidden = true;
    }
  }

  function renderDetail(focusHeading) {
    var job = byCode[state.selected];
    if (!job) {
      detailEmpty.hidden = false;
      detailContent.hidden = true;
      detailContent.innerHTML = "";
      return;
    }

    detailEmpty.hidden = true;
    detailContent.hidden = false;

    var actionsHtml = "";
    var statusNote = "";
    if (job.status === "순서 준비됨" && job.page) {
      actionsHtml = '<div class="actions"><a class="button button-primary" href="' + escapeHtml(job.page) + '">작업 순서 열기</a></div>';
      statusNote = "모든 단계가 근거와 함께 채워져 있습니다.";
    } else if (job.status === "용어만 있음" && job.dictionary) {
      actionsHtml =
        '<div class="actions"><a class="button button-primary" href="ux-ui-design-dictionary.html#dictionary=' +
        escapeHtml(job.dictionary.id) + '">' + escapeHtml(job.dictionary.label) + " 열기</a></div>";
      statusNote = "작업 순서는 아직 준비 중이며, 기존 용어 사전 카드를 바로 볼 수 있습니다.";
    } else {
      statusNote = "이 직무의 작업 순서는 아직 준비 중입니다.";
      if (job.gate === "expert") {
        statusNote += " 이 직무는 전문가 확인 기록이 있어야 「순서 준비됨」이 됩니다.";
      } else if (job.gate === "safety") {
        statusNote += " 이 직무는 안전 확인 기록이 있어야 「순서 준비됨」이 됩니다.";
      }
      if (job.page) {
        actionsHtml = '<div class="actions"><a class="button" href="' + escapeHtml(job.page) + '">작성 중인 페이지 보기</a></div>';
      }
    }

    var descHtml = job.description
      ? "<p>" + escapeHtml(job.description) + "</p>"
      : '<p class="muted" data-no-description>이 직무는 NCS 공공데이터에 설명이 없습니다. 없는 설명을 지어내지 않고 비워 두었습니다.</p>';

    var tasksHtml = job.tasks && job.tasks.length
      ? '<p class="notice-inline" data-not-order-notice>아래 목록은 NCS 능력단위(하는 일) 목록이며, 작업 순서가 아닙니다.</p>' +
        '<ul class="task-list">' + job.tasks.map(function (t) { return "<li>" + escapeHtml(t) + "</li>"; }).join("") + "</ul>"
      : '<p class="muted">NCS 공공데이터에 등록된 능력단위가 없습니다.</p>';

    var related = (job.related || []).map(function (c) { return byCode[c]; }).filter(Boolean);
    related.sort(function (a, b) {
      var sa = STATUS_RANK[a.status];
      var sb = STATUS_RANK[b.status];
      if (sa !== sb) return sa - sb;
      return a.code < b.code ? -1 : 1;
    });
    var relatedHtml = related.length
      ? '<div class="related-list">' + related.map(function (r) {
          return (
            '<a class="related-link" href="#job=' + escapeHtml(r.code) + '" data-job-link="' + escapeHtml(r.code) + '">' +
            escapeHtml(r._display) + ' <span class="' + statusClass(r.status) + '">' + escapeHtml(r.status) + "</span></a>"
          );
        }).join("") + "</div>"
      : '<p class="muted">NCS 자료에서 이어진 관련 직무를 찾지 못했습니다.</p>';

    detailContent.innerHTML =
      '<div class="detail-meta">' +
      '<span class="' + statusClass(job.status) + '" data-detail-status>' + escapeHtml(job.status) + "</span>" +
      '<span class="muted">NCS ' + escapeHtml(job.code) + " " + escapeHtml(job.ncsName) + "</span>" +
      "</div>" +
      '<h2 tabindex="-1" data-detail-heading>' + escapeHtml(job._display) + "</h2>" +
      '<p class="muted">' + escapeHtml(jobPath(job.code)) + "</p>" +
      '<p class="muted">' + escapeHtml(statusNote) + "</p>" +
      actionsHtml +
      "<h3>NCS 설명</h3>" + descHtml +
      "<h3>하는 일 (" + (job.tasks ? job.tasks.length : 0) + "개)</h3>" + tasksHtml +
      "<h3>관련 직무 (" + related.length + "개)</h3>" + relatedHtml;

    if (focusHeading) {
      var heading = detailContent.querySelector("[data-detail-heading]");
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  function codeFromHash(hash) {
    var match = /^#(?:job=)?(\d{8})$/.exec(hash || "");
    return match && byCode[match[1]] ? match[1] : "";
  }

  function selectJob(code, updateHash, focusHeading) {
    if (!byCode[code]) return;
    state.selected = code;
    if (state.tab === "research") state.tab = "all";
    if (updateHash && window.location.hash !== "#job=" + code) {
      window.location.hash = "job=" + code;
    }
    renderList();
    renderDetail(focusHeading);
  }

  // --- events ---

  searchInput.addEventListener("input", function () {
    state.query = searchInput.value;
    state.limit = PAGE_SIZE;
    if (state.query.trim() && state.tab === "research") state.tab = "all";
    renderList();
  });

  clearSearchBtn.addEventListener("click", function () {
    searchInput.value = "";
    state.query = "";
    state.limit = PAGE_SIZE;
    renderList();
    searchInput.focus();
  });

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.tab = btn.dataset.tab;
      state.limit = PAGE_SIZE;
      if (state.tab !== "all") {
        state.big = "";
        state.mid = "";
        state.small = "";
        syncTaxonomySelects();
      }
      renderList();
    });
  });

  bigSelect.addEventListener("change", function () {
    state.big = bigSelect.value;
    state.mid = "";
    state.small = "";
    state.limit = PAGE_SIZE;
    if (state.big) state.tab = "all";
    syncTaxonomySelects();
    renderList();
  });

  midSelect.addEventListener("change", function () {
    state.mid = midSelect.value;
    state.small = "";
    state.limit = PAGE_SIZE;
    if (state.mid) state.tab = "all";
    syncTaxonomySelects();
    renderList();
  });

  smallSelect.addEventListener("change", function () {
    state.small = smallSelect.value;
    state.limit = PAGE_SIZE;
    if (state.small) state.tab = "all";
    syncTaxonomySelects();
    renderList();
  });

  function resetAll() {
    searchInput.value = "";
    state.query = "";
    state.big = "";
    state.mid = "";
    state.small = "";
    state.tab = "all";
    state.limit = PAGE_SIZE;
    syncTaxonomySelects();
    renderList();
  }

  resetFiltersBtn.addEventListener("click", function () {
    state.big = "";
    state.mid = "";
    state.small = "";
    state.limit = PAGE_SIZE;
    syncTaxonomySelects();
    renderList();
  });

  resetAllBtn.addEventListener("click", function () {
    resetAll();
    searchInput.focus();
  });

  loadMoreBtn.addEventListener("click", function () {
    state.limit += PAGE_SIZE;
    renderList();
  });

  document.addEventListener("click", function (event) {
    var link = event.target.closest("[data-job-link]");
    if (!link) return;
    event.preventDefault();
    selectJob(link.dataset.jobLink, true, true);
  });

  window.addEventListener("hashchange", function () {
    var code = codeFromHash(window.location.hash);
    if (code) {
      selectJob(code, false, true);
    } else {
      state.selected = "";
      renderList();
      renderDetail(false);
    }
  });

  // --- initial render ---
  syncTaxonomySelects();
  renderQuickLinks();
  var initialCode = codeFromHash(window.location.hash);
  if (initialCode) {
    state.selected = initialCode;
  }
  renderList();
  renderDetail(Boolean(initialCode));
})();
