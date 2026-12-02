/* 01-state.js — Shared UXDictApp reactive store and plugin registry */
(function () {
  "use strict";

  var STORAGE_KEYS = {
    BASKET: "uxdict.promptBasket.v1",
    PROMPT_SPECS: "uxdict.promptSpecs.v1",
    THEME: "uxdict.theme.v1"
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

  var app = {
    data: null,
    state: {
      selectedChapter: null,
      selectedStage: null,
      selectedStatus: "all",
      onlyLabs: false,
      searchQuery: "",
      viewMode: "card",
      activeTermId: null,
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
      this.data = parsed;
      return parsed;
    },

    hydratePreferences: function () {
      var validIds = {};
      var entries = (this.data && this.data.entries) || [];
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
        selectedStatus: "all",
        onlyLabs: false,
        searchQuery: ""
      });
    },

    getEntryById: function (termId) {
      var entries = (this.data && this.data.entries) || [];
      for (var i = 0; i < entries.length; i += 1) {
        if (entries[i].id === termId) return entries[i];
      }
      return null;
    },

    getFilteredEntries: function () {
      var entries = (this.data && this.data.entries) || [];
      var st = this.state;
      var query = (st.searchQuery || "").trim().toLowerCase();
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
        if (tokens.length > 0) {
          var haystack = (
            (entry.term || "") + " " +
            (entry.description || "") + " " +
            (entry.notes || "") + " " +
            ((entry.sources || []).join(" ")) + " " +
            ((entry.source_orgs || []).join(" "))
          ).toLowerCase();
          for (var t = 0; t < tokens.length; t += 1) {
            if (haystack.indexOf(tokens[t]) === -1) {
              return false;
            }
          }
        }
        return true;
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
      var names = Object.keys(modules);
      for (var i = 0; i < names.length; i += 1) {
        modules[names[i]](this);
      }
      this.emit("app:ready", { data: this.data, state: this.state });
    }
  };

  window.UXDictApp = app;
})();
