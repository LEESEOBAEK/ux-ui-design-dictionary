/* 05b-practice-mode.js — Verbalization practice (situation -> exact term) quiz modal */
(function () {
  "use strict";

  var app = window.UXDictApp;
  if (!app || typeof app.registerModule !== "function") return;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function initPractice(appInstance) {
    var trigger = document.getElementById("practice-trigger");
    if (!trigger) return;

    var modal = document.createElement("div");
    modal.id = "practice-modal";
    modal.className = "dm-backdrop";
    modal.hidden = true;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "practice-modal-title");

    var panel = document.createElement("div");
    panel.className = "dm-panel";
    modal.appendChild(panel);
    document.body.appendChild(modal);

    var dictMode = "dev";
    var coreOnly = false;
    var score = 0;
    var total = 0;
    var streak = 0;
    var currentQ = null;
    var answered = false;
    var showHint = false;
    var recentIds = [];

    function getPool() {
      var dictOrder = ["research", "planning", "dev", "ux", "test", "visibility", "ai", "marketing", "game", "unity", "godot", "unreal"];
      var dicts = ((appInstance.data && appInstance.data.dictionaries) || []).slice().sort(function (a, b) {
        var ia = dictOrder.indexOf(a.id);
        var ib = dictOrder.indexOf(b.id);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
      var target = dicts.find(function (d) { return d.id === dictMode; }) || dicts[0];
      var entries = (target && target.entries) || [];
      return entries.filter(function (e) {
        var sits = e.fields && e.fields["상황 문장"];
        if (!Array.isArray(sits) || sits.length === 0) return false;
        if (coreOnly && e.fields["중요도"] !== "핵심") return false;
        return true;
      });
    }

    function pickQuestion() {
      var pool = getPool();
      if (pool.length < 4) return null;
      var candidates = pool.filter(function (e) { return recentIds.indexOf(e.id) === -1; });
      if (!candidates.length) {
        recentIds = [];
        candidates = pool;
      }
      var correct = candidates[Math.floor(Math.random() * candidates.length)];
      recentIds.push(correct.id);
      if (recentIds.length > 20) recentIds.shift();

      var byId = {};
      for (var i = 0; i < pool.length; i += 1) byId[pool[i].id] = pool[i];

      var distractors = [];
      var used = {};
      used[correct.id] = true;

      var confs = (correct.fields && correct.fields["헷갈리는 말"]) || [];
      for (var c = 0; c < confs.length && distractors.length < 2; c += 1) {
        var tid = confs[c] && confs[c].targetId;
        if (tid && byId[tid] && !used[tid]) {
          distractors.push(byId[tid]);
          used[tid] = true;
        }
      }

      var sameChap = shuffle(pool.filter(function (e) { return !used[e.id] && e.chapter === correct.chapter; }));
      for (var s = 0; s < sameChap.length && distractors.length < 3; s += 1) {
        distractors.push(sameChap[s]);
        used[sameChap[s].id] = true;
      }

      var rest = shuffle(pool.filter(function (e) { return !used[e.id]; }));
      for (var r = 0; r < rest.length && distractors.length < 3; r += 1) {
        distractors.push(rest[r]);
        used[rest[r].id] = true;
      }

      var sits = correct.fields["상황 문장"] || [];
      return {
        correct: correct,
        situations: sits.slice(0, 2),
        choices: shuffle([correct].concat(distractors))
      };
    }

    /* render() replaces the panel, so move focus to the new part instead of losing it. */
    function focusPart(selector) {
      var part = panel.querySelector(selector);
      if (part) part.focus();
    }

    function nextQuestion() {
      currentQ = pickQuestion();
      answered = false;
      showHint = false;
      render();
      focusPart("[data-p-question]");
    }

    function answer(idx) {
      if (answered || !currentQ) return;
      var picked = currentQ.choices[idx];
      if (!picked) return;
      answered = true;
      total += 1;
      if (picked.id === currentQ.correct.id) {
        score += 1;
        streak += 1;
      } else {
        streak = 0;
      }
      currentQ.pickedId = picked.id;
      render();
      focusPart("[data-p-feedback]");
    }

    function syncBodyScrollLock() {
      var anyOpen = Boolean(document.querySelector(".dm-backdrop:not([hidden])"));
      document.body.classList.toggle("is-modal-open", anyOpen);
    }

    function close() {
      modal.hidden = true;
      modal.style.display = "none";
      syncBodyScrollLock();
      trigger.focus();
    }

    function open() {
      var st = appInstance.state || {};
      dictMode = st.dictionaryId || "dev";
      modal.hidden = false;
      modal.style.display = "flex";
      syncBodyScrollLock();
      nextQuestion();
      var closeBtn = panel.querySelector("[data-p-close]");
      if (closeBtn) closeBtn.focus();
    }

    function render() {
      var esc = appInstance.escapeHtml;
      var q = currentQ;
      var dictOrder = ["research", "planning", "dev", "ux", "test", "visibility", "ai", "marketing", "game", "unity", "godot", "unreal"];
      var dicts = ((appInstance.data && appInstance.data.dictionaries) || []).slice().sort(function (a, b) {
        var ia = dictOrder.indexOf(a.id);
        var ib = dictOrder.indexOf(b.id);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
      var dictBtnsHtml = dicts.map(function (d) {
        var active = dictMode === d.id;
        return '<button type="button" data-p-dict="' + esc(d.id) + '" aria-pressed="' + (active ? "true" : "false") + '" class="uxlab-btn' + (active ? " is-active" : "") + '">' + esc(d.name) + "</button>";
      }).join("");
      var headerHtml =
        '<div class="dm-head">' +
        '<div><h2 id="practice-modal-title" class="dm-title">언어화 연습 (상황 → 실무 용어)</h2>' +
        '<div class="dm-sub">점수 ' + score + "/" + total +
        (streak >= 2 ? " · " + streak + "연속 정답" : "") + "</div></div>" +
        '<button type="button" data-p-close class="icon-btn" aria-label="연습 모드 닫기">✕</button></div>' +
        '<div class="dm-row" style="margin-bottom:14px">' +
        dictBtnsHtml +
        '<button type="button" data-p-core aria-pressed="' + (coreOnly ? "true" : "false") + '" class="uxlab-btn' + (coreOnly ? " is-active" : "") + '">핵심 용어만</button>' +
        "</div>";

      if (!q) {
        panel.innerHTML = headerHtml + "<p>출제할 수 있는 카드가 부족합니다.</p>";
        bindEvents();
        return;
      }

      var sitHtml = q.situations.map(function (s) {
        return '<li style="margin:4px 0">“' + esc(s) + '”</li>';
      }).join("");

      var hintHtml = "";
      if (showHint && !answered) {
        var domain = (q.correct.fields && q.correct.fields["분야"]) || [];
        hintHtml = '<div data-p-hint-text tabindex="-1" style="margin-top:8px;padding:8px 10px;border-radius:8px;font-size:12px;background:var(--surface-container)">' +
          (domain.length ? "<strong>분야:</strong> " + esc(domain.join(", ")) + " · " : "") +
          "<strong>힌트:</strong> " + esc((q.correct.description || "").replace(/`/g, "").slice(0, 72)) + "</div>";
      }

      var choicesHtml = q.choices.map(function (ch, idx) {
        var cls = "dm-choice";
        if (answered) {
          if (ch.id === q.correct.id) cls += " is-ok";
          else if (ch.id === q.pickedId) cls += " is-bad";
          else cls += " is-dim";
        }
        return '<button type="button" data-p-choice="' + idx + '" class="' + cls + '"' + (answered ? " disabled" : "") + ">" +
          '<span style="opacity:.6;margin-right:8px">' + (idx + 1) + ".</span>" + esc(ch.term.replace(/`/g, "")) + "</button>";
      }).join("");

      var feedbackHtml = "";
      if (answered) {
        var ok = q.pickedId === q.correct.id;
        var goodEx = ((q.correct.fields && q.correct.fields["지시 비교"]) || []).find(function (x) { return x.kind === "good"; });
        feedbackHtml =
          '<div data-p-feedback tabindex="-1" style="margin-top:14px;padding:12px;border-radius:10px;border:1px solid ' + (ok ? "var(--success)" : "var(--danger)") + ';background:var(--surface-container)">' +
          '<div style="font-weight:700;margin-bottom:4px;color:' + (ok ? "var(--success)" : "var(--danger)") + '">' +
          (ok ? "정답입니다!" : "아쉬워요 — 정답은 「" + esc(q.correct.term.replace(/`/g, "")) + "」") + "</div>" +
          '<p style="margin:4px 0 8px;font-size:13px">' + esc((q.correct.description || "").replace(/`/g, "")) + "</p>" +
          (goodEx ? '<div style="font-size:12px;padding:8px;border-radius:8px;background:var(--surface,#fff);border:1px solid var(--border,#cbd5e1)"><strong>이렇게 말해보세요:</strong> ' + esc(goodEx.text) + "</div>" : "") +
          '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px">' +
          '<button type="button" data-p-open-card class="uxlab-btn">카드 상세 보기</button>' +
          '<button type="button" data-p-next class="uxlab-btn is-active">다음 문제 →</button>' +
          "</div></div>";
      } else {
        feedbackHtml =
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px">' +
          '<button type="button" data-p-hint class="uxlab-btn"' + (showHint ? " disabled aria-disabled=\"true\"" : "") + ">" +
          (showHint ? "힌트 표시됨" : "힌트 보기") + "</button>" +
          '<span style="font-size:12px;opacity:.65">단축키: 1~4 선택 · Enter 다음 · Esc 닫기</span></div>';
      }

      panel.innerHTML =
        headerHtml +
        '<div class="dm-box" data-p-question tabindex="-1">' +
        '<div style="font-size:12px;font-weight:600;opacity:.75;margin-bottom:6px">이런 상황이라면 어떤 용어로 말할까요?</div>' +
        '<ul style="margin:0;padding-left:18px;font-size:14px">' + sitHtml + "</ul>" +
        hintHtml + "</div>" +
        '<div class="dm-grid">' + choicesHtml + "</div>" +
        feedbackHtml;

      bindEvents();
    }

    function bindEvents() {
      var closeBtn = panel.querySelector("[data-p-close]");
      if (closeBtn) closeBtn.addEventListener("click", close);

      panel.querySelectorAll("[data-p-dict]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          dictMode = btn.getAttribute("data-p-dict");
          recentIds = [];
          nextQuestion();
        });
      });

      var coreBtn = panel.querySelector("[data-p-core]");
      if (coreBtn) {
        coreBtn.addEventListener("click", function () {
          coreOnly = !coreOnly;
          recentIds = [];
          nextQuestion();
        });
      }

      panel.querySelectorAll("[data-p-choice]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          answer(Number(btn.getAttribute("data-p-choice")));
        });
      });

      var hintBtn = panel.querySelector("[data-p-hint]");
      if (hintBtn) {
        hintBtn.addEventListener("click", function () {
          showHint = true;
          render();
          focusPart("[data-p-hint-text]");
        });
      }

      var nextBtn = panel.querySelector("[data-p-next]");
      if (nextBtn) nextBtn.addEventListener("click", nextQuestion);

      var openCardBtn = panel.querySelector("[data-p-open-card]");
      if (openCardBtn && currentQ) {
        openCardBtn.addEventListener("click", function () {
          var targetCard = currentQ.correct;
          close();
          if (typeof appInstance.openCard === "function") {
            appInstance.openCard(targetCard);
          } else if (typeof appInstance.selectDictionary === "function") {
            appInstance.selectDictionary(targetCard.dictionary, targetCard.id);
          }
        });
      }
    }

    trigger.addEventListener("click", open);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Tab" && typeof appInstance.trapFocus === "function") {
        appInstance.trapFocus(panel, e);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (!answered && e.key >= "1" && e.key <= "4") {
        e.preventDefault();
        answer(Number(e.key) - 1);
      } else if (answered && e.key === "Enter" && !e.target.closest("button")) {
        e.preventDefault();
        nextQuestion();
      }
    });
  }

  app.registerModule("practice", initPractice);
})();
