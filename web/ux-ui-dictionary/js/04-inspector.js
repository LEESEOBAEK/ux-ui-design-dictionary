/* 04-inspector.js — The open card: a column beside the list from 720px, a bottom sheet below that */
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
    var escapeHtml = function (value) { return app.escapeHtml(value); };
    var renderInlineMarkdown = function (value) { return app.renderInlineMarkdown(value); };
    var visuals = window.UXDictVisuals;
    var rootEl = document.getElementById("inspector-root");
    if (!rootEl) return;

    var isOpen = false;
    var isExpanded = readStoredExpanded();
    var renderedTermId = null;
    var renderedFilters = null;
    var renderedHits = null;
    var openedCardId = null;
    var openerEl = null;
    var focusHint = null; // "prev", "next" or "list": where the reader was when stepping to another card
    var wasWide = app.isWide();

    rootEl.setAttribute("data-open", "false");
    rootEl.innerHTML =
      '<div class="inspector-scrim" data-inspector-close aria-hidden="true"></div>' +
      '<aside class="inspector-panel" role="dialog" aria-modal="true" aria-labelledby="inspector-term-title" aria-hidden="true" inert tabindex="-1">' +
      '<div class="inspector-drag-handle" aria-hidden="true"><span class="inspector-drag-pill"></span></div>' +
      '<div class="inspector-header" id="inspector-header"></div>' +
      '<div class="inspector-body" id="inspector-body"></div>' +
      '<footer class="inspector-footer" id="inspector-footer"></footer>' +
      "</aside>";

    var panelEl = rootEl.querySelector(".inspector-panel");
    var headerEl = document.getElementById("inspector-header");
    var bodyEl = document.getElementById("inspector-body");
    var footerEl = document.getElementById("inspector-footer");

    /* Beside the list the card is a part of the page; as a sheet it is a dialog over it. */
    function applyMode() {
      if (wasWide) {
        panelEl.setAttribute("role", "region");
        panelEl.removeAttribute("aria-modal");
      } else {
        panelEl.setAttribute("role", "dialog");
        panelEl.setAttribute("aria-modal", "true");
      }
      document.body.classList.toggle("inspector-open", isOpen && !wasWide);
    }

    function syncExpand() {
      rootEl.setAttribute("data-expanded", String(isExpanded));
      document.body.classList.toggle("inspector-expanded", isExpanded);
      var btn = headerEl.querySelector('[data-action="toggle-inspector-expand"]');
      if (!btn) return;
      var title = isExpanded ? "기본 크기로 돌아가기" : "카드를 넓게 보기";
      btn.setAttribute("aria-pressed", String(isExpanded));
      btn.setAttribute("aria-label", title);
      btn.setAttribute("title", title);
      btn.innerHTML = '<span class="inspector-expand-icon" aria-hidden="true">' + (isExpanded ? "⤡" : "⤢") + "</span><span>" +
        (isExpanded ? "기본" : "넓게") + "</span>";
    }

    function getNavContext(termId) {
      function indexIn(list) { return list.findIndex(function (entry) { return entry.id === termId; }); }
      var list = app.getResults().entries;
      if (indexIn(list) < 0) list = app.getDictionary(app.getEntryById(termId).dictionary).entries;
      var index = indexIn(list);
      return { list: list, index: index, prev: list[index - 1] || null, next: list[index + 1] || null };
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
      if (visuals) visuals.unmountActiveDemo();
    }

    function detailSection(label, html) {
      if (!html) return "";
      return '<section class="inspector-section"><h3 class="inspector-section-label">' +
        escapeHtml(label) + "</h3>" + html + "</section>";
    }

    function fold(label, html, attribute) {
      if (!html) return "";
      return '<details class="card-fold"' + (attribute || "") + "><summary>" + escapeHtml(label) + "</summary>" + html + "</details>";
    }

    function paragraph(text) {
      return text ? "<p>" + renderInlineMarkdown(text) + "</p>" : "";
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
      return '<a href="#' + escapeHtml(new URLSearchParams({ dictionary: target.dictionary, card: target.id }).toString()) +
        '" data-linked-card="' + escapeHtml(target.id) + '">' + name + "</a>" +
        '<span class="card-detail-tag">' + escapeHtml(app.getDictionary(target.dictionary).name) + "</span>";
    }

    function renderConfusables(items) {
      if (!items || !items.length) return "";
      return '<ul class="card-detail-list">' + items.map(function (item) {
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

    /* The sentence the search matched comes first, so the reader sees why this card was found. */
    function renderSituations(entry) {
      var match = app.getResults().hits.get(entry);
      var texts = (entry.fields || {})["상황 문장"] || [];
      var found = match && match.kind === "상황 문장" ? match : null;
      var rest = texts.filter(function (text) { return !found || !text.startsWith(found.text); });
      if (!found && !rest.length) return "";
      return '<ul class="card-situations">' + (found ? "<li>" + app.renderMatch(found) + "</li>" : "") +
        rest.map(function (text) { return "<li>" + renderInlineMarkdown(text) + "</li>"; }).join("") + "</ul>";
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

    function renderReview(entry) {
      var notes = (entry.notes || "").trim();
      if (entry.status !== "Corrected") {
        return notes ? '<section class="inspector-audit-note" aria-label="검수 확인 메모">' +
          '<span class="inspector-audit-note-title">원문 검수 메모</span>' +
          '<p class="inspector-audit-note-text">' + renderInlineMarkdown(notes) + "</p></section>" : "";
      }
      function box(kind, tag, text) {
        return text ? '<div class="inspector-diff-box inspector-diff-box--' + kind + '"><span class="inspector-diff-tag">' + tag +
          '</span><p class="inspector-diff-text">' + renderInlineMarkdown(text) + "</p></div>" : "";
      }
      return '<section class="inspector-diff-card" aria-label="검수 보정 비교"><div class="inspector-diff-header">' + DIFF_SVG +
        "<span>검수 보정 비교 (수정 전 vs 수정 후)</span></div>" +
        '<div class="inspector-diff-grid">' + box("before", "수정 전", entry.original_description) +
        box("after", "수정 후", entry.description) + box("notes", "보정 근거 및 변경점", notes) + "</div></section>";
    }

    function renderSources(entry) {
      // Other dictionaries keep their links inside 「실무 기준」.
      var sources = entry.dictionary === "ux" ? (entry.sources || []).filter(isSafeHttpUrl) : [];
      if (!sources.length) return "";
      return '<section class="inspector-section" aria-label="1차 권위 출처"><h3 class="inspector-section-label"><span>1차 권위 출처</span>' +
        '<span class="inspector-section-count">' + sources.length + '</span></h3><ul class="inspector-sources-list">' +
        sources.map(function (raw) {
          var url = raw.trim();
          var shown = parseSourceDisplay(url);
          return '<li><a class="inspector-source-link" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer" title="' + escapeHtml(url) + '">' +
            '<span class="inspector-source-main"><span class="inspector-source-domain">' + escapeHtml(shown.domain) + "</span>" +
            '<span class="inspector-source-url">' + escapeHtml(shown.displayUrl) + "</span></span>" + EXTERNAL_LINK_SVG + "</a></li>";
        }).join("") + "</ul></section>";
    }

    /* Where the card sits in its dictionary. The chips turn the list into that chapter or stage. */
    function renderPlace(entry) {
      var fields = entry.fields || {};
      var dictionary = app.getDictionary(entry.dictionary);
      var chapter = dictionary.chapters.find(function (item) { return item.id === entry.chapter; });
      var stages = app.getDevStages(entry.dictionary).filter(function (stage) { return (entry.stages || []).includes(stage.id); });
      var tags = [fields["이정표"], fields["중요도"]].filter(Boolean).map(function (text) {
        return '<span class="card-detail-tag">' + escapeHtml(text) + "</span>";
      }).join("");
      return '<p class="inspector-badges">' + escapeHtml(dictionary.name) + " › " +
        '<button type="button" class="inspector-chapter-chip" data-inspector-chapter="' + escapeHtml(entry.chapter) + '">' +
        escapeHtml(chapter ? chapter.title : entry.chapter) + "</button>" + tags + "</p>" +
        detailSection("연관 개발 단계", stages.length ? '<div class="inspector-stages">' + stages.map(function (stage) {
          return '<button type="button" class="inspector-stage-chip" data-inspector-stage="' + escapeHtml(stage.id) + '">' +
            renderInlineMarkdown(stage.title) + "</button>";
        }).join("") + "</div>" : renderList(fields["연관 개발 단계"])) +
        detailSection("개발 영역", renderList(fields["분야"])) +
        detailSection("대상", renderList(fields["대상"]));
    }

    function renderCriteria(entry, fields) {
      var notes = (fields["실무 기준"] || "").split(/\n+/).filter(Boolean).map(function (line) {
        return "<p>" + renderReferenceNotes(line) + "</p>";
      }).join("");
      return fold("실무 기준과 출처", detailSection("맥락 예외", paragraph(fields["맥락 예외"])) +
        detailSection("실무 기준", notes) + renderReview(entry) + renderSources(entry));
    }

    function renderGuide(fields, criteria) {
      var steps = fields["확인 순서"] || [];
      var draft = fields["문의 예문"];
      if (!steps.length && !draft) return "";
      var sequence = steps.length ? "<ol>" + steps.map(function (step) {
        return "<li>" + renderInlineMarkdown(step) + "</li>";
      }).join("") + "</ol>" : "";
      var editor = draft ? '<label>복사 전에 고쳐 쓰세요. 자동으로 전송되지 않습니다.' +
        '<textarea rows="5">' + escapeHtml(draft) + '</textarea></label>' +
        '<button type="button" class="secondary-btn" data-copy-inquiry>문의 문장 복사</button>' : "";
      return '<div class="card-guide">' + sequence + criteria +
        fold("문의 예문", editor) + "</div>";
    }

    function renderDescription(entry, fields) {
      var definition = '<p class="inspector-desc">' + renderInlineMarkdown(entry.description) + "</p>";
      if (!fields["쉬운 설명"]) return definition;
      return '<div class="inspector-desc"><p>' + escapeHtml(fields["쉬운 설명"]) + "</p>" +
        (fields["예시"] ? "<p><strong>예시</strong> " + escapeHtml(fields["예시"]) + "</p>" : "") +
        "</div>" + fold("더 자세히", definition);
    }

    function renderEntry(entry) {
      unmountVisualDemo();
      var fields = entry.fields || {};
      var prompt = promptText(fields["AI 프롬프트 미리보기"]);
      var demo = visuals && visuals.getLiveDemo(entry.id);
      var diagram = visuals ? visuals.renderDiagram(entry) : "";

      headerEl.innerHTML =
        '<div class="inspector-header-top">' + app.renderAreaLine(entry) +
        '<div class="inspector-header-controls">' + renderBasketButtonHtml(entry.id) +
        '<button type="button" class="inspector-expand-btn" data-action="toggle-inspector-expand"></button>' +
        '<button type="button" class="inspector-close-btn" data-inspector-close aria-label="카드 닫기" title="닫기 (Esc)">' + CLOSE_SVG + "</button>" +
        "</div></div>" +
        '<div class="inspector-title-row"><h2 id="inspector-term-title" class="inspector-title" tabindex="-1">' + app.renderTermTitle(entry) + "</h2></div>";
      syncExpand();

      var criteria = renderCriteria(entry, fields);
      var guide = renderGuide(fields, criteria);
      bodyEl.innerHTML =
        renderDescription(entry, fields) +
        guide +
        (diagram ? '<section class="inspector-visual-section" data-inspector-visual aria-label="카드 도식">' + diagram + "</section>" : "") +
        fold("직접 만져 보기", demo ? '<div id="inspector-visual-slot" class="inspector-visual-slot"></div>' : "", " data-card-lab") +
        '<div class="inspector-info-col" data-card-detail>' +
        detailSection("이럴 때 찾아요", renderSituations(entry)) +
        detailSection("보이는 모습", paragraph(fields["보이는 모습"])) +
        detailSection("주의", paragraph(fields["주의"])) + "</div>" +
        '<div class="card-folds">' +
        fold("지시 비교", renderInstructions(fields["지시 비교"])) +
        fold("헷갈리는 말", renderConfusables(fields["헷갈리는 말"])) +
        fold("함께 살필 상황", renderRelated(fields["함께 살필 상황"])) +
        fold("다른 이름", (fields["별칭"] || []).length ? "<p>" + escapeHtml(fields["별칭"].join(" · ")) + "</p>" : "") +
        fold("AI 프롬프트 미리보기", prompt ? '<pre class="card-detail-prompt">' + escapeHtml(prompt) +
          '</pre><button type="button" class="secondary-btn" data-copy-card-prompt>복사</button>' : "") +
        (guide ? "" : criteria) +
        fold("사전에서의 자리", renderPlace(entry)) + "</div>";
      bodyEl.scrollTop = 0;

      /* A lab starts only when the reader opens it, and stops when it is folded again. */
      var lab = bodyEl.querySelector("[data-card-lab]");
      if (lab) {
        lab.addEventListener("toggle", function () {
          var slot = lab.querySelector("#inspector-visual-slot");
          if (lab.open) {
            visuals.mountInspectorVisual(slot, entry, app);
          } else {
            unmountVisualDemo();
            slot.innerHTML = "";
          }
        });
      }

      var nav = getNavContext(entry.id);
      function navButton(direction, target) {
        var label = direction === "prev" ? "이전 용어" : "다음 용어";
        var text = '<span class="inspector-nav-text"><span class="inspector-nav-dir">' + label + '</span><span class="inspector-nav-term">' +
          escapeHtml(target ? target.term : "없음") + "</span></span>";
        return '<button type="button" class="inspector-nav-btn inspector-nav-btn--' + direction + '" data-inspector-nav="' + direction + '"' +
          (target ? "" : " disabled") + ">" + (direction === "prev" ? CHEVRON_LEFT_SVG + text : text + CHEVRON_RIGHT_SVG) + "</button>";
      }
      footerEl.innerHTML = navButton("prev", nav.prev) +
        '<span class="inspector-nav-pos" aria-label="목록에서의 순서">' + (nav.index + 1) + " / " + nav.list.length + "</span>" +
        navButton("next", nav.next);
    }

    /* With reduced motion, the global transition rule keeps new buttons hidden for a few frames, and hidden elements refuse focus. */
    function focusWhenVisible(target, framesLeft = 10) {
      target.focus();
      if (document.activeElement === target || !framesLeft || typeof window.requestAnimationFrame !== "function") return;
      window.requestAnimationFrame(function () {
        if (isOpen && document.contains(target)) focusWhenVisible(target, framesLeft - 1);
      });
    }

    function focusTitle() {
      focusWhenVisible(document.getElementById("inspector-term-title"));
    }

    /* The page may be scrolled past the start of the card; a new card starts at its top. */
    function showTop() {
      if (panelEl.getBoundingClientRect().top < 0) panelEl.scrollIntoView({ block: "start" });
    }

    function open(entry) {
      // Beside the list the card on screen is the reader's place; a sheet returns to the card it was opened from.
      if (!isOpen || wasWide) openedCardId = entry.id;
      if (!isOpen) {
        openerEl = document.activeElement !== document.body ? document.activeElement : null;
      }
      isOpen = true;
      renderEntry(entry);
      renderedTermId = entry.id;
      rootEl.setAttribute("data-open", "true");
      panelEl.setAttribute("aria-hidden", "false");
      panelEl.inert = false;
      applyMode();
    }

    function close(restoreFocus) {
      unmountVisualDemo();
      if (!isOpen) return;
      isOpen = false;
      var lastCardId = renderedTermId;
      renderedTermId = null;
      rootEl.setAttribute("data-open", "false");
      panelEl.setAttribute("aria-hidden", "true");
      panelEl.inert = true;
      applyMode();
      if (!restoreFocus) return;
      var opener = openerEl && document.contains(openerEl) ? openerEl : null; // a tap does not always focus the card it opens
      var target = app.findListCard(openedCardId) || opener || app.findListCard(lastCardId) || document.getElementById("inline-search");
      openerEl = null;
      if (!target) return;
      target.focus();
      // Stepping back in the history, the browser then restores an older scroll position, which may be from another width.
      if (typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(function () { target.scrollIntoView({ block: "nearest", behavior: "instant" }); });
      }
    }

    /* Moves focus only when the reader chose a card, never while they type or change a condition. */
    function placeFocus(hint) {
      if (hint === "list") {
        var button = app.findListCard(renderedTermId);
        if (button) button.focus();
      } else if (hint) {
        var nav = footerEl.querySelector(".inspector-nav-btn--" + hint);
        if (nav && !nav.disabled) nav.focus();
        else if (wasWide) focusTitle();
        else headerEl.querySelector("[data-inspector-close]").focus();
      } else if (!wasWide) {
        focusWhenVisible(headerEl.querySelector("[data-inspector-close]"));
      } else if (!document.activeElement || !document.activeElement.closest("#result-list")) {
        focusTitle();
      }
    }

    function sync(patch) {
      var id = app.getShownId();
      var entry = id && app.getEntryById(id);
      var results = app.getResults();
      var chosen = Boolean(patch && patch.activeTermId);
      var hint = focusHint;
      focusHint = null;
      if (!entry) {
        // A narrower window also ends here; it takes focus only from the card that just went away.
        close(!wasWide && (Boolean(patch) || panelEl.contains(document.activeElement)));
        return;
      }
      if (id === renderedTermId && renderedFilters === results.filters && renderedHits === results.hits) {
        syncBasketButtonOnly(id);
        return;
      }
      var hadFocus = panelEl.contains(document.activeElement);
      renderedFilters = results.filters;
      renderedHits = results.hits;
      open(entry);
      if (chosen) {
        placeFocus(hint);
        if (wasWide) showTop();
      } else if (hadFocus && wasWide) {
        placeFocus("list"); // Back returned to the list; the control that had focus is gone
      }
    }

    function step(direction, hint) {
      var target = getNavContext(renderedTermId)[direction];
      if (!target) return false;
      focusHint = hint;
      app.openCard(target);
      return true;
    }

    /* Adds the card's chapter or stage to the conditions already chosen. */
    function narrowTo(dictionaryId, key, value) {
      var filters = app.state.filters;
      if (filters.dictionary !== dictionaryId) filters = window.createDictionaryBrowse.withFilter(filters, "dictionary", dictionaryId);
      app.setFilters(window.createDictionaryBrowse.withFilter(filters, key, value));
    }

    rootEl.addEventListener("click", function (event) {
      var button = event.target.closest("a, button, [data-inspector-close]");
      if (!button) return;
      var entry = app.getEntryById(renderedTermId);

      if (button.dataset.linkedCard) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        app.openCard(app.getEntryById(button.dataset.linkedCard));
      } else if (button.dataset.copyInquiry !== undefined) {
        var draft = bodyEl.querySelector(".card-guide textarea");
        app.copyToClipboard(draft.value, function (ok) {
          if (!ok) draft.select();
          app.showToast(ok ? "문의 문장을 복사했습니다" : "선택된 문장을 직접 복사해 주세요.", ok ? "success" : "info");
        });
      } else if (button.dataset.copyCardPrompt !== undefined) {
        app.copyToClipboard(promptText(entry.fields["AI 프롬프트 미리보기"]), function (ok) {
          app.showToast(ok ? "프롬프트를 복사했습니다" : "복사가 막혔습니다. 텍스트를 선택해 복사해 주세요.", ok ? "success" : "info");
        });
      } else if (button.dataset.inspectorClose !== undefined) {
        app.closeCard();
      } else if (button.dataset.action === "toggle-inspector-expand") {
        isExpanded = !isExpanded;
        writeStoredExpanded(isExpanded);
        syncExpand();
      } else if (button.dataset.action === "toggle-basket") {
        app.toggleBasket(renderedTermId);
      } else if (button.dataset.inspectorStage) {
        narrowTo(entry.dictionary, "devStage", Number(button.dataset.inspectorStage));
      } else if (button.dataset.inspectorChapter) {
        narrowTo(entry.dictionary, "chapter", Number(button.dataset.inspectorChapter));
      } else if (button.dataset.inspectorNav) {
        step(button.dataset.inspectorNav, button.dataset.inspectorNav);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (!isOpen || event.defaultPrevented) return;
      if (document.querySelector("dialog[open], .dm-backdrop:not([hidden])")) return;
      var target = event.target;
      var inPanel = panelEl.contains(target);

      if (event.key === "Escape") {
        if (!wasWide) {
          event.preventDefault();
          event.stopPropagation();
          app.closeCard();
        } else if (inPanel) {
          var button = app.findListCard(renderedTermId);
          if (button) button.focus();
        }
        return;
      }

      if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
        var inList = Boolean(target.closest && target.closest("#result-list"));
        if (wasWide && !inPanel && !inList) return;
        if (/^(INPUT|TEXTAREA|SELECT)$/i.test(target.tagName) || target.isContentEditable || target.getAttribute("role") === "slider") return;
        var direction = event.key === "ArrowLeft" ? "prev" : "next";
        if (step(direction, inList ? "list" : direction)) event.preventDefault();
        return;
      }

      if (event.key === "Tab" && !wasWide) app.trapFocus(panelEl, event);
    });

    /* Turning a phone or resizing the window keeps the same card and only changes how it is shown. */
    if (typeof window.matchMedia === "function") {
      window.matchMedia("(min-width: 720px)").addEventListener("change", function () {
        wasWide = app.isWide();
        sync(null);
        applyMode();
        app.emit("layout:change");
      });
    }
    app.on("detail:focus", focusTitle);
    app.subscribe(function (_state, patch) { sync(patch); });

    applyMode();
    syncExpand();
    sync(wasWide ? null : { activeTermId: app.state.activeTermId });
  });
})();
