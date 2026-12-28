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

  /* 3. Four things that appear over the page */
  var pointer = '<svg class="scene-pointer" viewBox="0 0 24 24"><path d="M5 2l14 11-6.5 1L9 21z"/></svg>';

  function documentScreen(over, openRow) {
    return '<div class="scene-screen"><div class="scene-screen-title scene-doc-title">내 문서<i>+</i></div><div class="scene-doc">' +
      ["보고서", "회의록", "견적서"].map(function (name, index) {
        return "<span>" + name + "<i" + (index === openRow ? ' class="is-open"' : "") + ">⋯</i></span>";
      }).join("") + "</div>" + over + "</div>";
  }

  visuals.sceneKit.registerComparison([
    { title: "알려 주기만 함", items: [
      { id: "ch03-11-tooltip", name: "툴팁", picture: documentScreen('<span class="scene-tooltip">새 문서</span>' + pointer),
        text: "마우스를 올리거나 키보드로 고르면 버튼 이름이 뜹니다.", action: "사라질 때: 버튼에서 벗어나면" },
      { id: "ch03-12-toast-snackbar", name: "토스트", picture: documentScreen('<span class="scene-toast">✓ 저장했어요</span>'),
        text: "방금 끝난 일을 알립니다. 하던 일은 계속합니다.", action: "사라질 때: 잠시 뒤 저절로" }
    ] },
    { title: "골라 달라고 함", items: [
      { id: "ch03-10-popover-dropdown", name: "팝오버", picture: documentScreen('<span class="scene-popover"><i>이름 바꾸기</i><i>복사</i><i>이동</i></span>', 0),
        text: "누른 버튼 바로 옆에 할 일을 펼칩니다.", action: "사라질 때: 고르거나 바깥을 누르면" },
      { id: "ch03-06-modal-dialog", name: "모달", picture: documentScreen('<span class="scene-modal"><span><b>이름 바꾸기</b><i>보고서</i><span><em>취소</em><em class="is-main">저장</em></span></span></span>'),
        text: "뒤 화면을 막습니다. 먼저 답해야 합니다.", action: "사라질 때: 저장하거나 취소하면" }
    ] }
  ], true);

  /* 4. The same payment screen, from bare layout to something that answers a press */
  function payScreen(kind, body) {
    return '<div class="scene-screen scene-pay is-' + kind + '"><div class="scene-screen-title">결제</div><div class="scene-screen-body">' + body + "</div></div>";
  }

  var cup = '<svg class="scene-cup" viewBox="0 0 24 24"><path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 5V3M13 5V3"/></svg>';

  function payBody(photo, name, price, button) {
    return '<span class="scene-pay-item"><i>' + photo + "</i><span>" + name + "</span><span>" + price + '</span></span><span class="scene-pay-button">' + button + "</span>";
  }

  visuals.sceneKit.registerComparison([
    { title: "멈춘 그림", items: [
      { id: "ch01-08-wireframe", name: "와이어프레임", picture: payScreen("wireframe", payBody("", "상품 이름", "가격", "버튼")),
        text: "무엇을 어디에 둘지만 정합니다. 색은 아직 없습니다.", action: "볼 것: 자리와 순서" },
      { id: "ch01-09-mockup", name: "목업", picture: payScreen("mockup", payBody(cup, "원두 커피", "12,000원", "결제하기")),
        text: "색과 글자까지 완성된 모습입니다. 눌러도 그대로입니다.", action: "볼 것: 완성된 모습" }
    ] },
    { title: "눌러 볼 수 있음", items: [
      { id: "ch01-10-prototype", name: "프로토타입",
        picture: payScreen("prototype", '<span class="scene-pay-button">결제하기' + pointer + '</span><span class="scene-pay-arrow">↓</span><span class="scene-pay-next">✓ 결제했어요</span>'),
        text: "누르면 다음 화면으로 갑니다. 진짜 결제는 아닙니다.", action: "볼 것: 눌러 본 흐름" }
    ] }
  ]);

  /* 5. A bullet that is only looked at now and then */
  // Numbers are the moments the game looks; x is where the bullet is then. The wall stands at 66–74.
  function bullet(number, x, isPast) {
    return '<g class="scene-shot' + (isPast ? " is-past" : "") + '"><circle cx="' + x + '" cy="46" r="10"/><text x="' + x + '" y="50">' + number + "</text></g>";
  }

  function wallPicture(body) {
    return '<svg class="scene-wall" viewBox="0 0 120 80"><rect class="scene-wall-block" x="66" y="18" width="8" height="54"/><text class="scene-wall-label" x="70" y="12">벽</text>' + body + "</svg>";
  }

  visuals.sceneKit.registerSequence("game:터널링 (Tunneling)", [
    { title: "<span>1</span> 느릴 때", picture: wallPicture(bullet(1, 12, true) + bullet(2, 34, true) + bullet(3, 56)),
      text: "조금씩 움직이다 벽에 닿습니다. 막힙니다." },
    { title: "<span>2</span> 빠를 때", picture: wallPicture(bullet(1, 28)),
      text: "첫 번째로 볼 때는 벽 앞에 있습니다." },
    { title: "<span>3</span> 지나침", picture: wallPicture('<path class="scene-unseen" d="M40 46H92"/>' + bullet(1, 28, true) + bullet(2, 104)),
      text: "다음에 볼 때는 벌써 벽 뒤입니다. 닿은 순간을 못 봤습니다." },
    { title: "<span>4</span> 막는 방법", picture: wallPicture('<path class="scene-seen" d="M28 46H56"/>' + bullet(1, 28, true) + bullet(2, 56)),
      text: "지나갈 길까지 살피게 하면 벽에서 멈춥니다." }
  ], "게임은 총알을 계속 보지 않고 <b>일정한 간격으로 한 번씩</b> 봅니다. 숫자는 본 순서입니다.");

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
