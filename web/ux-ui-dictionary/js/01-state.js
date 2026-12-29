/* 01-state.js — Shared UXDictApp reactive store and plugin registry */
(function () {
  "use strict";

  var STORAGE_KEYS = {
    BASKET: "uxdict.promptBasket.v1",
    PROMPT_SPECS: "uxdict.promptSpecs.v1",
    THEME: "uxdict.theme.v1",
    DICTIONARY: "uxdict.dictionary.v1"
  };

  function safeReadStorage(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (_err) {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      /* Ignore storage quota or file:// privacy restrictions */
    }
  }

  var stateListeners = [];
  var eventListeners = {};
  var modules = {};

  var FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  /* Short Latin words such as "ia" or "ux" sit inside many others ("media"), so they must start a word. */
  function includesWord(text, word) {
    return /^[a-z0-9]{1,3}$/.test(word) ? new RegExp("(^|[^a-z0-9])" + word).test(text) : text.includes(word);
  }

  function matchesEntryText(entry, tokens) {
    if (!tokens.length) return true;
    var haystack = [entry.term, entry.description, entry.notes,
      (entry.sources || []).join(" "), (entry.source_orgs || []).join(" ")].join(" ").toLowerCase();
    return tokens.every(function (token) { return includesWord(haystack, token); });
  }

  function exactTitle(entry, query) {
    var term = entry.term.toLowerCase().replace(/`/g, "");
    return term === query || term.split(/[(),/]/).some(function (name) { return name.trim() === query; });
  }

  /* Order: the typed name, the best three situations, other names holding the words, weaker situations, then any text. */
  function searchCards(query, entries) {
    var tokens = query.split(/\s+/);
    var ranked = window.rankDictionarySituations(query, entries, "");
    var best = window.rankDictionarySituations.topMatches(ranked.results).map(function (match) { return match.entry; });
    var named = entries.filter(function (entry) { return includesWord(entry.term.toLowerCase(), query); });
    var pool = new Set(entries.filter(function (entry) { return exactTitle(entry, query); })
      .concat(best, named, ranked.results.map(function (match) { return match.entry; }),
        entries.filter(function (entry) { return matchesEntryText(entry, tokens); })));
    return {
      pool: Array.from(pool),
      hits: new Map(ranked.results.map(function (match) { return [match.entry, match]; })),
      neighbors: ranked.neighbors
    };
  }

  var conversionMeanings = [
    { area: "marketing", id: "marketing:전환율 (Conversion Rate)", label: "광고 성과 · 구매 전환" },
    { area: "ux-ui", id: "ch08-11-view-transition", label: "화면 이동 · 화면 전환" }
  ];
  var results = null;

  // Each dictionary's own order of situations; UX/UI has its six development stages instead.
  var WORKFLOW_STEPS = {
    dev: [
      {
        id: 1,
        title: "요청·설계",
        chapters: [1, 6],
        summary: "막히는 순간: \"무엇을 만들지, 어디까지가 범위인지 말이 엇갈린다.\" 작업 범위·설계 기준과 AI에게 줄 맥락·제약을 먼저 못박는 단계입니다."
      },
      {
        id: 2,
        title: "구현·수정",
        chapters: [2, 3],
        summary: "막히는 순간: \"AI가 코드를 고쳤는데 엉뚱한 곳까지 건드리거나 구조가 꼬인다.\" 최소 변경·브랜치·데이터 흐름을 정확히 지시하는 단계입니다."
      },
      {
        id: 3,
        title: "검증·리뷰",
        chapters: [4],
        summary: "막히는 순간: \"돌아는 가는데 정말 안전한지, 놓친 예외는 없는지 불안하다.\" 테스트·리뷰·경계 조건으로 변경 사항을 확인하는 단계입니다."
      },
      {
        id: 4,
        title: "배포·복구",
        chapters: [5],
        summary: "막히는 순간: \"배포 뒤에 오류가 늘었거나 장애가 났는데 빨리 되돌려야 한다.\" 단계적 배포·모니터링·롤백으로 안전하게 운영하는 단계입니다."
      },
      {
        id: 5,
        title: "지시 규칙·뜻이 갈리는 말",
        chapters: [7, 8],
        summary: "막히는 순간: \"같은 단어인데 AI나 개발자가 다른 뜻으로 알아들었다.\" 협업 지시 규칙과 맥락에 따라 뜻이 갈리는 말을 맞추는 단계입니다."
      }
    ],
    research: [
      {
        id: 1,
        title: "질문·출처",
        chapters: [1, 2],
        summary: "막히는 순간: \"뭘 찾아야 할지, 어디를 봐야 할지 모르겠다.\" 답할 질문과 포함 기준을 세우고 어떤 출처부터 볼지 지도를 그리는 단계입니다."
      },
      {
        id: 2,
        title: "찾기·거르기",
        chapters: [3, 4],
        summary: "막히는 순간: \"검색해도 엉뚱한 것만 나오거나 너무 많이 쏟아진다.\" 질문을 검색식으로 옮기고 미리 정한 기준으로 선별·기록하는 단계입니다."
      },
      {
        id: 3,
        title: "검증·정제",
        chapters: [5, 6],
        summary: "막히는 순간: \"이 출처와 인용을 믿어도 되나? 뽑은 표가 제각각이다.\" 원출처와 가짜 인용을 점검하고 추출한 값을 분석 가능한 표로 다듬는 단계입니다."
      },
      {
        id: 4,
        title: "종합·기록",
        chapters: [7, 8],
        summary: "막히는 순간: \"여러 자료를 어떻게 묶어 결론 내고 근거를 남기지?\" 근거 확실성을 따져 종합하고 인용·검색·출처 기록을 남기는 단계입니다."
      },
      {
        id: 5,
        title: "다시 보기",
        chapters: [9],
        summary: "막히는 순간: \"시간이 지나 링크가 끊기거나 내용이 바뀌었다.\" 낡은 근거를 확인하고 갱신·정정 기준을 세우는 단계입니다."
      }
    ],
    test: [
      {
        id: 1,
        title: "지킬 기준",
        chapters: [1],
        summary: "막히는 순간: \"무엇이 맞아야 통과인지 기준이 흐리다.\" 깨지면 안 되는 불변 조건과 기대 결과를 먼저 못박는 단계입니다."
      },
      {
        id: 2,
        title: "깨질 곳 찾기",
        chapters: [2],
        summary: "막히는 순간: \"다 시험할 수 없는데 어디부터 봐야 하지?\" 사고가 나면 타격이 크고 깨지기 쉬운 곳부터 우선순위를 잡는 단계입니다."
      },
      {
        id: 3,
        title: "시험 설계",
        chapters: [3],
        summary: "막히는 순간: \"대충 눌러 보는 게 아니라 재현 가능한 시험을 짜고 싶다.\" 입력·조건·기대 결과를 테스트 케이스로 정리하는 단계입니다."
      },
      {
        id: 4,
        title: "시험하기",
        chapters: [4],
        summary: "막히는 순간: \"무엇을 어떤 환경에서 돌려 봤는지 남지 않는다.\" 실행 과정과 결과를 실행 기록으로 남기는 단계입니다."
      },
      {
        id: 5,
        title: "판정·보고",
        chapters: [5],
        summary: "막히는 순간: \"통과인지 실패인지 애매해서 결론을 내리기 어렵다.\" 근거가 부족할 때 판정 보류로 남기고 원인을 보고하는 단계입니다."
      },
      {
        id: 6,
        title: "고친 뒤 다시 확인",
        chapters: [6],
        summary: "막히는 순간: \"버그를 고쳤다는데 정말 해결됐고 다른 곳은 안 깨졌나?\" 수정 사항을 다시 확인하고 회귀를 점검하는 단계입니다."
      }
    ]
  };

  var isClosing = false; // between asking the browser to step back to the list and arriving there

  var app = {
    data: null,
    state: {
      // Conditions set by the reader; a condition that is off has no key. Keys: product, group, area, step, tool,
      // dictionary, chapter, devStage, workflow, domain, status, core, labs.
      filters: {},
      searchQuery: "",
      activeTermId: null,
      promptBasket: [],
      promptSpecs: {},
      theme: "system"
    },

    readStorage: safeReadStorage,
    writeStorage: safeWriteStorage,

    escapeHtml: function (value) {
      return String(value == null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    },

    renderInlineMarkdown: function (value) {
      var escaped = this.escapeHtml(value);
      if (!escaped) return "";
      var codeSpans = [];
      var withPlaceholders = escaped.replace(/`([^`]+)`/g, function (_match, code) {
        var idx = codeSpans.length;
        codeSpans.push('<code class="inline-code">' + code + "</code>");
        return "\u0000CODE" + idx + "\u0000";
      });
      var formatted = withPlaceholders
        .replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*\s](?:[^*]*?[^*\s])?)\*/g, "<em>$1</em>");
      return formatted.replace(/\u0000CODE(\d+)\u0000/g, function (_match, idx) {
        return codeSpans[Number(idx)] || "";
      });
    },

    getEffectiveTheme: function (themePref) {
      var pref = themePref !== undefined ? themePref : this.state.theme;
      if (pref === "dark" || pref === "light") return pref;
      if (
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        return "dark";
      }
      return "light";
    },

    trapFocus: function (container, event) {
      if (!container || !event || event.key !== "Tab") return;
      var nodes = container.querySelectorAll(FOCUSABLE_SELECTOR);
      var focusables = [];
      for (var i = 0; i < nodes.length; i += 1) {
        var el = nodes[i];
        if (!el.hidden && el.tabIndex !== -1 && (el.offsetParent !== null || el === document.activeElement)) {
          focusables.push(el);
        }
      }
      if (focusables.length === 0) {
        event.preventDefault();
        if (typeof container.focus === "function") {
          container.focus();
        }
        return;
      }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      var current = document.activeElement;
      if (!container.contains(current)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (event.shiftKey && (current === first || current === container)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    },

    loadData: function () {
      var el = document.getElementById("ux-dictionary-data");
      if (!el) {
        throw new Error("Missing #ux-dictionary-data payload element");
      }
      var parsed = JSON.parse(el.textContent || "{}");
      var ux = parsed.dictionaries.find(function (d) { return d.id === "ux"; }) || parsed.dictionaries[0];
      this.data = Object.assign({}, parsed, ux);
      this.browse = window.createDictionaryBrowse(parsed, {
        hasLab: function (id) { return Boolean(window.UXDictVisuals && window.UXDictVisuals.hasLiveDemo(id)); },
        workflowChapters: function (dictionaryId, stepId) {
          var step = app.getWorkflowSteps(dictionaryId).find(function (item) { return item.id === stepId; });
          return step ? step.chapters : [];
        }
      });
      results = null;
      return parsed;
    },

    getDictionary: function (id) {
      return this.data.dictionaries.find(function (dictionary) {
        return dictionary.id === id;
      });
    },

    /* The dictionary the reader is in, for practice and guides: the open card's, the filter's, or the last one used. */
    getContextDictionary: function () {
      var card = this.state.activeTermId && this.getEntryById(this.state.activeTermId);
      return (card && this.getDictionary(card.dictionary)) ||
        this.getDictionary(this.state.filters.dictionary) ||
        this.getDictionary(safeReadStorage(STORAGE_KEYS.DICTIONARY, null)) ||
        this.data.dictionaries[0];
    },

    /* An address with a card opens that card alone; one with only a dictionary narrows the list to it. */
    readRoute: function () {
      var params = new URLSearchParams(window.location.hash.slice(1));
      var card = this.getEntryById(params.get("card"));
      var dictionary = this.getDictionary(params.get("dictionary"));
      return {
        dictionaryId: !card && dictionary ? dictionary.id : null,
        activeTermId: card ? card.id : null
      };
    },

    routeHash: function () {
      var card = this.state.activeTermId && this.getEntryById(this.state.activeTermId);
      var dictionary = card ? card.dictionary : this.state.filters.dictionary;
      if (!dictionary) return "";
      var params = new URLSearchParams({ dictionary: dictionary });
      if (card) params.set("card", card.id);
      return "#" + params.toString();
    },

    /* Opening a card adds one step to the browser history, so Back returns to the list. Everything else rewrites the address. */
    writeRoute: function (opensCard) {
      var hash = this.routeHash();
      if (hash === window.location.hash) return;
      try {
        if (opensCard) {
          var depth = ((window.history.state || {}).depth || 0) + 1;
          window.history.pushState({ depth: depth }, "", hash);
        } else {
          window.history.replaceState(null, "", hash || window.location.pathname + window.location.search);
        }
      } catch (_err) {
        window.location.hash = hash;
      }
    },

    syncFromRoute: function () {
      var hash = window.location.hash;
      if (hash && !/[#&](?:card|dictionary)=/.test(hash)) return; // the skip link moves to #main-content
      var route = this.readRoute();
      if (isClosing && route.activeTermId) {
        // The reader arrived by a link to a card, so the first address is a card too. Closing still ends at the list.
        isClosing = false;
        this.setState({ activeTermId: null });
        return;
      }
      isClosing = false;
      var patch = { activeTermId: route.activeTermId };
      if (!route.activeTermId && (this.state.filters.dictionary || null) !== route.dictionaryId) {
        patch.filters = window.createDictionaryBrowse.withFilter(this.state.filters, "dictionary", route.dictionaryId);
      }
      this.applyState(patch);
    },

    /* From 720px the open card stands beside the list; below that it covers the list as a sheet. */
    isWide: function () {
      return typeof window.matchMedia === "function" && window.matchMedia("(min-width: 720px)").matches;
    },

    /* The card on screen. Beside a list, the first result fills the space until a card is chosen. */
    getShownId: function () {
      if (this.state.activeTermId || !this.isWide()) return this.state.activeTermId;
      var first = this.getResults().entries[0];
      return first ? first.id : null;
    },

    openCard: function (entry) {
      if (entry) this.setState({ activeTermId: entry.id });
    },

    /* Steps back over every card opened from the list, so the list address comes back too. */
    closeCard: function () {
      var depth = (window.history.state || {}).depth;
      if (depth) {
        isClosing = true;
        window.history.go(-depth);
      } else this.setState({ activeTermId: null });
    },

    setFilters: function (filters) {
      this.setState({ filters: filters, activeTermId: null });
    },

    setFilter: function (key, value) {
      this.setFilters(window.createDictionaryBrowse.withFilter(this.state.filters, key, value));
    },

    search: function (query) {
      this.setState({ searchQuery: query, activeTermId: null });
    },

    hydratePreferences: function () {
      var validIds = {};
      var entries = this.data.dictionaries.flatMap(function (dictionary) { return dictionary.entries; });
      for (var i = 0; i < entries.length; i += 1) {
        validIds[entries[i].id] = true;
      }

      var savedBasket = safeReadStorage(STORAGE_KEYS.BASKET, []);
      if (Array.isArray(savedBasket)) {
        this.state.promptBasket = savedBasket.filter(function (id) {
          return typeof id === "string" && validIds[id];
        });
      }

      var savedSpecs = safeReadStorage(STORAGE_KEYS.PROMPT_SPECS, {});
      if (savedSpecs && typeof savedSpecs === "object" && !Array.isArray(savedSpecs)) {
        var cleanSpecs = {};
        var specKeys = Object.keys(savedSpecs);
        for (var k = 0; k < specKeys.length; k += 1) {
          var key = specKeys[k];
          if (validIds[key] && typeof savedSpecs[key] === "string" && savedSpecs[key].trim()) {
            cleanSpecs[key] = savedSpecs[key].trim();
          }
        }
        this.state.promptSpecs = cleanSpecs;
      }

      var savedTheme = safeReadStorage(STORAGE_KEYS.THEME, "system");
      if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
        this.state.theme = savedTheme;
      }
      this.applyTheme(this.state.theme);
    },

    applyTheme: function (theme) {
      var root = document.documentElement;
      if (root && root.classList) {
        root.classList.add("theme-switching");
      }
      if (theme === "light" || theme === "dark") {
        root.setAttribute("data-theme", theme);
      } else {
        root.removeAttribute("data-theme");
      }
      /* Force synchronous style flush so all buttons/surfaces switch in one atomic frame */
      if (root && root.classList) {
        void root.offsetHeight;
        root.classList.remove("theme-switching");
      }
    },

    subscribe: function (listener) {
      if (typeof listener !== "function") return function () {};
      stateListeners.push(listener);
      return function () {
        var idx = stateListeners.indexOf(listener);
        if (idx !== -1) stateListeners.splice(idx, 1);
      };
    },

    on: function (eventName, listener) {
      if (typeof listener !== "function") return function () {};
      if (!eventListeners[eventName]) {
        eventListeners[eventName] = [];
      }
      eventListeners[eventName].push(listener);
      return function () {
        var list = eventListeners[eventName] || [];
        var idx = list.indexOf(listener);
        if (idx !== -1) list.splice(idx, 1);
      };
    },

    emit: function (eventName, detail) {
      var list = (eventListeners[eventName] || []).slice();
      for (var i = 0; i < list.length; i += 1) {
        list[i](detail, this.state);
      }
    },

    setState: function (patch) {
      var opensCard = Boolean(patch.activeTermId) && patch.activeTermId !== this.state.activeTermId;
      if (!this.applyState(patch)) return;
      if ("activeTermId" in patch || "filters" in patch) this.writeRoute(opensCard);
    },

    /* Changes the state and tells the listeners, without touching the address. */
    applyState: function (patch) {
      var state = this.state;
      var changed = Object.keys(patch).filter(function (key) { return state[key] !== patch[key]; });
      if (!changed.length) return false;
      Object.assign(state, patch);

      if ("activeTermId" in patch || "filters" in patch) {
        var card = state.activeTermId && this.getEntryById(state.activeTermId);
        var dictionary = card ? card.dictionary : state.filters.dictionary;
        if (dictionary) safeWriteStorage(STORAGE_KEYS.DICTIONARY, dictionary);
      }
      if ("promptBasket" in patch) safeWriteStorage(STORAGE_KEYS.BASKET, state.promptBasket);
      if ("promptSpecs" in patch) safeWriteStorage(STORAGE_KEYS.PROMPT_SPECS, state.promptSpecs);
      if ("theme" in patch) {
        safeWriteStorage(STORAGE_KEYS.THEME, state.theme);
        this.applyTheme(state.theme);
      }

      var snapshot = Object.assign({}, state);
      stateListeners.slice().forEach(function (listener) { listener(snapshot, patch); });
      this.emit("state:change", { state: snapshot, patch: patch });
      return true;
    },

    toggleBasket: function (termId) {
      if (!termId) return false;
      var current = this.state.promptBasket.slice();
      var idx = current.indexOf(termId);
      var added = false;
      var patch = {};
      if (idx === -1) {
        current.push(termId);
        added = true;
      } else {
        current.splice(idx, 1);
        added = false;
        if (this.state.promptSpecs && Object.prototype.hasOwnProperty.call(this.state.promptSpecs, termId)) {
          var nextSpecs = Object.assign({}, this.state.promptSpecs);
          delete nextSpecs[termId];
          patch.promptSpecs = nextSpecs;
        }
      }
      patch.promptBasket = current;
      this.setState(patch);
      this.emit("basket:toggle", { termId: termId, added: added, count: current.length });
      return added;
    },

    setPromptSpec: function (termId, specText) {
      var clean = String(specText == null ? "" : specText).trim();
      if (!termId || !clean) return false;
      var nextSpecs = Object.assign({}, this.state.promptSpecs || {});
      nextSpecs[termId] = clean;
      var nextBasket = (this.state.promptBasket || []).slice();
      var addedToBasket = false;
      if (nextBasket.indexOf(termId) === -1) {
        nextBasket.push(termId);
        addedToBasket = true;
      }
      this.setState({ promptSpecs: nextSpecs, promptBasket: nextBasket });
      this.emit("prompt:spec", { termId: termId, spec: clean, addedToBasket: addedToBasket });
      return true;
    },

    clearPromptSpec: function (termId) {
      if (!termId || !this.state.promptSpecs) return;
      if (!Object.prototype.hasOwnProperty.call(this.state.promptSpecs, termId)) return;
      var nextSpecs = Object.assign({}, this.state.promptSpecs);
      delete nextSpecs[termId];
      this.setState({ promptSpecs: nextSpecs });
    },

    clearBasket: function () {
      this.setState({ promptBasket: [], promptSpecs: {} });
      this.emit("basket:clear", {});
    },

    getWorkflowSteps: function (dictionaryId) {
      return WORKFLOW_STEPS[dictionaryId] || [];
    },

    getDevStages: function (dictionaryId) {
      var dictionary = this.getDictionary(dictionaryId);
      return (dictionary && dictionary.stages) || [];
    },

    getFilterLabel: function (key, value) {
      var axes = this.browse.axes;
      function nameIn(list) {
        var item = list.find(function (candidate) { return candidate.id === value; });
        return item ? item.name || item.title : String(value);
      }
      if (key === "product") return nameIn(axes.products);
      if (key === "group") return nameIn(axes.groups);
      if (key === "area") return nameIn(axes.areas);
      if (key === "tool") return nameIn(axes.tools);
      if (key === "step") return axes.steps.findIndex(function (step) { return step.id === value; }) + 1 + "단계 " + nameIn(axes.steps);
      if (key === "dictionary") return this.getDictionary(value).name;
      if (key === "chapter") return nameIn(this.getDictionary(this.state.filters.dictionary).chapters);
      if (key === "devStage") return nameIn(this.getDevStages(this.state.filters.dictionary));
      if (key === "workflow") return nameIn(this.getWorkflowSteps(this.state.filters.dictionary));
      if (key === "domain") return "개발 영역 " + value;
      if (key === "status") return value === "Corrected" ? "설명을 고친 카드" : "원문과 맞는 카드";
      return key === "core" ? "핵심만" : "만져 보는 카드";
    },

    getEntryById: function (termId) {
      if (!termId) return null;
      for (var dictionary of this.data.dictionaries) {
        var entry = dictionary.entries.find(function (candidate) { return candidate.id === termId; });
        if (entry) return entry;
      }
      return null;
    },

    /* What the list shows now: { entries, topics, pool, hits, neighbors }. `topics` is null for a plain list. `pool` ignores the conditions, so the page can say
       what taking one off would bring back. `hits` holds the matched sentence of each card a situation search found. */
    getResults: function () {
      var filters = this.state.filters;
      var query = this.state.searchQuery.trim().toLowerCase();
      if (!results || results.query !== query) {
        results = Object.assign({ query: query }, query ? searchCards(query, this.browse.allEntries)
          : { pool: this.browse.allEntries, hits: new Map(), neighbors: [] });
      }
      if (results.filters !== filters) {
        results.filters = filters;
        results.entries = this.browse.select(results.pool, filters, Boolean(query));
        results.meanings = query === "전환" ? conversionMeanings.filter(function (meaning) {
          return results.entries.some(function (entry) { return entry.id === meaning.id; });
        }) : [];
        var preferred = results.meanings.find(function (meaning) { return meaning.area === filters.area; });
        if (preferred) {
          var index = results.entries.findIndex(function (entry) { return entry.id === preferred.id; });
          results.entries.unshift(results.entries.splice(index, 1)[0]);
        }
        results.topics = this.browse.topics(results.entries, filters, Boolean(query));
        // Previous and next follow the list, so the cards run in topic order too.
        if (results.topics) results.entries = results.topics.flatMap(function (topic) { return topic.entries; });
      }
      return results;
    },

    registerModule: function (name, initFn) {
      if (name && typeof initFn === "function") {
        modules[name] = initFn;
      }
    },

    hasModule: function (name) {
      return Object.prototype.hasOwnProperty.call(modules, name);
    },

    getModules: function () {
      return modules;
    },

    init: function () {
      this.loadData();
      this.hydratePreferences();
      var route = this.readRoute();
      this.state.activeTermId = route.activeTermId;
      if (route.dictionaryId) this.state.filters = { dictionary: route.dictionaryId };
      window.addEventListener("popstate", function () { app.syncFromRoute(); });
      var names = Object.keys(modules);
      for (var i = 0; i < names.length; i += 1) {
        modules[names[i]](this);
      }
      this.emit("app:ready", { data: this.data, state: this.state });
    }
  };

  window.UXDictApp = app;
})();
