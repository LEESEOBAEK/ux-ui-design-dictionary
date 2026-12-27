/* 02-shell-and-theme.js — App Shell, 12-Chapter SNB, Theme Toggle, Card/Table Views */
(function () {
  "use strict";

  if (!window.UXDictApp) return;

  var SUN_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="5"></circle>' +
    '<line x1="12" y1="1" x2="12" y2="3"></line>' +
    '<line x1="12" y1="21" x2="12" y2="23"></line>' +
    '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>' +
    '<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>' +
    '<line x1="1" y1="12" x2="3" y2="12"></line>' +
    '<line x1="21" y1="12" x2="23" y2="12"></line>' +
    '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>' +
    '<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>' +
    "</svg>";

  var MOON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
    "</svg>";

  window.UXDictApp.registerModule("shell", function (app) {
    var escapeHtml = function (value) {
      return app.escapeHtml(value);
    };
    var renderInlineMarkdown = function (value) {
      return app.renderInlineMarkdown(value);
    };
    var shellEl = document.getElementById("app");
    var headerStatsEl = document.getElementById("header-stats");
    var desktopSnbToggle = document.getElementById("desktop-snb-toggle");
    var mobileSnbBtn = document.getElementById("mobile-snb-btn");
    var mobileSnbClose = document.getElementById("mobile-snb-close");
    var snbEl = document.getElementById("snb");
    var snbScrim = document.getElementById("snb-scrim");
    var snbNav = document.getElementById("snb-nav");
    var snbHeading = document.querySelector(".snb-heading");
    var brandTitle = document.querySelector(".brand-title");
    var themeToggleBtn = document.getElementById("theme-toggle");
    var themeToggleIcon = document.getElementById("theme-toggle-icon");
    var themeToggleLabel = document.getElementById("theme-toggle-label");
    var stagePillsEl = document.getElementById("stage-pills");
    var stageBriefEl = document.getElementById("stage-brief");
    var searchInput = document.getElementById("inline-search");
    var searchClearBtn = document.getElementById("inline-search-clear");
    var searchKbdEl = document.getElementById("inline-search-kbd");
    var activeFilterChipsEl = document.getElementById("active-filter-chips");
    var statusFiltersEl = document.getElementById("status-filters");
    var labFilterBtn = document.getElementById("lab-filter-btn");
    var labFilterCountEl = document.getElementById("lab-filter-count");
    var viewToggleEl = document.querySelector("[data-view-toggle]");
    var resultsCountEl = document.getElementById("results-count");
    var metaResetBtn = document.getElementById("meta-reset-btn");
    var termListEl = document.getElementById("term-list");
    var emptyStateEl = document.getElementById("empty-state");
    var emptyStateDescEl = document.getElementById("empty-state-desc");
    var emptyResetBtn = document.getElementById("empty-reset-btn");
    var emptyClearSearchBtn = document.getElementById("empty-clear-search-btn");
    var emptyCmdkBtn = document.getElementById("empty-cmdk-btn");
    var scrollHudProgress = document.getElementById("scroll-hud-progress");
    var floatingHud = document.getElementById("floating-hud");
    var floatingHudLabel = document.getElementById("floating-hud-label");
    var floatingHudPct = document.getElementById("floating-hud-pct");
    var floatingHudTop = document.getElementById("floating-hud-top");

    if (!shellEl || !termListEl) return;

    var stageMap = {};
    var stages = (app.data && app.data.stages) || [];
    for (var s = 0; s < stages.length; s += 1) {
      stageMap[stages[s].id] = stages[s];
    }

    /* 1. Header Audit Stats */
    function renderHeaderStats() {
      if (!headerStatsEl || !app.data || !app.data.meta) return;
      var meta = app.data.meta;
      var stats = meta.audit_stats || {};
      headerStatsEl.innerHTML =
        "<span><strong>" + escapeHtml(meta.term_count) + "</strong> 용어</span>" +
        '<span class="header-stats-sep" aria-hidden="true">·</span>' +
        "<span><strong>" + escapeHtml(stats.Corrected) + "</strong> 교정</span>" +
        '<span class="header-stats-sep" aria-hidden="true">·</span>' +
        "<span><strong>" + escapeHtml(stats.unique_sources) + "</strong> 출처</span>";
    }

    /* 2. Theme Toggle & OS Preference Sync */
    function syncThemeUI() {
      if (!themeToggleBtn) return;
      var effective = app.getEffectiveTheme(app.state.theme);
      var isDark = effective === "dark";
      if (themeToggleIcon) {
        themeToggleIcon.innerHTML = isDark ? SUN_SVG : MOON_SVG;
      }
      if (themeToggleLabel) {
        themeToggleLabel.textContent = isDark ? "라이트" : "다크";
      }
      themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
      themeToggleBtn.setAttribute(
        "aria-label",
        isDark ? "라이트 모드로 전환" : "다크 모드로 전환"
      );
      themeToggleBtn.setAttribute(
        "title",
        isDark ? "라이트 모드로 전환" : "다크 모드로 전환"
      );
    }

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", function () {
        var effective = app.getEffectiveTheme(app.state.theme);
        app.setState({ theme: effective === "dark" ? "light" : "dark" });
      });
    }

    if (typeof window.matchMedia === "function") {
      var darkMq = window.matchMedia("(prefers-color-scheme: dark)");
      var onSystemThemeChange = function () {
        if (app.state.theme === "system") {
          syncThemeUI();
        }
      };
      if (typeof darkMq.addEventListener === "function") {
        darkMq.addEventListener("change", onSystemThemeChange);
      } else if (typeof darkMq.addListener === "function") {
        darkMq.addListener(onSystemThemeChange);
      }
    }

    /* 3. Desktop SNB Collapse & Mobile/Tablet Slide-Over Drawer (<= 1024px) */
    var DRAWER_BREAKPOINT = 1024;
    var isMobileDrawerOpen = false;

    function isDrawerViewport() {
      return window.innerWidth <= DRAWER_BREAKPOINT;
    }

    function syncMobileDrawerAria(open) {
      if (!snbEl) return;
      // A closed drawer or a collapsed sidebar is out of sight, so Tab and screen readers must skip it.
      snbEl.inert = isDrawerViewport() ? !open : shellEl.getAttribute("data-snb-collapsed") === "true";
      if (open && isDrawerViewport()) {
        snbEl.setAttribute("role", "dialog");
        snbEl.setAttribute("aria-modal", "true");
      } else {
        snbEl.removeAttribute("role");
        snbEl.removeAttribute("aria-modal");
      }
    }

    function setMobileDrawer(open) {
      var isMobile = isDrawerViewport();
      var nextOpen = Boolean(open) && isMobile;
      var wasOpen = isMobileDrawerOpen;
      isMobileDrawerOpen = nextOpen;
      shellEl.setAttribute("data-snb-mobile-open", isMobileDrawerOpen ? "true" : "false");
      if (snbScrim) {
        snbScrim.hidden = !isMobileDrawerOpen;
      }
      if (mobileSnbBtn) {
        mobileSnbBtn.setAttribute("aria-expanded", isMobileDrawerOpen ? "true" : "false");
      }
      syncMobileDrawerAria(isMobileDrawerOpen);

      if (isMobileDrawerOpen && snbEl) {
        if (mobileSnbClose) {
          mobileSnbClose.focus();
        } else if (snbNav) {
          var firstNavItem = snbNav.querySelector(".snb-item");
          if (firstNavItem) firstNavItem.focus();
        }
      } else if (wasOpen && !isMobileDrawerOpen && mobileSnbBtn && isMobile) {
        mobileSnbBtn.focus();
      }
    }

    if (desktopSnbToggle) {
      desktopSnbToggle.addEventListener("click", function () {
        var collapsed = shellEl.getAttribute("data-snb-collapsed") === "true";
        var nextCollapsed = !collapsed;
        shellEl.setAttribute("data-snb-collapsed", nextCollapsed ? "true" : "false");
        desktopSnbToggle.setAttribute("aria-expanded", nextCollapsed ? "false" : "true");
        syncMobileDrawerAria(isMobileDrawerOpen);
      });
    }
    syncMobileDrawerAria(false);

    if (mobileSnbBtn) {
      mobileSnbBtn.addEventListener("click", function () {
        setMobileDrawer(!isMobileDrawerOpen);
      });
    }

    if (mobileSnbClose) {
      mobileSnbClose.addEventListener("click", function () {
        setMobileDrawer(false);
      });
    }

    if (snbScrim) {
      snbScrim.addEventListener("click", function () {
        setMobileDrawer(false);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (!isMobileDrawerOpen || !isDrawerViewport()) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileDrawer(false);
        return;
      }
      if (event.key === "Tab" && snbEl) {
        app.trapFocus(snbEl, event);
      }
    });

    window.addEventListener("resize", function () {
      if (!isDrawerViewport()) {
        if (isMobileDrawerOpen) {
          setMobileDrawer(false);
        } else {
          syncMobileDrawerAria(false);
        }
      } else {
        syncMobileDrawerAria(isMobileDrawerOpen);
      }
    });

    /* 4. Render 2-Level Situational Tree SNB (Variant B: Stage/Workflow Groups -> Chapters) */
    function renderSnb() {
      if (!snbNav) return;
      var dictionary = app.getActiveDictionary();
      var chapters = dictionary.chapters;
      var entries = dictionary.entries || [];
      var chMap = {};
      for (var m = 0; m < chapters.length; m += 1) {
        chMap[chapters[m].id] = chapters[m];
      }

      var selectedCh = app.state.selectedChapter;
      var selectedSt = app.state.selectedStage;
      var selectedWf = app.state.selectedWorkflow;
      var isAllActive = selectedCh === null && selectedSt === null && selectedWf === null;

      var itemsHtml =
        '<button type="button" class="snb-item' +
        (isAllActive ? " is-active" : "") +
        '" data-snb-all data-chapter="all"' +
        (isAllActive ? ' aria-current="page"' : "") +
        ">" +
        '<span class="snb-item-label">' +
        '<span class="snb-item-num">ALL</span>' +
        '<span class="snb-item-title">전체 보기</span>' +
        "</span>" +
        '<span class="snb-item-count">' + escapeHtml(entries.length) + "</span>" +
        "</button>";

      function renderChildChapter(chId) {
        var ch = chMap[chId];
        if (!ch) return "";
        var active = selectedCh === ch.id;
        var numStr = ch.id < 10 ? "0" + ch.id : String(ch.id);
        return (
          '<button type="button" class="snb-child' +
          (active ? " is-active" : "") +
          '" data-chapter="' + escapeHtml(ch.id) + '"' +
          (active ? ' aria-current="page"' : "") +
          ' title="' + escapeHtml(ch.id + "장. " + ch.title) + '">' +
          '<span class="snb-item-label">' +
          '<span class="snb-item-num">' + numStr + "</span>" +
          '<span class="snb-item-title">' + escapeHtml(ch.title) + "</span>" +
          "</span>" +
          '<span class="snb-item-count">' + escapeHtml(ch.count) + "</span>" +
          "</button>"
        );
      }

      if (dictionary.stages && dictionary.stages.length > 0) {
        if (snbHeading) snbHeading.textContent = "상황 순서 (" + dictionary.stages.length + "단계)";
        for (var s = 0; s < dictionary.stages.length; s += 1) {
          var st = dictionary.stages[s];
          var isStActive = selectedSt === st.id;
          var keyword = STAGE_SHORT_KEYWORDS[st.id] || st.title.replace(/^\d+단계\.\s*/, "");
          var stCount = entries.filter(function (e) { return (e.stages || []).indexOf(st.id) !== -1; }).length;
          var stChapters = st.chapters || [];
          var childrenHtml = stChapters.map(renderChildChapter).join("");
          var hasActiveChild = stChapters.indexOf(selectedCh) !== -1;
          itemsHtml +=
            '<div class="snb-group' + (isStActive || hasActiveChild ? " is-active" : "") + '">' +
            '<button type="button" class="snb-group-btn' + (isStActive ? " is-selected" : "") +
            '" data-snb-stage="' + escapeHtml(st.id) + '"' +
            ' aria-pressed="' + (isStActive ? "true" : "false") + '"' +
            ' title="' + escapeHtml(stripInlineMarkdownForAttr(st.summary || st.title)) + '">' +
            '<span class="snb-item-label">' +
            '<span class="snb-item-num">0' + escapeHtml(st.id) + "</span>" +
            '<span class="snb-item-title">' + escapeHtml(keyword) + "</span>" +
            "</span>" +
            '<span class="snb-item-count">' + escapeHtml(stCount) + "</span>" +
            "</button>" +
            (childrenHtml ? '<div class="snb-children">' + childrenHtml + "</div>" : "") +
            "</div>";
        }
      } else {
        var wfGroup = app.getWorkflowGroup ? app.getWorkflowGroup(dictionary.id) : null;
        if (wfGroup && wfGroup.steps && wfGroup.steps.length > 0) {
          if (snbHeading) snbHeading.textContent = "상황 순서 (" + wfGroup.steps.length + "단계)";
          for (var w = 0; w < wfGroup.steps.length; w += 1) {
            var wf = wfGroup.steps[w];
            var isWfActive = selectedWf === wf.id;
            var wfCount = entries.filter(function (e) { return wf.chapters.indexOf(e.chapter) !== -1; }).length;
            var showChildren = wf.chapters.length > 1;
            var wfChildrenHtml = showChildren ? wf.chapters.map(renderChildChapter).join("") : "";
            var wfHasActiveChild = wf.chapters.indexOf(selectedCh) !== -1;
            var wfTip = wf.summary ? wf.num + " " + wf.title + " — " + wf.summary : wf.num + " " + wf.title;
            itemsHtml +=
              '<div class="snb-group' + (isWfActive || wfHasActiveChild ? " is-active" : "") + '">' +
              '<button type="button" class="snb-group-btn' + (isWfActive ? " is-selected" : "") +
              '" data-snb-workflow="' + escapeHtml(wf.id) + '" data-workflow-step="' + escapeHtml(wf.id) + '"' +
              ' aria-pressed="' + (isWfActive ? "true" : "false") + '"' +
              ' title="' + escapeHtml(wfTip) + '">' +
              '<span class="snb-item-label">' +
              '<span class="snb-item-num">' + escapeHtml(wf.num) + "</span>" +
              '<span class="snb-item-title">' + escapeHtml(wf.title) + "</span>" +
              "</span>" +
              '<span class="snb-item-count">' + escapeHtml(wfCount) + "</span>" +
              "</button>" +
              (wfChildrenHtml ? '<div class="snb-children">' + wfChildrenHtml + "</div>" : "") +
              "</div>";
          }
        } else {
          if (snbHeading) snbHeading.textContent = "챕터 (" + chapters.length + ")";
          for (var c = 0; c < chapters.length; c += 1) {
            itemsHtml += renderChildChapter(chapters[c].id);
          }
        }
      }

      snbNav.innerHTML = itemsHtml;
    }

    if (snbNav) {
      snbNav.addEventListener("click", function (event) {
        var allBtn = event.target.closest("[data-snb-all]");
        if (allBtn) {
          app.setState({ selectedChapter: null, selectedStage: null, selectedWorkflow: null });
          if (isMobileDrawerOpen) setMobileDrawer(false);
          return;
        }
        var stBtn = event.target.closest("[data-snb-stage]");
        if (stBtn) {
          var stId = parseInt(stBtn.getAttribute("data-snb-stage"), 10);
          if (!isNaN(stId)) {
            app.setState({ selectedStage: app.state.selectedStage === stId ? null : stId, selectedChapter: null });
            if (isMobileDrawerOpen) setMobileDrawer(false);
          }
          return;
        }
        var wfBtn = event.target.closest("[data-snb-workflow]");
        if (wfBtn) {
          var wfId = parseInt(wfBtn.getAttribute("data-snb-workflow"), 10);
          if (!isNaN(wfId)) {
            app.setState({ selectedWorkflow: app.state.selectedWorkflow === wfId ? null : wfId, selectedChapter: null });
            if (isMobileDrawerOpen) setMobileDrawer(false);
          }
          return;
        }
        var btn = event.target.closest("[data-chapter]");
        if (!btn) return;
        var raw = btn.getAttribute("data-chapter");
        var nextChapter = raw === "all" ? null : parseInt(raw, 10);
        if (isNaN(nextChapter)) nextChapter = null;
        var patch = { selectedChapter: app.state.selectedChapter === nextChapter ? null : nextChapter };
        if (app.state.dictionaryId === "ux" && app.state.selectedStage !== null && patch.selectedChapter !== null) {
          var activeStageObj = stageMap[app.state.selectedStage];
          if (!activeStageObj || (activeStageObj.chapters || []).indexOf(patch.selectedChapter) === -1) {
            patch.selectedStage = null;
          }
        }
        app.setState(patch);
        if (isMobileDrawerOpen) {
          setMobileDrawer(false);
        }
      });
    }

    /* 5. Render 6-Stage HUD Pills & Active Stage Brief */
    var STAGE_SHORT_KEYWORDS = {
      1: "문제",
      2: "흐름",
      3: "뼈대",
      4: "토큰",
      5: "스펙",
      6: "구현"
    };

    function stripInlineMarkdownForAttr(text) {
      return String(text || "")
        .replace(/`([^`]+)`/g, "$1")
        .replace(/\*\*([^*]+?)\*\*/g, "$1")
        .replace(/\*([^*]+?)\*/g, "$1")
        .trim();
    }

    function renderStages() {
      if (!stagePillsEl) return;
      var selectedStage = app.state.selectedStage;

      var html =
        '<button type="button" class="stage-pill' +
        (selectedStage === null ? " is-active" : "") +
        '" data-stage="all" aria-pressed="' +
        (selectedStage === null ? "true" : "false") +
        '" title="전체 개발 단계 보기">전체 단계</button>';

      for (var idx = 0; idx < stages.length; idx += 1) {
        var st = stages[idx];
        var isActive = selectedStage === st.id;
        var keyword = STAGE_SHORT_KEYWORDS[st.id] || st.title.replace(/^\d+단계\.\s*/, "");
        var fullTitleText = stripInlineMarkdownForAttr(st.title);
        var fullSummaryText = stripInlineMarkdownForAttr(st.summary);
        var tooltipText = fullSummaryText ? fullTitleText + " — " + fullSummaryText : fullTitleText;
        html +=
          '<button type="button" class="stage-pill' +
          (isActive ? " is-active" : "") +
          '" data-stage="' + escapeHtml(st.id) + '"' +
          ' aria-pressed="' + (isActive ? "true" : "false") + '"' +
          ' title="' + escapeHtml(tooltipText) + '">' +
          '<span class="stage-pill-num">' + escapeHtml(st.id) + "</span>" +
          '<span class="stage-pill-sep" aria-hidden="true">·</span>' +
          "<span>" + escapeHtml(keyword) + "</span>" +
          "</button>";
      }
      stagePillsEl.innerHTML = html;

      if (stageBriefEl) {
        var dictionary = app.getActiveDictionary();
        var hasUxStages = dictionary.stages.length > 0;
        if (hasUxStages && selectedStage !== null && stageMap[selectedStage]) {
          var activeSt = stageMap[selectedStage];
          var chLabels = (activeSt.chapters || [])
            .map(function (chId) {
              return chId + "장";
            })
            .join(" · ");
          stageBriefEl.hidden = false;
          var tipHtml = activeSt.playbook_tip
            ? '<p class="stage-brief-tip">' + renderInlineMarkdown(activeSt.playbook_tip) + "</p>"
            : "";
          stageBriefEl.innerHTML =
            '<div class="stage-brief-top">' +
            '<h2 class="stage-brief-title">' + renderInlineMarkdown(activeSt.title) + "</h2>" +
            '<span class="stage-brief-chapters">참조 장: ' + escapeHtml(chLabels) + "</span>" +
            "</div>" +
            '<p class="stage-brief-summary">' + renderInlineMarkdown(activeSt.summary) + "</p>" +
            tipHtml;
        } else {
          var wfGroup = !hasUxStages && app.getWorkflowGroup ? app.getWorkflowGroup(dictionary.id) : null;
          var wfStep = wfGroup && wfGroup.showBrief && app.getActiveWorkflowStep ? app.getActiveWorkflowStep(dictionary.id) : null;
          if (wfStep) {
            var wfChLabels = (wfStep.chapters || [])
              .map(function (chId) {
                var chObj = dictionary.chapters.find(function (c) { return c.id === chId; });
                return chObj ? chId + "장 " + chObj.title : chId + "장";
              })
              .join(" · ");
            stageBriefEl.hidden = false;
            stageBriefEl.innerHTML =
              '<div class="stage-brief-top">' +
              '<h2 class="stage-brief-title">' + escapeHtml(wfStep.num + " · " + wfStep.title) + "</h2>" +
              '<span class="stage-brief-chapters">참조 장: ' + escapeHtml(wfChLabels) + "</span>" +
              "</div>" +
              '<p class="stage-brief-summary">' + escapeHtml(wfStep.summary || "") + "</p>";
          } else {
            stageBriefEl.hidden = true;
            stageBriefEl.innerHTML = "";
          }
        }
      }
    }

    if (stagePillsEl) {
      stagePillsEl.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-stage]");
        if (!btn) return;
        var raw = btn.getAttribute("data-stage");
        if (raw === "all") {
          app.setState({ selectedStage: null });
          return;
        }
        var stageId = parseInt(raw, 10);
        if (isNaN(stageId)) return;
        app.setState({
          selectedStage: app.state.selectedStage === stageId ? null : stageId
        });
      });
    }

    /* 6. Inline Search, Status Filter, Segmented View Toggle */
    var searchTimer = null;
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        var val = searchInput.value;
        if (searchClearBtn) searchClearBtn.hidden = !val;
        if (searchKbdEl) searchKbdEl.hidden = Boolean(val);
        if (searchTimer) window.clearTimeout(searchTimer);
        searchTimer = window.setTimeout(function () {
          app.setState({ searchQuery: val });
        }, 120);
      });
      searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          if (searchInput.value) {
            event.preventDefault();
            searchInput.value = "";
            if (searchClearBtn) searchClearBtn.hidden = true;
            if (searchKbdEl) searchKbdEl.hidden = false;
            app.setState({ searchQuery: "" });
          }
          if (typeof searchInput.blur === "function") searchInput.blur();
        }
      });
    }

    if (typeof document.addEventListener === "function") {
      document.addEventListener("keydown", function (event) {
        if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
        var target = event.target;
        var tag = target && target.tagName ? target.tagName.toUpperCase() : "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (target && target.isContentEditable)) return;
        if (document.querySelector && document.querySelector("[role='dialog']:not([hidden])")) return;
        if (searchInput && typeof searchInput.focus === "function") {
          event.preventDefault();
          searchInput.focus();
        }
      });
    }

    if (searchClearBtn && searchInput) {
      searchClearBtn.addEventListener("click", function () {
        searchInput.value = "";
        searchClearBtn.hidden = true;
        app.setState({ searchQuery: "" });
        searchInput.focus();
      });
    }

    if (statusFiltersEl) {
      statusFiltersEl.addEventListener("click", function (event) {
        var labBtn = event.target.closest("[data-lab-filter]");
        if (labBtn) {
          app.setState({ onlyLabs: !app.state.onlyLabs });
          return;
        }
        var btn = event.target.closest("[data-status-filter]");
        if (!btn) return;
        var nextStatus = btn.getAttribute("data-status-filter") || "all";
        app.setState({ selectedStatus: nextStatus });
      });
    }

    if (viewToggleEl) {
      viewToggleEl.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-view-mode]");
        if (!btn) return;
        var mode = btn.getAttribute("data-view-mode");
        if (mode === "card" || mode === "focus" || mode === "table") {
          app.setState({ viewMode: mode });
        }
      });
    }

    function syncHudControls() {
      if (searchInput && searchInput.value !== app.state.searchQuery) {
        searchInput.value = app.state.searchQuery || "";
      }
      if (searchClearBtn) {
        searchClearBtn.hidden = !(app.state.searchQuery && app.state.searchQuery.length > 0);
      }
      if (searchKbdEl) {
        searchKbdEl.hidden = Boolean(app.state.searchQuery && app.state.searchQuery.length > 0);
      }

      if (statusFiltersEl) {
        var statusBtns = statusFiltersEl.querySelectorAll("[data-status-filter]");
        for (var j = 0; j < statusBtns.length; j += 1) {
          var sVal = statusBtns[j].getAttribute("data-status-filter");
          var sActive = sVal === app.state.selectedStatus;
          statusBtns[j].classList.toggle("is-active", sActive);
          statusBtns[j].setAttribute("aria-pressed", sActive ? "true" : "false");
        }
      }

      if (labFilterBtn) {
        var labActive = Boolean(app.state.onlyLabs);
        labFilterBtn.classList.toggle("is-active", labActive);
        labFilterBtn.setAttribute("aria-pressed", labActive ? "true" : "false");
      }
      if (labFilterCountEl) {
        var labCount =
          window.UXDictVisuals && typeof window.UXDictVisuals.getLiveDemoIds === "function"
            ? window.UXDictVisuals.getLiveDemoIds().length
            : 0;
        labFilterCountEl.textContent = labCount > 0 ? String(labCount) : "";
      }

      if (viewToggleEl) {
        var viewBtns = viewToggleEl.querySelectorAll("[data-view-mode]");
        for (var v = 0; v < viewBtns.length; v += 1) {
          var vVal = viewBtns[v].getAttribute("data-view-mode");
          var vActive = vVal === app.state.viewMode;
          viewBtns[v].classList.toggle("is-active", vActive);
          viewBtns[v].setAttribute("aria-pressed", vActive ? "true" : "false");
        }
      }
    }

    /* 7. Render Card Grid / Data Table + Empty State */
    function isFiltered() {
      var st = app.state;
      return (
        st.selectedChapter !== null ||
        st.selectedStage !== null ||
        st.selectedWorkflow !== null ||
        st.selectedDomain !== "all" ||
        Boolean(st.onlyCore) ||
        st.selectedStatus !== "all" ||
        Boolean(st.onlyLabs) ||
        Boolean((st.searchQuery || "").trim())
      );
    }

    function renderBadge(status) {
      if (!status) return "";
      if (status === "Corrected") {
        return '<span class="status-badge status-badge--corrected">Corrected</span>';
      }
      return '<span class="status-badge status-badge--verified">Verified</span>';
    }

    function getChapterMeta(chapterId) {
      if (app.state.dictionaryId === "ux" && window.UXDictVisuals && typeof window.UXDictVisuals.getChapterMeta === "function") {
        return window.UXDictVisuals.getChapterMeta(chapterId);
      }
      return null;
    }

    function stripCardAuditNotes(desc) {
      return String(desc || "")
        .replace(/(?:\s*\*\([^)]*\)\*\s*)+$/g, "")
        .trim();
    }

    function renderChapterPill(chapterId, extraClass) {
      var meta = getChapterMeta(chapterId);
      var catAttr = meta && meta.category ? ' data-category="' + escapeHtml(meta.category) + '"' : "";
      var iconHtml =
        meta && meta.iconSvg
          ? '<span class="chapter-pill-icon" aria-hidden="true">' + meta.iconSvg + "</span>"
          : "";
      var shortLabel = meta && meta.label ? chapterId + "장 · " + meta.label : chapterId + "장";
      var chapter = app.getActiveDictionary().chapters.find(function (item) { return item.id === chapterId; });
      var fullTitle = chapter ? chapter.title : shortLabel;
      if (app.state.dictionaryId !== "ux") shortLabel = fullTitle;
      var cls = extraClass ? "chapter-pill " + extraClass : "chapter-pill";
      return (
        '<span class="' + cls + '"' + catAttr + ' title="' + escapeHtml(fullTitle) + '">' +
        iconHtml +
        '<span class="chapter-pill-text">' + escapeHtml(shortLabel) + "</span>" +
        "</span>"
      );
    }

    function renderStatusDot(status) {
      if (!status) return "";
      if (status === "Corrected") {
        return (
          '<span class="status-dot status-dot--corrected" role="img" ' +
          'title="검수 보정 완료 (Corrected)" aria-label="검수 보정 완료 (Corrected)"></span>'
        );
      }
      return (
        '<span class="status-dot status-dot--verified" role="img" ' +
        'title="1차 출처 검증 완료 (Verified)" aria-label="1차 출처 검증 완료 (Verified)"></span>'
      );
    }

    function renderStageTags(entryStages) {
      if (!entryStages || !entryStages.length) return "";
      return entryStages
        .map(function (stId) {
          return '<span class="meta-tag meta-tag--stage">' + escapeHtml(stId) + "단계</span>";
        })
        .join("");
    }

    function renderResults() {
      var entries = app.getFilteredEntries();
      var total = app.getActiveDictionary().entries.length;
      var basketSet = {};
      var basket = app.state.promptBasket || [];
      for (var b = 0; b < basket.length; b += 1) {
        basketSet[basket[b]] = true;
      }

      if (resultsCountEl) {
        var parts = ["총 <strong>" + escapeHtml(entries.length) + "</strong> / " + escapeHtml(total) + "개 용어"];
        if (app.state.selectedChapter !== null) {
          var selected = app.getActiveDictionary().chapters.find(function (ch) { return ch.id === app.state.selectedChapter; });
          if (selected) parts.push(escapeHtml(selected.title));
        }
        if (app.state.selectedStage !== null) {
          parts.push(escapeHtml(app.state.selectedStage + "단계"));
        }
        if (app.state.selectedWorkflow !== null && app.getActiveWorkflowStep) {
          var activeWf = app.getActiveWorkflowStep();
          if (activeWf) parts.push(escapeHtml(activeWf.num + " " + activeWf.title));
        }
        if (app.state.selectedStatus !== "all") {
          parts.push(escapeHtml(app.state.selectedStatus));
        }
        if (app.state.onlyLabs) {
          parts.push("랩만 보기");
        }
        resultsCountEl.innerHTML = parts.join(" · ");
      }

      var activeChips = [];
      if (activeFilterChipsEl) {
        var st = app.state;
        var dict = app.getActiveDictionary();
        if (st.selectedWorkflow !== null && app.getActiveWorkflowStep) {
          var wfStep = app.getActiveWorkflowStep();
          if (wfStep) activeChips.push({ key: "workflow", label: wfStep.num + " " + wfStep.title });
        }
        if (st.selectedStage !== null) {
          activeChips.push({ key: "stage", label: st.selectedStage + "단계" });
        }
        if (st.selectedChapter !== null && dict) {
          var chObj = dict.chapters.find(function (ch) { return ch.id === st.selectedChapter; });
          if (chObj) activeChips.push({ key: "chapter", label: chObj.id + "장 " + chObj.title });
        }
        if (st.selectedDomain && st.selectedDomain !== "all") {
          activeChips.push({ key: "domain", label: "분야: " + st.selectedDomain });
        }
        if (st.onlyCore) {
          activeChips.push({ key: "core", label: "핵심만" });
        }
        if (st.selectedStatus !== "all") {
          activeChips.push({ key: "status", label: st.selectedStatus });
        }
        if (st.onlyLabs) {
          activeChips.push({ key: "labs", label: "랩만 보기" });
        }
        if ((st.searchQuery || "").trim()) {
          activeChips.push({ key: "search", label: "검색: " + st.searchQuery.trim() });
        }
        activeFilterChipsEl.hidden = activeChips.length === 0;
        activeFilterChipsEl.innerHTML = activeChips
          .map(function (chip) {
            return (
              '<button type="button" class="active-filter-chip" data-remove-filter="' +
              escapeHtml(chip.key) + '" aria-label="' + escapeHtml(chip.label + " 필터 해제") + '">' +
              '<span>' + escapeHtml(chip.label) + '</span><span class="active-filter-chip-x" aria-hidden="true">×</span></button>'
            );
          })
          .join("");
      }

      if (metaResetBtn) {
        metaResetBtn.hidden = !isFiltered();
      }

      var viewMode =
        app.state.viewMode === "table"
          ? "table"
          : app.state.viewMode === "focus"
          ? "focus"
          : "card";
      termListEl.setAttribute("data-view", viewMode);

      if (entries.length === 0) {
        termListEl.innerHTML = "";
        termListEl.hidden = true;
        if (emptyStateDescEl) {
          if (activeChips.length > 0) {
            var condLabels = activeChips.map(function (c) { return c.label; }).join(" · ");
            emptyStateDescEl.textContent = "적용된 조건(" + condLabels + ")에 일치하는 용어가 없습니다. 조건을 일부 해제하거나 전체 사전에서 찾아보세요.";
          } else {
            emptyStateDescEl.textContent = "상황을 다르게 적거나 검색 필터를 줄여 보세요.";
          }
        }
        if (emptyClearSearchBtn) {
          emptyClearSearchBtn.hidden = !(app.state.searchQuery || "").trim();
        }
        if (emptyStateEl) emptyStateEl.hidden = false;
        return;
      }

      termListEl.hidden = false;
      if (emptyStateEl) emptyStateEl.hidden = true;

      var activeId = app.state.activeTermId;

      if (viewMode === "table") {
        var rowsHtml = entries
          .map(function (entry) {
            var inBasket = Boolean(basketSet[entry.id]);
            var isActive = activeId === entry.id;
            var chMeta = getChapterMeta(entry.chapter);
            var catAttr = chMeta && chMeta.category ? ' data-category="' + escapeHtml(chMeta.category) + '"' : "";
            return (
              '<tr data-term-id="' + escapeHtml(entry.id) + '"' + catAttr + ' data-active="' + (isActive ? "true" : "false") + '">' +
              '<td><button type="button" class="term-title-btn" data-action="open-inspector" data-term-id="' +
              escapeHtml(entry.id) + '">' + escapeHtml(entry.term) + "</button></td>" +
              "<td>" + renderChapterPill(entry.chapter, "chapter-pill--table") + "</td>" +
              "<td>" + renderBadge(entry.status) + "</td>" +
              '<td><div class="term-table-desc">' + renderInlineMarkdown(entry.description) + "</div></td>" +
              '<td><div class="term-tags">' + renderStageTags(entry.stages) + "</div></td>" +
              '<td><button type="button" class="basket-btn" data-action="toggle-basket" data-term-id="' +
              escapeHtml(entry.id) + '" aria-pressed="' + (inBasket ? "true" : "false") + '">' +
              (inBasket ? "✓ 담김" : "+ 담기") +
              "</button></td>" +
              "</tr>"
            );
          })
          .join("");

        termListEl.innerHTML =
          '<div class="term-table-wrap">' +
          '<table class="term-table">' +
          "<thead><tr>" +
          '<th scope="col">용어</th>' +
          '<th scope="col">장</th>' +
          '<th scope="col">검수</th>' +
          '<th scope="col">설명</th>' +
          '<th scope="col">개발 단계</th>' +
          '<th scope="col">프롬프트</th>' +
          "</tr></thead>" +
          "<tbody>" + rowsHtml + "</tbody>" +
          "</table></div>";
        return;
      }

      var hasVisualRenderer =
        window.UXDictVisuals && typeof window.UXDictVisuals.renderCardVisual === "function";
      var hasLiveDemoCheck =
        window.UXDictVisuals && typeof window.UXDictVisuals.hasLiveDemo === "function";
      var hasMotionPreviewCheck =
        window.UXDictVisuals && typeof window.UXDictVisuals.getMotionPreviewClass === "function";

      var cardsHtml = entries
        .map(function (entry) {
          var inBasket = Boolean(basketSet[entry.id]);
          var isActive = activeId === entry.id;
          var chMeta = getChapterMeta(entry.chapter);
          var catAttr = chMeta && chMeta.category ? ' data-category="' + escapeHtml(chMeta.category) + '"' : "";
          var visualSvg = hasVisualRenderer ? window.UXDictVisuals.renderCardVisual(entry) : "";
          var staticVisualAttr = hasVisualRenderer && window.UXDictVisuals.usesStaticVisual(entry) ? " data-static-visual" : "";
          var isMiniUi = visualSvg.indexOf("data-mini-ui") !== -1;
          var isLive = hasLiveDemoCheck && window.UXDictVisuals.hasLiveDemo(entry.id);
          var motionClass = hasMotionPreviewCheck ? window.UXDictVisuals.getMotionPreviewClass(entry.id) : "";
          var motionAttr = motionClass ? ' data-motion-preview="' + escapeHtml(motionClass) + '"' : "";
          var badgeInlineCls = isMiniUi ? " card-live-badge--inline" : "";
          var liveBadgeHtml = "";
          if (isLive && motionClass) {
            liveBadgeHtml =
              '<span class="card-live-badge card-live-badge--motion' + badgeInlineCls + '" title="호버 모션 프리뷰 및 인터랙티브 랩 포함" aria-label="모션 프리뷰 및 인터랙티브 랩 지원">▶ LIVE</span>';
          } else if (isLive) {
            liveBadgeHtml =
              '<span class="card-live-badge' + badgeInlineCls + '" title="인터랙티브 랩 포함" aria-label="인터랙티브 랩 지원">LIVE</span>';
          } else if (motionClass) {
            liveBadgeHtml =
              '<span class="card-live-badge card-live-badge--motion' + badgeInlineCls + '" title="호버 모션 프리뷰 지원" aria-label="호버 모션 프리뷰 지원">▶ MOTION</span>';
          }
          var stageLiveBadgeHtml = isMiniUi ? "" : liveBadgeHtml;
          var footerLiveBadgeHtml = isMiniUi ? liveBadgeHtml : "";
          var cardSummary = stripCardAuditNotes(entry.description);
          return (
            '<article class="term-card" data-term-id="' + escapeHtml(entry.id) + '"' + catAttr + ' data-active="' + (isActive ? "true" : "false") + '">' +
            (visualSvg ? '<div class="term-card-visual" data-visual-stage="' + escapeHtml(entry.id) + '"' + catAttr + motionAttr + staticVisualAttr + ">" +
            visualSvg +
            stageLiveBadgeHtml + "</div>" : "") +
            '<div class="term-card-body">' +
            '<button type="button" class="term-title-btn" data-action="open-inspector" data-term-id="' +
            escapeHtml(entry.id) + '">' + escapeHtml(entry.term) + "</button>" +
            '<p class="term-card-desc">' + renderInlineMarkdown(cardSummary) + "</p>" +
            "</div>" +
            '<div class="term-card-footer">' +
            '<div class="term-card-footer-meta">' +
            renderChapterPill(entry.chapter) +
            renderStatusDot(entry.status) +
            footerLiveBadgeHtml +
            "</div>" +
            '<button type="button" class="basket-btn" data-action="toggle-basket" data-term-id="' +
            escapeHtml(entry.id) + '" aria-pressed="' + (inBasket ? "true" : "false") + '">' +
            (inBasket ? "✓ 담김" : "+ 담기") +
            "</button>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      termListEl.innerHTML = cardsHtml;
    }

    /* Event delegation for cards & table rows */
    termListEl.addEventListener("click", function (event) {
      var miniAct = event.target.closest("[data-mini-act]");
      if (miniAct) {
        event.stopPropagation();
        return;
      }

      var basketBtn = event.target.closest('[data-action="toggle-basket"]');
      if (basketBtn) {
        event.stopPropagation();
        var bId = basketBtn.getAttribute("data-term-id");
        if (bId) app.toggleBasket(bId);
        return;
      }

      var trigger = event.target.closest("[data-term-id]");
      if (trigger) {
        var termId = trigger.getAttribute("data-term-id");
        if (termId) {
          app.setState({ activeTermId: termId });
        }
      }
    });

    function handleReset() {
      var prevFilterSnapshot = isFiltered()
        ? {
            selectedChapter: app.state.selectedChapter,
            selectedStage: app.state.selectedStage,
            selectedWorkflow: app.state.selectedWorkflow,
            selectedDomain: app.state.selectedDomain,
            onlyCore: app.state.onlyCore,
            selectedStatus: app.state.selectedStatus,
            onlyLabs: app.state.onlyLabs,
            searchQuery: app.state.searchQuery
          }
        : null;
      app.resetFilters();
      if (prevFilterSnapshot && typeof app.showToast === "function") {
        app.showToast("필터를 초기화했습니다", "info", {
          actionLabel: "되돌리기",
          onAction: function () {
            app.setState(prevFilterSnapshot);
          }
        });
      }
    }

    if (activeFilterChipsEl) {
      activeFilterChipsEl.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-remove-filter]");
        if (!btn) return;
        var key = btn.getAttribute("data-remove-filter");
        if (key === "workflow") app.setState({ selectedWorkflow: null });
        else if (key === "stage") app.setState({ selectedStage: null });
        else if (key === "chapter") app.setState({ selectedChapter: null });
        else if (key === "domain") app.setState({ selectedDomain: "all" });
        else if (key === "core") app.setState({ onlyCore: false });
        else if (key === "status") app.setState({ selectedStatus: "all" });
        else if (key === "labs") app.setState({ onlyLabs: false });
        else if (key === "search") app.setState({ searchQuery: "" });
      });
    }

    if (metaResetBtn) metaResetBtn.addEventListener("click", handleReset);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", handleReset);
    if (emptyClearSearchBtn) {
      emptyClearSearchBtn.addEventListener("click", function () {
        app.setState({ searchQuery: "" });
      });
    }
    if (emptyCmdkBtn) {
      emptyCmdkBtn.addEventListener("click", function () {
        var cmdkTrigger = document.getElementById("cmdk-trigger");
        if (cmdkTrigger) cmdkTrigger.click();
      });
    }

    var tabs = document.querySelector("[data-dictionary-tabs]");
    tabs.addEventListener("click", function (event) {
      var button = event.target.closest("[data-dictionary]");
      if (button && button.dataset.dictionary !== app.state.dictionaryId) {
        window.clearTimeout(searchTimer);
        app.selectDictionary(button.dataset.dictionary);
      }
    });

    /* A field dictionary has no tab, so the 「분야 찾기」 button carries its name while it is open. */
    var fieldButton = document.getElementById("field-open-btn");
    var fieldButtonHtml = fieldButton ? fieldButton.innerHTML : "";
    function syncFieldButton(dictionary) {
      if (!fieldButton) return;
      var isField = !tabs.querySelector('[data-dictionary="' + dictionary.id + '"]');
      fieldButton.classList.toggle("is-current", isField);
      if (isField) {
        fieldButton.textContent = dictionary.name.replace(/ 사전$/, "");
        fieldButton.setAttribute("aria-label", "분야 찾기 (지금 " + dictionary.name + ")");
      } else {
        fieldButton.innerHTML = fieldButtonHtml;
        fieldButton.removeAttribute("aria-label");
      }
      document.querySelectorAll("[data-open-dictionary]").forEach(function (button) {
        button.setAttribute("aria-current", String(button.dataset.openDictionary === dictionary.id));
      });
    }

    /* Reactive Store Subscription */
    function renderAll() {
      var dictionary = app.getActiveDictionary();
      var hasStages = dictionary.stages.length > 0;
      if (brandTitle) brandTitle.textContent = "실무 용어 사전";
      if (stagePillsEl) stagePillsEl.hidden = true;
      if (statusFiltersEl) statusFiltersEl.hidden = !hasStages;
      if (headerStatsEl) headerStatsEl.hidden = true;
      tabs.querySelectorAll("[data-dictionary]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.dictionary === app.state.dictionaryId));
      });
      syncFieldButton(dictionary);
      syncThemeUI();
      renderSnb();
      renderStages();
      syncHudControls();
      renderResults();
      updateScrollHud();
    }

    var scrollHudTicking = false;
    function updateScrollHud() {
      var doc = document.documentElement;
      var scrollTop = window.scrollY || (doc && doc.scrollTop) || 0;
      var maxScroll = doc ? Math.max(0, (doc.scrollHeight || 0) - (window.innerHeight || 0)) : 0;
      var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      if (scrollHudProgress && scrollHudProgress.style) {
        scrollHudProgress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      }
      if (floatingHud) {
        var shouldShow = scrollTop > 280 && maxScroll > 200;
        floatingHud.hidden = !shouldShow;
        if (shouldShow) {
          var dict = app.getActiveDictionary();
          var ctxText = dict ? dict.name : "";
          if (app.state.selectedWorkflow !== null && app.getActiveWorkflowStep) {
            var wf = app.getActiveWorkflowStep();
            if (wf) ctxText = wf.num + " " + wf.title;
          } else if (app.state.selectedStage !== null && stageMap[app.state.selectedStage]) {
            ctxText = app.state.selectedStage + "단계";
          } else if (app.state.selectedChapter !== null && dict) {
            var chObj = dict.chapters.find(function (c) { return c.id === app.state.selectedChapter; });
            if (chObj) ctxText = chObj.id + "장 " + chObj.title;
          }
          if (floatingHudLabel) floatingHudLabel.textContent = ctxText;
          if (floatingHudPct) floatingHudPct.textContent = Math.round(ratio * 100) + "%";
        }
      }
    }

    if (typeof window.addEventListener === "function") {
      window.addEventListener("scroll", function () {
        if (scrollHudTicking) return;
        scrollHudTicking = true;
        var raf = window.requestAnimationFrame || function (cb) { cb(); };
        raf(function () {
          scrollHudTicking = false;
          updateScrollHud();
        });
      }, { passive: true });
    }

    if (floatingHudTop) {
      floatingHudTop.addEventListener("click", function () {
        var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (typeof window.scrollTo === "function") {
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        }
      });
    }

    app.subscribe(function () {
      renderAll();
    });

    renderHeaderStats();
    renderAll();
  });
})();
