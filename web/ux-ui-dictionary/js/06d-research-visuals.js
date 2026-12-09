/* Research dictionary card diagrams. Drawn with the shared kit (06a), like the developer diagrams (06c). */
(function () {
  "use strict";

  var visuals = window.UXDictVisuals;
  if (!visuals || !visuals.diagramKit) return;

  var kit = visuals.diagramKit;
  var path = kit.path;
  var label = kit.label;
  var box = kit.box;
  var node = kit.node;
  var arrow = kit.arrow;

  function register(term, description, draw) {
    kit.register("research", term, description, draw, "research-diagram");
  }

  register("피코 (PICO)", "효과를 묻는 질문 하나를 대상, 중재, 비교, 결과 네 조각으로 나눈다.", function () {
    return node(90, 14, 100, "효과 질문") +
      path("M140 42v16 M40 58H240 M40 58v14 M108 58v14 M172 58v14 M240 58v14") +
      node(12, 72, 56, "대상", "dev-accent") +
      node(80, 72, 56, "중재", "dev-accent") +
      node(144, 72, 56, "비교", "dev-accent") +
      node(212, 72, 56, "결과", "dev-accent") +
      label(40, 122, "P", "research-diagram-key") +
      label(108, 122, "I", "research-diagram-key") +
      label(172, 122, "C", "research-diagram-key") +
      label(240, 122, "O", "research-diagram-key");
  });

  register("검색식 (Search String)",
    "검색식 예시. electronic, internet, web은 OR로 묶고 vote와 voting도 OR로 묶는다. 두 묶음은 AND로 이어 양쪽에서 하나 이상 일치해야 한다.",
    function () {
      return box(8, 8, 112, 100) + box(160, 8, 112, 100) +
        label(64, 26, "온라인 방식") + label(216, 26, "투표") +
        label(64, 44, "electronic", "research-diagram-term") +
        label(64, 57, "OR", "research-diagram-op") +
        label(64, 70, "internet", "research-diagram-term") +
        label(64, 83, "OR", "research-diagram-op") +
        label(64, 96, "web", "research-diagram-term") +
        label(216, 50, "vote", "research-diagram-term") +
        label(216, 63, "OR", "research-diagram-op") +
        label(216, 76, "voting", "research-diagram-term") +
        path("M120 58h4 M156 58h4", "dev-accent") +
        box(124, 46, 32, 24, "dev-accent") +
        label(140, 62, "AND", "research-diagram-op") +
        label(140, 130, "각 묶음에서 하나 이상 일치", "research-diagram-note");
    });

  register("프리즈마 (PRISMA)",
    "선별 흐름 예시. 검색으로 찾은 기록을 선별하고, 제외한 기록은 사유를 남기며, 남은 연구를 포함한다.",
    function () {
      return label(140, 18, "선별 흐름 예시", "research-diagram-note") +
        node(12, 34, 64, "검색") +
        arrow(80, 48, 104) +
        node(108, 34, 64, "선별") +
        arrow(176, 48, 200) +
        node(204, 34, 64, "포함", "dev-accent") +
        path("M140 62v26 M136 83l4 5 4-5", "dev-alert") +
        node(92, 92, 96, "제외 · 사유 기록", "dev-alert") +
        label(44, 80, "건수 기록", "research-diagram-note") +
        label(236, 80, "건수 기록", "research-diagram-note");
    });
})();
