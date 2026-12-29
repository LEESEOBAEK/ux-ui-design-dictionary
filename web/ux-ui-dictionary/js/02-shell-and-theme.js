/* 02-shell-and-theme.js — Search field, 「더 보기」 menu, theme, shortcuts and scroll position */
(function () {
  "use strict";

  if (!window.UXDictApp) return;

  var TYPING_PAUSE_MS = 120;

  window.UXDictApp.registerModule("shell", function (app) {
    var searchInput = document.getElementById("inline-search");
    var searchClear = document.getElementById("inline-search-clear");
    var searchKbd = document.getElementById("inline-search-kbd");
    var examples = document.getElementById("situation-examples");
    var menu = document.getElementById("more-menu");
    var menuButton = document.getElementById("more-btn");
    var themeToggle = document.getElementById("theme-toggle");
    var themeLabel = document.getElementById("theme-toggle-label");
    var basketButton = document.getElementById("basket-open-btn");
    var basketNote = document.getElementById("basket-open-note");
    var progress = document.getElementById("scroll-hud-progress");
    var hud = document.getElementById("floating-hud");
    var hudLabel = document.getElementById("floating-hud-label");
    var hudPercent = document.getElementById("floating-hud-pct");
    var hudTop = document.getElementById("floating-hud-top");
    if (!searchInput) return;

    /* 1. The one search field */
    var timer = null;

    function searchNow(query) {
      window.clearTimeout(timer);
      app.search(query);
    }

    function syncSearch() {
      if (searchInput.value !== app.state.searchQuery) searchInput.value = app.state.searchQuery;
      searchClear.hidden = !app.state.searchQuery;
      searchKbd.hidden = Boolean(app.state.searchQuery);
      examples.hidden = Boolean(app.state.searchQuery) || Object.keys(app.state.filters).length > 0;
    }

    searchInput.addEventListener("input", function () {
      window.clearTimeout(timer);
      searchClear.hidden = !searchInput.value;
      searchKbd.hidden = Boolean(searchInput.value);
      timer = window.setTimeout(function () { app.search(searchInput.value); }, TYPING_PAUSE_MS);
    });
    searchInput.addEventListener("keydown", function (event) {
      if (event.isComposing) return;
      if (event.key === "Enter") searchNow(searchInput.value);
      if (event.key === "Escape") {
        if (searchInput.value) {
          event.preventDefault();
          searchInput.value = "";
          searchNow("");
        } else {
          searchInput.blur();
        }
      }
    });
    searchClear.addEventListener("click", function () {
      searchInput.value = "";
      searchNow("");
      searchInput.focus();
    });
    examples.addEventListener("click", function (event) {
      var button = event.target.closest("[data-situation-example]");
      if (!button) return;
      searchNow(button.dataset.situationExample);
      searchInput.focus();
    });

    /* `/` and ⌘K or Ctrl+K go to the search field */
    document.addEventListener("keydown", function (event) {
      var isPaletteKey = (event.metaKey || event.ctrlKey) && (event.key || "").toLowerCase() === "k";
      var isSlash = event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey;
      if (!isPaletteKey && !isSlash) return;
      var target = event.target;
      if (isSlash && target && (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable)) return;
      if (document.querySelector("dialog[open], .dm-backdrop:not([hidden]), [role='dialog'][aria-modal='true'][aria-hidden='false']")) return;
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
    });

    /* 2. 「더 보기」 */
    function closeMenu() {
      if (menu.contains(document.activeElement)) menuButton.focus();
      menu.open = false;
    }

    menu.addEventListener("click", function (event) {
      if (event.target.closest(".more-list button") && !event.target.closest("#theme-toggle")) closeMenu();
    });
    document.addEventListener("click", function (event) {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.open) closeMenu();
    });
    /* Popovers open in the middle of the screen; the ones opened from this menu go under its button, right edges in line. */
    app.placeUnderMenu = function (panel) {
      var anchor = menuButton.getBoundingClientRect();
      var width = Math.min(380, anchor.right - 12);
      panel.style.width = width + "px";
      panel.style.top = anchor.bottom + 8 + "px";
      panel.style.left = anchor.right - width + "px";
    };
    basketButton.addEventListener("click", function () {
      if (app.state.promptBasket.length) app.emit("prompt:open");
      else app.showToast("담은 카드가 없습니다. 카드에서 「프롬프트에 담기」를 먼저 눌러 주세요.", "info");
    });

    /* 3. Theme */
    function syncTheme() {
      var isDark = app.getEffectiveTheme(app.state.theme) === "dark";
      themeLabel.textContent = isDark ? "밝은 화면으로" : "어두운 화면으로";
    }

    themeToggle.addEventListener("click", function () {
      app.setState({ theme: app.getEffectiveTheme(app.state.theme) === "dark" ? "light" : "dark" });
    });
    if (typeof window.matchMedia === "function") {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncTheme);
    }

    /* 4. How far down the page the reader is */
    var scrollPending = false;

    function syncScroll() {
      scrollPending = false;
      var room = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      var ratio = room ? Math.min(1, Math.max(0, window.scrollY / room)) : 0;
      progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      hud.hidden = window.scrollY <= 280 || room <= 200;
      if (hud.hidden) return;
      var results = app.getResults();
      hudLabel.textContent = (results.query ? "검색 결과 " : "카드 ") + results.entries.length + "장";
      hudPercent.textContent = Math.round(ratio * 100) + "%";
    }

    window.addEventListener("scroll", function () {
      if (scrollPending) return;
      scrollPending = true;
      window.requestAnimationFrame(syncScroll);
    }, { passive: true });
    hudTop.addEventListener("click", function () {
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      document.getElementById("main-content").focus({ preventScroll: true }); // this button hides itself at the top
    });

    function sync() {
      syncSearch();
      syncTheme();
      var count = app.state.promptBasket.length;
      basketNote.textContent = count ? "담은 카드 " + count + "장" : "담은 카드가 아직 없어요";
    }

    app.subscribe(sync);
    sync();
  });
})();
