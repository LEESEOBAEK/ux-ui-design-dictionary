/* 02c-ask-ai-for-term.js — Copyable request that asks the reader's own AI to pick terms from this dictionary */
(function (root) {
  "use strict";

  // Tested word for word against real questions. Re-run that test before changing the wording.
  function buildTermRequest(situation, dictionaries) {
    var termList = dictionaries.map(function (dictionary) {
      return "[" + dictionary.name + "]\n" + dictionary.entries.map(function (entry) { return entry.term; }).join("\n");
    }).join("\n\n");
    return [
      "내 상황에 맞는 전문 용어를 아래 용어 목록에서 찾아 줘.",
      "",
      "내 상황:",
      situation,
      "",
      "찾는 방법:",
      "- 글자가 비슷한 용어가 아니라, 내가 겪는 문제나 하려는 일과 뜻이 맞는 용어를 골라 줘.",
      "- 목록에 있는 이름을 글자 그대로 적고, 목록에 없는 용어를 만들지 마.",
      "- 먼저 가장 잘 맞는 용어 하나를 고르고, \"이 이름만 말해도 내가 겪는 문제의 핵심이 전해지는가?\"를 확인해 줘. 분야나 소재만 같거나, 해결하다가 쓸 수도 있는 정도면 맞는 용어가 아니야.",
      "- 그렇게 맞는 용어가 하나도 없으면 \"맞는 용어 없음\"이라고만 적어 줘. 이 목록에 없는 상황도 많으니, 없다고 답해도 괜찮아.",
      "- 맞는 용어가 있으면, 내 상황을 다르게 봤을 때 맞을 수 있는 용어를 2개까지 더 골라 잘 맞는 순서로 모두 3개를 적어 줘.",
      "- 문제는 아직 풀지 말고 용어만 찾아 줘.",
      "",
      "답하는 형식:",
      "1. 용어 이름: 내 상황에 맞는 이유 한 문장",
      "",
      "용어 목록:",
      termList,
      ""
    ].join("\n");
  }

  if (typeof module === "object" && module.exports) {
    module.exports = buildTermRequest;
    return;
  }
  if (!root.UXDictApp) return;

  root.UXDictApp.registerModule("askAiForTerm", function (app) {
    var panel = document.getElementById("ask-ai-panel");
    var button = document.getElementById("ask-ai-copy-btn");
    if (!panel || !button) return;

    function syncPanel() {
      panel.hidden = !(app.state.searchQuery || "").trim();
    }

    button.addEventListener("click", function () {
      var text = buildTermRequest(app.state.searchQuery.trim(), app.data.dictionaries);
      app.copyToClipboard(text, function (ok) {
        app.showToast(
          ok ? "요청문을 복사했습니다. 쓰는 AI에 붙여 넣어 주세요." : "복사가 막혔습니다. 브라우저의 복사 권한을 확인해 주세요.",
          ok ? "success" : "info"
        );
      });
    });

    app.subscribe(syncPanel);
    syncPanel();
  });
})(typeof window === "undefined" ? globalThis : window);
