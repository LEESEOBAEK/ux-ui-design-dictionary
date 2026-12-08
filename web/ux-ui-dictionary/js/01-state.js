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

  var app = {
    data: null,
    state: {
      selectedChapter: null,
      selectedStage: null,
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
        if (!el.hidden && (el.offsetParent !== null || el === document.activeElement)) {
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
      var ux = parsed.dictionaries[0];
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
      var id = params.get("dictionary") || safeReadStorage(STORAGE_KEYS.DICTIONARY, "ux");
      var dictionary = this.getDictionary(id) || this.getDictionary("ux");
      var term = params.get("card");
      return {
        dictionaryId: dictionary.id,
        activeTermId: dictionary.entries.some(function (entry) { return entry.id === term; }) ? term : null
      };
    },

    selectDictionary: function (id, termId) {
      if (!this.getDictionary(id)) return;
      this.setState({
        dictionaryId: id,
        activeTermId: termId || null,
        selectedChapter: null,
        selectedStage: null,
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
      if (theme === "light" || theme === "dark") {
        root.setAttribute("data-theme", theme);
      } else {
        root.removeAttribute("data-theme");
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
      var nextPatch = patch;
      if (Object.prototype.hasOwnProperty.call(patch, "selectedChapter") && patch.selectedChapter !== null && !Object.prototype.hasOwnProperty.call(patch, "selectedDevWorkflow")) {
        nextPatch = Object.assign({}, nextPatch, { selectedDevWorkflow: null });
      }
      if (Object.prototype.hasOwnProperty.call(patch, "viewMode")) {
        var mode = patch.viewMode;
        if (!VALID_VIEW_MODES[mode]) {
          nextPatch = Object.assign({}, patch, { viewMode: "card" });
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

    resetFilters: function () {
      this.setState({
        selectedChapter: null,
        selectedStage: null,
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
        if (st.selectedDevWorkflow !== null && entry.dictionary === "dev") {
          var wfMap = { 1: [1, 6], 2: [2, 3], 3: [4], 4: [5], 5: [7, 8] };
          var wfChaps = wfMap[st.selectedDevWorkflow] || [];
          if (wfChaps.indexOf(entry.chapter) === -1) {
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
