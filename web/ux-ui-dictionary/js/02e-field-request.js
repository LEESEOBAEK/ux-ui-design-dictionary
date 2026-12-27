/* 02e-field-request.js — Copyable request that lets the reader's own AI gather one field's situations and terms */
(function (root) {
  "use strict";

  // Tested with real AI answers (docs/research/ai-request-tests-2026-12-27.md). Re-run that test before changing the wording.
  function buildFieldRequest(field) {
    return [
      "나는 '" + field + "' 분야의 일을 AI와 함께 하려고 해. 이 분야에서 처음 하는 사람이 자주 막히는 상황 5개와, 그때 AI나 전문가에게 정확히 말할 수 있는 용어를 카드로 정리해 줘.",
      "",
      "정리하는 방법:",
      "- 이 분야에만 있는 말을 골라 줘. 어느 분야에서나 쓰는 일반적인 방법은 빼 줘.",
      "- 뜻과 사실은 웹에서 찾아 확인해 줘. 정부, 법령, 공식 문서처럼 처음 정한 곳의 자료를 먼저 써 줘.",
      "- 직접 열어 본 페이지의 링크만 적어 줘. 링크를 기억이나 짐작으로 만들지 마.",
      "- 확인하지 못한 것은 출처 자리에 \"확인 못 함\"이라고 적어 줘. 웹을 볼 수 없다면 모든 카드에 그렇게 적어 줘.",
      "- 법, 몸, 돈이 걸린 분야라면 \"먼저 전문가에게\" 자리에 돌이키기 어려운 일과 물어볼 곳을 적어 줘. 해당하지 않으면 \"없음\"이라고 적어 줘.",
      "",
      "답하는 형식:",
      "맨 첫 줄에 \"이 내용은 용어 사전 사이트가 확인하지 않았습니다. AI가 틀릴 수 있으니 링크를 직접 확인하세요.\"라고 적고, 카드 5장을 아래 항목 그대로 채워 줘.",
      "",
      "## 용어 이름",
      "- 이런 상황일 때: (겪는 사람이 할 법한 말 한 문장)",
      "- 쉬운 뜻: (전문 용어 없이 한두 문장)",
      "- AI에게 시키는 말: (그대로 복사해 쓸 수 있는 문장)",
      "- 먼저 전문가에게:",
      "- 출처: (자료 이름과 링크, 확인한 날짜)",
      ""
    ].join("\n");
  }

  if (typeof module === "object" && module.exports) {
    module.exports = buildFieldRequest;
    return;
  }

  root.UXDictApp.registerModule("fieldRequest", function (app) {
    var panel = document.getElementById("field-panel");
    var openButton = document.getElementById("field-open-btn");
    var form = document.getElementById("field-form");
    var input = document.getElementById("field-input");
    var result = document.getElementById("field-result");
    var hint = document.getElementById("field-result-hint");
    var preview = document.getElementById("field-request-preview");
    if (!panel || !openButton || !form || !input || !result || !hint || !preview) return;

    function field() {
      return input.value.trim();
    }

    function syncResult() {
      result.hidden = !field();
      if (!field()) return;
      hint.textContent = "요청문을 쓰는 AI에 붙여 넣으면 '" + field() + "'에서 자주 막히는 상황과 말을 정리해 줍니다.";
      preview.textContent = buildFieldRequest(field());
    }

    // Popovers open in the middle of the screen; put this one under its button.
    panel.addEventListener("beforetoggle", function (event) {
      if (event.newState !== "open") return;
      var anchor = openButton.getBoundingClientRect();
      var width = Math.min(380, window.innerWidth - 24);
      panel.style.width = width + "px";
      panel.style.top = anchor.bottom + 8 + "px";
      panel.style.left = Math.max(12, Math.min(anchor.left, window.innerWidth - width - 12)) + "px";
    });

    input.addEventListener("input", syncResult);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!field()) return;
      app.copyToClipboard(buildFieldRequest(field()), function (ok) {
        app.showToast(
          ok ? "요청문을 복사했습니다. 쓰는 AI에 붙여 넣어 주세요." : "복사가 막혔습니다. 브라우저의 복사 권한을 확인해 주세요.",
          ok ? "success" : "info"
        );
      });
    });
    panel.addEventListener("click", function (event) {
      var button = event.target.closest("[data-open-dictionary]");
      if (!button) return;
      app.selectDictionary(button.dataset.openDictionary);
      panel.hidePopover();
    });
    syncResult();
  });
})(typeof window === "undefined" ? globalThis : window);
