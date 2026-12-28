/* 05-prompt-builder.js — Floating AI Prompt Builder Tray, Structured Prompt Generator, Clipboard Fallback & Toast */
(function () {
  "use strict";

  if (!window.UXDictApp) return;

  var TOAST_DURATION_MS = 3200;
  var MAX_TOASTS = 3;

  var ICON_SPARK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"></path>' +
    "</svg>";

  var ICON_COPY =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>' +
    '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>' +
    "</svg>";

  var ICON_EYE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>' +
    '<circle cx="12" cy="12" r="3"></circle>' +
    "</svg>";

  var ICON_TRASH =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="3 6 5 6 21 6"></polyline>' +
    '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>' +
    '<path d="M10 11v6"></path>' +
    '<path d="M14 11v6"></path>' +
    "</svg>";

  var ICON_CLOSE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<line x1="18" y1="6" x2="6" y2="18"></line>' +
    '<line x1="6" y1="6" x2="18" y2="18"></line>' +
    "</svg>";

  var ICON_CHECK_CIRCLE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>' +
    '<polyline points="22 4 12 14.01 9 11.01"></polyline>' +
    "</svg>";

  var ICON_INFO_CIRCLE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="10"></circle>' +
    '<line x1="12" y1="16" x2="12" y2="12"></line>' +
    '<line x1="12" y1="8" x2="12.01" y2="8"></line>' +
    "</svg>";

  var ICON_ALERT_CIRCLE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="10"></circle>' +
    '<line x1="12" y1="8" x2="12" y2="12"></line>' +
    '<line x1="12" y1="16" x2="12.01" y2="16"></line>' +
    "</svg>";

  function escapeHtml(value) {
    return window.UXDictApp.escapeHtml(value);
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  /* ========================================================================
     1. Non-blocking Toast Manager (#toast-root)
     ======================================================================== */

  function normalizeTone(tone) {
    if (tone === "success" || tone === "warning" || tone === "danger") {
      return tone;
    }
    if (tone === "error") return "danger";
    return "info";
  }

  function getToneIcon(tone) {
    if (tone === "success") return ICON_CHECK_CIRCLE;
    if (tone === "warning" || tone === "danger") return ICON_ALERT_CIRCLE;
    return ICON_INFO_CIRCLE;
  }

  function dismissToastElement(toastEl) {
    if (!toastEl || toastEl.getAttribute("data-dismissed") === "true") return;
    toastEl.setAttribute("data-dismissed", "true");

    if (toastEl._dismissTimer) {
      window.clearTimeout(toastEl._dismissTimer);
      toastEl._dismissTimer = null;
    }

    if (prefersReducedMotion()) {
      if (toastEl.parentNode) toastEl.parentNode.removeChild(toastEl);
      return;
    }

    toastEl.classList.add("is-leaving");
    window.setTimeout(function () {
      if (toastEl.parentNode) toastEl.parentNode.removeChild(toastEl);
    }, 160);
  }

  function showToast(message, tone, options) {
    var toastRoot = document.getElementById("toast-root");
    if (!toastRoot || !message) return null;

    var resolvedTone = normalizeTone(tone);
    var opts = options && typeof options === "object" ? options : null;
    var hasAction = Boolean(opts && opts.actionLabel && typeof opts.onAction === "function");
    var durationMs = hasAction ? Math.max(TOAST_DURATION_MS, 4800) : TOAST_DURATION_MS;

    while (toastRoot.children.length >= MAX_TOASTS) {
      dismissToastElement(toastRoot.firstElementChild);
      if (toastRoot.children.length >= MAX_TOASTS && toastRoot.firstElementChild) {
        toastRoot.removeChild(toastRoot.firstElementChild);
      }
    }

    var item = document.createElement("div");
    item.className = "toast-item";
    item.setAttribute("data-tone", resolvedTone);
    item.innerHTML =
      '<span class="toast-icon">' + getToneIcon(resolvedTone) + "</span>" +
      '<span class="toast-message">' + escapeHtml(message) + "</span>" +
      (hasAction
        ? '<button type="button" class="toast-action">' + escapeHtml(opts.actionLabel) + "</button>"
        : "") +
      '<button type="button" class="toast-close" aria-label="알림 닫기">' + ICON_CLOSE + "</button>";

    var actionBtn = item.querySelector(".toast-action");
    if (actionBtn && hasAction) {
      actionBtn.addEventListener("click", function () {
        opts.onAction();
        dismissToastElement(item);
      });
    }

    var closeBtn = item.querySelector(".toast-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        dismissToastElement(item);
      });
    }

    function scheduleDismiss() {
      if (item._dismissTimer) window.clearTimeout(item._dismissTimer);
      item._dismissTimer = window.setTimeout(function () {
        dismissToastElement(item);
      }, durationMs);
    }

    function cancelDismiss() {
      if (item._dismissTimer) {
        window.clearTimeout(item._dismissTimer);
        item._dismissTimer = null;
      }
    }

    item.addEventListener("mouseenter", cancelDismiss);
    item.addEventListener("mouseleave", scheduleDismiss);
    item.addEventListener("focusin", cancelDismiss);
    item.addEventListener("focusout", scheduleDismiss);

    toastRoot.appendChild(item);
    scheduleDismiss();
    return item;
  }

  window.UXDictApp.showToast = showToast;

  /* ========================================================================
     2. Structured Prompt Generator & Clipboard Copy (with file:// Fallback)
     ======================================================================== */

  function buildPromptText(entries) {
    if (!entries || !entries.length) return "";

    var lines = [
      "다음 검수 완료된 UX/UI 및 디자인 실무 기준을 준수하여 화면을 설계·구현해 주세요.",
      "각 항목의 수치 기준, 접근성 요구사항, 1차 권위 출처 원칙을 코드와 스타일에 정확히 반영해 주세요.",
      "",
      "[적용할 UX/UI 용어 및 기준 (" + entries.length + "개)]"
    ];

    var promptSpecs =
      (window.UXDictApp && window.UXDictApp.state && window.UXDictApp.state.promptSpecs) || {};

    for (var i = 0; i < entries.length; i += 1) {
      var entry = entries[i];
      var chapterLabel = entry.chapter ? entry.chapter + "장" : "";
      var statusLabel = entry.status || "Verified";
      var metaBracket = chapterLabel ? " [" + chapterLabel + " · " + statusLabel + "]" : " [" + statusLabel + "]";
      var desc = (entry.description || "").replace(/\s+/g, " ").trim();
      var customSpec =
        typeof promptSpecs[entry.id] === "string" ? promptSpecs[entry.id].trim() : "";
      var sources = Array.isArray(entry.sources) ? entry.sources.filter(Boolean) : [];

      lines.push((i + 1) + ". " + entry.term + metaBracket);
      if (desc) {
        lines.push("   - 검수 기준: " + desc);
      }
      if (customSpec) {
        lines.push("   - 적용 스펙: " + customSpec);
      }
      if (sources.length > 0) {
        lines.push("   - 1차 출처: " + sources.join(", "));
      }
    }

    lines.push("");
    lines.push("위 기준을 바탕으로 구현 시 적용한 UX/UI·접근성 체크리스트를 함께 요약해 주세요.");
    return lines.join("\n");
  }

  window.UXDictApp.buildPromptText = buildPromptText;

  function fallbackCopyText(text) {
    var activeBefore = document.activeElement;
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.setAttribute("aria-hidden", "true");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);

    var ok = false;
    try {
      textarea.focus({ preventScroll: true });
      textarea.select();
      if (typeof textarea.setSelectionRange === "function") {
        textarea.setSelectionRange(0, text.length);
      }
      ok = Boolean(document.execCommand && document.execCommand("copy"));
    } catch (_err) {
      ok = false;
    } finally {
      if (textarea.parentNode) {
        textarea.parentNode.removeChild(textarea);
      }
      if (activeBefore && typeof activeBefore.focus === "function") {
        try {
          activeBefore.focus({ preventScroll: true });
        } catch (_focusErr) {
          /* Ignore focus restore error */
        }
      }
    }
    return ok;
  }

  function copyToClipboard(text, callback) {
    if (
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          callback(true);
        })
        .catch(function () {
          callback(fallbackCopyText(text));
        });
      return;
    }
    callback(fallbackCopyText(text));
  }

  window.UXDictApp.copyToClipboard = copyToClipboard;

  /* ========================================================================
     3. Prompt Builder Module Registration
     ======================================================================== */

  window.UXDictApp.registerModule("promptBuilder", function (app) {
    var trayRoot = document.getElementById("prompt-tray-root");
    var toastRoot = document.getElementById("toast-root");
    if (!trayRoot) return;

    var isPreviewOpen = false;
    var wasTrayVisible = false;

    function getSelectedEntries() {
      var ids = app.state.promptBasket || [];
      var list = [];
      for (var i = 0; i < ids.length; i += 1) {
        var entry = app.getEntryById(ids[i]);
        if (entry) list.push(entry);
      }
      return list;
    }

    function syncToastOffset(hasTray) {
      if (!toastRoot) return;
      toastRoot.setAttribute("data-tray-visible", hasTray ? "true" : "false");
    }

    function renderTray() {
      var entries = getSelectedEntries();
      var count = entries.length;

      if (count === 0) {
        isPreviewOpen = false;
        wasTrayVisible = false;
        trayRoot.innerHTML = "";
        syncToastOffset(false);
        return;
      }

      var shouldAnimateEnter = !wasTrayVisible;
      wasTrayVisible = true;
      syncToastOffset(true);
      var promptText = buildPromptText(entries);

      var chipsHtml = entries
        .map(function (entry) {
          return (
            '<span class="prompt-chip" role="listitem" data-chip-id="' + escapeHtml(entry.id) + '">' +
            '<button type="button" class="prompt-chip-label" data-action="inspect-chip" data-term-id="' +
            escapeHtml(entry.id) + '" title="' + escapeHtml(entry.term) + ' 상세 보기">' +
            escapeHtml(entry.term) +
            "</button>" +
            '<button type="button" class="prompt-chip-remove" data-action="remove-chip" data-term-id="' +
            escapeHtml(entry.id) + '" aria-label="' + escapeHtml(entry.term) + ' 제거">' +
            ICON_CLOSE +
            "</button>" +
            "</span>"
          );
        })
        .join("");

      var previewHtml =
        '<div id="prompt-preview-panel" class="prompt-preview"' +
        (isPreviewOpen ? "" : " hidden") +
        ' role="region" aria-label="생성될 AI 프롬프트 미리보기">' +
        '<div class="prompt-preview-header">' +
        '<div class="prompt-preview-title-group">' +
        '<h2 class="prompt-preview-title">AI 프롬프트 미리보기</h2>' +
        '<span class="prompt-preview-meta">' + escapeHtml(count) + "개 용어 · " + escapeHtml(promptText.length) + "자</span>" +
        "</div>" +
        '<button type="button" class="prompt-preview-close" data-action="close-preview" aria-label="미리보기 닫기">' +
        ICON_CLOSE +
        "</button>" +
        "</div>" +
        '<div class="prompt-preview-body">' +
        '<pre class="prompt-preview-code">' + escapeHtml(promptText) + "</pre>" +
        "</div>" +
        "</div>";

      var trayHtml =
        '<div class="prompt-tray-wrap" role="region" aria-label="AI 프롬프트 빌더 트레이">' +
        previewHtml +
        '<div class="prompt-tray' + (shouldAnimateEnter ? " is-entering" : "") + '">' +
        '<div class="prompt-tray-left">' +
        '<span class="prompt-tray-badge tabular-nums">' +
        ICON_SPARK +
        "<span>담긴 용어 " + escapeHtml(count) + "개</span>" +
        "</span>" +
        '<div class="prompt-chip-list" role="list" aria-label="담긴 용어 목록">' +
        chipsHtml +
        "</div>" +
        "</div>" +
        '<div class="prompt-tray-actions">' +
        '<button type="button" class="prompt-tray-btn" data-action="toggle-preview" aria-controls="prompt-preview-panel" aria-expanded="' +
        (isPreviewOpen ? "true" : "false") + '">' +
        ICON_EYE +
        "<span>미리보기</span>" +
        "</button>" +
        '<button type="button" class="prompt-tray-btn prompt-tray-btn--danger" data-action="clear-basket" aria-label="담긴 용어 모두 비우기">' +
        ICON_TRASH +
        "<span>비우기</span>" +
        "</button>" +
        '<button type="button" class="prompt-copy-btn" data-action="copy-prompt">' +
        ICON_COPY +
        "<span>AI 프롬프트 복사</span>" +
        "</button>" +
        "</div>" +
        "</div>" +
        "</div>";

      trayRoot.innerHTML = trayHtml;
    }

    function handleCopyPrompt() {
      var entries = getSelectedEntries();
      if (!entries.length) return;

      var promptText = buildPromptText(entries);
      copyToClipboard(promptText, function (ok) {
        if (ok) {
          showToast(
            "AI 프롬프트가 클립보드에 복사되었습니다 (" + entries.length + "개 용어)",
            "success"
          );
          app.emit("prompt:copy", { count: entries.length, text: promptText });
        } else {
          isPreviewOpen = true;
          renderTray();
          showToast(
            "클립보드 복사에 실패했습니다. 미리보기에서 직접 복사해 주세요.",
            "danger"
          );
        }
      });
    }

    /* Event delegation inside #prompt-tray-root */
    trayRoot.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-action]");
      if (!btn) return;
      var action = btn.getAttribute("data-action");

      if (action === "remove-chip") {
        var removeId = btn.getAttribute("data-term-id");
        if (removeId) app.toggleBasket(removeId);
        return;
      }

      if (action === "inspect-chip") {
        var inspectId = btn.getAttribute("data-term-id");
        if (inspectId) app.openCard(app.getEntryById(inspectId));
        return;
      }

      if (action === "toggle-preview") {
        isPreviewOpen = !isPreviewOpen;
        renderTray();
        return;
      }

      if (action === "close-preview") {
        isPreviewOpen = false;
        renderTray();
        var toggleBtn = trayRoot.querySelector('[data-action="toggle-preview"]');
        if (toggleBtn) toggleBtn.focus();
        return;
      }

      if (action === "clear-basket") {
        var prevBasket = (app.state.promptBasket || []).slice();
        var prevSpecs = Object.assign({}, app.state.promptSpecs || {});
        app._lastClearedBasket = prevBasket.length ? { basket: prevBasket, specs: prevSpecs } : null;
        app.clearBasket();
        return;
      }

      if (action === "copy-prompt") {
        handleCopyPrompt();
      }
    });

    app.on("prompt:open", function () {
      isPreviewOpen = true;
      renderTray();
      trayRoot.querySelector('[data-action="close-preview"]').focus();
    });

    /* Escape closes the preview panel if open */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isPreviewOpen) {
        isPreviewOpen = false;
        renderTray();
      }
    });

    /* Basket event -> Toast feedback */
    app.on("basket:toggle", function (detail) {
      if (!detail) return;
      var entry = detail.termId ? app.getEntryById(detail.termId) : null;
      if (detail.added) {
        var addMsg = entry
          ? "「" + entry.term + "」 용어를 프롬프트 트레이에 담았습니다"
          : "용어를 프롬프트 트레이에 담았습니다";
        showToast(addMsg, "success");
      } else {
        var removeMsg = entry
          ? "「" + entry.term + "」 용어를 트레이에서 제거했습니다"
          : "용어를 트레이에서 제거했습니다";
        showToast(removeMsg, "info");
      }
    });

    app.on("basket:clear", function () {
      var snapshot = app._lastClearedBasket;
      app._lastClearedBasket = null;
      if (snapshot && snapshot.basket.length > 0) {
        showToast("트레이를 비웠습니다 (" + snapshot.basket.length + "개)", "info", {
          actionLabel: "되돌리기",
          onAction: function () {
            app.setState({
              promptBasket: snapshot.basket,
              promptSpecs: snapshot.specs
            });
          }
        });
      } else {
        showToast("트레이를 비웠습니다", "info");
      }
    });

    app.on("prompt:spec", function (detail) {
      if (!detail) return;
      var entry = detail.termId ? app.getEntryById(detail.termId) : null;
      var msg = entry
        ? "「" + entry.term + "」 적용 스펙을 프롬프트 트레이에 담았습니다"
        : "적용 스펙을 프롬프트 트레이에 담았습니다";
      showToast(msg, "success");
    });

    /* Subscribe to basket & custom spec changes */
    app.subscribe(function (_state, patch) {
      if (
        patch &&
        (Object.prototype.hasOwnProperty.call(patch, "promptBasket") ||
          Object.prototype.hasOwnProperty.call(patch, "promptSpecs"))
      ) {
        renderTray();
      }
    });

    renderTray();
  });
})();
