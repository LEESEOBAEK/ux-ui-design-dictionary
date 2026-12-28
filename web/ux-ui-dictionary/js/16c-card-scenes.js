/* 16c-card-scenes.js — Cards explained with several pictures (06e-scene-kit.js) */
(function () {
  "use strict";

  var visuals = window.UXDictVisuals;
  var labs = window.UXDictLab;
  if (!visuals || !visuals.sceneKit) return;

  /* 1. Waiting for a list, or a list with nothing in it */
  function listScreen(body) {
    return '<div class="scene-screen"><div class="scene-screen-title">주문 목록</div><div class="scene-screen-body">' + body + "</div></div>";
  }

  var placeholderRow = '<span class="scene-placeholder"><i></i><i></i><i></i></span>';

  visuals.sceneKit.registerComparison([
    { title: "답을 기다리는 중", items: [
      { id: "ch05-02-loading-state-spinner", name: "로딩 표시", picture: listScreen('<span class="scene-spinner"></span><span>불러오는 중…</span>'),
        text: "일하는 중이라는 것만 알려 줍니다.", action: "할 일: 기다리기" },
      { id: "ch05-03-skeleton-ui", name: "스켈레톤", picture: listScreen(placeholderRow + placeholderRow + placeholderRow),
        text: "내용이 들어올 자리를 먼저 보여 줍니다.", action: "할 일: 기다리기" }
    ] },
    { title: "답이 왔음 · 0건", items: [
      { id: "ch05-01-empty-state", name: "빈 상태",
        picture: listScreen('<b>찾는 주문이 없어요</b><span>검색어를 바꿔 보세요</span><span class="scene-screen-button">검색어 지우기</span>'),
        text: "다 찾아봤지만 보여 줄 것이 없습니다.", action: "할 일: 검색어 바꾸기" }
    ] }
  ]);

  /* 2. One bullet, used again and again */
  var POOLING_ID = "game:오브젝트 풀링 (Object Pooling)";
  // `at` is where bullet 1 is; the other two wait in the store throughout.
  var poolSteps = [
    { name: "꺼내기", at: "start", shots: 1, text: "보관함에서 1번을 꺼냅니다." },
    { name: "사용", at: "far", shots: 1, text: "1번이 날아갑니다. 새로 만들지 않습니다." },
    { name: "반납", at: "store", shots: 1, text: "다 쓴 1번을 지우지 않고 돌려놓습니다." },
    { name: "다시 쓰기", at: "start", shots: 2, text: "아까 그 1번이 또 나갑니다. 위치와 속도는 처음 값으로 되돌립니다." }
  ];

  function poolPicture(at) {
    return '<div class="scene-pool" data-at="' + at + '"><span class="scene-pool-label">게임 화면</span>' +
      '<svg class="scene-pool-ship" viewBox="0 0 24 24" fill="currentColor"><path d="M2 3l20 9-20 9 5-9z"/></svg>' +
      '<span class="scene-pool-label is-store">보관함</span><span class="scene-pool-slot"></span>' +
      '<span class="scene-bullet is-second">2</span><span class="scene-bullet is-third">3</span><span class="scene-bullet is-first">1</span></div>';
  }

  visuals.sceneKit.registerSequence(POOLING_ID, poolSteps.map(function (step, index) {
    return { title: "<span>" + (index + 1) + "</span> " + step.name, picture: poolPicture(step.at), text: step.text };
  }), "총알을 몇 번 쏴도 <b>만든 총알은 처음 3개 그대로</b>입니다.");

  if (!labs) return;
  visuals.registerLiveDemo(POOLING_ID, {
    title: "총알 한 개를 다시 쓰는 과정",
    badge: "GAME LAB",
    mount: function (container, entry, app) {
      var lab = labs.createLab(container, entry, app, { kind: "GAME" });
      lab.stage.innerHTML = '<div class="scene-pool-lab"><div aria-hidden="true">' + poolPicture(poolSteps[0].at) + '</div><p role="status"></p></div>';
      lab.controls.innerHTML = '<div class="scene-pool-buttons" role="group" aria-label="단계">' + poolSteps.map(function (step, index) {
        return '<button type="button" class="uxlab-btn" data-pool-step="' + index + '">' + (index + 1) + ". " + step.name + "</button>";
      }).join("") + "</div>";

      function show(index) {
        var step = poolSteps[index];
        lab.stage.querySelector(".scene-pool").dataset.at = step.at;
        lab.stage.querySelector("p").textContent = step.text;
        lab.controls.querySelectorAll("button").forEach(function (button, i) { button.setAttribute("aria-pressed", String(i === index)); });
        lab.setSpec("쏜 횟수 " + step.shots + "번 | 만든 총알 3개 | 다 쓴 총알은 지우지 않고 보관함으로");
      }

      lab.controls.addEventListener("click", function (event) {
        var button = event.target.closest("[data-pool-step]");
        if (button) show(Number(button.dataset.poolStep));
      });
      show(0);
      return lab.cleanup;
    }
  });
})();
