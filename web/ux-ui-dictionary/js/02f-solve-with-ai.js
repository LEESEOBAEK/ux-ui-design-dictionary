/* 02f-solve-with-ai.js — Copyable request for working through one situation with the reader's own AI */
(function (root) {
  "use strict";

  // Tested with real AI answers (docs/research/ai-request-tests-2026-12-27.md). Re-run that test before changing the wording.
  function buildSolveRequest(dictionary) {
    return [
      "나와 함께 상황 하나를 풀어 줘. 내가 문제를 겪으며 아래 " + dictionary.name + "의 말을 익히는 것이 목적이야.",
      "",
      "시작하는 방법:",
      "- 첫 답에서는 \"어떤 상황인가요? 없으면 제가 하나 만들게요.\"라고만 묻고 내 답을 기다려 줘.",
      "- 내가 상황을 말하면 그 상황을 그대로 써 줘. 내가 말하지 않은 사실은 지어내지 말고, 필요한 것은 나에게 물어봐 줘.",
      "- 내가 없다고 하면 이 사전에 어울리는 상황을 하나 만들고, 지어낸 상황이라고 밝혀 줘. 필요하면 상대 역할도 맡아 줘.",
      "",
      "함께 푸는 방법:",
      "- 답을 한꺼번에 알려 주지 말고, 한 번에 하나씩 물으며 내가 다음에 할 일을 정하게 해 줘.",
      "- 내가 막히면 아래 목록에서 맞는 카드 이름을 글자 그대로 적고 쉬운 뜻을 한 문장으로 알려 줘. 더 물으면 더 설명해 줘.",
      "- 목록에 맞는 카드가 없으면 \"사전에 없는 말\"이라고 밝히고 알려 줘.",
      "",
      "[" + dictionary.name + "] 카드 이름:",
      dictionary.entries.map(function (entry) { return entry.term; }).join("\n"),
      ""
    ].join("\n");
  }

  if (typeof module === "object" && module.exports) {
    module.exports = buildSolveRequest;
    return;
  }

  root.UXDictApp.registerModule("solveWithAi", function (app) {
    var button = document.getElementById("solve-with-ai-btn");
    if (!button) return;

    /* The dictionary of the card on screen, or of the first result where no card is open. */
    function dictionaryOnScreen() {
      var card = app.getEntryById(app.getShownId()) || app.getResults().entries[0];
      return card ? app.getDictionary(card.dictionary) : app.getContextDictionary();
    }

    button.addEventListener("click", function () {
      var dictionary = dictionaryOnScreen();
      app.copyToClipboard(buildSolveRequest(dictionary), function (ok) {
        app.showToast(
          ok ? dictionary.name + "의 말로 요청문을 복사했습니다. 쓰는 AI에 붙여 넣으면 상황을 물어봅니다." : "복사가 막혔습니다. 브라우저의 복사 권한을 확인해 주세요.",
          ok ? "success" : "info"
        );
      });
    });
  });
})(typeof window === "undefined" ? globalThis : window);
