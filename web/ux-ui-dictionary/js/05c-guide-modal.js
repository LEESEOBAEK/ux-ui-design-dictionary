/* 05c-guide-modal.js — In-app 3-minute usage guide modal for Developer Dictionary */
(function () {
  "use strict";

  var app = window.UXDictApp;
  if (!app || typeof app.registerModule !== "function") return;

  var STEPS = [
    {
      num: "1",
      title: "상황 검색으로 용어 찾기 (⌘K / 검색창)",
      body: "정확한 용어를 몰라도 괜찮습니다. \"배포 뒤 오류가 늘었어\", \"아까 걸로 돌려놔\"처럼 평소 말이나 구어체 별칭을 입력하면 가장 가까운 카드와 비슷한 이웃 말을 찾아줍니다."
    },
    {
      num: "2",
      title: "카드 읽고 지시 고치기",
      body: "카드의 '이렇게 말하면'(나쁜 지시·결과)과 '이렇게 말하세요'(좋은 지시)를 나란히 비교하세요. '헷갈리는 말'로 비슷한 용어를 구분하고, '더 보기'의 AI 프롬프트 미리보기는 바로 복사해 쓸 수 있습니다."
    },
    {
      num: "3",
      title: "인터랙티브 랩으로 개념 체감하기",
      body: "리베이스·스쿼시, 트랜잭션 롤백, 단계적 롤아웃·킬 스위치, 가드레일 등 14개 핵심 개발 카드에는 직접 조작해 보는 미니 랩이 들어 있습니다."
    },
    {
      num: "4",
      title: "언어화 연습 모드로 실무 표현 익히기",
      body: "상단 '언어화 연습' 버튼을 누르면 상황 문장을 보고 알맞은 용어를 고르는 4지선다 퀴즈를 풀 수 있습니다. 헷갈리는 말이 오답 보기로 출제되어 실전 구분력을 기릅니다."
    }
  ];

  var EXAMPLES = [
    {
      situation: "배포 뒤 오류가 늘었는데 빨리 되돌리고 싶어",
      term: "롤백 (Rollback)",
      id: "dev:롤백 (Rollback)"
    },
    {
      situation: "AI가 요청한 버그 말고 주변 코드까지 다 고쳐 놨어",
      term: "최소 변경 (Minimal Change)",
      id: "dev:최소 변경 (Minimal Change)"
    },
    {
      situation: "외부 API 키를 코드에 바로 넣으려는데 유출될까 불안해",
      term: "시크릿 (.env / Secret)",
      id: "dev:시크릿 (.env / Secret)"
    }
  ];

  function initGuide(appInstance) {
    var trigger = document.getElementById("guide-trigger");
    if (!trigger) return;

    var modal = document.createElement("div");
    modal.id = "guide-modal";
    modal.hidden = true;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "guide-modal-title");
    modal.style.cssText =
      "position:fixed;inset:0;z-index:1200;display:none;align-items:center;justify-content:center;" +
      "padding:16px;background:rgba(15,23,42,.58);backdrop-filter:blur(4px)";

    var panel = document.createElement("div");
    panel.style.cssText =
      "width:100%;max-width:620px;max-height:90vh;overflow-y:auto;border-radius:16px;padding:20px;" +
      "background:var(--surface,#fff);color:var(--on-surface,#0f172a);" +
      "border:1px solid var(--border,#cbd5e1);box-shadow:0 20px 50px rgba(0,0,0,.28)";
    modal.appendChild(panel);
    document.body.appendChild(modal);

    var esc = appInstance.escapeHtml;

    var stepsHtml = STEPS.map(function (s) {
      return '<div style="display:flex;gap:10px;padding:10px 12px;border-radius:10px;background:var(--surface-2,#f1f5f9)">' +
        '<span style="flex:0 0 24px;height:24px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;background:var(--primary,#2563eb);color:#fff">' + s.num + "</span>" +
        '<div><div style="font-size:14px;font-weight:700;margin-bottom:3px">' + esc(s.title) + "</div>" +
        '<p style="margin:0;font-size:13px;line-height:1.5;opacity:.88">' + esc(s.body) + "</p></div></div>";
    }).join("");

    var exHtml = EXAMPLES.map(function (ex, idx) {
      return '<button type="button" data-g-example="' + idx + '" style="width:100%;text-align:left;padding:10px 12px;border-radius:10px;border:1px solid var(--border,#cbd5e1);background:var(--surface,#fff);color:inherit;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px">' +
        '<span style="font-size:13px">“' + esc(ex.situation) + '”</span>' +
        '<strong style="font-size:12px;white-space:nowrap;color:var(--primary,#2563eb)">' + esc(ex.term) + " →</strong></button>";
    }).join("");

    panel.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:14px">' +
      '<div><h2 id="guide-modal-title" style="margin:0;font-size:18px">개발 사전 3분 사용법</h2>' +
      '<p style="margin:3px 0 0;font-size:13px;opacity:.75">비개발자가 AI 코딩 에이전트에게 정확히 지시하는 실전 흐름</p></div>' +
      '<button type="button" data-g-close class="icon-btn" aria-label="사용법 닫기">✕</button></div>' +
      '<div style="display:grid;gap:8px;margin-bottom:16px">' + stepsHtml + "</div>" +
      '<div style="margin-bottom:16px"><h3 style="margin:0 0 8px;font-size:14px">자주 쓰는 상황별 빠른 시작 (클릭하면 카드가 열립니다)</h3>' +
      '<div style="display:grid;gap:6px">' + exHtml + "</div></div>" +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding-top:12px;border-top:1px solid var(--border,#cbd5e1)">' +
      '<button type="button" data-g-practice class="uxlab-btn">언어화 연습 바로 시작</button>' +
      '<button type="button" data-g-close class="uxlab-btn is-active">닫기</button></div>';

    function close() {
      modal.hidden = true;
      modal.style.display = "none";
      trigger.focus();
    }

    function open() {
      modal.hidden = false;
      modal.style.display = "flex";
      var firstBtn = panel.querySelector("[data-g-close]");
      if (firstBtn) firstBtn.focus();
    }

    panel.querySelectorAll("[data-g-close]").forEach(function (btn) {
      btn.addEventListener("click", close);
    });

    panel.querySelectorAll("[data-g-example]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var ex = EXAMPLES[Number(btn.getAttribute("data-g-example"))];
        if (!ex) return;
        close();
        if (typeof appInstance.setState === "function") {
          appInstance.setState({ activeDictionary: "dev", activeTermId: ex.id });
        }
      });
    });

    var practiceBtn = panel.querySelector("[data-g-practice]");
    if (practiceBtn) {
      practiceBtn.addEventListener("click", function () {
        close();
        var pt = document.getElementById("practice-trigger");
        if (pt) pt.click();
      });
    }

    trigger.addEventListener("click", open);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", function (e) {
      if (!modal.hidden && e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });
  }

  app.registerModule("guide", initGuide);
})();
