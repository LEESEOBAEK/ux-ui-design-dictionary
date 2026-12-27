/* 03-filters-and-palette.js — Cmd/Ctrl+K Command Palette, Stage Highlighting & Search/Empty-State Polish */
(function () {
  "use strict";

  if (!window.UXDictApp) return;

  var SEARCH_ICON_SVG =
    '<svg class="cmdk-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="11" cy="11" r="8"></circle>' +
    '<line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
    "</svg>";

  var ACTION_ICONS = {
    reset:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polyline points="1 4 1 10 7 10"></polyline>' +
      '<path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>' +
      "</svg>",
    theme:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="5"></circle>' +
      '<line x1="12" y1="1" x2="12" y2="3"></line>' +
      '<line x1="12" y1="21" x2="12" y2="23"></line>' +
      '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>' +
      '<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>' +
      "</svg>",
    stage:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' +
      "</svg>",
    filter:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>' +
      "</svg>"
  };

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function extractHostname(url) {
    if (!url || typeof url !== "string") return "";
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (_err) {
      var m = url.match(/^https?:\/\/([^/?#]+)/i);
      return m ? m[1].replace(/^www\./, "") : "";
    }
  }

  function highlightElementTextNodes(rootEl, tokens) {
    if (!rootEl || !tokens || !tokens.length) return;
    var filtered = tokens.filter(function (t) {
      return t.length >= 2;
    });
    if (!filtered.length) return;

    var pattern = filtered.map(escapeRegExp).join("|");
    var re = new RegExp("(" + pattern + ")", "gi");
    var textNodes = [];

    function collect(node) {
      if (!node) return;
      if (node.nodeType === 3) {
        if (node.nodeValue && re.test(node.nodeValue)) {
          re.lastIndex = 0;
          textNodes.push(node);
        }
        re.lastIndex = 0;
        return;
      }
      if (node.nodeType === 1) {
        var tag = node.tagName ? node.tagName.toLowerCase() : "";
        if (tag === "mark" || tag === "script" || tag === "style") return;
        var children = node.childNodes;
        for (var c = 0; c < children.length; c += 1) {
          collect(children[c]);
        }
      }
    }

    collect(rootEl);

    for (var i = 0; i < textNodes.length; i += 1) {
      var textNode = textNodes[i];
      var raw = textNode.nodeValue || "";
      var parts = raw.split(re);
      if (parts.length <= 1) continue;
      var frag = document.createDocumentFragment();
      for (var p = 0; p < parts.length; p += 1) {
        if (!parts[p]) continue;
        if (p % 2 === 1) {
          var mark = document.createElement("mark");
          mark.className = "search-mark";
          mark.textContent = parts[p];
          frag.appendChild(mark);
        } else {
          frag.appendChild(document.createTextNode(parts[p]));
        }
      }
      if (textNode.parentNode) {
        textNode.parentNode.replaceChild(frag, textNode);
      }
    }
  }

  function isEditableElement(el) {
    if (!el) return false;
    var tag = el.tagName ? el.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return true;
    return Boolean(el.isContentEditable);
  }

  window.UXDictApp.registerModule("filtersAndPalette", function (app) {
    var escapeHtml = function (value) {
      return app.escapeHtml(value);
    };
    var renderInlineMarkdown = function (value) {
      return app.renderInlineMarkdown(value);
    };
    var paletteRoot = document.getElementById("command-palette-root");
    var cmdkTrigger = document.getElementById("cmdk-trigger");
    var searchInput = document.getElementById("inline-search");
    var searchClearBtn = document.getElementById("inline-search-clear");
    var emptyStateEl = document.getElementById("empty-state");
    var emptyResetBtn = document.getElementById("empty-reset-btn");
    var metaResetBtn = document.getElementById("meta-reset-btn");
    var snbNav = document.getElementById("snb-nav");
    var stageBriefEl = document.getElementById("stage-brief");
    var termListEl = document.getElementById("term-list");

    var chapters = (app.data && app.data.chapters) || [];
    var stages = (app.data && app.data.stages) || [];
    var entries = app.data.dictionaries.flatMap(function (dictionary) { return dictionary.entries; });

    var chapterTitleMap = {};
    for (var c = 0; c < chapters.length; c += 1) {
      chapterTitleMap[chapters[c].id] = chapters[c].title;
    }

    var stageMap = {};
    for (var s = 0; s < stages.length; s += 1) {
      stageMap[stages[s].id] = stages[s];
    }

    /* Precompute searchable fields per entry for fast palette & inline search */
    var entryIndex = entries.map(function (entry) {
      var hosts = (entry.sources || [])
        .map(extractHostname)
        .filter(Boolean);
      var chapter = app.getDictionary(entry.dictionary).chapters.find(function (item) { return item.id === entry.chapter; });
      var chTitle = chapter ? chapter.title : "";
      var stageLabels = (entry.stages || []).map(function (id) {
        return id + "단계";
      });
      return {
        entry: entry,
        chapterTitle: chTitle,
        primaryHost: hosts[0] || "",
        hosts: hosts,
        termLower: (entry.term || "").toLowerCase(),
        descLower: (entry.description || "").toLowerCase(),
        chapterLower: (entry.chapter + "장 " + chTitle).toLowerCase(),
        statusLower: (entry.status || "").toLowerCase(),
        sourcesLower: (
          (entry.sources || []).join(" ") +
          " " +
          hosts.join(" ") +
          " " +
          (entry.source_orgs || []).join(" ")
        ).toLowerCase(),
        notesLower: (entry.notes || "").toLowerCase(),
        stagesLower: stageLabels.join(" ").toLowerCase()
      };
    });
    var indexedById = new Map(entryIndex.map(function (record) { return [record.entry.id, record]; }));
    var situationsEl = document.getElementById("situation-results");
    var resultsCountEl = document.getElementById("results-count");

    /* A stuck reader does not know which dictionary to open, so the best matches lead whichever tab is open. */
    var BEST_MATCH_COUNT = 3;
    function matchSituations(query, candidates = entries) {
      var matches = window.rankDictionarySituations(query, candidates, app.state.dictionaryId);
      matches.bestIds = matches.results.slice().sort(function (a, b) {
        return b.score - a.score || a.entry.id.localeCompare(b.entry.id);
      }).slice(0, BEST_MATCH_COUNT).map(function (match) { return match.entry.id; });
      return matches;
    }

    function exactTitle(entry, query) {
      var term = entry.term.toLowerCase().replace(/`/g, "");
      return term === query || term.split(/[(),/]/).some(function (name) { return name.trim() === query; });
    }

    /* Order: typed card name, best matches, then the open dictionary. */
    function compareCardMatches(first, second, query, bestIds) {
      function bestRank(entry) {
        var index = bestIds.indexOf(entry.id);
        return index < 0 ? bestIds.length : index;
      }
      var active = app.state.dictionaryId;
      return Number(exactTitle(second, query)) - Number(exactTitle(first, query)) ||
        bestRank(first) - bestRank(second) ||
        Number(second.dictionary === active) - Number(first.dictionary === active);
    }

    function renderMatch(match) {
      if ((match.kind === "별칭" || match.kind === "표제어") && !match.overlap.length) {
        return "<mark>" + escapeHtml(match.text) + "</mark>";
      }

      var characters = Array.from(match.text.normalize("NFC"));
      var letters = [];
      characters.forEach(function (character, index) {
        if (/[\p{L}\p{N}]/u.test(character)) letters.push(index);
      });
      var matched = new Set();
      for (var i = 1; i < letters.length; i += 1) {
        var start = letters[i - 1];
        var end = letters[i];
        var pair = (characters[start] + characters[end]).toLowerCase();
        if (match.overlap.includes(pair)) {
          for (var j = start; j <= end; j += 1) matched.add(j);
        }
      }
      var html = "";
      characters.forEach(function (character, index) {
        if (matched.has(index) && !matched.has(index - 1)) html += "<mark>";
        html += escapeHtml(character);
        if (matched.has(index) && !matched.has(index + 1)) html += "</mark>";
      });
      return html;
    }

    function renderNeighbors(neighbors) {
      if (!neighbors.length) return "";
      return '<p class="situation-neighbors">이웃 말 · ' +
        neighbors.map(function (item) { return escapeHtml(item.term); }).join(" · ") + "</p>";
    }

    function renderSituationResults() {
      var query = app.state.searchQuery.trim().toLowerCase();
      var activeId = app.state.dictionaryId;
      var eligibleIds = new Set(app.getFilteredEntries("").map(function (entry) { return entry.id; }));
      var candidates = entries.filter(function (entry) {
        return entry.dictionary !== activeId || eligibleIds.has(entry.id);
      });
      var matches = matchSituations(query, candidates);
      var otherMatches = app.getOtherDictionaryMatches(query);
      var useCombinedList = matches.results.length > 0 || otherMatches.length > 0 ||
        app.getFilteredEntries().some(function (entry) { return exactTitle(entry, query); });
      situationsEl.hidden = !useCombinedList;
      if (!useCombinedList) {
        situationsEl.innerHTML = "";
        return 0;
      }

      var matchedIds = new Set(matches.results.map(function (match) { return match.entry.id; }));
      var current = app.getFilteredEntries().filter(function (entry) { return !matchedIds.has(entry.id); });
      var other = otherMatches.filter(function (entry) { return !matchedIds.has(entry.id); });
      var results = matches.results.concat(current.concat(other).map(function (entry) { return { entry: entry }; }));
      results.sort(function (a, b) { return compareCardMatches(a.entry, b.entry, query, matches.bestIds); });
      if (termListEl) termListEl.hidden = true;
      if (resultsCountEl) resultsCountEl.textContent = "검색 결과 " + results.length + "개";
      situationsEl.innerHTML = results.map(function (match) {
        var dictionary = app.getDictionary(match.entry.dictionary);
        var description = match.kind ? renderMatch(match) : renderInlineMarkdown(match.entry.description);
        return '<button type="button" class="situation-result" data-situation-card="' + escapeHtml(match.entry.id) + '">' +
          "<strong>" + escapeHtml(match.entry.term) + '</strong><span class="card-detail-tag">' +
          escapeHtml(dictionary.name) + '</span><span class="situation-match">' + description + "</span></button>";
      }).join("") + renderNeighbors(matches.neighbors);
      return results.length;
    }

    situationsEl.addEventListener("click", function (event) {
      var button = event.target.closest("[data-situation-card]");
      if (button) app.openCard(app.getEntryById(button.dataset.situationCard));
    });

    /* ======================================================================
       1. Command Palette (Cmd/Ctrl+K) inside #command-palette-root
       ====================================================================== */
    var isOpen = false;
    var paletteQuery = "";
    var activeIndex = 0;
    var currentItems = [];
    var lastFocusedEl = null;

    var backdropEl = null;
    var dialogEl = null;
    var cmdkInputEl = null;
    var cmdkClearEl = null;
    var cmdkCloseEl = null;
    var cmdkListboxEl = null;
    var cmdkFooterCountEl = null;
    var cmdkLiveStatusEl = null;

    function buildQuickActions() {
      var effectiveTheme = app.getEffectiveTheme(app.state.theme);
      var correctedCount =
        (app.data && app.data.meta && app.data.meta.audit_stats && app.data.meta.audit_stats.Corrected) || 0;
      var actions = [
        {
          kind: "action",
          id: "action-reset-filters",
          title: "모든 필터 초기화",
          desc: "선택된 장·개발 단계·검수 상태·검색어를 모두 초기화합니다.",
          keywords: "reset clear 초기화 필터 리셋 전체",
          icon: ACTION_ICONS.reset,
          kbd: "Reset",
          run: function () {
            app.resetFilters();
            if (searchInput) {
              window.requestAnimationFrame(function () {
                searchInput.focus();
              });
            }
          }
        },
        {
          kind: "action",
          id: "action-toggle-theme",
          title: effectiveTheme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환",
          desc: "현재 화면 테마를 즉시 전환하고 브라우저에 저장합니다.",
          keywords: "theme dark light 테마 다크 라이트 모드",
          icon: ACTION_ICONS.theme,
          kbd: "Theme",
          run: function () {
            app.setState({ theme: effectiveTheme === "dark" ? "light" : "dark" });
          }
        },
        {
          kind: "action",
          id: "action-filter-corrected",
          title: "교정된 용어(Corrected)만 보기",
          desc: "1차 출처 검수에서 보정된 " + correctedCount + "개 용어로 즉시 필터링합니다.",
          keywords: "corrected 교정 보정 검수 필터",
          icon: ACTION_ICONS.filter,
          kbd: "Filter",
          run: function () {
            if (app.state.dictionaryId !== "ux") app.selectDictionary("ux");
            app.setState({ selectedStatus: "Corrected" });
          }
        },
        {
          kind: "action",
          id: "action-filter-labs",
          title: app.state.onlyLabs ? "전체 용어 보기 (랩 필터 해제)" : "인터랙티브 랩(Live Lab)만 보기",
          desc: "직접 슬라이더·토글로 조작할 수 있는 인터랙티브 랩 지원 용어만 필터링합니다.",
          keywords: "lab live interactive 랩 시뮬레이터 체험 필터",
          icon: ACTION_ICONS.stage,
          kbd: "Lab",
          run: function () {
            if (app.state.dictionaryId !== "ux") app.selectDictionary("ux");
            app.setState({ onlyLabs: !app.state.onlyLabs });
          }
        },
        {
          kind: "action",
          id: "action-toggle-view",
          title: app.state.viewMode === "card" ? "표(Table) 뷰로 전환" : "카드(Card) 뷰로 전환",
          desc: "목록 보기 방식을 카드 뷰와 표 뷰 사이에서 전환합니다.",
          keywords: "view card table 카드 표 보기 뷰",
          icon: ACTION_ICONS.filter,
          kbd: "View",
          run: function () {
            app.setState({ viewMode: app.state.viewMode === "card" ? "table" : "card" });
          }
        }
      ];

      for (var i = 0; i < stages.length; i += 1) {
        (function (st) {
          var chList = (st.chapters || [])
            .map(function (chId) {
              return chId + "장";
            })
            .join(", ");
          actions.push({
            kind: "action",
            id: "action-stage-" + st.id,
            title: st.title + " 필터 적용",
            desc: "참조 장: " + chList + " — " + (st.summary || ""),
            keywords: ("stage " + st.id + "단계 " + st.title + " " + chList).toLowerCase(),
            icon: ACTION_ICONS.stage,
            kbd: st.id + "단계",
            run: function () {
              if (app.state.dictionaryId !== "ux") app.selectDictionary("ux");
              app.setState({ selectedStage: st.id });
            }
          });
        })(stages[i]);
      }

      return actions;
    }

    function scoreEntry(item, rawQuery, tokens) {
      var full =
        item.termLower +
        " " +
        item.descLower +
        " " +
        item.chapterLower +
        " " +
        item.statusLower +
        " " +
        item.sourcesLower +
        " " +
        item.notesLower +
        " " +
        item.stagesLower;

      for (var t = 0; t < tokens.length; t += 1) {
        if (full.indexOf(tokens[t]) === -1) return 0;
      }

      var score = 10;
      if (item.termLower === rawQuery) score += 200;
      else if (item.termLower.indexOf(rawQuery) === 0) score += 120;
      else if (item.termLower.indexOf(rawQuery) !== -1) score += 80;

      for (var k = 0; k < tokens.length; k += 1) {
        var tok = tokens[k];
        if (item.termLower.indexOf(tok) === 0) score += 40;
        else if (item.termLower.indexOf(tok) !== -1) score += 25;
        else if (item.sourcesLower.indexOf(tok) !== -1) score += 18;
        else if (item.chapterLower.indexOf(tok) !== -1) score += 14;
        else if (item.statusLower.indexOf(tok) !== -1) score += 12;
        else if (item.descLower.indexOf(tok) !== -1) score += 8;
      }

      if (app.state.selectedStage !== null && (item.entry.stages || []).indexOf(app.state.selectedStage) !== -1) {
        score += 4;
        var activeStageObj = stageMap[app.state.selectedStage];
        if (
          activeStageObj &&
          Array.isArray(activeStageObj.core_term_ids) &&
          activeStageObj.core_term_ids.indexOf(item.entry.id) !== -1
        ) {
          score += 8;
        }
      }
      return score;
    }

    function computePaletteItems(query) {
      var trimmed = (query || "").trim().toLowerCase();
      var tokens = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
      var quickActions = buildQuickActions();

      var matchedTerms = [];
      var matchedActions = [];
      var situations = matchSituations(trimmed);

      if (!tokens.length) {
        /* Default view: contextual or top 12 entries + core quick actions */
        var contextual = app.getFilteredEntries();
        var baseList = contextual.length > 0 ? contextual : app.getActiveDictionary().entries;
        var limit = Math.min(baseList.length, 12);
        for (var b = 0; b < limit; b += 1) {
          var rec = indexedById.get(baseList[b].id);
          if (rec) {
            matchedTerms.push({ kind: "term", record: rec, score: 1 });
          }
        }
        matchedActions = quickActions;
      } else {
        var situationalIds = new Set();
        situations.results.forEach(function (match) {
          situationalIds.add(match.entry.id);
          matchedTerms.push({ kind: "term", record: indexedById.get(match.entry.id), score: match.score, match: match });
        });
        for (var i = 0; i < entryIndex.length; i += 1) {
          if (situationalIds.has(entryIndex[i].entry.id)) continue;
          var s = scoreEntry(entryIndex[i], trimmed, tokens);
          if (s > 0) {
            matchedTerms.push({ kind: "term", record: entryIndex[i], score: s });
          }
        }
        matchedTerms.sort(function (a, b) {
          var priority = compareCardMatches(a.record.entry, b.record.entry, trimmed, situations.bestIds);
          if (priority) return priority;
          if (Boolean(a.match) !== Boolean(b.match)) return a.match ? -1 : 1;
          if (b.score !== a.score) return b.score - a.score;
          return a.record.entry.term.localeCompare(b.record.entry.term);
        });
        if (matchedTerms.length > 30) {
          matchedTerms = matchedTerms.slice(0, 30);
        }

        for (var a = 0; a < quickActions.length; a += 1) {
          var qa = quickActions[a];
          var hay = (qa.title + " " + qa.desc + " " + qa.keywords).toLowerCase();
          var ok = true;
          for (var t = 0; t < tokens.length; t += 1) {
            if (hay.indexOf(tokens[t]) === -1) {
              ok = false;
              break;
            }
          }
          if (ok) matchedActions.push(qa);
        }
      }

      return {
        tokens: tokens,
        terms: matchedTerms,
        actions: matchedActions,
        neighbors: situations.neighbors,
        flat: matchedTerms.concat(matchedActions)
      };
    }

    function renderPaletteResults() {
      if (!cmdkListboxEl) return;
      var result = computePaletteItems(paletteQuery);
      currentItems = result.flat;
      if (activeIndex >= currentItems.length) {
        activeIndex = 0;
      }

      if (cmdkClearEl) {
        cmdkClearEl.hidden = !paletteQuery;
      }

      if (currentItems.length === 0) {
        cmdkListboxEl.innerHTML =
          '<div class="cmdk-empty">' +
          '<p class="cmdk-empty-title">일치하는 용어나 빠른 작업이 없습니다</p>' +
          '<p class="cmdk-empty-hint">상황을 다르게 적거나 표제어로 검색해 보세요.</p>' +
          "</div>";
        if (cmdkInputEl) cmdkInputEl.removeAttribute("aria-activedescendant");
        if (cmdkFooterCountEl) cmdkFooterCountEl.textContent = "0건";
        if (cmdkLiveStatusEl) cmdkLiveStatusEl.textContent = "검색 결과가 없습니다.";
        return;
      }

      var html = "";
      var optionIdx = 0;

      if (result.terms.length > 0) {
        html +=
          '<div class="cmdk-group-label" role="presentation">' +
          "<span>" + (paletteQuery.trim() ? "용어 검색 결과" : "빠른 용어 이동") + "</span>" +
          '<span class="cmdk-group-count">' + escapeHtml(result.terms.length) + "건</span>" +
          "</div>";

        for (var i = 0; i < result.terms.length; i += 1) {
          var rec = result.terms[i].record;
          var entry = rec.entry;
          var match = result.terms[i].match;
          var isSelected = optionIdx === activeIndex;
          var badgeClass =
            entry.status === "Corrected" ? "status-badge status-badge--corrected" : "status-badge status-badge--verified";
          var optId = "cmdk-opt-" + optionIdx;

          html +=
            '<button type="button" id="' + optId + '" class="cmdk-option" role="option"' +
            ' data-cmdk-index="' + optionIdx + '"' +
            ' aria-selected="' + (isSelected ? "true" : "false") + '" tabindex="-1">' +
            '<div class="cmdk-option-main">' +
            '<div class="cmdk-option-title-row">' +
            '<span class="cmdk-option-title">' + escapeHtml(entry.term) + "</span>" +
            '<span class="meta-tag">' + escapeHtml(app.getDictionary(entry.dictionary).name) + "</span>" +
            (entry.status ? '<span class="' + badgeClass + '">' + escapeHtml(entry.status) + "</span>" : "") +
            "</div>" +
            '<p class="cmdk-option-desc">' + (match ? renderMatch(match) : renderInlineMarkdown(entry.description)) + "</p>" +
            "</div>" +
            '<div class="cmdk-option-meta">' +
            (rec.primaryHost
              ? '<span class="cmdk-option-source" title="' + escapeHtml(rec.primaryHost) + '">' +
                escapeHtml(rec.primaryHost) +
                "</span>"
              : "") +
            "</div>" +
            "</button>";
          optionIdx += 1;
        }
        html += renderNeighbors(result.neighbors);
      }

      if (result.actions.length > 0) {
        html +=
          '<div class="cmdk-group-label" role="presentation">' +
          "<span>빠른 작업</span>" +
          '<span class="cmdk-group-count">' + escapeHtml(result.actions.length) + "개</span>" +
          "</div>";

        for (var a = 0; a < result.actions.length; a += 1) {
          var act = result.actions[a];
          var actSelected = optionIdx === activeIndex;
          var actOptId = "cmdk-opt-" + optionIdx;
          html +=
            '<button type="button" id="' + actOptId + '" class="cmdk-option" role="option"' +
            ' data-cmdk-index="' + optionIdx + '"' +
            ' aria-selected="' + (actSelected ? "true" : "false") + '" tabindex="-1">' +
            '<div class="cmdk-option-main">' +
            '<div class="cmdk-option-action-row">' +
            '<span class="cmdk-action-icon">' + act.icon + "</span>" +
            '<span class="cmdk-option-title">' + renderInlineMarkdown(act.title) + "</span>" +
            "</div>" +
            '<p class="cmdk-option-desc">' + renderInlineMarkdown(act.desc) + "</p>" +
            "</div>" +
            '<div class="cmdk-option-meta">' +
            '<span class="cmdk-option-kbd">' + escapeHtml(act.kbd) + "</span>" +
            "</div>" +
            "</button>";
          optionIdx += 1;
        }
      }

      cmdkListboxEl.innerHTML = html;

      if (result.tokens.length > 0) {
        var markTargets = cmdkListboxEl.querySelectorAll(".cmdk-option-title, .cmdk-option-desc, .cmdk-option-source");
        for (var m = 0; m < markTargets.length; m += 1) {
          highlightElementTextNodes(markTargets[m], result.tokens);
        }
      }

      if (cmdkInputEl) {
        cmdkInputEl.setAttribute("aria-activedescendant", "cmdk-opt-" + activeIndex);
      }
      if (cmdkFooterCountEl) {
        cmdkFooterCountEl.textContent = "용어 " + result.terms.length + " · 작업 " + result.actions.length;
      }
      if (cmdkLiveStatusEl) {
        cmdkLiveStatusEl.textContent = "총 " + currentItems.length + "개 항목이 표시됩니다.";
      }
    }

    function setActiveIndex(nextIdx, shouldScroll) {
      if (!currentItems.length || !cmdkListboxEl) return;
      var len = currentItems.length;
      var normalized = ((nextIdx % len) + len) % len;
      activeIndex = normalized;

      var opts = cmdkListboxEl.querySelectorAll('[role="option"]');
      for (var i = 0; i < opts.length; i += 1) {
        var isSel = i === activeIndex;
        opts[i].setAttribute("aria-selected", isSel ? "true" : "false");
        if (isSel && shouldScroll && typeof opts[i].scrollIntoView === "function") {
          opts[i].scrollIntoView({ block: "nearest" });
        }
      }

      if (cmdkInputEl) {
        cmdkInputEl.setAttribute("aria-activedescendant", "cmdk-opt-" + activeIndex);
      }
    }

    function executeItem(index) {
      var item = currentItems[index];
      if (!item) return;
      if (item.kind === "term") {
        var entryId = item.record.entry.id;
        closePalette(false);
        app.openCard(item.record.entry);
        /* Scroll matching card/row into view if present */
        window.requestAnimationFrame(function () {
          if (!termListEl) return;
          var target = termListEl.querySelector('[data-term-id="' + CSS.escape(entryId) + '"]');
          if (target && typeof target.scrollIntoView === "function") {
            target.scrollIntoView({ block: "nearest" });
          }
        });
        return;
      }
      if (item.kind === "action" && typeof item.run === "function") {
        closePalette(false);
        item.run();
      }
    }

    function openPalette() {
      if (!backdropEl) return;
      if (isOpen) {
        if (cmdkInputEl) cmdkInputEl.focus();
        return;
      }
      lastFocusedEl = document.activeElement;
      isOpen = true;
      paletteQuery = "";
      activeIndex = 0;
      if (cmdkInputEl) cmdkInputEl.value = "";
      backdropEl.hidden = false;
      document.body.classList.add("is-cmdk-open");
      if (cmdkTrigger) cmdkTrigger.setAttribute("aria-expanded", "true");
      renderPaletteResults();
      window.requestAnimationFrame(function () {
        if (cmdkInputEl) cmdkInputEl.focus();
      });
    }

    function closePalette(restoreFocus) {
      if (!isOpen || !backdropEl) return;
      isOpen = false;
      backdropEl.hidden = true;
      document.body.classList.remove("is-cmdk-open");
      if (cmdkTrigger) cmdkTrigger.setAttribute("aria-expanded", "false");
      if (restoreFocus) {
        var target = lastFocusedEl && typeof lastFocusedEl.focus === "function" ? lastFocusedEl : cmdkTrigger;
        if (target && typeof target.focus === "function") {
          target.focus();
        }
      }
      lastFocusedEl = null;
    }

    function mountCommandPalette() {
      if (!paletteRoot) return;
      paletteRoot.innerHTML =
        '<div id="cmdk-backdrop" class="cmdk-backdrop" hidden>' +
        '<div id="cmdk-dialog" class="cmdk-dialog" role="dialog" aria-modal="true" aria-label="용어 빠른 검색">' +
        '<div class="cmdk-header">' +
        SEARCH_ICON_SVG +
        '<label class="sr-only" for="cmdk-input">용어, 한글 설명, 출처 또는 빠른 작업 검색</label>' +
        '<input id="cmdk-input" class="cmdk-input" type="search" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="cmdk-listbox" placeholder="영문 용어, 한글 설명, 출처(WCAG, HIG, MDN) 또는 빠른 작업 검색…" autocomplete="off" spellcheck="false">' +
        '<button id="cmdk-clear" class="cmdk-clear-btn" type="button" aria-label="검색어 지우기" hidden>지우기</button>' +
        '<button id="cmdk-close" class="cmdk-close-btn" type="button" aria-label="Esc 빠른 검색 닫기"><kbd aria-hidden="true">Esc</kbd></button>' +
        "</div>" +
        '<div id="cmdk-listbox" class="cmdk-results" role="listbox" aria-label="검색 결과 및 빠른 작업"></div>' +
        '<div id="cmdk-live-status" class="sr-only" aria-live="polite"></div>' +
        '<div class="cmdk-footer">' +
        '<div class="cmdk-hints" aria-hidden="true">' +
        '<span class="cmdk-hint"><kbd>↑</kbd><kbd>↓</kbd> 이동</span>' +
        '<span class="cmdk-hint"><kbd>Enter</kbd> 열기</span>' +
        '<span class="cmdk-hint"><kbd>Esc</kbd> 닫기</span>' +
        "</div>" +
        '<span id="cmdk-footer-count" class="cmdk-footer-count"></span>' +
        "</div>" +
        "</div>" +
        "</div>";

      backdropEl = document.getElementById("cmdk-backdrop");
      dialogEl = document.getElementById("cmdk-dialog");
      cmdkInputEl = document.getElementById("cmdk-input");
      cmdkClearEl = document.getElementById("cmdk-clear");
      cmdkCloseEl = document.getElementById("cmdk-close");
      cmdkListboxEl = document.getElementById("cmdk-listbox");
      cmdkFooterCountEl = document.getElementById("cmdk-footer-count");
      cmdkLiveStatusEl = document.getElementById("cmdk-live-status");

      if (cmdkTrigger) {
        cmdkTrigger.setAttribute("aria-haspopup", "dialog");
        cmdkTrigger.setAttribute("aria-expanded", "false");
        cmdkTrigger.addEventListener("click", function () {
          openPalette();
        });
      }

      if (backdropEl) {
        backdropEl.addEventListener("click", function (event) {
          if (event.target === backdropEl) {
            closePalette(true);
          }
        });
      }

      if (cmdkCloseEl) {
        cmdkCloseEl.addEventListener("click", function () {
          closePalette(true);
        });
      }

      if (cmdkClearEl) {
        cmdkClearEl.addEventListener("click", function () {
          paletteQuery = "";
          activeIndex = 0;
          if (cmdkInputEl) {
            cmdkInputEl.value = "";
            cmdkInputEl.focus();
          }
          renderPaletteResults();
        });
      }

      if (cmdkInputEl) {
        cmdkInputEl.addEventListener("input", function () {
          paletteQuery = cmdkInputEl.value;
          activeIndex = 0;
          renderPaletteResults();
        });
      }

      if (cmdkListboxEl) {
        cmdkListboxEl.addEventListener("mousemove", function (event) {
          var opt = event.target.closest("[data-cmdk-index]");
          if (!opt) return;
          var idx = parseInt(opt.getAttribute("data-cmdk-index"), 10);
          if (!isNaN(idx) && idx !== activeIndex) {
            setActiveIndex(idx, false);
          }
        });

        cmdkListboxEl.addEventListener("click", function (event) {
          var opt = event.target.closest("[data-cmdk-index]");
          if (!opt) return;
          var idx = parseInt(opt.getAttribute("data-cmdk-index"), 10);
          if (!isNaN(idx)) {
            executeItem(idx);
          }
        });
      }

      if (dialogEl) {
        dialogEl.addEventListener("keydown", function (event) {
          if (!isOpen) return;

          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            closePalette(true);
            return;
          }

          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex(activeIndex + 1, true);
            return;
          }

          if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex(activeIndex - 1, true);
            return;
          }

          if (event.key === "Enter") {
            var activeEl = document.activeElement;
            if (activeEl === cmdkClearEl || activeEl === cmdkCloseEl) {
              return;
            }
            if (currentItems.length > 0) {
              event.preventDefault();
              executeItem(activeIndex);
            }
            return;
          }

          /* Focus Trap: keep Tab / Shift+Tab inside the dialog */
          if (event.key === "Tab") {
            app.trapFocus(dialogEl, event);
          }
        });
      }

      /* Global keyboard shortcuts: Cmd/Ctrl+K and '/' */
      document.addEventListener("keydown", function (event) {
        var keyLower = (event.key || "").toLowerCase();
        if ((event.metaKey || event.ctrlKey) && keyLower === "k") {
          event.preventDefault();
          if (isOpen) {
            closePalette(true);
          } else {
            openPalette();
          }
          return;
        }

        if (isOpen && event.key === "Escape") {
          event.preventDefault();
          closePalette(true);
          return;
        }

        if (!isOpen && event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
          if (!isEditableElement(document.activeElement) && searchInput) {
            event.preventDefault();
            searchInput.focus();
            searchInput.select();
          }
        }
      });

      app.on("command-palette:open", openPalette);
      app.on("command-palette:close", function () {
        closePalette(true);
      });
    }

    /* ======================================================================
       2. Inline Search Keyboard Polish & Reset Focus Restoration
       ====================================================================== */
    if (searchInput) {
      searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          if (searchInput.value) {
            event.preventDefault();
            searchInput.value = "";
            if (searchClearBtn) searchClearBtn.hidden = true;
            app.setState({ searchQuery: "" });
          } else {
            searchInput.blur();
          }
        } else if (event.key === "Enter") {
          app.setState({ searchQuery: searchInput.value });
        }
      });
    }

    function focusSearchAfterReset() {
      if (!searchInput) return;
      window.requestAnimationFrame(function () {
        searchInput.value = "";
        if (searchClearBtn) searchClearBtn.hidden = true;
        searchInput.focus();
      });
    }

    if (emptyResetBtn) {
      emptyResetBtn.addEventListener("click", focusSearchAfterReset);
    }
    if (metaResetBtn) {
      metaResetBtn.addEventListener("click", focusSearchAfterReset);
    }

    /* ======================================================================
       3. Active 6-Stage HUD Highlighting, Search Marks & Empty State Chips
       ====================================================================== */
    function decorateSnbForStage() {
      if (!snbNav) return;
      var activeStageId = app.state.selectedStage;
      var activeStage = activeStageId !== null ? stageMap[activeStageId] : null;
      var mappedSet = {};
      if (activeStage && Array.isArray(activeStage.chapters)) {
        for (var i = 0; i < activeStage.chapters.length; i += 1) {
          mappedSet[String(activeStage.chapters[i])] = true;
        }
      }

      var items = snbNav.querySelectorAll(".snb-item[data-chapter]");
      for (var j = 0; j < items.length; j += 1) {
        var chAttr = items[j].getAttribute("data-chapter");
        if (!activeStage || chAttr === "all") {
          items[j].classList.remove("is-stage-match", "is-stage-dim");
          items[j].removeAttribute("data-stage-match");
          continue;
        }
        var isMatch = Boolean(mappedSet[chAttr]);
        items[j].classList.toggle("is-stage-match", isMatch);
        items[j].classList.toggle("is-stage-dim", !isMatch);
        if (isMatch) {
          items[j].setAttribute("data-stage-match", "true");
        } else {
          items[j].removeAttribute("data-stage-match");
        }
      }
    }

    function decorateStageBrief() {
      if (!stageBriefEl || stageBriefEl.hidden) return;
      var activeStageId = app.state.selectedStage;
      var activeStage = activeStageId !== null ? stageMap[activeStageId] : null;
      if (!activeStage || !Array.isArray(activeStage.chapters)) return;

      var chaptersContainer = stageBriefEl.querySelector(".stage-brief-chapters");
      if (!chaptersContainer) return;

      var chipsHtml = activeStage.chapters
        .map(function (chId) {
          var isSelected = app.state.selectedChapter === chId;
          var title = chapterTitleMap[chId] || "";
          return (
            '<button type="button" class="stage-chapter-chip' +
            (isSelected ? " is-selected" : "") +
            '" data-stage-chapter="' + escapeHtml(chId) + '"' +
            ' aria-pressed="' + (isSelected ? "true" : "false") + '"' +
            ' title="' + escapeHtml(chId + "장. " + title) + '">' +
            escapeHtml(chId + "장") +
            "</button>"
          );
        })
        .join("");

      chaptersContainer.className = "stage-brief-chapters-list";
      chaptersContainer.innerHTML = chipsHtml;
    }

    if (stageBriefEl) {
      stageBriefEl.addEventListener("click", function (event) {
        var chip = event.target.closest("[data-stage-chapter]");
        if (!chip) return;
        var chId = parseInt(chip.getAttribute("data-stage-chapter"), 10);
        if (isNaN(chId)) return;
        app.setState({
          selectedChapter: app.state.selectedChapter === chId ? null : chId
        });
      });
    }

    function decorateResults() {
      if (!termListEl || termListEl.hidden) return;
      var activeStageId = app.state.selectedStage;
      var activeStage = activeStageId !== null ? stageMap[activeStageId] : null;
      var coreTermSet = {};
      if (activeStage && Array.isArray(activeStage.core_term_ids)) {
        for (var c = 0; c < activeStage.core_term_ids.length; c += 1) {
          coreTermSet[activeStage.core_term_ids[c]] = true;
        }
      }
      var query = (app.state.searchQuery || "").trim();
      var tokens = query ? query.toLowerCase().split(/\s+/).filter(Boolean) : [];

      var containers = termListEl.querySelectorAll(".term-card, .term-table tbody tr");
      for (var i = 0; i < containers.length; i += 1) {
        var node = containers[i];
        var termId = node.getAttribute("data-term-id") || "";
        var existingCoreBadge = node.querySelector(".meta-tag--stage-core");
        if (activeStageId !== null) {
          node.setAttribute("data-stage-highlight", "true");
          var isCore = Boolean(termId && coreTermSet[termId]);
          if (isCore) {
            node.setAttribute("data-stage-core", "true");
            if (!existingCoreBadge) {
              var tagsContainer = node.querySelector(".term-tags");
              if (tagsContainer) {
                var coreBadge = document.createElement("span");
                coreBadge.className = "meta-tag meta-tag--stage-core";
                coreBadge.textContent = "단계 핵심";
                tagsContainer.insertBefore(coreBadge, tagsContainer.firstChild);
              }
            }
          } else {
            node.removeAttribute("data-stage-core");
            if (existingCoreBadge) existingCoreBadge.remove();
          }

          var stageTags = node.querySelectorAll(".meta-tag--stage");
          var targetLabel = activeStageId + "단계";
          for (var t = 0; t < stageTags.length; t += 1) {
            stageTags[t].classList.toggle("is-active-stage", stageTags[t].textContent === targetLabel);
          }
        } else {
          node.removeAttribute("data-stage-highlight");
          node.removeAttribute("data-stage-core");
          if (existingCoreBadge) existingCoreBadge.remove();
        }

        if (tokens.length > 0) {
          var titleBtn = node.querySelector(".term-title-btn");
          if (titleBtn) {
            highlightElementTextNodes(titleBtn, tokens);
          }
          var descEl = node.querySelector(".term-card-desc, .term-table-desc");
          if (descEl) {
            highlightElementTextNodes(descEl, tokens);
          }
        }
      }
    }

    function decorateEmptyState() {
      if (!emptyStateEl) return;
      var existing = emptyStateEl.querySelector(".empty-state-filters");
      if (emptyStateEl.hidden) {
        if (existing) existing.remove();
        return;
      }

      var st = app.state;
      var chips = [];
      if (st.selectedChapter !== null) {
        chips.push({
          type: "chapter",
          label: "장: " + st.selectedChapter + "장"
        });
      }
      if (st.selectedStage !== null) {
        chips.push({
          type: "stage",
          label: "단계: " + st.selectedStage + "단계"
        });
      }
      if (st.selectedStatus && st.selectedStatus !== "all") {
        chips.push({
          type: "status",
          label: "상태: " + st.selectedStatus
        });
      }
      if ((st.searchQuery || "").trim()) {
        chips.push({
          type: "search",
          label: '검색어: "' + st.searchQuery.trim() + '"'
        });
      }

      if (!chips.length) {
        if (existing) existing.remove();
        return;
      }

      if (!existing) {
        existing = document.createElement("div");
        existing.className = "empty-state-filters";
        existing.setAttribute("aria-label", "현재 적용된 필터");
        if (emptyResetBtn && emptyResetBtn.parentNode === emptyStateEl) {
          emptyStateEl.insertBefore(existing, emptyResetBtn);
        } else {
          emptyStateEl.appendChild(existing);
        }
      }

      existing.innerHTML = chips
        .map(function (chip) {
          return (
            '<button type="button" class="empty-filter-chip" data-clear-filter="' +
            escapeHtml(chip.type) +
            '" aria-label="' +
            escapeHtml(chip.label + " 필터 해제") +
            '">' +
            "<span>" + escapeHtml(chip.label) + "</span>" +
            '<span class="empty-filter-chip-x" aria-hidden="true">×</span>' +
            "</button>"
          );
        })
        .join("");
    }

    if (emptyStateEl) {
      emptyStateEl.addEventListener("click", function (event) {
        var chip = event.target.closest("[data-clear-filter]");
        if (!chip) return;
        var kind = chip.getAttribute("data-clear-filter");
        if (kind === "chapter") app.setState({ selectedChapter: null });
        else if (kind === "stage") app.setState({ selectedStage: null });
        else if (kind === "status") app.setState({ selectedStatus: "all" });
        else if (kind === "search") {
          app.setState({ searchQuery: "" });
          focusSearchAfterReset();
        }
      });
    }

    function syncDecorations() {
      decorateSnbForStage();
      decorateStageBrief();
      decorateResults();
      if (renderSituationResults() && emptyStateEl) emptyStateEl.hidden = true;
      decorateEmptyState();
    }

    mountCommandPalette();
    app.subscribe(syncDecorations);
    syncDecorations();
  });
})();
