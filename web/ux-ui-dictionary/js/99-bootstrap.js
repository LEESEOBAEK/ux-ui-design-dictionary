/* 99-bootstrap.js — Initialize UXDictApp and provide a working fallback list if no shell module is loaded */
(function () {
  "use strict";

  function renderFallback(app) {
    var root = document.getElementById("app");
    if (!root || !app.data) return;

    var meta = app.data.meta || {};
    var stats = meta.audit_stats || {};
    var entries = app.getFilteredEntries();

    var rowsHtml = entries
      .map(function (entry) {
        return (
          '<article style="padding:12px 16px;border:1px solid var(--border-subtle);border-radius:10px;background:var(--surface-container);">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline;">' +
          '<strong>' + app.escapeHtml(entry.term) + "</strong>" +
          '<span style="font-size:12px;color:var(--on-surface-muted);">Ch.' + app.escapeHtml(entry.chapter) + " · " + app.escapeHtml(entry.status) + "</span>" +
          "</div>" +
          '<p style="margin:6px 0 0;font-size:14px;color:var(--on-surface-muted);">' + app.renderInlineMarkdown(entry.description) + "</p>" +
          "</article>"
        );
      })
      .join("");

    root.innerHTML =
      '<main style="max-width:960px;margin:0 auto;padding:24px 16px;">' +
      '<header style="margin-bottom:20px;">' +
      '<h1 style="margin:0 0 8px;">' + app.escapeHtml(meta.title || "UX/UI 및 디자인 실무 용어 사전") + "</h1>" +
      '<p style="margin:0;color:var(--on-surface-muted);font-size:14px;">' +
      "총 " + app.escapeHtml(meta.term_count) + "개 용어 · " +
      app.escapeHtml(meta.chapter_count) + "개 장 · " +
      app.escapeHtml(meta.stage_count) + "단계 가이드 · " +
      "Verified " + app.escapeHtml(stats.Verified) + " · Corrected " + app.escapeHtml(stats.Corrected) + " · " +
      "1차 출처 " + app.escapeHtml(stats.unique_sources) + "개" +
      "</p>" +
      "</header>" +
      '<section style="display:grid;gap:12px;">' + rowsHtml + "</section>" +
      "</main>";
  }

  function boot() {
    var app = window.UXDictApp;
    if (!app) return;
    app.init();
    if (!app.hasModule("shell")) {
      renderFallback(app);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
