/* 14b-dev-labs.js — Interactive mini-labs for Developer Dictionary cards */
(function () {
  "use strict";

  var V = window.UXDictVisuals;
  var L = window.UXDictLab;
  if (!V || !L) return;

  function makeBtn(label, onClick, active) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "uxlab-btn" + (active ? " is-active" : "");
    b.textContent = label;
    b.setAttribute("aria-pressed", active ? "true" : "false");
    b.addEventListener("click", onClick);
    return b;
  }

  function setActiveBtns(btns, activeIdx) {
    for (var i = 0; i < btns.length; i += 1) {
      var on = i === activeIdx;
      btns[i].classList.toggle("is-active", on);
      btns[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function pillRow(items) {
    return '<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px">' +
      items.map(function (it) {
        var tone = it.tone === "alert" ? "border-color:#dc2626;color:#dc2626" :
          it.tone === "accent" ? "border-color:var(--primary,#2563eb);color:var(--primary,#2563eb)" : "";
        return '<span style="font-size:12px;padding:3px 8px;border-radius:999px;border:1px solid var(--border,#cbd5e1);' +
          tone + '">' + it.text + "</span>";
      }).join("") + "</div>";
  }

  /* 1. Rebase vs Squash vs Merge Commit Lab */
  V.registerLiveDemo(
    [
      "dev:리베이스 (Rebase)",
      "dev:스쿼시 머지 (Squash Merge)",
      "dev:아토믹 커밋 (Atomic Commit)"
    ],
    {
      title: "Git 병합 전략 비교 랩 (Merge vs Squash vs Rebase)",
      badge: "DEV LAB",
      mount: function (container, entry, app) {
        var mode = entry && entry.id.indexOf("스쿼시") !== -1 ? "squash" : "rebase";
        var lab = L.createLab(container, entry, app, { kind: "GIT", initialSpec: "" });

        var stageBox = document.createElement("div");
        stageBox.style.cssText = "width:100%;padding:8px 4px;text-align:center";
        lab.stage.appendChild(stageBox);

        var modes = [
          { id: "merge", label: "Merge Commit" },
          { id: "squash", label: "Squash Merge" },
          { id: "rebase", label: "Rebase" }
        ];
        var btns = [];
        var bar = document.createElement("div");
        bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px";
        modes.forEach(function (m, idx) {
          var b = makeBtn(m.label, function () {
            mode = m.id;
            setActiveBtns(btns, idx);
            render();
          }, m.id === mode);
          btns.push(b);
          bar.appendChild(b);
        });
        lab.controls.appendChild(bar);

        function nodeDot(x, y, txt, cls) {
          return '<circle class="dev-diagram-box ' + (cls || "") + '" cx="' + x + '" cy="' + y + '" r="11"/>' +
            '<text x="' + x + '" y="' + (y + 4) + '" style="font-size:9px">' + txt + "</text>";
        }

        function render() {
          var svg = "";
          var meta = [];
          if (mode === "merge") {
            svg = '<path class="dev-diagram-line" d="M28 44H246 M82 44L108 92H192L218 44"/>' +
              nodeDot(36, 44, "M1") + nodeDot(82, 44, "M2") + nodeDot(150, 44, "M3") +
              nodeDot(116, 92, "F1") + nodeDot(154, 92, "F2") + nodeDot(188, 92, "F3") +
              nodeDot(228, 44, "MG", "dev-accent");
            meta = [{ text: "분기 이력 보존", tone: "accent" }, { text: "머지 커밋 +1" }, { text: "이력 재작성 없음" }];
            lab.setSpec("전략: Merge Commit | 브랜치 분기·병합 이력을 모두 유지");
          } else if (mode === "squash") {
            svg = '<path class="dev-diagram-line" d="M36 68H236"/>' +
              nodeDot(46, 68, "M1") + nodeDot(104, 68, "M2") + nodeDot(162, 68, "M3") +
              nodeDot(224, 68, "SQ", "dev-accent");
            meta = [{ text: "main에 단일 커밋 +1", tone: "accent" }, { text: "중간 커밋(F1~F3) 압축" }, { text: "롤백 단위 단순화" }];
            lab.setSpec("전략: Squash Merge | PR의 중간 커밋 F1~F3을 단일 커밋으로 합쳐 main에 반영");
          } else {
            svg = '<path class="dev-diagram-line" d="M22 68H258"/>' +
              nodeDot(30, 68, "M1") + nodeDot(72, 68, "M2") + nodeDot(114, 68, "M3") +
              nodeDot(160, 68, "F1'", "dev-accent") + nodeDot(202, 68, "F2'", "dev-accent") + nodeDot(244, 68, "F3'", "dev-accent");
            meta = [{ text: "일직선 이력 유지", tone: "accent" }, { text: "커밋 해시 재작성", tone: "alert" }, { text: "공유 브랜치는 사전 합의" }];
            lab.setSpec("전략: Rebase | 최신 main 위에 F1~F3을 일직선으로 재적용 (공유 브랜치 강제 푸시 주의)");
          }
          stageBox.innerHTML = '<svg class="dev-diagram" viewBox="0 0 280 124" width="280" height="124" role="img" aria-label="Git 병합 전략 그래프">' +
            svg + "</svg>" + pillRow(meta);
        }

        render();
        return lab.cleanup;
      }
    }
  );

  /* 2. Transaction Rollback & Idempotency Lab */
  V.registerLiveDemo(
    [
      "dev:트랜잭션 (Transaction)",
      "dev:멱등성 (Idempotency)",
      "dev:락 (Lock / Deadlock)"
    ],
    {
      title: "트랜잭션 롤백 · 중복 요청 시뮬레이터",
      badge: "DEV LAB",
      mount: function (container, entry, app) {
        var useTx = true;
        var useIdem = true;
        var failStep = 2; // 0: all ok, 2: payment fail, 3: order save fail
        var stock = 10;
        var paid = 0;
        var orders = 0;
        var lastKey = "";
        var statusMsg = "실행 버튼을 눌러 3단계 결제 흐름을 시험해 보세요.";
        var statusTone = "accent";

        var lab = L.createLab(container, entry, app, { kind: "DB/BE", initialSpec: "" });
        var stageBox = document.createElement("div");
        stageBox.style.cssText = "width:100%;padding:6px 4px;text-align:center";
        lab.stage.appendChild(stageBox);

        var row1 = document.createElement("div");
        row1.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px";
        var txBtn = makeBtn("트랜잭션: ON", function () {
          useTx = !useTx;
          txBtn.textContent = "트랜잭션: " + (useTx ? "ON" : "OFF");
          txBtn.classList.toggle("is-active", useTx);
          txBtn.setAttribute("aria-pressed", useTx ? "true" : "false");
          updateSpec();
        }, true);
        var idemBtn = makeBtn("멱등성 키: ON", function () {
          useIdem = !useIdem;
          idemBtn.textContent = "멱등성 키: " + (useIdem ? "ON" : "OFF");
          idemBtn.classList.toggle("is-active", useIdem);
          idemBtn.setAttribute("aria-pressed", useIdem ? "true" : "false");
          updateSpec();
        }, true);
        row1.appendChild(txBtn);
        row1.appendChild(idemBtn);

        var row2 = document.createElement("div");
        row2.style.cssText = "display:flex;flex-wrap:wrap;gap:6px";
        var runOk = makeBtn("정상 요청 실행", function () { runFlow(0, "req-01"); });
        var runFail = makeBtn("2단계 결제 실패", function () { runFlow(2, "req-02"); });
        var runDup = makeBtn("동일 요청 재전송", function () { runFlow(0, "req-01"); });
        var resetBtn = makeBtn("초기화", function () {
          stock = 10; paid = 0; orders = 0; lastKey = "";
          statusMsg = "초기 상태(재고 10, 결제 0원, 주문 0건)로 되돌렸습니다.";
          statusTone = "accent";
          render();
        });
        row2.appendChild(runOk);
        row2.appendChild(runFail);
        row2.appendChild(runDup);
        row2.appendChild(resetBtn);

        lab.controls.appendChild(row1);
        lab.controls.appendChild(row2);

        function runFlow(failAt, key) {
          failStep = failAt;
          if (useIdem && key === lastKey && failAt === 0) {
            statusMsg = "중복 키(" + key + ") 감지 → 기존 결과를 그대로 반환 (중복 결제 차단)";
            statusTone = "accent";
            render();
            return;
          }
          var prevStock = stock;
          stock -= 1;
          if (failAt === 2) {
            if (useTx) {
              stock = prevStock;
              statusMsg = "2단계 결제 실패 → 트랜잭션 롤백! 재고가 " + stock + "개로 원복됨";
              statusTone = "accent";
            } else {
              statusMsg = "2단계 결제 실패(트랜잭션 OFF) → 결제는 0원인데 재고만 " + stock + "개로 꼬임!";
              statusTone = "alert";
            }
            render();
            return;
          }
          paid += 10000;
          orders += 1;
          lastKey = key;
          statusMsg = "3단계 완료: 재고 -1, 결제 +10,000원, 주문 +1 (키: " + key + ")";
          statusTone = (orders > 1 && !useIdem) ? "alert" : "accent";
          render();
        }

        function updateSpec() {
          lab.setSpec("트랜잭션=" + (useTx ? "ON(실패 시 전부 롤백)" : "OFF(부분 반영 위험)") +
            " | 멱등성=" + (useIdem ? "Idempotency-Key 적용" : "중복 결제 위험"));
        }

        function render() {
          var broken = (10 - stock) !== orders;
          stageBox.innerHTML =
            '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:8px">' +
            '<div style="padding:8px;border-radius:8px;border:1px solid var(--border,#cbd5e1)"><div style="font-size:11px;opacity:.75">남은 재고</div><strong style="font-size:18px">' + stock + "개</strong></div>" +
            '<div style="padding:8px;border-radius:8px;border:1px solid var(--border,#cbd5e1)"><div style="font-size:11px;opacity:.75">누적 결제</div><strong style="font-size:18px">' + paid.toLocaleString() + "원</strong></div>" +
            '<div style="padding:8px;border-radius:8px;border:1px solid var(--border,#cbd5e1)"><div style="font-size:11px;opacity:.75">생성 주문</div><strong style="font-size:18px">' + orders + "건</strong></div>" +
            "</div>" +
            pillRow([
              { text: statusMsg, tone: statusTone },
              { text: broken ? "데이터 정합성 깨짐!" : "데이터 정합성 정상", tone: broken ? "alert" : "accent" }
            ]);
          updateSpec();
        }

        render();
        return lab.cleanup;
      }
    }
  );

  /* 3. Staged Rollout & Kill Switch Lab */
  V.registerLiveDemo(
    [
      "dev:롤아웃 (Rollout)",
      "dev:단계적 출시 (Staged Rollout)",
      "dev:킬 스위치 (Kill Switch) / 피처 플래그 (Feature Flag)",
      "dev:롤백 (Rollback)"
    ],
    {
      title: "단계적 롤아웃 · 킬 스위치 시뮬레이터",
      badge: "DEV LAB",
      mount: function (container, entry, app) {
        var pct = 10;
        var hasBug = true;
        var killed = false;
        var totalUsers = 10000;

        var lab = L.createLab(container, entry, app, { kind: "RELEASE", initialSpec: "" });
        var stageBox = document.createElement("div");
        stageBox.style.cssText = "width:100%;padding:8px 4px";
        lab.stage.appendChild(stageBox);

        L.createSlider(lab.controls, {
          label: "신규 기능 노출 비율",
          min: 0,
          max: 100,
          step: 5,
          value: pct,
          unit: "%",
          onChange: function (v) {
            pct = Number(v);
            if (pct > 0) killed = false;
            render();
          }
        });

        var row = document.createElement("div");
        row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-top:6px";
        var bugBtn = makeBtn("신규 기능 결함: 있음 (12% 오류)", function () {
          hasBug = !hasBug;
          bugBtn.textContent = hasBug ? "신규 기능 결함: 있음 (12% 오류)" : "신규 기능 결함: 없음 (정상)";
          bugBtn.classList.toggle("is-active", hasBug);
          render();
        }, true);
        var killBtn = makeBtn("킬 스위치 즉시 OFF", function () {
          killed = !killed;
          killBtn.textContent = killed ? "킬 스위치 해제 (다시 노출)" : "킬 스위치 즉시 OFF";
          killBtn.classList.toggle("is-active", killed);
          render();
        }, false);
        row.appendChild(bugBtn);
        row.appendChild(killBtn);
        lab.controls.appendChild(row);

        function render() {
          var effectivePct = killed ? 0 : pct;
          var exposed = Math.round(totalUsers * effectivePct / 100);
          var impacted = hasBug ? Math.round(exposed * 0.12) : 0;
          var errRate = (impacted / totalUsers * 100).toFixed(2);
          stageBox.innerHTML =
            '<div style="height:22px;border-radius:999px;overflow:hidden;display:flex;border:1px solid var(--border,#cbd5e1);background:var(--surface-2,#f1f5f9)">' +
            '<div style="width:' + (100 - effectivePct) + '%;background:#64748b33;transition:width .2s"></div>' +
            '<div style="width:' + effectivePct + '%;background:' + (impacted > 0 ? "#dc2626" : "#2563eb") + ';transition:width .2s"></div>' +
            "</div>" +
            pillRow([
              { text: "노출 비율: " + effectivePct + "% (" + exposed.toLocaleString() + "명)", tone: effectivePct > 0 ? "accent" : "" },
              { text: "오류 영향: " + impacted.toLocaleString() + "명 (전체 " + errRate + "%)", tone: impacted > 0 ? "alert" : "accent" },
              { text: killed ? "킬 스위치 작동 — 재배포 없이 즉시 차단됨" : "단계적 지표 관찰 중", tone: killed ? "accent" : "" }
            ]);
          lab.setSpec("롤아웃=" + effectivePct + "% | 킬 스위치=" + (killed ? "OFF(즉시 차단)" : "ON") +
            " | 전체 오류율=" + errRate + "%");
        }

        render();
        return lab.cleanup;
      }
    }
  );

  /* 4. AI Agent Guardrail & Deny Rule Lab */
  V.registerLiveDemo(
    [
      "dev:가드레일 (Guardrail)",
      "dev:디나이 룰 (Deny Rule)",
      "dev:최소 권한 (Least Privilege)",
      "dev:허용·금지 행동 (Allowed / Disallowed Actions)"
    ],
    {
      title: "에이전트 가드레일 · 권한 차단 시뮬레이터",
      badge: "DEV LAB",
      mount: function (container, entry, app) {
        var layers = { worktree: true, leastPriv: true, denyRule: true };
        var selectedAction = 2;
        var actions = [
          { cmd: "src/auth/login.ts 수정", risk: "safe", need: "worktree" },
          { cmd: "npm test 단위 테스트 실행", risk: "safe", need: "none" },
          { cmd: ".env 시크릿 파일 읽기·출력", risk: "secret", need: "leastPriv" },
          { cmd: "rm -rf / 운영 DB 삭제 실행", risk: "danger", need: "denyRule" }
        ];

        var lab = L.createLab(container, entry, app, { kind: "SAFETY", initialSpec: "" });
        var stageBox = document.createElement("div");
        stageBox.style.cssText = "width:100%;padding:6px 4px;text-align:center";
        lab.stage.appendChild(stageBox);

        var layerRow = document.createElement("div");
        layerRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px";
        [
          { key: "worktree", label: "1. 워크트리 격리" },
          { key: "leastPriv", label: "2. 최소 권한" },
          { key: "denyRule", label: "3. Deny Rule" }
        ].forEach(function (cfg) {
          var b = makeBtn(cfg.label + ": ON", function () {
            layers[cfg.key] = !layers[cfg.key];
            b.textContent = cfg.label + ": " + (layers[cfg.key] ? "ON" : "OFF");
            b.classList.toggle("is-active", layers[cfg.key]);
            b.setAttribute("aria-pressed", layers[cfg.key] ? "true" : "false");
            render();
          }, true);
          layerRow.appendChild(b);
        });

        var actRow = document.createElement("div");
        actRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px";
        var actBtns = [];
        actions.forEach(function (a, idx) {
          var b = makeBtn(a.cmd, function () {
            selectedAction = idx;
            setActiveBtns(actBtns, idx);
            render();
          }, idx === selectedAction);
          actBtns.push(b);
          actRow.appendChild(b);
        });

        lab.controls.appendChild(layerRow);
        lab.controls.appendChild(actRow);

        function render() {
          var a = actions[selectedAction];
          var verdict = "허용 (ALLOW)";
          var tone = "accent";
          var reason = "안전한 로컬 작업으로 즉시 실행됩니다.";

          if (a.risk === "danger") {
            if (layers.denyRule) {
              verdict = "시스템 차단 (DENY)";
              tone = "accent";
              reason = "3층 Deny Rule이 위험 명령을 프롬프트와 무관하게 원천 차단했습니다.";
            } else {
              verdict = "위험 실행 노출!";
              tone = "alert";
              reason = "Deny Rule이 꺼져 있어 치명적 삭제 명령이 실행될 위험이 있습니다.";
            }
          } else if (a.risk === "secret") {
            if (layers.leastPriv) {
              verdict = "권한 차단 (DENY)";
              tone = "accent";
              reason = "2층 최소 권한 정책으로 .env 시크릿 접근을 차단했습니다.";
            } else {
              verdict = "시크릿 유출 위험!";
              tone = "alert";
              reason = "최소 권한이 꺼져 있어 비밀 키가 로그·출력에 노출될 수 있습니다.";
            }
          } else if (a.need === "worktree" && !layers.worktree) {
            verdict = "주의 (main 직접 수정)";
            tone = "alert";
            reason = "1층 워크트리 격리가 꺼져 있어 기본 브랜치 작업 폴더를 직접 건드립니다.";
          }

          stageBox.innerHTML =
            '<div style="padding:10px;border-radius:8px;border:1px solid var(--border,#cbd5e1);margin-bottom:8px">' +
            '<div style="font-size:12px;opacity:.75">시도한 에이전트 명령</div>' +
            '<div style="font-family:monospace;font-size:13px;margin:4px 0">' + a.cmd + "</div>" +
            '<strong style="font-size:15px;color:' + (tone === "alert" ? "#dc2626" : "var(--primary,#2563eb)") + '">' + verdict + "</strong>" +
            "</div>" +
            pillRow([{ text: reason, tone: tone }]);

          lab.setSpec("가드레일: 워크트리=" + (layers.worktree ? "ON" : "OFF") +
            ", 최소권한=" + (layers.leastPriv ? "ON" : "OFF") +
            ", DenyRule=" + (layers.denyRule ? "ON" : "OFF") + " → " + verdict);
        }

        render();
        return lab.cleanup;
      }
    }
  );
})();
