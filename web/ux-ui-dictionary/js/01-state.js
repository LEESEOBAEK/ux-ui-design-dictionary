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

  var VALID_VIEW_MODES = {
    card: true,
    focus: true,
    table: true
  };

  function matchesEntryText(entry, tokens) {
    if (!tokens.length) return true;
    var haystack = [entry.term, entry.description, entry.notes,
      (entry.sources || []).join(" "), (entry.source_orgs || []).join(" ")].join(" ").toLowerCase();
    return tokens.every(function (token) { return haystack.includes(token); });
  }

  var WORKFLOW_GROUPS = {
    dev: {
      ariaLabel: "개발 상황 순서 5단계",
      showBrief: true,
      steps: [
        {
          id: 1,
          num: "01",
          title: "요청·설계",
          chapters: [1, 6],
          summary: "막히는 순간: \"무엇을 만들지, 어디까지가 범위인지 말이 엇갈린다.\" 작업 범위·설계 기준과 AI에게 줄 맥락·제약을 먼저 못박는 단계입니다."
        },
        {
          id: 2,
          num: "02",
          title: "구현·수정",
          chapters: [2, 3],
          summary: "막히는 순간: \"AI가 코드를 고쳤는데 엉뚱한 곳까지 건드리거나 구조가 꼬인다.\" 최소 변경·브랜치·데이터 흐름을 정확히 지시하는 단계입니다."
        },
        {
          id: 3,
          num: "03",
          title: "검증·리뷰",
          chapters: [4],
          summary: "막히는 순간: \"돌아는 가는데 정말 안전한지, 놓친 예외는 없는지 불안하다.\" 테스트·리뷰·경계 조건으로 변경 사항을 확인하는 단계입니다."
        },
        {
          id: 4,
          num: "04",
          title: "배포·복구",
          chapters: [5],
          summary: "막히는 순간: \"배포 뒤에 오류가 늘었거나 장애가 났는데 빨리 되돌려야 한다.\" 단계적 배포·모니터링·롤백으로 안전하게 운영하는 단계입니다."
        },
        {
          id: 5,
          num: "05",
          title: "지시 규칙·뜻이 갈리는 말",
          chapters: [7, 8],
          summary: "막히는 순간: \"같은 단어인데 AI나 개발자가 다른 뜻으로 알아들었다.\" 협업 지시 규칙과 맥락에 따라 뜻이 갈리는 말을 맞추는 단계입니다."
        }
      ]
    },
    research: {
      ariaLabel: "리서치 상황 순서 5단계",
      showBrief: true,
      steps: [
        {
          id: 1,
          num: "01",
          title: "질문·출처",
          chapters: [1, 2],
          summary: "막히는 순간: \"뭘 찾아야 할지, 어디를 봐야 할지 모르겠다.\" 답할 질문과 포함 기준을 세우고 어떤 출처부터 볼지 지도를 그리는 단계입니다."
        },
        {
          id: 2,
          num: "02",
          title: "찾기·거르기",
          chapters: [3, 4],
          summary: "막히는 순간: \"검색해도 엉뚱한 것만 나오거나 너무 많이 쏟아진다.\" 질문을 검색식으로 옮기고 미리 정한 기준으로 선별·기록하는 단계입니다."
        },
        {
          id: 3,
          num: "03",
          title: "검증·정제",
          chapters: [5, 6],
          summary: "막히는 순간: \"이 출처와 인용을 믿어도 되나? 뽑은 표가 제각각이다.\" 원출처와 가짜 인용을 점검하고 추출한 값을 분석 가능한 표로 다듬는 단계입니다."
        },
        {
          id: 4,
          num: "04",
          title: "종합·기록",
          chapters: [7, 8],
          summary: "막히는 순간: \"여러 자료를 어떻게 묶어 결론 내고 근거를 남기지?\" 근거 확실성을 따져 종합하고 인용·검색·출처 기록을 남기는 단계입니다."
        },
        {
          id: 5,
          num: "05",
          title: "다시 보기",
          chapters: [9],
          summary: "막히는 순간: \"시간이 지나 링크가 끊기거나 내용이 바뀌었다.\" 낡은 근거를 확인하고 갱신·정정 기준을 세우는 단계입니다."
        }
      ]
    },
    test: {
      ariaLabel: "테스트 상황 순서 6단계",
      showBrief: true,
      steps: [
        {
          id: 1,
          num: "01",
          title: "지킬 기준",
          chapters: [1],
          summary: "막히는 순간: \"무엇이 맞아야 통과인지 기준이 흐리다.\" 깨지면 안 되는 불변 조건과 기대 결과를 먼저 못박는 단계입니다."
        },
        {
          id: 2,
          num: "02",
          title: "깨질 곳 찾기",
          chapters: [2],
          summary: "막히는 순간: \"다 시험할 수 없는데 어디부터 봐야 하지?\" 사고가 나면 타격이 크고 깨지기 쉬운 곳부터 우선순위를 잡는 단계입니다."
        },
        {
          id: 3,
          num: "03",
          title: "시험 설계",
          chapters: [3],
          summary: "막히는 순간: \"대충 눌러 보는 게 아니라 재현 가능한 시험을 짜고 싶다.\" 입력·조건·기대 결과를 테스트 케이스로 정리하는 단계입니다."
        },
        {
          id: 4,
          num: "04",
          title: "시험하기",
          chapters: [4],
          summary: "막히는 순간: \"무엇을 어떤 환경에서 돌려 봤는지 남지 않는다.\" 실행 과정과 결과를 실행 기록으로 남기는 단계입니다."
        },
        {
          id: 5,
          num: "05",
          title: "판정·보고",
          chapters: [5],
          summary: "막히는 순간: \"통과인지 실패인지 애매해서 결론을 내리기 어렵다.\" 근거가 부족할 때 판정 보류로 남기고 원인을 보고하는 단계입니다."
        },
        {
          id: 6,
          num: "06",
          title: "고친 뒤 다시 확인",
          chapters: [6],
          summary: "막히는 순간: \"버그를 고쳤다는데 정말 해결됐고 다른 곳은 안 깨졌나?\" 수정 사항을 다시 확인하고 회귀를 점검하는 단계입니다."
        }
      ]
    }
  };

  var app = {
    data: null,
    state: {
      selectedChapter: null,
      selectedStage: null,
      selectedWorkflow: null,
      selectedDevWorkflow: null,
      selectedDomain: "all",
      onlyCore: false,
      selectedStatus: "all",
      onlyLabs: false,
      searchQuery: "",
      viewMode: "card",
      activeTermId: null,
      dictionaryId: "ux",
      promptBasket: [],
      promptSpecs: {},
      theme: "system"
    },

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
      return parsed;
    },

    getDictionary: function (id) {
      return this.data.dictionaries.find(function (dictionary) {
        return dictionary.id === id;
      });
    },

    getActiveDictionary: function () {
      return this.getDictionary(this.state.dictionaryId);
    },

    readRoute: function () {
      var params = new URLSearchParams(window.location.hash.slice(1));
      var term = params.get("card");
      var holdsCard = function (dictionary) {
        return dictionary.entries.some(function (entry) { return entry.id === term; });
      };
      // A link that names only the card opens the dictionary holding it; a first visit opens the leftmost one.
      var dictionary = this.getDictionary(params.get("dictionary")) ||
        (term && this.data.dictionaries.find(holdsCard)) ||
        this.getDictionary(safeReadStorage(STORAGE_KEYS.DICTIONARY, null)) ||
        this.data.dictionaries[0];
      return {
        dictionaryId: dictionary.id,
        activeTermId: holdsCard(dictionary) ? term : null
      };
    },

    selectDictionary: function (id, termId) {
      if (!this.getDictionary(id)) return;
      this.setState({
        dictionaryId: id,
        activeTermId: termId || null,
        selectedChapter: null,
        selectedStage: null,
        selectedWorkflow: null,
        selectedDevWorkflow: null,
        selectedDomain: "all",
        onlyCore: false,
        selectedStatus: "all",
        onlyLabs: false,
        searchQuery: ""
      });
    },

    openCard: function (entry) {
      if (!entry) return;
      if (entry.dictionary === this.state.dictionaryId) {
        this.setState({ activeTermId: entry.id });
      } else {
        this.selectDictionary(entry.dictionary, entry.id);
      }
    },

    routeHash: function () {
      var params = new URLSearchParams({ dictionary: this.state.dictionaryId });
      if (this.state.activeTermId) params.set("card", this.state.activeTermId);
      return "#" + params.toString();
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
      if (!patch || typeof patch !== "object") return;
      var nextPatch = Object.assign({}, patch);
      var hasWf = Object.prototype.hasOwnProperty.call(nextPatch, "selectedWorkflow");
      var hasDevWf = Object.prototype.hasOwnProperty.call(nextPatch, "selectedDevWorkflow");
      if (hasWf && !hasDevWf) {
        nextPatch.selectedDevWorkflow = nextPatch.selectedWorkflow;
      } else if (hasDevWf && !hasWf) {
        nextPatch.selectedWorkflow = nextPatch.selectedDevWorkflow;
      }
      var hasChapter = Object.prototype.hasOwnProperty.call(nextPatch, "selectedChapter");
      if (hasChapter && nextPatch.selectedChapter !== null && !hasWf && !hasDevWf) {
        nextPatch.selectedWorkflow = null;
        nextPatch.selectedDevWorkflow = null;
      } else if ((hasWf || hasDevWf) && nextPatch.selectedWorkflow !== null && !hasChapter) {
        nextPatch.selectedChapter = null;
      }
      if (Object.prototype.hasOwnProperty.call(nextPatch, "viewMode")) {
        var mode = nextPatch.viewMode;
        if (!VALID_VIEW_MODES[mode]) {
          nextPatch.viewMode = "card";
        }
      }
      var keys = Object.keys(nextPatch);
      var changed = false;
      for (var i = 0; i < keys.length; i += 1) {
        var k = keys[i];
        if (this.state[k] !== nextPatch[k]) {
          this.state[k] = nextPatch[k];
          changed = true;
        }
      }
      if (!changed) return;

      if ("dictionaryId" in nextPatch || "activeTermId" in nextPatch) {
        safeWriteStorage(STORAGE_KEYS.DICTIONARY, this.state.dictionaryId);
        var hash = this.routeHash();
        if (hash !== window.location.hash) {
          try {
            window.history.pushState(null, "", hash);
          } catch (_err) {
            window.location.hash = hash;
          }
        }
      }

      if (Object.prototype.hasOwnProperty.call(nextPatch, "promptBasket")) {
        safeWriteStorage(STORAGE_KEYS.BASKET, this.state.promptBasket);
      }
      if (Object.prototype.hasOwnProperty.call(nextPatch, "promptSpecs")) {
        safeWriteStorage(STORAGE_KEYS.PROMPT_SPECS, this.state.promptSpecs);
      }
      if (Object.prototype.hasOwnProperty.call(nextPatch, "theme")) {
        safeWriteStorage(STORAGE_KEYS.THEME, this.state.theme);
        this.applyTheme(this.state.theme);
      }

      var snapshot = Object.assign({}, this.state);
      var subs = stateListeners.slice();
      for (var j = 0; j < subs.length; j += 1) {
        subs[j](snapshot, nextPatch);
      }
      this.emit("state:change", { state: snapshot, patch: nextPatch });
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

    getWorkflowGroup: function (dictionaryId) {
      return WORKFLOW_GROUPS[dictionaryId || this.state.dictionaryId] || null;
    },

    getActiveWorkflowStep: function (dictionaryId) {
      var wfId = this.state.selectedWorkflow;
      if (wfId === null) return null;
      var group = this.getWorkflowGroup(dictionaryId);
      if (!group) return null;
      for (var i = 0; i < group.steps.length; i += 1) {
        if (group.steps[i].id === wfId) return group.steps[i];
      }
      return null;
    },

    resetFilters: function () {
      this.setState({
        selectedChapter: null,
        selectedStage: null,
        selectedWorkflow: null,
        selectedDevWorkflow: null,
        selectedDomain: "all",
        onlyCore: false,
        selectedStatus: "all",
        onlyLabs: false,
        searchQuery: ""
      });
    },

    getEntryById: function (termId) {
      for (var dictionary of this.data.dictionaries) {
        var entry = dictionary.entries.find(function (candidate) { return candidate.id === termId; });
        if (entry) return entry;
      }
      return null;
    },

    getOtherDictionaryMatches: function (query) {
      var tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
      if (!tokens.length) return [];
      var active = this.state.dictionaryId;
      return this.data.dictionaries.flatMap(function (dictionary) {
        if (dictionary.id === active) return [];
        return dictionary.entries.filter(function (entry) { return matchesEntryText(entry, tokens); });
      });
    },

    /* What a search looks through: the open dictionary within its filters, plus every other dictionary. */
    getSearchableEntries: function () {
      var active = this.state.dictionaryId;
      var inFilters = new Set(this.getFilteredEntries(""));
      return this.data.dictionaries.flatMap(function (dictionary) { return dictionary.entries; }).filter(function (entry) {
        return entry.dictionary !== active || inFilters.has(entry);
      });
    },

    getFilteredEntries: function (searchQuery = this.state.searchQuery) {
      var entries = this.getActiveDictionary().entries;
      var st = this.state;
      var query = (searchQuery || "").trim().toLowerCase();
      var tokens = query ? query.split(/\s+/).filter(Boolean) : [];

      return entries.filter(function (entry) {
        if (st.selectedChapter !== null && entry.chapter !== st.selectedChapter) {
          return false;
        }
        if (st.selectedStage !== null) {
          var stages = entry.stages || [];
          if (stages.indexOf(st.selectedStage) === -1) {
            return false;
          }
        }
        if (st.selectedWorkflow !== null) {
          var wfStep = app.getActiveWorkflowStep(entry.dictionary);
          if (wfStep && wfStep.chapters.indexOf(entry.chapter) === -1) {
            return false;
          }
        }
        if (st.selectedDomain && st.selectedDomain !== "all" && entry.dictionary === "dev") {
          var domains = (entry.fields && entry.fields["분야"]) || [];
          if (domains.indexOf(st.selectedDomain) === -1) {
            return false;
          }
        }
        if (st.onlyCore && entry.dictionary === "dev") {
          if (!entry.fields || entry.fields["중요도"] !== "핵심") {
            return false;
          }
        }
        if (st.selectedStatus && st.selectedStatus !== "all" && entry.status !== st.selectedStatus) {
          return false;
        }
        if (st.onlyLabs) {
          var hasLab =
            window.UXDictVisuals &&
            typeof window.UXDictVisuals.hasLiveDemo === "function" &&
            window.UXDictVisuals.hasLiveDemo(entry.id);
          if (!hasLab) {
            return false;
          }
        }
        return matchesEntryText(entry, tokens);
      });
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
      Object.assign(this.state, this.readRoute());
      safeWriteStorage(STORAGE_KEYS.DICTIONARY, this.state.dictionaryId);
      if (!window.location.hash) {
        try {
          window.history.replaceState(null, "", this.routeHash());
        } catch (_err) {
          window.location.hash = this.routeHash();
        }
      }
      var self = this;
      window.addEventListener("hashchange", function () {
        var route = self.readRoute();
        if (route.dictionaryId === self.state.dictionaryId) {
          self.setState({ activeTermId: route.activeTermId });
        } else {
          self.selectDictionary(route.dictionaryId, route.activeTermId);
        }
      });
      var names = Object.keys(modules);
      for (var i = 0; i < names.length; i += 1) {
        modules[names[i]](this);
      }
      this.emit("app:ready", { data: this.data, state: this.state });
    }
  };

  window.UXDictApp = app;
})();
