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

  var indexEl = document.getElementById("home-jobs-index");
  var input = document.querySelector("[data-home-search]");
  var resultsEl = document.querySelector("[data-home-results]");
  if (!indexEl || !input || !resultsEl) return;

  var JOBS = JSON.parse(indexEl.textContent || "[]");
  var STATUS_RANK = { "순서 준비됨": 0, "용어만 있음": 1, "준비 중": 2 };

  function normalize(text) {
    return String(text || "").toLowerCase().replace(/\s+/g, "");
  }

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

  function jobHref(job) {
    if (job.status === "순서 준비됨" && job.page) return job.page;
    if (job.status === "용어만 있음" && job.dictId) return "ux-ui-design-dictionary.html#dictionary=" + job.dictId;
    return "jobs.html#job=" + job.code;
  }

  input.addEventListener("input", function () {
    var raw = input.value.trim();
    var q = normalize(raw);
    if (!q) {
      resultsEl.hidden = true;
      resultsEl.innerHTML = "";
      return;
    }

    var matched = [];
    for (var i = 0; i < JOBS.length; i += 1) {
      var job = JOBS[i];
      var inShort = job.shortName && normalize(job.shortName).indexOf(q) >= 0;
      var inNcs = normalize(job.ncsName).indexOf(q) >= 0;
      var inCode = job.code.indexOf(q) >= 0;
      if (!inShort && !inNcs && !inCode) continue;
      matched.push({ job: job, rank: inShort ? 0 : 1 });
    }

    matched.sort(function (a, b) {
      if (a.rank !== b.rank) return a.rank - b.rank;
      var sa = STATUS_RANK[a.job.status];
      var sb = STATUS_RANK[b.job.status];
      if (sa !== sb) return sa - sb;
      return a.job.code < b.job.code ? -1 : 1;
    });

    resultsEl.hidden = false;
    if (!matched.length) {
      resultsEl.innerHTML =
        "<p>‘" + escapeHtml(raw) + "’에 맞는 직무를 찾지 못했습니다.</p>" +
        '<p class="muted">하는 일(능력단위)이나 분류로 찾으려면 <a href="jobs.html">전체 직무 목록</a>을 열어 보세요.</p>';
      return;
    }

    var shown = matched.slice(0, 8);
    resultsEl.innerHTML =
      '<p class="muted">찾은 직무 ' + matched.length + "개" + (matched.length > shown.length ? " (상위 8개 표시)" : "") + "</p>" +
      '<ul class="search-result-list">' +
      shown.map(function (item) {
        var job = item.job;
        var label = job.shortName ? job.shortName + " (" + job.ncsName + ")" : job.ncsName;
        return (
          '<li><a class="search-result-link" href="' + escapeHtml(jobHref(job)) + '">' +
          "<span>" + escapeHtml(label) + "</span>" +
          '<span class="' + statusClass(job.status) + '">' + escapeHtml(job.status) + "</span></a></li>"
        );
      }).join("") +
      "</ul>";
  });
})();
