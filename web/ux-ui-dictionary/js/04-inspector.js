/* 04-inspector.js — Right Inspector Drawer / Mobile Bottom Sheet & Sources/Diff View */
(function () {
  "use strict";

  if (!window.UXDictApp) return;

  var CLOSE_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<line x1="18" y1="6" x2="6" y2="18"></line>' +
    '<line x1="6" y1="6" x2="18" y2="18"></line>' +
    "</svg>";

  var EXTERNAL_LINK_SVG =
    '<svg class="inspector-source-ext" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>' +
    '<polyline points="15 3 21 3 21 9"></polyline>' +
    '<line x1="10" y1="14" x2="21" y2="3"></line>' +
    "</svg>";

  var DIFF_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="10"></circle>' +
    '<line x1="12" y1="8" x2="12" y2="12"></line>' +
    '<line x1="12" y1="16" x2="12.01" y2="16"></line>' +
    "</svg>";

  var PLUS_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<line x1="12" y1="5" x2="12" y2="19"></line>' +
    '<line x1="5" y1="12" x2="19" y2="12"></line>' +
    "</svg>";

  var CHECK_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="20 6 9 17 4 12"></polyline>' +
    "</svg>";

  var CHEVRON_LEFT_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="15 18 9 12 15 6"></polyline>' +
    "</svg>";

  var CHEVRON_RIGHT_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="9 18 15 12 9 6"></polyline>' +
    "</svg>";

  var EXPAND_STORAGE_KEY = "uxdict.inspectorExpanded.v1";

  function readStoredExpanded() {
    try {
      return window.localStorage && window.localStorage.getItem(EXPAND_STORAGE_KEY) === "true";
    } catch (_err) {
      return false;
    }
  }

  function writeStoredExpanded(expanded) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(EXPAND_STORAGE_KEY, expanded ? "true" : "false");
      }
    } catch (_err) {
      /* Ignore storage quota or privacy-mode errors */
    }
  }

  function isSafeHttpUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim());
  }

  function parseSourceDisplay(rawUrl) {
    var trimmed = String(rawUrl || "").trim();
    var domain = "source";
    var displayUrl = trimmed;
    try {
      var parsed = new URL(trimmed);
      domain = parsed.hostname.replace(/^www\./i, "");
      var pathPart = (parsed.pathname || "") + (parsed.search || "") + (parsed.hash || "");
      if (pathPart === "/") pathPart = "";
      displayUrl = domain + pathPart;
    } catch (_err) {
      displayUrl = trimmed.replace(/^https?:\/\//i, "");
      var slashIdx = displayUrl.indexOf("/");
      domain = slashIdx === -1 ? displayUrl : displayUrl.slice(0, slashIdx);
    }
    if (displayUrl.length > 96) {
      displayUrl = displayUrl.slice(0, 93) + "…";
    }
    return {
      domain: domain || "source",
      displayUrl: displayUrl || trimmed
    };
  }

  window.UXDictApp.registerModule("inspector", function (app) {
    var escapeHtml = function (value) {
      return app.escapeHtml(value);
    };
    var renderInlineMarkdown = function (value) {
      return app.renderInlineMarkdown(value);
    };

    var rootEl = document.getElementById("inspector-root");
    if (!rootEl) return;

    var chapterMap = {};
    var chapters = (app.data && app.data.chapters) || [];
    for (var i = 0; i < chapters.length; i += 1) {
      chapterMap[chapters[i].id] = chapters[i];
    }

    var stageMap = {};
    var stages = (app.data && app.data.stages) || [];
    for (var s = 0; s < stages.length; s += 1) {
      stageMap[stages[s].id] = stages[s];
    }

    var isOpen = false;
    var isExpanded = readStoredExpanded();
    var renderedTermId = null;
    var previouslyFocusedEl = null;

    /* Mount static shell inside #inspector-root so ARIA contract tokens are always present */
    rootEl.setAttribute("data-open", "false");
    rootEl.setAttribute("data-expanded", isExpanded ? "true" : "false");
    rootEl.innerHTML =
      '<div class="inspector-scrim" data-inspector-close aria-hidden="true"></div>' +
      '<aside class="inspector-panel" role="dialog" aria-modal="true" aria-labelledby="inspector-term-title" aria-hidden="true" tabindex="-1">' +
      '<div class="inspector-drag-handle" aria-hidden="true"><span class="inspector-drag-pill"></span></div>' +
      '<div class="inspector-header" id="inspector-header"></div>' +
      '<div class="inspector-body" id="inspector-body"></div>' +
      '<footer class="inspector-footer" id="inspector-footer"></footer>' +
      "</aside>";

    var scrimEl = rootEl.querySelector(".inspector-scrim");
    var panelEl = rootEl.querySelector(".inspector-panel");
    var headerEl = document.getElementById("inspector-header");
    var bodyEl = document.getElementById("inspector-body");
    var footerEl = document.getElementById("inspector-footer");

    function renderExpandButtonHtml() {
      var labelText = isExpanded ? "기본" : "넓게";
      var iconChar = isExpanded ? "⤡" : "⤢";
      var titleText = isExpanded ? "기본 크기로 돌아가기" : "시연 모드로 넓게 보기";
      return (
        '<button type="button" class="inspector-expand-btn" data-action="toggle-inspector-expand" aria-pressed="' +
        (isExpanded ? "true" : "false") +
        '" aria-label="' +
        escapeHtml(titleText) +
        '" title="' +
        escapeHtml(titleText) +
        '">' +
        '<span class="inspector-expand-icon" aria-hidden="true">' +
        iconChar +
        "</span>" +
        "<span>" +
        labelText +
        "</span>" +
        "</button>"
      );
    }

    function syncExpandButton() {
      if (!headerEl) return;
      var btn = headerEl.querySelector('[data-action="toggle-inspector-expand"]');
      if (!btn) return;
      var labelText = isExpanded ? "기본" : "넓게";
      var iconChar = isExpanded ? "⤡" : "⤢";
      var titleText = isExpanded ? "기본 크기로 돌아가기" : "시연 모드로 넓게 보기";
      btn.setAttribute("aria-pressed", isExpanded ? "true" : "false");
      btn.setAttribute("aria-label", titleText);
      btn.setAttribute("title", titleText);
      btn.innerHTML =
        '<span class="inspector-expand-icon" aria-hidden="true">' +
        iconChar +
        "</span><span>" +
        labelText +
        "</span>";
    }

    function setExpanded(nextExpanded) {
      isExpanded = Boolean(nextExpanded);
      rootEl.setAttribute("data-expanded", isExpanded ? "true" : "false");
      writeStoredExpanded(isExpanded);
      syncExpandButton();
    }

    function getNavContext(termId) {
      var list = app.getFilteredEntries();
      var idx = -1;
      for (var k = 0; k < list.length; k += 1) {
        if (list[k].id === termId) {
          idx = k;
          break;
        }
      }
      if (idx === -1) {
        list = (app.data && app.data.entries) || [];
        for (var j = 0; j < list.length; j += 1) {
          if (list[j].id === termId) {
            idx = j;
            break;
          }
        }
      }
      return {
        list: list,
        index: idx,
        prev: idx > 0 ? list[idx - 1] : null,
        next: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null
      };
    }

    function isInBasket(termId) {
      var basket = (app.state && app.state.promptBasket) || [];
      return basket.indexOf(termId) !== -1;
    }

    function renderBasketButtonHtml(termId) {
      var inBasket = isInBasket(termId);
      return (
        '<button type="button" class="inspector-basket-btn" data-action="toggle-basket" data-term-id="' +
        escapeHtml(termId) +
        '" aria-pressed="' +
        (inBasket ? "true" : "false") +
        '">' +
        (inBasket ? CHECK_SVG + "<span>프롬프트에 담김</span>" : PLUS_SVG + "<span>프롬프트에 담기</span>") +
        "</button>"
      );
    }

    function syncBasketButtonOnly(termId) {
      if (!headerEl || !termId) return;
      var btn = headerEl.querySelector('[data-action="toggle-basket"]');
      if (!btn) return;
      var inBasket = isInBasket(termId);
      btn.setAttribute("aria-pressed", inBasket ? "true" : "false");
      btn.innerHTML = inBasket
        ? CHECK_SVG + "<span>프롬프트에 담김</span>"
        : PLUS_SVG + "<span>프롬프트에 담기</span>";
    }

    function unmountVisualDemo() {
      if (
        window.UXDictVisuals &&
        typeof window.UXDictVisuals.unmountActiveDemo === "function"
      ) {
        window.UXDictVisuals.unmountActiveDemo();
      }
    }

    function renderEntry(entry) {
      if (!entry) return;
      unmountVisualDemo();

      var chapter = chapterMap[entry.chapter];
      var chapterNum = entry.chapter < 10 ? "0" + entry.chapter : String(entry.chapter);
      var chapterTitle = chapter ? chapter.title : entry.chapter + "장";
      var chMeta =
        window.UXDictVisuals && typeof window.UXDictVisuals.getChapterMeta === "function"
          ? window.UXDictVisuals.getChapterMeta(entry.chapter)
          : null;
      var catAttr = chMeta && chMeta.category ? ' data-category="' + escapeHtml(chMeta.category) + '"' : "";
      var chIconHtml =
        chMeta && chMeta.iconSvg
          ? '<span class="inspector-chapter-icon" aria-hidden="true">' + chMeta.iconSvg + "</span>"
          : "";
      var isCorrected = entry.status === "Corrected";
      var statusBadgeHtml = isCorrected
        ? '<span class="status-badge status-badge--corrected">Corrected</span>'
        : '<span class="status-badge status-badge--verified">Verified</span>';

      headerEl.innerHTML =
        '<div class="inspector-header-top">' +
        '<div class="inspector-badges">' +
        '<button type="button" class="inspector-chapter-chip" data-inspector-chapter="' +
        escapeHtml(entry.chapter) +
        '"' +
        catAttr +
        ' title="이 장으로 필터링">' +
        chIconHtml +
        '<span class="inspector-chapter-num">' +
        escapeHtml(chapterNum) +
        "장</span>" +
        "<span>" +
        escapeHtml(chapterTitle) +
        "</span>" +
        "</button>" +
        statusBadgeHtml +
        "</div>" +
        '<div class="inspector-header-controls">' +
        renderExpandButtonHtml() +
        '<button type="button" class="inspector-close-btn" data-inspector-close aria-label="상세 패널 닫기" title="닫기 (Esc)">' +
        CLOSE_SVG +
        "</button>" +
        "</div>" +
        "</div>" +
        '<div class="inspector-title-row">' +
        '<h2 id="inspector-term-title" class="inspector-title">' +
        escapeHtml(entry.term) +
        "</h2>" +
        "</div>" +
        '<div class="inspector-actions">' +
        renderBasketButtonHtml(entry.id) +
        "</div>";

      /* Body sections: Stage Column (Interactive Lab / Visual) + Info Column (Definition / Diff / Stages / Sources) */
      var stageColHtml =
        '<div class="inspector-stage-col">' +
        '<section class="inspector-visual-section" data-inspector-visual aria-label="시각 도해 및 라이브 프리뷰">' +
        '<div id="inspector-visual-slot" class="inspector-visual-slot"></div>' +
        "</section>" +
        "</div>";

      var infoParts = [];

      /* 1. Verified Korean Description */
      infoParts.push(
        '<section class="inspector-section" aria-label="용어 설명">' +
        '<h3 class="inspector-section-label">정의 및 실무 기준</h3>' +
        '<p class="inspector-desc">' +
        renderInlineMarkdown(entry.description) +
        "</p>" +
        "</section>"
      );

      /* 2. Corrected Comparison Callout OR Verified Audit Note */
      if (isCorrected) {
        var origText = entry.original_description || "";
        var notesText = entry.notes || "";
        infoParts.push(
          '<section class="inspector-diff-card" aria-label="검수 보정 비교">' +
          '<div class="inspector-diff-header">' +
          DIFF_SVG +
          "<span>검수 보정 비교 (수정 전 vs 수정 후)</span>" +
          "</div>" +
          '<div class="inspector-diff-grid">' +
          '<div class="inspector-diff-box inspector-diff-box--before">' +
          '<span class="inspector-diff-tag">수정 전</span>' +
          '<p class="inspector-diff-text">' +
          renderInlineMarkdown(origText) +
          "</p>" +
          "</div>" +
          '<div class="inspector-diff-box inspector-diff-box--after">' +
          '<span class="inspector-diff-tag">수정 후</span>' +
          '<p class="inspector-diff-text">' +
          renderInlineMarkdown(entry.description) +
          "</p>" +
          "</div>" +
          (notesText
            ? '<div class="inspector-diff-box inspector-diff-box--notes">' +
              '<span class="inspector-diff-tag">보정 근거 및 변경점</span>' +
              '<p class="inspector-diff-text">' +
              renderInlineMarkdown(notesText) +
              "</p>" +
              "</div>"
            : "") +
          "</div>" +
          "</section>"
        );
      } else if (entry.notes && entry.notes.trim()) {
        infoParts.push(
          '<section class="inspector-audit-note" aria-label="검수 확인 메모">' +
          '<span class="inspector-audit-note-title">1차 출처 검수 메모</span>' +
          '<p class="inspector-audit-note-text">' +
          renderInlineMarkdown(entry.notes) +
          "</p>" +
          "</section>"
        );
      }

      /* 3. Related Development Stages */
      var entryStages = Array.isArray(entry.stages) ? entry.stages : [];
      var stagesHtml = "";
      if (entryStages.length > 0) {
        var chips = [];
        for (var stIdx = 0; stIdx < entryStages.length; stIdx += 1) {
          var stId = entryStages[stIdx];
          var stObj = stageMap[stId];
          var stShort = stObj ? stObj.title.replace(/^\d+단계\.\s*/, "") : stId + "단계";
          var isSelectedStage = app.state.selectedStage === stId;
          chips.push(
            '<button type="button" class="inspector-stage-chip' +
            (isSelectedStage ? " is-selected" : "") +
            '" data-inspector-stage="' +
            escapeHtml(stId) +
            '" aria-pressed="' +
            (isSelectedStage ? "true" : "false") +
            '" title="' +
            escapeHtml(stId + "단계 필터 적용") +
            '">' +
            '<span class="inspector-stage-chip-num">' +
            escapeHtml(stId) +
            "단계</span>" +
            "<span>" +
            renderInlineMarkdown(stShort) +
            "</span>" +
            "</button>"
          );
        }
        stagesHtml = '<div class="inspector-stages">' + chips.join("") + "</div>";
      } else {
        stagesHtml = '<p class="inspector-empty-hint">연결된 개발 단계가 없습니다.</p>';
      }

      infoParts.push(
        '<section class="inspector-section" aria-label="연관 개발 단계">' +
        '<h3 class="inspector-section-label">연관 개발 단계</h3>' +
        stagesHtml +
        "</section>"
      );

      /* 4. Primary Sources */
      var sources = Array.isArray(entry.sources) ? entry.sources.filter(isSafeHttpUrl) : [];
      var sourcesHtml = "";
      if (sources.length > 0) {
        var sourceItems = [];
        for (var u = 0; u < sources.length; u += 1) {
          var url = sources[u].trim();
          var parsed = parseSourceDisplay(url);
          sourceItems.push(
            "<li>" +
            '<a class="inspector-source-link" href="' +
            escapeHtml(url) +
            '" target="_blank" rel="noopener noreferrer" title="' +
            escapeHtml(url) +
            '">' +
            '<span class="inspector-source-main">' +
            '<span class="inspector-source-domain">' +
            escapeHtml(parsed.domain) +
            "</span>" +
            '<span class="inspector-source-url">' +
            escapeHtml(parsed.displayUrl) +
            "</span>" +
            "</span>" +
            EXTERNAL_LINK_SVG +
            "</a>" +
            "</li>"
          );
        }
        sourcesHtml = '<ul class="inspector-sources-list">' + sourceItems.join("") + "</ul>";
      } else {
        sourcesHtml = '<p class="inspector-empty-hint">등록된 1차 권위 출처가 없습니다.</p>';
      }

      infoParts.push(
        '<section class="inspector-section" aria-label="1차 권위 출처">' +
        '<h3 class="inspector-section-label">' +
        "<span>1차 권위 출처 (Primary Sources)</span>" +
        '<span class="inspector-section-count">' +
        escapeHtml(sources.length) +
        "</span>" +
        "</h3>" +
        sourcesHtml +
        "</section>"
      );

      bodyEl.innerHTML =
        stageColHtml + '<div class="inspector-info-col">' + infoParts.join("") + "</div>";
      bodyEl.scrollTop = 0;

      var visualSlotEl = document.getElementById("inspector-visual-slot");
      if (
        visualSlotEl &&
        window.UXDictVisuals &&
        typeof window.UXDictVisuals.mountInspectorVisual === "function"
      ) {
        window.UXDictVisuals.mountInspectorVisual(visualSlotEl, entry, app);
      }

      /* Footer: Previous / Next Term Navigation */
      var nav = getNavContext(entry.id);
      var posLabel = nav.index >= 0 ? (nav.index + 1) + " / " + nav.list.length : "";

      footerEl.innerHTML =
        '<button type="button" class="inspector-nav-btn inspector-nav-btn--prev" data-inspector-nav="' +
        (nav.prev ? escapeHtml(nav.prev.id) : "") +
        '"' +
        (nav.prev ? ' title="이전 용어: ' + escapeHtml(nav.prev.term) + '"' : " disabled") +
        ">" +
        CHEVRON_LEFT_SVG +
        '<span class="inspector-nav-text">' +
        '<span class="inspector-nav-dir">이전 용어</span>' +
        '<span class="inspector-nav-term">' +
        escapeHtml(nav.prev ? nav.prev.term : "없음") +
        "</span>" +
        "</span>" +
        "</button>" +
        '<span class="inspector-nav-pos" aria-label="목록 내 위치">' +
        escapeHtml(posLabel) +
        "</span>" +
        '<button type="button" class="inspector-nav-btn inspector-nav-btn--next" data-inspector-nav="' +
        (nav.next ? escapeHtml(nav.next.id) : "") +
        '"' +
        (nav.next ? ' title="다음 용어: ' + escapeHtml(nav.next.term) + '"' : " disabled") +
        ">" +
        '<span class="inspector-nav-text">' +
        '<span class="inspector-nav-dir">다음 용어</span>' +
        '<span class="inspector-nav-term">' +
        escapeHtml(nav.next ? nav.next.term : "없음") +
        "</span>" +
        "</span>" +
        CHEVRON_RIGHT_SVG +
        "</button>";
    }

    function openInspector(entry, preserveFocusAction) {
      var wasOpen = isOpen;
      if (!wasOpen) {
        var active = document.activeElement;
        if (active && active !== document.body && !rootEl.contains(active)) {
          previouslyFocusedEl = active;
        } else {
          previouslyFocusedEl = null;
        }
      }

      renderEntry(entry);
      renderedTermId = entry.id;
      isOpen = true;

      rootEl.setAttribute("data-open", "true");
      panelEl.setAttribute("aria-hidden", "false");
      document.body.classList.add("inspector-open");

      if (!wasOpen) {
        var closeBtn = headerEl.querySelector("[data-inspector-close]");
        if (closeBtn) {
          closeBtn.focus();
        } else {
          panelEl.focus();
        }
      } else if (preserveFocusAction === "prev" || preserveFocusAction === "next") {
        var targetNav = footerEl.querySelector(".inspector-nav-btn--" + preserveFocusAction);
        if (targetNav && !targetNav.disabled) {
          targetNav.focus();
        } else {
          var fallbackClose = headerEl.querySelector("[data-inspector-close]");
          if (fallbackClose) fallbackClose.focus();
        }
      }
    }

    function closeInspector(restoreFocus) {
      unmountVisualDemo();
      if (!isOpen) return;
      isOpen = false;
      renderedTermId = null;

      rootEl.setAttribute("data-open", "false");
      panelEl.setAttribute("aria-hidden", "true");
      document.body.classList.remove("inspector-open");

      if (restoreFocus && previouslyFocusedEl && document.contains(previouslyFocusedEl)) {
        try {
          previouslyFocusedEl.focus();
        } catch (_err) {
          /* Ignore if target is no longer focusable */
        }
      }
      previouslyFocusedEl = null;
    }

    function requestClose() {
      if (app.state.activeTermId !== null) {
        app.setState({ activeTermId: null });
      } else {
        closeInspector(true);
      }
    }

    /* Event delegation inside #inspector-root */
    var pendingNavFocus = null;

    rootEl.addEventListener("click", function (event) {
      var closeTrigger = event.target.closest("[data-inspector-close]");
      if (closeTrigger) {
        event.preventDefault();
        requestClose();
        return;
      }

      var expandBtn = event.target.closest('[data-action="toggle-inspector-expand"]');
      if (expandBtn) {
        event.preventDefault();
        setExpanded(!isExpanded);
        return;
      }

      var basketBtn = event.target.closest('[data-action="toggle-basket"]');
      if (basketBtn) {
        event.preventDefault();
        var bId = basketBtn.getAttribute("data-term-id");
        if (bId) app.toggleBasket(bId);
        return;
      }

      var stageBtn = event.target.closest("[data-inspector-stage]");
      if (stageBtn) {
        event.preventDefault();
        var stId = parseInt(stageBtn.getAttribute("data-inspector-stage"), 10);
        if (!isNaN(stId)) {
          app.setState({
            selectedStage: app.state.selectedStage === stId ? null : stId,
            activeTermId: null
          });
        }
        return;
      }

      var chapterBtn = event.target.closest("[data-inspector-chapter]");
      if (chapterBtn) {
        event.preventDefault();
        var chId = parseInt(chapterBtn.getAttribute("data-inspector-chapter"), 10);
        if (!isNaN(chId)) {
          app.setState({
            selectedChapter: chId,
            activeTermId: null
          });
        }
        return;
      }

      var navBtn = event.target.closest("[data-inspector-nav]");
      if (navBtn && !navBtn.disabled) {
        event.preventDefault();
        var nextId = navBtn.getAttribute("data-inspector-nav");
        if (nextId) {
          pendingNavFocus = navBtn.classList.contains("inspector-nav-btn--prev") ? "prev" : "next";
          app.setState({ activeTermId: nextId });
        }
      }
    });

    /* Keyboard handling: Escape to close + ArrowLeft/Right term step + Focus Trap (Tab / Shift+Tab) */
    document.addEventListener("keydown", function (event) {
      if (!isOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        requestClose();
        return;
      }

      if (
        (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.shiftKey
      ) {
        var target = event.target;
        var tag = target && target.tagName ? target.tagName.toLowerCase() : "";
        var role = target && target.getAttribute ? target.getAttribute("role") : "";
        if (
          tag !== "input" &&
          tag !== "textarea" &&
          tag !== "select" &&
          role !== "slider" &&
          !(target && target.isContentEditable) &&
          renderedTermId
        ) {
          var navCtx = getNavContext(renderedTermId);
          var dest = event.key === "ArrowLeft" ? navCtx.prev : navCtx.next;
          if (dest) {
            event.preventDefault();
            pendingNavFocus = event.key === "ArrowLeft" ? "prev" : "next";
            app.setState({ activeTermId: dest.id });
            return;
          }
        }
      }

      if (event.key === "Tab") {
        app.trapFocus(panelEl, event);
      }
    });

    /* Reactive Store Subscription */
    app.subscribe(function (state, patch) {
      var activeId = state.activeTermId;
      if (!activeId) {
        pendingNavFocus = null;
        closeInspector(true);
        return;
      }

      var entry = app.getEntryById(activeId);
      if (!entry) {
        pendingNavFocus = null;
        closeInspector(true);
        return;
      }

      /* If only promptBasket changed while open on the same term, update toggle button without resetting scroll/focus */
      if (
        isOpen &&
        renderedTermId === activeId &&
        patch &&
        Object.keys(patch).length === 1 &&
        Object.prototype.hasOwnProperty.call(patch, "promptBasket")
      ) {
        syncBasketButtonOnly(activeId);
        return;
      }

      var focusHint = pendingNavFocus;
      pendingNavFocus = null;
      openInspector(entry, focusHint);
    });

    /* Initial sync in case activeTermId was pre-populated */
    if (app.state && app.state.activeTermId) {
      var initialEntry = app.getEntryById(app.state.activeTermId);
      if (initialEntry) {
        openInspector(initialEntry, null);
      }
    }
  });
})();
