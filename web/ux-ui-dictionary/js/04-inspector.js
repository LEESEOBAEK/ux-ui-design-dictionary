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

    var stageMap = {};
    var stages = (app.data && app.data.stages) || [];
    for (var s = 0; s < stages.length; s += 1) {
      stageMap[stages[s].id] = stages[s];
    }

    var isOpen = false;
    var isExpanded = readStoredExpanded();
    var renderedTermId = null;
    var previouslyFocusedEl = null;
    var openedCardId = null;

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
        list = app.getActiveDictionary().entries;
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

    function detailSection(label, html) {
      if (!html) return "";
      return '<section class="inspector-section"><h3 class="inspector-section-label">' +
        escapeHtml(label) + "</h3>" + html + "</section>";
    }

    function renderList(items) {
      if (!items || !items.length) return "";
      return '<ul class="card-detail-list">' + items.map(function (item) {
        return "<li>" + renderInlineMarkdown(item) + "</li>";
      }).join("") + "</ul>";
    }

    function renderInstructions(examples) {
      if (!examples || !examples.length) return "";
      var labels = { bad: "이렇게 말하면", weak: "괜찮지만 부족함", good: "이렇게 말하세요" };
      return '<div class="card-instructions">' + Object.keys(labels).map(function (kind) {
        var example = examples.find(function (item) { return item.kind === kind; });
        if (!example) return "";
        return '<div class="card-instruction" data-instruction="' + kind + '">' +
          "<h4>" + labels[kind] + "</h4>" +
          (example.source ? '<span class="card-detail-tag">' + escapeHtml(example.source) + "</span>" : "") +
          "<p>" + renderInlineMarkdown(example.text) + "</p>" +
          (example.result ? "<p>결과 · " + renderInlineMarkdown(example.result) + "</p>" : "") +
          "</div>";
      }).join("") + "</div>";
    }

    function renderCardLink(item) {
      var target = app.getEntryById(item.targetId);
      var name = escapeHtml(item.term);
      if (!target) return name;
      var dictionary = app.getDictionary(target.dictionary);
      var chip = target.dictionary !== app.state.dictionaryId
        ? '<span class="card-detail-tag">' + escapeHtml(dictionary.name) + "</span>" : "";
      return '<a href="#' + escapeHtml(new URLSearchParams({ dictionary: target.dictionary, card: target.id }).toString()) +
        '" data-linked-card="' + escapeHtml(target.id) + '">' + name + "</a>" + chip;
    }

    function renderConfusables(items, pinnedOnly) {
      if (!items) return "";
      var selected = pinnedOnly ? items.filter(function (item) { return item.pinned; }).slice(0, 2) : items;
      if (!selected.length) return "";
      return '<ul class="card-detail-list">' + selected.map(function (item) {
        return "<li>" + renderCardLink(item) + "(=" + renderInlineMarkdown(item.meaning) + ")와 다르다. " +
          renderInlineMarkdown(item.hint) + "</li>";
      }).join("") + "</ul>";
    }

    function renderRelated(items) {
      if (!items || !items.length) return "";
      return '<ul class="card-detail-list">' + items.map(function (item) {
        return "<li>" + renderCardLink(item) + " · " + renderInlineMarkdown(item.reason) + "</li>";
      }).join("") + "</ul>";
    }

    function renderReferenceNotes(text) {
      var links = /\[((?:[^\[\]\n]|\[[^\[\]\n]*\])+)\]\((https?:\/\/[^\s)]+)\)/gi;
      var html = "";
      var offset = 0;
      for (var match of text.matchAll(links)) {
        html += renderInlineMarkdown(text.slice(offset, match.index)) +
          '<a href="' + escapeHtml(match[2]) + '" target="_blank" rel="noopener noreferrer">' +
          renderInlineMarkdown(match[1]) + "</a>";
        offset = match.index + match[0].length;
      }
      return html + renderInlineMarkdown(text.slice(offset));
    }

    function promptText(value) {
      return (value || "").replace(/^\s*```[^\n]*\n([\s\S]*?)\n\s*```\s*$/, "$1");
    }

    function renderEntry(entry) {
      if (!entry) return;
      unmountVisualDemo();

      var dictionary = app.getDictionary(entry.dictionary);
      var chapter = dictionary.chapters.find(function (item) { return item.id === entry.chapter; });
      var fields = entry.fields || {};
      var isCorrected = entry.status === "Corrected";

      headerEl.innerHTML =
        '<div class="inspector-header-top">' +
        '<div class="inspector-badges" aria-label="이동 경로">' +
        escapeHtml(dictionary.name) + " › " +
        '<button type="button" class="inspector-chapter-chip" data-inspector-chapter="' +
        escapeHtml(entry.chapter) +
        '">' +
        escapeHtml(chapter ? chapter.title : entry.chapter) +
        "</button>" +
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
        (fields["이정표"] ? '<span class="card-detail-tag">' + escapeHtml(fields["이정표"]) + "</span>" : "") +
        (fields["중요도"] ? '<span class="card-detail-tag">' + escapeHtml(fields["중요도"]) + "</span>" : "") +
        "</div>" +
        '<div class="inspector-actions">' +
        renderBasketButtonHtml(entry.id) +
        "</div>";

      /* Body sections: Stage Column (Interactive Lab / Visual) + Info Column (Definition / Diff / Stages / Sources) */
      var hasDevDemo = entry.dictionary === "dev" &&
        window.UXDictVisuals && window.UXDictVisuals.hasLiveDemo(entry.id);
      var showsChapterArt = Boolean(window.UXDictVisuals) && !window.UXDictVisuals.usesStaticVisual(entry);
      var hasVisual = showsChapterArt || hasDevDemo ||
        (window.UXDictVisuals && window.UXDictVisuals.hasCardVisual(entry.id));
      var visualLabel = (showsChapterArt || hasDevDemo) ? "시각 도해 및 라이브 프리뷰" : "카드 도식";
      var stageColHtml = hasVisual ?
        '<div class="inspector-stage-col">' +
        '<section class="inspector-visual-section" data-inspector-visual aria-label="' + visualLabel + '">' +
        '<div id="inspector-visual-slot" class="inspector-visual-slot"></div>' +
        "</section>" +
        "</div>" : "";

      var infoParts = [];

      var mainParts = [
        detailSection("정의", '<p class="inspector-desc">' + renderInlineMarkdown(entry.description) + "</p>"),
        detailSection("주의", fields["주의"] ? "<p>" + renderInlineMarkdown(fields["주의"]) + "</p>" : ""),
        detailSection("이럴 때 쓰는 말", renderList(fields["상황 문장"])),
        detailSection("보이는 모습", fields["보이는 모습"] ? "<p>" + renderInlineMarkdown(fields["보이는 모습"]) + "</p>" : ""),
        detailSection("지시 비교", renderInstructions(fields["지시 비교"])),
        detailSection("함께 살필 상황", renderRelated(fields["함께 살필 상황"])),
        detailSection("헷갈리는 말", renderConfusables(fields["헷갈리는 말"], true))
      ];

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
      }

      infoParts.push(detailSection("연관 개발 단계", stagesHtml || renderList(fields["연관 개발 단계"])));

      /* 4. Primary Sources */
      var sources = entry.dictionary === "ux" && Array.isArray(entry.sources)
        ? entry.sources.filter(isSafeHttpUrl) : [];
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
      }

      if (sourcesHtml) {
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
      }

      var prompt = promptText(fields["AI 프롬프트 미리보기"]);
      var extra = [
        detailSection("헷갈리는 말", renderConfusables(fields["헷갈리는 말"], false)),
        detailSection("AI 프롬프트 미리보기", prompt
          ? '<pre class="card-detail-prompt">' + escapeHtml(prompt) + '</pre><button type="button" class="filter-pill" data-copy-card-prompt>복사</button>'
          : ""),
        detailSection("맥락 예외", fields["맥락 예외"] ? "<p>" + renderInlineMarkdown(fields["맥락 예외"]) + "</p>" : ""),
        detailSection("실무 기준", fields["실무 기준"] ? "<p>" + renderReferenceNotes(fields["실무 기준"]) + "</p>" : ""),
        detailSection("분야", renderList(fields["분야"])),
        detailSection("대상", renderList(fields["대상"]))
      ].join("") + infoParts.join("");

      bodyEl.innerHTML =
        stageColHtml + '<div class="inspector-info-col" data-card-detail>' + mainParts.join("") +
        (extra ? '<details class="card-detail-more"><summary>더 보기</summary>' + extra + "</details>" : "") +
        "</div>";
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

    /* With reduced motion, the global transition rule keeps new buttons hidden for a few frames, and hidden elements refuse focus. */
    function focusWhenVisible(target, framesLeft = 10) {
      target.focus();
      if (document.activeElement === target || !framesLeft || typeof window.requestAnimationFrame !== "function") return;
      window.requestAnimationFrame(function () {
        if (isOpen && document.contains(target)) focusWhenVisible(target, framesLeft - 1);
      });
    }

    function openInspector(entry, preserveFocusAction) {
      var wasOpen = isOpen;
      var changedCard = renderedTermId !== entry.id;
      if (!wasOpen) {
        openedCardId = entry.id;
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

      if (!wasOpen || (changedCard && !preserveFocusAction)) {
        var closeBtn = headerEl.querySelector("[data-inspector-close]");
        focusWhenVisible(closeBtn || panelEl);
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

    /* The list is redrawn on every state change, so the button that opened the card is usually a new element by now. */
    function findCardButton(cardId) {
      var buttons = document.querySelectorAll('#situation-results [data-situation-card], #term-list button[data-action="open-inspector"]');
      return Array.prototype.find.call(buttons, function (button) {
        return (button.dataset.situationCard || button.dataset.termId) === cardId && button.offsetParent !== null;
      });
    }

    function closeInspector(restoreFocus) {
      unmountVisualDemo();
      if (!isOpen) return;
      isOpen = false;
      var lastCardId = renderedTermId;
      renderedTermId = null;

      rootEl.setAttribute("data-open", "false");
      panelEl.setAttribute("aria-hidden", "true");
      document.body.classList.remove("inspector-open");

      var returnTarget = previouslyFocusedEl && document.contains(previouslyFocusedEl)
        ? previouslyFocusedEl
        : findCardButton(openedCardId) || findCardButton(lastCardId) || document.getElementById("inline-search");
      if (restoreFocus && returnTarget) {
        try {
          returnTarget.focus();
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
      var cardLink = event.target.closest("[data-linked-card]");
      if (cardLink && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        var target = app.getEntryById(cardLink.dataset.linkedCard);
        if (target) app.openCard(target);
        return;
      }

      if (event.target.closest("[data-copy-card-prompt]")) {
        var entry = app.getEntryById(app.state.activeTermId);
        app.copyToClipboard(promptText(entry.fields["AI 프롬프트 미리보기"]), function (ok) {
          app.showToast(ok ? "프롬프트를 복사했습니다" : "복사가 막혔습니다. 텍스트를 선택해 복사해 주세요.", ok ? "success" : "info");
        });
        return;
      }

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
