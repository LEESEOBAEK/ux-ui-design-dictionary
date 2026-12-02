/* 11-labs-ch5-8.js — Ch5+Ch8 Motion Previews & 19 Full Interactive Labs */
(function () {
  "use strict";

  var V = window.UXDictVisuals;
  var L = window.UXDictLab;
  if (!V || !L || typeof V.registerLiveDemo !== "function" || typeof L.createLab !== "function") {
    return;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* ==========================================================================
     2. Hover / Focus Motion Previews for ALL Ch5 (10) & Ch8 (9) Cards
     ========================================================================== */

  if (typeof V.registerMotionPreview === "function") {
    V.registerMotionPreview("ch05-01-empty-state", "mp58-empty");
    V.registerMotionPreview("ch05-02-loading-state-spinner", "mp58-spinner");
    V.registerMotionPreview("ch05-03-skeleton-ui", "mp58-skeleton");
    V.registerMotionPreview("ch05-04-error-state-fallback-ui", "mp58-error");
    V.registerMotionPreview("ch05-05-partial-state", "mp58-partial");
    V.registerMotionPreview("ch05-06-optimistic-ui", "mp58-optimistic");
    V.registerMotionPreview("ch05-07-interactive-states", "mp58-states");
    V.registerMotionPreview("ch05-08-indeterminate-state", "mp58-indeterminate");
    V.registerMotionPreview("ch05-09-inline-validation", "mp58-validation");
    V.registerMotionPreview("ch05-10-dirty-state-unsaved-changes-guard", "mp58-dirty");

    V.registerMotionPreview("ch08-01-micro-interaction", "mp58-micro");
    V.registerMotionPreview("ch08-02-easing-timing-function", "mp58-easing");
    V.registerMotionPreview("ch08-03-spring-physics", "mp58-spring");
    V.registerMotionPreview("ch08-04-choreography-stagger", "mp58-stagger");
    V.registerMotionPreview("ch08-05-affordance-signifier", "mp58-signifier");
    V.registerMotionPreview("ch08-06-gesture", "mp58-gesture");
    V.registerMotionPreview("ch08-07-haptic-feedback", "mp58-haptic");
    V.registerMotionPreview("ch08-08-debounce-throttle", "mp58-debounce");
    V.registerMotionPreview("ch08-09-reduced-motion-prefers-reduced-motion", "mp58-reduced");
  }

  /* ==========================================================================
     3. CHAPTER 5 SCREEN STATES — 10/10 FULL INTERACTIVE LABS
     ========================================================================== */

  /* 5.1 Empty State — Do / Don't Comparison */
  V.registerLiveDemo("ch05-01-empty-state", {
    title: "Empty State 안티패턴 비교 (빈 박스 vs 안내 + CTA)",
    badge: "DO / DON'T",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "DO / DON'T",
        initialSpec: "empty-state: illustration + clear-reason + primary-cta; scenario=first-use"
      });

      var scenarios = {
        first: {
          label: "첫 방문 (0건)",
          badText: "데이터가 없습니다.",
          icon: "+",
          title: "아직 만든 프로젝트가 없어요",
          desc: "템플릿으로 30초 만에 첫 워크스페이스를 시작해 보세요.",
          cta: "+ 새 프로젝트 만들기",
          spec: "empty-state: first-use; elements=icon+message+primary-cta; tone=actionable"
        },
        search: {
          label: "검색 결과 없음",
          badText: "0 results",
          icon: "?",
          title: "'스켈레톤' 검색 결과가 없습니다",
          desc: "철자를 확인하거나 필터를 초기화해 전체 항목을 확인하세요.",
          cta: "필터 초기화",
          spec: "empty-state: no-search-results; elements=query-echo+reset-cta; recovery=1-click"
        }
      };

      var split = L.createDoDont(lab.stage, {
        badTitle: "Don't · 막막한 빈 화면",
        goodTitle: "Do · 행동 유도 Empty State"
      });

      var badBox = el("div", "lab58-empty-box");
      var badMsg = el("p", "lab58-note");
      badBox.appendChild(badMsg);
      split.badEl.appendChild(badBox);

      var goodBox = el("div", "lab58-empty-box");
      var goodIcon = el("span", "lab58-empty-icon");
      var goodTitle = el("p", "lab58-empty-title");
      var goodDesc = el("p", "lab58-note");
      var goodCta = el("button", "lab58-btn lab58-btn--primary");
      goodCta.type = "button";
      var ctaStatus = el("span", "lab58-note");
      goodBox.appendChild(goodIcon);
      goodBox.appendChild(goodTitle);
      goodBox.appendChild(goodDesc);
      goodBox.appendChild(goodCta);
      goodBox.appendChild(ctaStatus);
      split.goodEl.appendChild(goodBox);

      var btnRow = el("div", "lab58-btn-row");
      var firstBtn = el("button", "lab58-btn is-active", "첫 방문 (0건)");
      var searchBtn = el("button", "lab58-btn", "검색 결과 없음");
      firstBtn.type = "button";
      searchBtn.type = "button";
      btnRow.appendChild(firstBtn);
      btnRow.appendChild(searchBtn);
      lab.controls.appendChild(btnRow);

      var mode = "first";
      function render() {
        var sc = scenarios[mode];
        badMsg.textContent = sc.badText;
        goodIcon.textContent = sc.icon;
        goodTitle.textContent = sc.title;
        goodDesc.textContent = sc.desc;
        goodCta.textContent = sc.cta;
        ctaStatus.textContent = "";
        firstBtn.classList.toggle("is-active", mode === "first");
        searchBtn.classList.toggle("is-active", mode === "search");
        lab.setSpec(sc.spec);
      }

      goodCta.addEventListener("click", function () {
        ctaStatus.textContent = mode === "first" ? "✓ 새 프로젝트 생성 플로우 시작됨" : "✓ 필터 초기화 완료 (150개 복원)";
      });
      firstBtn.addEventListener("click", function () { mode = "first"; render(); });
      searchBtn.addEventListener("click", function () { mode = "search"; render(); });
      render();
      return lab;
    }
  });

  /* 5.2 Loading State / Spinner — Timed Lab */
  V.registerLiveDemo("ch05-02-loading-state-spinner", {
    title: "Loading State: Spinner vs 진행률 바 타이밍 시뮬레이터",
    badge: "TIMELINE",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "TIMELINE",
        timed: true,
        initialSpec: 'loading: spinner; duration: 1200ms; aria-busy="true"; role="status"'
      });

      var wrap = el("div", "lab58-spinner-wrap");
      wrap.setAttribute("role", "status");
      wrap.setAttribute("aria-live", "polite");

      var spinner = el("div", "lab58-spinner");
      var barTrack = el("div", "lab58-progress-track");
      var barFill = el("div", "lab58-progress-fill");
      barTrack.appendChild(barFill);

      var statusText = el("p", "lab58-note", "요청 대기 중...");
      var adviceBadge = el("span", "lab58-badge lab58-badge--accent", "1~3초: Spinner 권장");

      wrap.appendChild(spinner);
      wrap.appendChild(barTrack);
      wrap.appendChild(statusText);
      wrap.appendChild(adviceBadge);
      lab.stage.appendChild(wrap);

      var presets = [
        { id: "fast", label: "300ms (즉시)", ms: 300, mode: "spinner", advice: "<400ms: 스피너 생략 가능", spec: "loading: <400ms; delay-spinner: 250ms; avoid-flash: true" },
        { id: "mid", label: "1.2s (Spinner)", ms: 1200, mode: "spinner", advice: "1~3초: Indeterminate Spinner", spec: 'loading: spinner; duration: 1200ms; aria-busy="true"; role="status"' },
        { id: "long", label: "3.2s (Progress Bar)", ms: 3200, mode: "bar", advice: ">3초: Determinate Progress Bar", spec: 'loading: progressbar; duration: 3200ms; aria-valuenow="0..100"; cancelable: true' }
      ];
      var activePreset = presets[1];
      var rafId = 0;

      var row = el("div", "lab58-btn-row");
      var buttons = presets.map(function (p) {
        var b = el("button", "lab58-btn", p.label);
        b.type = "button";
        b.addEventListener("click", function () {
          activePreset = p;
          runSim(true);
        });
        row.appendChild(b);
        return b;
      });
      lab.controls.appendChild(row);

      function updateSpeedVar() {
        lab.root.style.setProperty("--lab58-speed-mul", lab.getSpeed() === 0.25 ? "4" : "1");
      }

      function runSim(explicit) {
        if (rafId) window.cancelAnimationFrame(rafId);
        updateSpeedVar();
        for (var i = 0; i < buttons.length; i += 1) {
          buttons[i].classList.toggle("is-active", presets[i].id === activePreset.id);
        }
        adviceBadge.textContent = activePreset.advice;
        lab.setSpec(activePreset.spec + (lab.getSpeed() === 0.25 ? " /* 0.25x */" : ""));

        var isBar = activePreset.mode === "bar";
        spinner.style.display = isBar ? "none" : "block";
        barTrack.style.display = isBar ? "block" : "none";

        if (lab.isReducedMotion() && !explicit) {
          barFill.style.width = "65%";
          statusText.textContent = "모션 축소 감지: '다시 재생'으로 로딩 진행을 확인하세요.";
          return;
        }

        var start = performance.now();
        var totalMs = activePreset.ms / lab.getSpeed();
        wrap.setAttribute("aria-busy", "true");

        function tick(now) {
          var elapsed = now - start;
          var pct = Math.min(1, elapsed / totalMs);
          barFill.style.width = Math.round(pct * 100) + "%";
          statusText.textContent = pct < 1
            ? "데이터 불러오는 중... " + Math.round(pct * 100) + "%"
            : "✓ 로드 완료 (" + activePreset.ms + "ms)";
          if (pct < 1) {
            rafId = lab.trackRaf(window.requestAnimationFrame(tick));
          } else {
            wrap.setAttribute("aria-busy", "false");
          }
        }
        rafId = lab.trackRaf(window.requestAnimationFrame(tick));
      }

      lab.onReplay(function () { runSim(true); });
      lab.onSpeedChange(function () { runSim(true); });
      runSim(false);
      return lab;
    }
  });

  /* 5.3 Skeleton UI — Shimmer vs Spinner CLS Comparison */
  V.registerLiveDemo("ch05-03-skeleton-ui", {
    title: "Skeleton UI 쉬머 vs 스피너 레이아웃 안정성 비교",
    badge: "DO / DON'T",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "DO / DON'T",
        timed: true,
        initialSpec: "skeleton-ui: shimmer 1.3s ease-in-out infinite; cls: 0.00; preserve-aspect-ratio: true"
      });

      var split = L.createDoDont(lab.stage, {
        badTitle: "Don't · 빈 박스 + 스피너 (높이 점프)",
        goodTitle: "Do · Skeleton UI (구조 유지)"
      });

      var badCard = el("div", "lab58-skel-card");
      var goodCard = el("div", "lab58-skel-card");
      split.badEl.appendChild(badCard);
      split.goodEl.appendChild(goodCard);

      var timerId = 0;

      function renderLoaded(target, label) {
        target.innerHTML =
          '<div class="lab58-skel-row">' +
          '<div style="width:30px;height:30px;border-radius:50%;background:var(--cat-accent);color:var(--cat-on-accent,#fff);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0;">UX</div>' +
          '<div><div style="font-size:12px;font-weight:700;color:var(--on-surface);">프로필 카드 로드 완료</div>' +
          '<div class="lab58-note">' + label + "</div></div></div>";
      }

      function renderLoading() {
        lab.root.style.setProperty("--lab58-speed-mul", lab.getSpeed() === 0.25 ? "4" : "1");
        badCard.style.minHeight = "54px";
        badCard.innerHTML = '<div style="display:flex;justify-content:center;"><div class="lab58-spinner"></div></div>';

        goodCard.style.minHeight = "98px";
        goodCard.innerHTML =
          '<div class="lab58-skel-row">' +
          '<div class="lab58-skel-bone lab58-skel-avatar"></div>' +
          '<div style="flex:1;display:flex;flex-direction:column;gap:6px;">' +
          '<div class="lab58-skel-bone" style="height:11px;width:78%;"></div>' +
          '<div class="lab58-skel-bone" style="height:9px;width:52%;"></div>' +
          '</div></div>' +
          '<div class="lab58-skel-bone" style="height:12px;width:100%;"></div>';
      }

      function runCycle(explicit) {
        if (timerId) window.clearTimeout(timerId);
        renderLoading();
        lab.setSpec(
          "skeleton-ui: shimmer " + (lab.getSpeed() === 0.25 ? "5.2s" : "1.3s") + "; cls: 0.00; spinner-cls: 0.14"
        );
        if (lab.isReducedMotion() && !explicit) {
          return;
        }
        var delay = Math.round(1400 / lab.getSpeed());
        timerId = lab.trackTimer(window.setTimeout(function () {
          badCard.style.minHeight = "98px";
          renderLoaded(badCard, "높이 54px → 98px 급변 (CLS 발생)");
          renderLoaded(goodCard, "높이 98px 유지 (CLS 0.00)");
        }, delay));
      }

      var toggleBtn = el("button", "lab58-btn lab58-btn--primary", "로딩 → 완료 전환 다시 보기");
      toggleBtn.type = "button";
      toggleBtn.addEventListener("click", function () { runCycle(true); });
      lab.controls.appendChild(toggleBtn);

      lab.onReplay(function () { runCycle(true); });
      lab.onSpeedChange(function () { runCycle(true); });
      runCycle(false);
      return lab;
    }
  });

  /* 5.4 Error State & Fallback UI — Error -> Fallback -> Retry Recovery */
  V.registerLiveDemo("ch05-04-error-state-fallback-ui", {
    title: "Error State & Fallback UI 복구 플로우",
    badge: "LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "LAB",
        initialSpec: "error-state: status=ok; fallback-ui: ready; retry-strategy: manual-cta"
      });

      var card = el("div", "lab58-fallback-card is-ok");
      lab.stage.appendChild(card);

      var row = el("div", "lab58-btn-row");
      var failBtn = el("button", "lab58-btn lab58-btn--danger", "네트워크 오류(503) 유발");
      var resetBtn = el("button", "lab58-btn", "정상 상태로 초기화");
      failBtn.type = "button";
      resetBtn.type = "button";
      row.appendChild(failBtn);
      row.appendChild(resetBtn);
      lab.controls.appendChild(row);

      var retryCount = 0;

      function showOk() {
        card.className = "lab58-fallback-card is-ok";
        card.innerHTML =
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<strong style="font-size:13px;color:var(--on-surface);">결제 내역 (200 OK)</strong>' +
          '<span class="lab58-badge lab58-badge--ok">CONNECTED</span></div>' +
          '<p class="lab58-note">최근 거래 12건이 정상적으로 동기화되었습니다.' +
          (retryCount > 0 ? " (재시도 " + retryCount + "회 후 복구)" : "") + "</p>";
        lab.setSpec("error-state: status=200-ok; retries=" + retryCount + "; fallback-active=false");
      }

      function showError() {
        card.className = "lab58-fallback-card is-error";
        card.innerHTML = "";
        var top = el("div");
        top.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;";
        top.innerHTML =
          '<strong style="font-size:13px;color:var(--danger);">서버 연결이 일시적으로 끊겼습니다</strong>' +
          '<span class="lab58-badge lab58-badge--err">HTTP 503</span>';
        var reason = el("p", "lab58-note", "입력한 내용은 안전하게 유지됩니다. 잠시 후 다시 시도해 주세요.");
        var retryBtn = el("button", "lab58-btn lab58-btn--danger", "↻ 다시 시도 (Retry)");
        retryBtn.type = "button";
        retryBtn.addEventListener("click", function () {
          retryCount += 1;
          card.className = "lab58-fallback-card";
          card.innerHTML = '<div style="display:flex;align-items:center;gap:10px;"><div class="lab58-spinner" style="width:20px;height:20px;"></div><span class="lab58-note">재연결 시도 중...</span></div>';
          lab.setSpec("error-state: retrying; attempt=" + retryCount + "; preserve-user-input=true");
          lab.trackTimer(window.setTimeout(showOk, 650));
        });
        card.appendChild(top);
        card.appendChild(reason);
        card.appendChild(retryBtn);
        lab.setSpec('error-state: status=503; fallback-ui=error-card; recovery="retry-cta"; role="alert"');
      }

      failBtn.addEventListener("click", showError);
      resetBtn.addEventListener("click", function () { retryCount = 0; showOk(); });
      showOk();
      return lab;
    }
  });

  /* 5.5 Partial State — 3-Widget Isolated Error Boundary Dashboard */
  V.registerLiveDemo("ch05-05-partial-state", {
    title: "Partial State: 3-위젯 독립 에러 격리 대시보드",
    badge: "LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "LAB",
        initialSpec: "partial-state: widgets=3/3-ok; error-boundary=per-widget"
      });

      var widgets = [
        { id: 1, title: "오늘 매출", value: "₩4.82M", ok: true },
        { id: 2, title: "실시간 주문", value: "128건", ok: false },
        { id: 3, title: "전환율", value: "4.6%", ok: true }
      ];

      var grid = el("div", "lab58-widget-grid");
      lab.stage.appendChild(grid);

      function render() {
        grid.innerHTML = "";
        var okCount = 0;
        widgets.forEach(function (w) {
          if (w.ok) okCount += 1;
          var card = el("div", "lab58-widget" + (w.ok ? "" : " is-failed"));
          var head = el("div");
          head.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:4px;";
          head.innerHTML =
            '<span style="font-size:11px;font-weight:700;color:var(--on-surface);">' + w.title + "</span>" +
            '<span class="lab58-badge ' + (w.ok ? "lab58-badge--ok" : "lab58-badge--err") + '">' +
            (w.ok ? "OK" : "ERR") + "</span>";
          card.appendChild(head);

          if (w.ok) {
            card.appendChild(el("div", "lab58-widget-val", w.value));
            card.appendChild(el("span", "lab58-note", "정상 렌더링 유지"));
          } else {
            card.appendChild(el("span", "lab58-note", "API 타임아웃 (다른 위젯 영향 없음)"));
            var retry = el("button", "lab58-btn lab58-btn--danger", "↻ 재시도");
            retry.type = "button";
            retry.addEventListener("click", function () {
              w.ok = true;
              render();
            });
            card.appendChild(retry);
          }
          grid.appendChild(card);
        });

        lab.setSpec(
          "partial-state: ok=" + okCount + "/3; failed=" + (3 - okCount) + "; isolation=widget-error-boundary"
        );
      }

      var row = el("div", "lab58-btn-row");
      var failW2 = el("button", "lab58-btn lab58-btn--danger", "위젯 #2만 실패시키기");
      var failW3 = el("button", "lab58-btn", "위젯 #3도 실패시키기");
      var okAll = el("button", "lab58-btn lab58-btn--primary", "모두 복구");
      failW2.type = "button";
      failW3.type = "button";
      okAll.type = "button";
      failW2.addEventListener("click", function () { widgets[1].ok = false; render(); });
      failW3.addEventListener("click", function () { widgets[2].ok = false; render(); });
      okAll.addEventListener("click", function () { widgets.forEach(function (w) { w.ok = true; }); render(); });
      row.appendChild(failW2);
      row.appendChild(failW3);
      row.appendChild(okAll);
      lab.controls.appendChild(row);

      render();
      return lab;
    }
  });

  /* 5.6 Optimistic UI — Instant Apply vs Fail + Rollback */
  V.registerLiveDemo("ch05-06-optimistic-ui", {
    title: "Optimistic UI: 즉시 반영 vs 서버 실패 롤백",
    badge: "TIMELINE",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "TIMELINE",
        timed: true,
        initialSpec: "optimistic-ui: apply-ms=0ms; server-mode=success; rollback-on-error=true"
      });

      var liked = false;
      var count = 42;
      var failMode = false;
      var pending = false;

      var card = el("div", "lab58-opt-card");
      var left = el("div");
      left.innerHTML = '<strong style="font-size:12px;color:var(--on-surface);">디자인 시스템 토큰 가이드</strong>';
      var statusNote = el("p", "lab58-note", "좋아요를 눌러 0ms 즉시 반영을 확인하세요.");
      left.appendChild(statusNote);

      var likeBtn = el("button", "lab58-like-btn");
      likeBtn.type = "button";
      card.appendChild(left);
      card.appendChild(likeBtn);
      lab.stage.appendChild(card);

      var row = el("div", "lab58-btn-row");
      var okModeBtn = el("button", "lab58-btn is-active", "서버 응답: 200 성공");
      var errModeBtn = el("button", "lab58-btn", "서버 응답: 500 실패 (롤백)");
      okModeBtn.type = "button";
      errModeBtn.type = "button";
      row.appendChild(okModeBtn);
      row.appendChild(errModeBtn);
      lab.controls.appendChild(row);

      function syncUi() {
        likeBtn.classList.toggle("is-liked", liked);
        likeBtn.textContent = (liked ? "♥ " : "♡ ") + count;
        okModeBtn.classList.toggle("is-active", !failMode);
        errModeBtn.classList.toggle("is-active", failMode);
      }

      likeBtn.addEventListener("click", function () {
        if (pending) return;
        pending = true;
        var prevLiked = liked;
        var prevCount = count;

        liked = !liked;
        count = liked ? count + 1 : count - 1;
        syncUi();
        statusNote.textContent = "0ms 즉시 반영됨 · 서버 동기화 중...";
        lab.setSpec("optimistic-ui: ui-latency=0ms; pending=true; server-mode=" + (failMode ? "500-fail" : "200-ok"));

        var latency = Math.round(750 / lab.getSpeed());
        lab.trackTimer(window.setTimeout(function () {
          pending = false;
          if (failMode) {
            liked = prevLiked;
            count = prevCount;
            syncUi();
            statusNote.textContent = "✕ 서버 500 오류 → 이전 상태(" + count + ")로 자동 롤백됨";
            lab.setSpec("optimistic-ui: rolled-back=true; restored-count=" + count + "; toast=error");
          } else {
            statusNote.textContent = "✓ 서버 200 확인 완료 (UI 변경 유지)";
            lab.setSpec("optimistic-ui: confirmed=true; count=" + count + "; perceived-latency=0ms");
          }
        }, latency));
      });

      okModeBtn.addEventListener("click", function () { failMode = false; syncUi(); });
      errModeBtn.addEventListener("click", function () { failMode = true; syncUi(); });
      lab.onReplay(function () { likeBtn.click(); });
      syncUi();
      return lab;
    }
  });

  /* 5.7 Interactive States — 6-State Matrix + Enlarged Preview & A11y Spec */
  V.registerLiveDemo("ch05-07-interactive-states", {
    title: "Interactive States 6종 상태 매트릭스 인스펙터",
    badge: "LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "LAB",
        initialSpec: "button { background: var(--surface); border: 1.5px solid var(--border); } /* a11y: WCAG 1.4.3 >=4.5:1 */"
      });

      var states = [
        {
          id: "default",
          label: "Default",
          pseudo: "button",
          a11y: "WCAG 1.4.3 텍스트 대비 >=4.5:1 · 테두리 UI 대비 >=3:1",
          desc: "기본 정지 상태 · 클릭 가능한 버튼임을 테두리와 배경 대비로 전달",
          spec: "button { background: var(--surface); border: 1.5px solid var(--border); } /* a11y: text >=4.5:1, ui >=3:1 */"
        },
        {
          id: "hover",
          label: "Hover",
          pseudo: ":hover",
          a11y: "포인터 피드백 전용 · 터치/키보드 전용 사용자에게 핵심 정보 은닉 금지",
          desc: "포인터 진입 · 배경 틴트 + 테두리 강조 + 1px 미세 부상",
          spec: "button:hover { background: var(--cat-accent-soft); border-color: var(--cat-accent); transform: translateY(-1px); } /* a11y: pointer-only */"
        },
        {
          id: "focus",
          label: "Focus",
          pseudo: ":focus-visible",
          a11y: "WCAG 2.4.7 / 2.4.11: 3px 외곽 포커스 링 + 2px 오프셋(인접 배경 대비 >=3:1)",
          desc: "키보드 탐색 포커스 · 마우스 클릭 노이즈 없이 키보드에만 선명한 링 노출",
          spec: "button:focus-visible { outline: 3px solid var(--focus-ring); outline-offset: 2px; } /* a11y: WCAG 2.4.11 >=3:1 */"
        },
        {
          id: "active",
          label: "Active",
          pseudo: ":active",
          a11y: "눌림 순간 즉각 피드백 · reduced-motion 환경에서도 색상 반전 유지",
          desc: "클릭/터치 눌림 순간 · 채움 색상 반전 + 0.96 스케일 압축",
          spec: "button:active { background: var(--cat-accent); color: var(--cat-on-accent); transform: scale(0.96); } /* a11y: instant press feedback */"
        },
        {
          id: "disabled",
          label: "Disabled",
          pseudo: ":disabled",
          a11y: "WCAG 1.4.3 대비 예외(면제) · 단, disabled 속성 + cursor: not-allowed로 비활성 이유 안내 권장",
          desc: "조작 불가 상태 · opacity 0.42 감쇠 + 포인터 이벤트 차단",
          spec: "button:disabled { opacity: 0.42; cursor: not-allowed; pointer-events: none; } /* a11y: WCAG 1.4.3 contrast-exempt */"
        },
        {
          id: "selected",
          label: "Selected",
          pseudo: '[aria-pressed="true"]',
          a11y: "색상 외 내부 링/체크 마크 이중 단서 + aria-pressed='true'로 스크린리더 전달",
          desc: "토글 선택 유지 · 내부 1px 링 + 소프트 배경으로 활성 상태 고정",
          spec: 'button[aria-pressed="true"] { background: var(--cat-accent-soft); box-shadow: inset 0 0 0 1px var(--cat-accent); } /* a11y: aria-pressed */'
        }
      ];

      var stageBox = el("div", "lab58-state-stage");
      var matrix = el("div", "lab58-state-matrix");
      var activeId = "default";

      var cells = states.map(function (st) {
        var cell = el("button", "lab58-state-cell");
        cell.type = "button";
        cell.setAttribute("data-state-id", st.id);
        var mini = el("span", "lab58-state-mini", st.label);
        mini.setAttribute("data-sim", st.id);
        var code = el("code", "lab58-state-pseudo", st.pseudo);
        cell.appendChild(mini);
        cell.appendChild(code);
        cell.addEventListener("click", function () {
          activeId = st.id;
          render();
        });
        matrix.appendChild(cell);
        return cell;
      });

      var previewBox = el("div", "lab58-state-preview");
      var previewHead = el("div", "lab58-state-preview-head");
      var pseudoBadge = el("code", "lab58-badge lab58-badge--accent");
      var stateTitle = el("span", "lab58-state-preview-title");
      previewHead.appendChild(stateTitle);
      previewHead.appendChild(pseudoBadge);

      var targetBtn = el("button", "lab58-demo-target lab58-demo-target--xl", "저장하기 (Save)");
      targetBtn.type = "button";
      var descEl = el("p", "lab58-note");
      var a11yEl = el("p", "lab58-state-a11y");

      previewBox.appendChild(previewHead);
      previewBox.appendChild(targetBtn);
      previewBox.appendChild(descEl);
      previewBox.appendChild(a11yEl);

      stageBox.appendChild(matrix);
      stageBox.appendChild(previewBox);
      lab.stage.appendChild(stageBox);

      var hintRow = el("div", "lab58-btn-row");
      var cycleBtn = el("button", "lab58-btn", "다음 상태 순환 →");
      cycleBtn.type = "button";
      cycleBtn.addEventListener("click", function () {
        var idx = 0;
        for (var i = 0; i < states.length; i += 1) {
          if (states[i].id === activeId) {
            idx = (i + 1) % states.length;
            break;
          }
        }
        activeId = states[idx].id;
        render();
      });
      hintRow.appendChild(cycleBtn);
      lab.controls.appendChild(hintRow);

      function render() {
        var st = states[0];
        for (var i = 0; i < states.length; i += 1) {
          var isSel = states[i].id === activeId;
          cells[i].classList.toggle("is-active", isSel);
          cells[i].setAttribute("aria-pressed", isSel ? "true" : "false");
          if (isSel) st = states[i];
        }
        targetBtn.setAttribute("data-sim", st.id);
        targetBtn.disabled = st.id === "disabled";
        targetBtn.setAttribute("aria-pressed", st.id === "selected" ? "true" : "false");
        targetBtn.textContent = st.id === "selected" ? "✓ 저장됨 (Selected)" : "저장하기 (Save)";
        stateTitle.textContent = "확대 프리뷰 · " + st.label;
        pseudoBadge.textContent = st.pseudo;
        descEl.textContent = st.desc;
        a11yEl.textContent = "A11y · " + st.a11y;
        lab.setSpec(st.spec);
      }

      render();
      return lab;
    }
  });

  /* 5.8 Indeterminate State — Real Tri-State Checkbox Tree */
  V.registerLiveDemo("ch05-08-indeterminate-state", {
    title: "Indeterminate State: 진짜 3-상태(Tri-State) 체크박스",
    badge: "LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "LAB",
        initialSpec: 'checkbox.indeterminate = true; aria-checked="mixed"; selected=1/3'
      });

      var tree = el("div", "lab58-tree");
      var parentLabel = el("label", "lab58-tree-parent");
      var parentCb = document.createElement("input");
      parentCb.type = "checkbox";
      var parentText = el("span", "", "전체 알림 채널 선택");
      var stateBadge = el("span", "lab58-badge lab58-badge--accent", "indeterminate");
      parentLabel.appendChild(parentCb);
      parentLabel.appendChild(parentText);
      parentLabel.appendChild(stateBadge);

      var childWrap = el("div", "lab58-tree-children");
      var labels = ["이메일 알림", "슬랙 웹훅", "모바일 푸시"];
      var childCbs = labels.map(function (txt, idx) {
        var lbl = el("label", "lab58-tree-item");
        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = idx === 0;
        lbl.appendChild(cb);
        lbl.appendChild(el("span", "", txt));
        childWrap.appendChild(lbl);
        return cb;
      });

      tree.appendChild(parentLabel);
      tree.appendChild(childWrap);
      lab.stage.appendChild(tree);

      function syncParent() {
        var count = 0;
        for (var i = 0; i < childCbs.length; i += 1) {
          if (childCbs[i].checked) count += 1;
        }
        var isIndet = count > 0 && count < childCbs.length;
        parentCb.checked = count === childCbs.length;
        parentCb.indeterminate = isIndet;
        var ariaVal = isIndet ? "mixed" : (parentCb.checked ? "true" : "false");
        parentCb.setAttribute("aria-checked", ariaVal);
        stateBadge.textContent = isIndet ? "indeterminate (-)" : (parentCb.checked ? "checked (✓)" : "unchecked");
        lab.setSpec(
          "parent.indeterminate = " + isIndet + '; aria-checked="' + ariaVal + '"; selected=' + count + "/" + childCbs.length
        );
      }

      parentCb.addEventListener("change", function () {
        var next = parentCb.checked;
        for (var i = 0; i < childCbs.length; i += 1) {
          childCbs[i].checked = next;
        }
        syncParent();
      });
      childCbs.forEach(function (cb) {
        cb.addEventListener("change", syncParent);
      });

      syncParent();
      return lab;
    }
  });

  /* 5.9 Inline Validation — Do/Don't Live vs On-Blur Validation */
  V.registerLiveDemo("ch05-09-inline-validation", {
    title: "Inline Validation: 즉각 잔소리(Don't) vs Blur+수정즉시해제(Do)",
    badge: "DO / DON'T",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "DO / DON'T",
        initialSpec: 'validation: reward-early-punish-late; trigger="blur + live-clear"; aria-invalid="false"'
      });

      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      var split = L.createDoDont(lab.stage, {
        badTitle: "Don't · 첫 글자부터 즉시 에러",
        goodTitle: "Do · Blur 시 검증 + 수정 시 즉시 해제"
      });

      /* Bad side */
      var badField = el("div", "lab58-field");
      badField.appendChild(el("label", "lab58-label", "이메일 (키 입력마다 즉시 경고)"));
      var badInput = el("input", "lab58-input");
      badInput.type = "email";
      badInput.placeholder = "user@domain.com";
      var badMsg = el("div", "lab58-field-msg");
      badField.appendChild(badInput);
      badField.appendChild(badMsg);
      split.badEl.appendChild(badField);

      badInput.addEventListener("input", function () {
        var ok = emailRe.test(badInput.value.trim());
        badInput.classList.toggle("is-invalid", !ok);
        badInput.classList.toggle("is-valid", ok);
        badMsg.className = "lab58-field-msg " + (ok ? "is-ok" : "is-err");
        badMsg.textContent = ok ? "✓ 유효한 이메일" : "✕ 올바른 이메일 형식이 아닙니다!";
      });

      /* Good side */
      var goodField = el("div", "lab58-field");
      goodField.appendChild(el("label", "lab58-label", "이메일 (포커스 해제 시 검증)"));
      var goodInput = el("input", "lab58-input");
      goodInput.type = "email";
      goodInput.placeholder = "user@domain.com";
      var goodMsg = el("div", "lab58-field-msg");
      goodField.appendChild(goodInput);
      goodField.appendChild(goodMsg);
      split.goodEl.appendChild(goodField);

      var touched = false;
      function validateGood(fromBlur) {
        var val = goodInput.value.trim();
        var ok = emailRe.test(val);
        if (fromBlur) touched = true;
        if (ok) {
          goodInput.classList.remove("is-invalid");
          goodInput.classList.add("is-valid");
          goodInput.setAttribute("aria-invalid", "false");
          goodMsg.className = "lab58-field-msg is-ok";
          goodMsg.textContent = "✓ 사용 가능한 이메일 형식입니다";
          lab.setSpec('validation: state=valid; trigger="live-reward"; aria-invalid="false"');
        } else if (touched && val.length > 0) {
          goodInput.classList.add("is-invalid");
          goodInput.classList.remove("is-valid");
          goodInput.setAttribute("aria-invalid", "true");
          goodMsg.className = "lab58-field-msg is-err";
          goodMsg.textContent = "✕ @와 도메인(.com 등)을 포함해 주세요";
          lab.setSpec('validation: state=invalid; trigger="on-blur"; aria-invalid="true"; aria-describedby="email-err"');
        } else {
          goodInput.classList.remove("is-invalid", "is-valid");
          goodMsg.textContent = "";
        }
      }

      goodInput.addEventListener("blur", function () { validateGood(true); });
      goodInput.addEventListener("input", function () { validateGood(false); });

      var fillBtn = el("button", "lab58-btn", "샘플 입력 테스트 ('dev@')");
      fillBtn.type = "button";
      fillBtn.addEventListener("click", function () {
        badInput.value = "dev@";
        badInput.dispatchEvent(new Event("input"));
        goodInput.value = "dev@";
        goodInput.dispatchEvent(new Event("input"));
        lab.setSpec('validation: typing="dev@"; bad=premature-error; good=silent-until-blur');
      });
      lab.controls.appendChild(fillBtn);
      return lab;
    }
  });

  /* 5.10 Dirty State & Unsaved Changes Guard */
  V.registerLiveDemo("ch05-10-dirty-state-unsaved-changes-guard", {
    title: "Dirty State & 미저장 변경사항 이탈 가드",
    badge: "LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "LAB",
        initialSpec: "dirty-state: isDirty=false; beforeunload-guard=inactive"
      });

      var savedName = "김디자이너";
      var dirty = false;

      var wrap = el("div", "lab58-dirty-wrap");
      var top = el("div");
      top.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;";
      var badge = el("span", "lab58-badge lab58-badge--ok", "Clean · 저장됨");
      var navStatus = el("span", "lab58-note", "현재 페이지: /settings/profile");
      top.appendChild(navStatus);
      top.appendChild(badge);

      var field = el("div", "lab58-field");
      field.appendChild(el("label", "lab58-label", "표시 이름 (수정하면 Dirty 상태로 전환)"));
      var input = el("input", "lab58-input");
      input.type = "text";
      input.value = savedName;
      field.appendChild(input);

      var guardBox = el("div", "lab58-guard-modal");
      guardBox.hidden = true;
      guardBox.setAttribute("role", "alertdialog");
      guardBox.innerHTML =
        '<strong style="font-size:12px;color:var(--warning);">⚠ 저장하지 않은 변경사항이 있습니다</strong>' +
        '<p class="lab58-note">지금 페이지를 이동하면 수정한 내용이 사라집니다.</p>';
      var guardBtns = el("div", "lab58-btn-row");
      var stayBtn = el("button", "lab58-btn lab58-btn--primary", "계속 편집");
      var discardBtn = el("button", "lab58-btn lab58-btn--danger", "변경 버리고 이동");
      stayBtn.type = "button";
      discardBtn.type = "button";
      guardBtns.appendChild(stayBtn);
      guardBtns.appendChild(discardBtn);
      guardBox.appendChild(guardBtns);

      wrap.appendChild(top);
      wrap.appendChild(field);
      wrap.appendChild(guardBox);
      lab.stage.appendChild(wrap);

      var ctrlRow = el("div", "lab58-btn-row");
      var saveBtn = el("button", "lab58-btn lab58-btn--primary", "저장하기");
      var leaveBtn = el("button", "lab58-btn", "페이지 이동 →");
      saveBtn.type = "button";
      leaveBtn.type = "button";
      ctrlRow.appendChild(saveBtn);
      ctrlRow.appendChild(leaveBtn);
      lab.controls.appendChild(ctrlRow);

      function sync() {
        dirty = input.value !== savedName;
        badge.className = "lab58-badge " + (dirty ? "lab58-badge--warn" : "lab58-badge--ok");
        badge.textContent = dirty ? "● Dirty · 미저장" : "✓ Clean · 저장됨";
        saveBtn.disabled = !dirty;
        lab.setSpec("dirty-state: isDirty=" + dirty + "; beforeunload-guard=" + (dirty ? "armed" : "inactive"));
      }

      input.addEventListener("input", function () {
        guardBox.hidden = true;
        sync();
      });
      saveBtn.addEventListener("click", function () {
        savedName = input.value;
        guardBox.hidden = true;
        navStatus.textContent = "✓ 저장 완료 (/settings/profile)";
        sync();
      });
      leaveBtn.addEventListener("click", function () {
        if (dirty) {
          guardBox.hidden = false;
          lab.setSpec("dirty-state: navigation-blocked=true; dialog=unsaved-changes-guard");
        } else {
          navStatus.textContent = "→ /dashboard 로 안전하게 이동됨";
        }
      });
      stayBtn.addEventListener("click", function () {
        guardBox.hidden = true;
        input.focus();
      });
      discardBtn.addEventListener("click", function () {
        input.value = savedName;
        guardBox.hidden = true;
        navStatus.textContent = "→ 변경 폐기 후 /dashboard 이동됨";
        sync();
      });

      sync();
      return lab;
    }
  });

  /* ==========================================================================
     4. CHAPTER 8 MOTION & INTERACTION — 9/9 PRECISION PHYSICS & TIMELINE LABS
     ========================================================================== */

  /* 8.1 Micro-interaction — Heart Burst, Copy Check Morph, Toggle Pill */
  V.registerLiveDemo("ch08-01-micro-interaction", {
    title: "Micro-interaction 3종 피드백 (Like · Copy · Toggle)",
    badge: "LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "LAB",
        timed: true,
        initialSpec: "micro-interaction: duration=220ms; easing=cubic-bezier(0.34, 1.56, 0.64, 1); speed=1x"
      });

      var grid = el("div", "lab58-micro-grid");

      /* Tile 1: Like Heart */
      var t1 = el("div", "lab58-micro-tile");
      var heartBtn = el("button", "lab58-heart-btn", "♡");
      heartBtn.type = "button";
      heartBtn.setAttribute("aria-label", "좋아요 토글");
      t1.appendChild(heartBtn);
      t1.appendChild(el("span", "lab58-note", "Heart Burst"));

      /* Tile 2: Copy Check Morph */
      var t2 = el("div", "lab58-micro-tile");
      var copyBtn = el("button", "lab58-btn", "복사하기");
      copyBtn.type = "button";
      t2.appendChild(copyBtn);
      t2.appendChild(el("span", "lab58-note", "Copy → Check"));

      /* Tile 3: Toggle Pill */
      var t3 = el("div", "lab58-micro-tile");
      var sw = el("button", "lab58-pill-switch");
      sw.type = "button";
      sw.setAttribute("role", "switch");
      sw.setAttribute("aria-checked", "false");
      sw.setAttribute("aria-label", "알림 스위치");
      sw.appendChild(el("span", "lab58-pill-knob"));
      t3.appendChild(sw);
      t3.appendChild(el("span", "lab58-note", "Spring Switch"));

      grid.appendChild(t1);
      grid.appendChild(t2);
      grid.appendChild(t3);
      lab.stage.appendChild(grid);

      function syncSpeed() {
        var mul = lab.getSpeed() === 0.25 ? 4 : 1;
        lab.root.style.setProperty("--lab58-speed-mul", String(mul));
      }

      heartBtn.addEventListener("click", function () {
        var liked = heartBtn.classList.toggle("is-liked");
        heartBtn.textContent = liked ? "♥" : "♡";
        lab.setSpec("micro-interaction: heart-burst; keyframes=scale(1 -> 1.36 -> 0.92 -> 1); duration=" + Math.round(340 / lab.getSpeed()) + "ms");
      });

      copyBtn.addEventListener("click", function () {
        copyBtn.classList.add("lab58-btn--primary");
        copyBtn.textContent = "✓ 복사됨";
        lab.setSpec("micro-interaction: copy-morph; feedback-hold=" + Math.round(1100 / lab.getSpeed()) + "ms");
        lab.trackTimer(window.setTimeout(function () {
          copyBtn.classList.remove("lab58-btn--primary");
          copyBtn.textContent = "복사하기";
        }, Math.round(1100 / lab.getSpeed())));
      });

      sw.addEventListener("click", function () {
        var on = sw.getAttribute("aria-checked") !== "true";
        sw.setAttribute("aria-checked", on ? "true" : "false");
        lab.setSpec("micro-interaction: toggle-pill; checked=" + on + "; transition=220ms cubic-bezier(0.34, 1.56, 0.64, 1)");
      });

      lab.onSpeedChange(syncSpeed);
      lab.onReplay(function () {
        syncSpeed();
        heartBtn.click();
        sw.click();
      });
      syncSpeed();
      return lab;
    }
  });

  /* 8.2 Easing / Timing Function — Curve SVG + 1x/0.25x Track */
  V.registerLiveDemo("ch08-02-easing-timing-function", {
    title: "Easing 가속·감속 곡선 & 실시간 모션 트랙",
    badge: "TIMELINE",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "TIMELINE",
        timed: true,
        initialSpec: "transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1); /* ease-out */"
      });

      var presets = [
        { id: "linear", label: "linear", pts: [0, 0, 1, 1], note: "등속 이동 (기계적·로딩 바 용도)" },
        { id: "ease-out", label: "ease-out", pts: [0.22, 1, 0.36, 1], note: "빠르게 진입 후 자연 감속 (등장 권장)" },
        { id: "ease-in", label: "ease-in", pts: [0.64, 0, 0.78, 0], note: "느리게 출발 후 가속 (화면 퇴장 용도)" },
        { id: "ease-in-out", label: "ease-in-out", pts: [0.65, 0, 0.35, 1], note: "양끝 감속 (화면 내 위치 전환)" },
        { id: "emphasised", label: "emphasised", pts: [0.2, 0, 0, 1], note: "M3 표준 강조 곡선 (극적 감속)" }
      ];
      var current = presets[1];
      var rafId = 0;

      var layout = el("div", "lab58-motion-layout");
      var curveBox = el("div", "lab58-curve-box");
      var trackWrap = el("div", "lab58-track-wrap");
      var track = el("div", "lab58-track");
      track.appendChild(el("div", "lab58-track-target"));
      var ball = el("div", "lab58-ball");
      track.appendChild(ball);
      var noteEl = el("p", "lab58-note");
      trackWrap.appendChild(track);
      trackWrap.appendChild(noteEl);
      layout.appendChild(curveBox);
      layout.appendChild(trackWrap);
      lab.stage.appendChild(layout);

      var btnRow = el("div", "lab58-btn-row");
      var btns = presets.map(function (p) {
        var b = el("button", "lab58-btn", p.label);
        b.type = "button";
        b.addEventListener("click", function () {
          current = p;
          play(true);
        });
        btnRow.appendChild(b);
        return b;
      });
      lab.controls.appendChild(btnRow);

      function renderCurve() {
        var pts = [];
        var c = current.pts;
        for (var i = 0; i <= 40; i += 1) {
          var t = i / 40;
          pts.push({ t: t, x: L.cubicBezier(c[0], c[1], c[2], c[3], t) });
        }
        curveBox.innerHTML = L.buildCurveSvg(pts, { width: 220, height: 96, minY: 0, maxY: 1, label: current.label + " curve" });
      }

      function play(explicit) {
        if (rafId) window.cancelAnimationFrame(rafId);
        for (var i = 0; i < btns.length; i += 1) {
          btns[i].classList.toggle("is-active", presets[i].id === current.id);
        }
        renderCurve();
        var c = current.pts;
        var baseMs = 700;
        noteEl.textContent = current.label + " — " + current.note;
        lab.setSpec(
          "transition: transform " + baseMs + "ms cubic-bezier(" + c.join(", ") + "); /* " + current.label + " */"
        );

        var maxDist = Math.max(120, track.clientWidth - 40);
        if (lab.isReducedMotion() && !explicit) {
          ball.style.transform = "translateX(" + maxDist + "px)";
          return;
        }

        var start = performance.now();
        var dur = baseMs / lab.getSpeed();
        function step(now) {
          var t = Math.min(1, (now - start) / dur);
          var y = L.cubicBezier(c[0], c[1], c[2], c[3], t);
          ball.style.transform = "translateX(" + (y * maxDist).toFixed(1) + "px)";
          if (t < 1) {
            rafId = lab.trackRaf(window.requestAnimationFrame(step));
          }
        }
        rafId = lab.trackRaf(window.requestAnimationFrame(step));
      }

      lab.onReplay(function () { play(true); });
      lab.onSpeedChange(function () { play(true); });
      play(false);
      return lab;
    }
  });

  /* 8.3 Spring Physics — Stiffness / Damping / Mass Sliders + Curve + Ball */
  V.registerLiveDemo("ch08-03-spring-physics", {
    title: "Spring Physics: Stiffness · Damping · Mass 물리 시뮬레이터",
    badge: "TIMELINE",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "TIMELINE",
        timed: true,
        initialSpec: "spring(stiffness: 260, damping: 20, mass: 1.0) /* settle: 620ms, overshoot: 12% */"
      });

      var state = { stiffness: 260, damping: 20, mass: 1.0 };
      var rafId = 0;

      var layout = el("div", "lab58-motion-layout");
      var curveBox = el("div", "lab58-curve-box");
      var trackWrap = el("div", "lab58-track-wrap");
      var track = el("div", "lab58-track");
      track.appendChild(el("div", "lab58-track-target"));
      var ball = el("div", "lab58-ball");
      track.appendChild(ball);

      var metrics = el("div", "lab58-metrics-row");
      var settleBadge = el("span", "lab58-badge lab58-badge--accent");
      var overBadge = el("span", "lab58-badge");
      metrics.appendChild(settleBadge);
      metrics.appendChild(overBadge);

      trackWrap.appendChild(track);
      trackWrap.appendChild(metrics);
      layout.appendChild(curveBox);
      layout.appendChild(trackWrap);
      lab.stage.appendChild(layout);

      var sliderGrid = el("div", "lab58-slider-grid");
      lab.controls.appendChild(sliderGrid);

      L.createSlider(sliderGrid, {
        label: "Stiffness (탄성)",
        min: 80, max: 500, step: 10, value: state.stiffness,
        onChange: function (v) { state.stiffness = v; runSpring(true); }
      });
      L.createSlider(sliderGrid, {
        label: "Damping (감쇠)",
        min: 8, max: 45, step: 1, value: state.damping,
        onChange: function (v) { state.damping = v; runSpring(true); }
      });
      L.createSlider(sliderGrid, {
        label: "Mass (질량)",
        min: 0.5, max: 3.0, step: 0.1, value: state.mass,
        formatValue: function (v) { return Number(v).toFixed(1); },
        onChange: function (v) { state.mass = v; runSpring(true); }
      });

      function runSpring(explicit) {
        if (rafId) window.cancelAnimationFrame(rafId);
        var sim = L.simulateSpring({
          stiffness: state.stiffness,
          damping: state.damping,
          mass: state.mass,
          durationMs: 1400,
          steps: 70
        });
        curveBox.innerHTML = L.buildCurveSvg(sim.samples, {
          width: 220, height: 96, minY: -0.1, maxY: Math.max(1.35, sim.peak + 0.1), label: "Spring physics curve"
        });
        settleBadge.textContent = "Settle " + sim.settleMs + "ms";
        overBadge.textContent = "Overshoot " + sim.overshoot + "%";
        lab.setSpec(
          "spring(stiffness: " + state.stiffness + ", damping: " + state.damping + ", mass: " +
          state.mass.toFixed(1) + ") /* settle: " + sim.settleMs + "ms, overshoot: " + sim.overshoot + "% */"
        );

        var targetX = Math.max(110, (track.clientWidth || 180) - 52);
        if (lab.isReducedMotion() && !explicit) {
          ball.style.transform = "translateX(" + targetX + "px)";
          return;
        }

        var start = performance.now();
        var dur = sim.durationMs / lab.getSpeed();
        var samples = sim.samples;

        function tick(now) {
          var t = Math.min(1, (now - start) / dur);
          var fIdx = t * (samples.length - 1);
          var lo = Math.floor(fIdx);
          var hi = Math.min(samples.length - 1, lo + 1);
          var frac = fIdx - lo;
          var x = samples[lo].x + (samples[hi].x - samples[lo].x) * frac;
          ball.style.transform = "translateX(" + (x * targetX).toFixed(1) + "px)";
          if (t < 1) {
            rafId = lab.trackRaf(window.requestAnimationFrame(tick));
          }
        }
        rafId = lab.trackRaf(window.requestAnimationFrame(tick));
      }

      lab.onReplay(function () { runSpring(true); });
      lab.onSpeedChange(function () { runSpring(true); });
      runSpring(false);
      return lab;
    }
  });

  /* 8.4 Choreography & Stagger — All-at-once vs Staggered */
  V.registerLiveDemo("ch08-04-choreography-stagger", {
    title: "Choreography & Stagger: 동시 등장 vs 시차(ms) 비교",
    badge: "TIMELINE",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "TIMELINE",
        timed: true,
        initialSpec: "stagger-delay: 50ms; item-duration: 280ms; total-sequence: 430ms;"
      });

      var delayMs = 50;
      var cols = el("div", "lab58-stagger-cols");

      function makePanel(title) {
        var p = el("div", "lab58-stagger-panel");
        p.appendChild(el("span", "lab58-note", title));
        var items = [];
        for (var i = 0; i < 4; i += 1) {
          var it = el("div", "lab58-stagger-item");
          it.innerHTML = "<span>Card #" + (i + 1) + "</span><span class='lab58-d-val'>0ms</span>";
          p.appendChild(it);
          items.push(it);
        }
        return { panel: p, items: items };
      }

      var flat = makePanel("All-at-once (0ms)");
      var stag = makePanel("Staggered");
      cols.appendChild(flat.panel);
      cols.appendChild(stag.panel);
      lab.stage.appendChild(cols);

      L.createSlider(lab.controls, {
        label: "Stagger Delay (항목당 지연)",
        min: 0, max: 120, step: 10, value: delayMs, unit: "ms",
        onChange: function (v) { delayMs = v; replay(true); }
      });

      function replay(explicit) {
        var mul = lab.getSpeed() === 0.25 ? 4 : 1;
        var itemDur = 280 * mul;
        var total = 280 + delayMs * 3;
        lab.setSpec(
          "animation-delay: calc(var(--index) * " + delayMs + "ms); duration: 280ms; total: " + total + "ms;"
        );

        for (var i = 0; i < 4; i += 1) {
          stag.items[i].querySelector(".lab58-d-val").textContent = "+" + (i * delayMs) + "ms";
        }
        if (lab.isReducedMotion() && !explicit) return;

        var allItems = flat.items.concat(stag.items);
        allItems.forEach(function (item) {
          item.style.transition = "none";
          item.classList.add("is-hidden");
        });

        lab.trackRaf(window.requestAnimationFrame(function () {
          lab.trackRaf(window.requestAnimationFrame(function () {
            flat.items.forEach(function (item) {
              item.style.transition = "opacity " + itemDur + "ms ease-out, transform " + itemDur + "ms ease-out";
              item.classList.remove("is-hidden");
            });
            stag.items.forEach(function (item, idx) {
              var d = idx * delayMs * mul;
              item.style.transition =
                "opacity " + itemDur + "ms ease-out " + d + "ms, transform " + itemDur + "ms ease-out " + d + "ms";
              item.classList.remove("is-hidden");
            });
          }));
        }));
      }

      lab.onReplay(function () { replay(true); });
      lab.onSpeedChange(function () { replay(true); });
      replay(false);
      return lab;
    }
  });

  /* 8.5 Affordance & Signifier — False Click vs Direct Hit + 3-Tier Signifier Toggle */
  V.registerLiveDemo("ch08-05-affordance-signifier", {
    title: "Affordance & Signifier: 오탐 클릭 vs 3단계 기표 비교",
    badge: "DO / DON'T",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "DO / DON'T",
        initialSpec: "signifier-tier: 3/3 (icon+button); cursor: grab/pointer; false-clicks: 0; direct-hits: 0"
      });

      var falseClicks = 0;
      var directHits = 0;
      var tier = 3; /* 1: none(plain), 2: underline+cursor, 3: icon+button */

      var statsBar = el("div", "lab58-sig-stats");
      var falseBadge = el("span", "lab58-sig-stat lab58-sig-stat--bad tabular-nums");
      var hitBadge = el("span", "lab58-sig-stat lab58-sig-stat--good tabular-nums");
      statsBar.appendChild(falseBadge);
      statsBar.appendChild(hitBadge);
      lab.stage.appendChild(statsBar);

      var split = L.createDoDont(lab.stage, {
        badTitle: "Don't · 무기표 평면 텍스트",
        goodTitle: "Do · 기표 3단계 시뮬레이터"
      });

      var badRow = el("div", "lab58-signifier-row lab58-signifier-row--plain");
      var badLabel = el("span", "", "우선순위 항목 1");
      var badHiddenAction = el("span", "lab58-sig-hidden-cta", "편집");
      badRow.appendChild(badLabel);
      badRow.appendChild(badHiddenAction);
      var badNote = el("p", "lab58-note", "어디가 클릭 영역인지 단서가 없어 주변 텍스트를 오탐 클릭하게 됨");
      badRow.addEventListener("click", function (ev) {
        if (ev.target === badHiddenAction) {
          falseClicks += 1;
          badNote.textContent = "숨겨진 '편집' 발견 — 하지만 외형 단서가 없어 탐색 비용이 큼";
        } else {
          falseClicks += 1;
          badNote.textContent = "오탐 클릭 발생 (" + falseClicks + "회) — 평면 텍스트는 클릭 가능 여부를 알 수 없음";
        }
        syncStats();
      });
      split.badEl.appendChild(badRow);
      split.badEl.appendChild(badNote);

      var goodRow = el("div", "lab58-signifier-row");
      var grip = el("span", "lab58-grip", "⋮⋮");
      var goodLabel = el("span", "lab58-sig-label", "우선순위 항목 1");
      var editBtn = el("button", "lab58-sig-cta", "✎ 편집");
      editBtn.type = "button";
      goodRow.appendChild(grip);
      goodRow.appendChild(goodLabel);
      goodRow.appendChild(editBtn);
      var goodNote = el("p", "lab58-note");

      goodRow.addEventListener("click", function (ev) {
        if (ev.target === editBtn || editBtn.contains(ev.target)) {
          if (tier === 1) {
            falseClicks += 1;
            goodNote.textContent = "1단계(무기표)에서는 버튼 단서가 없어 우연한 클릭으로 집계됨";
          } else {
            directHits += 1;
            goodNote.textContent =
              tier === 2
                ? "✓ 2단계(밑줄+커서) 단서로 즉시 성공 (" + directHits + "회)"
                : "✓ 3단계(아이콘+버튼) 명확한 기표로 망설임 없이 성공 (" + directHits + "회)";
          }
        } else {
          falseClicks += 1;
          goodNote.textContent = "오탐 클릭 — 행 본문이 아닌 편집 단서를 클릭해 보세요";
        }
        syncStats();
      });

      split.goodEl.appendChild(goodRow);
      split.goodEl.appendChild(goodNote);

      var tierDefs = [
        { id: 1, label: "1단계 · 무기표 텍스트", key: "none-plain-text", cursor: "default", note: "기표 없음: 밑줄·커서·아이콘이 모두 제거되어 Don't와 동일하게 모호함" },
        { id: 2, label: "2단계 · 밑줄+커서", key: "underline+pointer", cursor: "pointer", note: "중간 기표: 밑줄과 pointer 커서로 클릭 가능성 암시 (드래그 단서는 약함)" },
        { id: 3, label: "3단계 · 아이콘+버튼", key: "icon+button+grip", cursor: "grab/pointer", note: "강한 기표: 6점 그립(드래그) + 아이콘 버튼(클릭)으로 즉각 인지" }
      ];

      var ctrlRow = el("div", "lab58-btn-row");
      var tierBtns = tierDefs.map(function (td) {
        var b = el("button", "lab58-btn", td.label);
        b.type = "button";
        b.addEventListener("click", function () {
          tier = td.id;
          renderTier();
        });
        ctrlRow.appendChild(b);
        return b;
      });
      var resetBtn = el("button", "lab58-btn", "카운터 초기화");
      resetBtn.type = "button";
      resetBtn.addEventListener("click", function () {
        falseClicks = 0;
        directHits = 0;
        syncStats();
      });
      ctrlRow.appendChild(resetBtn);
      lab.controls.appendChild(ctrlRow);

      function syncStats() {
        falseBadge.textContent = "오탐 클릭 " + falseClicks + "회";
        hitBadge.textContent = "즉시 성공 " + directHits + "회";
        var td = tierDefs[tier - 1];
        lab.setSpec(
          "signifier-tier: " +
            tier +
            "/3 (" +
            td.key +
            "); cursor: " +
            td.cursor +
            "; false-clicks: " +
            falseClicks +
            "; direct-hits: " +
            directHits
        );
      }

      function renderTier() {
        var td = tierDefs[tier - 1];
        for (var i = 0; i < tierDefs.length; i += 1) {
          tierBtns[i].classList.toggle("is-active", tierDefs[i].id === tier);
          tierBtns[i].setAttribute("aria-pressed", tierDefs[i].id === tier ? "true" : "false");
        }
        goodRow.setAttribute("data-sig-tier", String(tier));
        grip.style.display = tier === 3 ? "inline-flex" : "none";
        editBtn.textContent = tier === 3 ? "✎ 편집" : "편집";
        goodNote.textContent = td.note;
        syncStats();
      }

      renderTier();
      return lab;
    }
  });

  /* 8.6 Gesture — Swipe-to-Archive with attachDrag + Range Slider Fallback */
  V.registerLiveDemo("ch08-06-gesture", {
    title: "Gesture: 스와이프 아카이브 (드래그 + 키보드 슬라이더)",
    badge: "LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "LAB",
        initialSpec: "gesture: swipe-right; offset: 0px; threshold: 100px; touch-action: none (handle-only)"
      });

      var THRESHOLD = 100;
      var MAX_X = 160;
      var offsetX = 0;
      var archived = false;

      var shell = el("div", "lab58-swipe-shell");
      var bg = el("div", "lab58-swipe-bg");
      var bgLabel = el("span", "", "← 오른쪽으로 밀어 보관 (임계치 100px)");
      var bgPct = el("span", "tabular-nums", "0%");
      bg.appendChild(bgLabel);
      bg.appendChild(bgPct);

      var card = el("div", "lab58-swipe-card");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", "오른쪽으로 스와이프하여 보관할 메일 카드");
      card.innerHTML =
        '<div><strong style="font-size:12px;color:var(--on-surface);">주간 디자인 리뷰 회의록</strong>' +
        '<div class="lab58-note">카드를 오른쪽으로 드래그하거나 아래 슬라이더로 조작하세요</div></div>' +
        '<span class="lab58-badge lab58-badge--accent">SWIPE →</span>';

      shell.appendChild(bg);
      shell.appendChild(card);
      lab.stage.appendChild(shell);

      var slider = L.createSlider(lab.controls, {
        label: "스와이프 거리 보조 슬라이더 (키보드/모바일)",
        min: 0, max: MAX_X, step: 2, value: 0, unit: "px",
        onChange: function (v) {
          setOffset(v, v >= THRESHOLD);
        }
      });

      var resetBtn = el("button", "lab58-btn", "카드 원위치");
      resetBtn.type = "button";
      resetBtn.addEventListener("click", function () {
        archived = false;
        setOffset(0, false);
        slider.setValue(0);
      });
      lab.controls.appendChild(resetBtn);

      function setOffset(x, commit) {
        offsetX = Math.max(0, Math.min(MAX_X, Math.round(x)));
        card.style.transform = "translateX(" + offsetX + "px)";
        var ratio = Math.min(100, Math.round((offsetX / THRESHOLD) * 100));
        bgPct.textContent = ratio + "%";
        if (commit && offsetX >= THRESHOLD) {
          archived = true;
          card.classList.add("is-archived");
          bgLabel.textContent = "✓ 아카이브 완료!";
        } else {
          archived = false;
          card.classList.remove("is-archived");
          bgLabel.textContent = offsetX >= THRESHOLD ? "✓ 놓으면 아카이브 실행!" : "→ 밀어서 보관 (임계치 100px)";
        }
        lab.setSpec(
          "gesture: swipe-x=" + offsetX + "px; threshold=" + THRESHOLD + "px; committed=" + archived + "; fallback=range-input"
        );
      }

      var dragStartOffset = 0;
      var detach = L.attachDrag(card, {
        boundsEl: shell,
        onStart: function () {
          dragStartOffset = offsetX;
          card.style.transition = "none";
        },
        onMove: function (m) {
          var next = Math.max(0, Math.min(MAX_X, dragStartOffset + m.dx));
          setOffset(next, false);
          slider.setValue(Math.round(next));
        },
        onEnd: function () {
          card.style.transition = "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)";
          if (offsetX >= THRESHOLD) {
            setOffset(MAX_X, true);
            slider.setValue(MAX_X);
          } else {
            setOffset(0, false);
            slider.setValue(0);
          }
        },
        onKeyStep: function (dir) {
          var next = Math.max(0, Math.min(MAX_X, offsetX + dir * 20));
          setOffset(next, next >= THRESHOLD);
          slider.setValue(next);
        }
      });
      lab.addCleanup(detach);
      return lab;
    }
  });

  /* 8.7 Haptic Feedback — Tactile Pattern Selector + Waveform Pulse */
  V.registerLiveDemo("ch08-07-haptic-feedback", {
    title: "Haptic Feedback: 4대 촉각 진동 파형 시뮬레이터",
    badge: "TIMELINE",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "TIMELINE",
        timed: true,
        initialSpec: "haptic: Light Tap; navigator.vibrate([15]); ios: UIImpactFeedbackGenerator(.light)"
      });

      var patterns = [
        { id: "light", label: "Light Tap", vib: [15], ios: "UIImpactFeedbackGenerator(.light)", wave: [0.2, 0.8, 0.3, 0.1, 0.1, 0.1, 0.1, 0.1] },
        { id: "success", label: "Success Double", vib: [20, 60, 35], ios: "UINotificationFeedbackGenerator(.success)", wave: [0.1, 0.7, 0.2, 0.1, 0.95, 0.5, 0.15, 0.1] },
        { id: "error", label: "Error Triple", vib: [40, 40, 40, 40, 50], ios: "UINotificationFeedbackGenerator(.error)", wave: [0.9, 0.15, 0.9, 0.15, 1.0, 0.2, 0.1, 0.1] },
        { id: "tick", label: "Selection Tick", vib: [8], ios: "UISelectionFeedbackGenerator()", wave: [0.1, 0.1, 0.55, 0.1, 0.1, 0.1, 0.1, 0.1] }
      ];
      var current = patterns[0];

      var stageWrap = el("div", "lab58-haptic-stage");
      var phone = el("div", "lab58-phone", "●");
      var waveBox = el("div", "lab58-wave-bars");
      var bars = [];
      for (var i = 0; i < 8; i += 1) {
        var bar = el("div", "lab58-wave-bar");
        waveBox.appendChild(bar);
        bars.push(bar);
      }
      stageWrap.appendChild(phone);
      stageWrap.appendChild(waveBox);
      lab.stage.appendChild(stageWrap);

      var row = el("div", "lab58-btn-row");
      var btns = patterns.map(function (p) {
        var b = el("button", "lab58-btn", p.label);
        b.type = "button";
        b.addEventListener("click", function () {
          current = p;
          trigger(true);
        });
        row.appendChild(b);
        return b;
      });
      lab.controls.appendChild(row);

      function trigger(explicit) {
        for (var i = 0; i < btns.length; i += 1) {
          btns[i].classList.toggle("is-active", patterns[i].id === current.id);
        }
        lab.setSpec(
          "haptic: " + current.label + "; navigator.vibrate([" + current.vib.join(",") + "]); ios: " + current.ios
        );

        var canVibrate =
          typeof navigator !== "undefined" &&
          typeof navigator.vibrate === "function" &&
          (!navigator.userActivation || navigator.userActivation.hasBeenActive);
        if (explicit && canVibrate) {
          try { navigator.vibrate(current.vib); } catch (_err) {}
        }

        var stepMs = Math.round(75 / lab.getSpeed());
        current.wave.forEach(function (amp, idx) {
          var h = Math.round(8 + amp * 36);
          if (lab.isReducedMotion() && !explicit) {
            bars[idx].style.height = h + "px";
            bars[idx].classList.toggle("is-hot", amp >= 0.5);
            return;
          }
          bars[idx].style.height = "8px";
          bars[idx].classList.remove("is-hot");
          lab.trackTimer(window.setTimeout(function () {
            bars[idx].style.height = h + "px";
            bars[idx].classList.toggle("is-hot", amp >= 0.5);
            if (amp >= 0.5) {
              phone.classList.add("is-buzzing");
              phone.style.transform = "translateX(" + (idx % 2 === 0 ? -3 : 3) + "px)";
            } else {
              phone.classList.remove("is-buzzing");
              phone.style.transform = "translateX(0)";
            }
          }, idx * stepMs));
        });

        if (!lab.isReducedMotion() || explicit) {
          lab.trackTimer(window.setTimeout(function () {
            phone.classList.remove("is-buzzing");
            phone.style.transform = "translateX(0)";
          }, current.wave.length * stepMs + 60));
        }
      }

      lab.onReplay(function () { trigger(true); });
      lab.onSpeedChange(function () { trigger(true); });
      trigger(false);
      return lab;
    }
  });

  /* 8.8 Debounce / Throttle — 3 Parallel Real-Time Event Timelines */
  V.registerLiveDemo("ch08-08-debounce-throttle", {
    title: "Debounce vs Throttle: 3-레인 실시간 이벤트 타임라인",
    badge: "TIMELINE",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "TIMELINE",
        timed: true,
        initialSpec: "debounce(300ms): 0 calls | throttle(300ms): 0 calls | raw: 0 events"
      });

      var delayMs = 300;
      var rawCount = 0;
      var debCount = 0;
      var thrCount = 0;
      var debTimer = 0;
      var lastThrTime = 0;
      var startTime = performance.now();
      var WINDOW_MS = 4500;

      var lanesWrap = el("div", "lab58-lanes");
      function makeLane(label) {
        var row = el("div", "lab58-lane");
        var lbl = el("span", "lab58-lane-label", label);
        var trk = el("div", "lab58-lane-track");
        var cnt = el("span", "lab58-lane-count", "0");
        row.appendChild(lbl);
        row.appendChild(trk);
        row.appendChild(cnt);
        lanesWrap.appendChild(row);
        return { track: trk, countEl: cnt };
      }

      var rawLane = makeLane("Raw");
      var debLane = makeLane("Debounce");
      var thrLane = makeLane("Throttle");
      lab.stage.appendChild(lanesWrap);

      var inputRow = el("div", "lab58-btn-row");
      var textInput = el("input", "lab58-input");
      textInput.style.flex = "1 1 140px";
      textInput.placeholder = "여기에 빠르게 타이핑하거나 버튼 연타...";
      var fireBtn = el("button", "lab58-btn lab58-btn--primary", "이벤트 발생 (+1)");
      var clearBtn = el("button", "lab58-btn", "초기화");
      fireBtn.type = "button";
      clearBtn.type = "button";
      inputRow.appendChild(textInput);
      inputRow.appendChild(fireBtn);
      inputRow.appendChild(clearBtn);
      lab.controls.appendChild(inputRow);

      L.createSlider(lab.controls, {
        label: "Delay / Interval (지연 간격)",
        min: 150, max: 600, step: 50, value: delayMs, unit: "ms",
        onChange: function (v) { delayMs = v; updateSpec(); }
      });

      function addDot(track, cls) {
        var elapsed = performance.now() - startTime;
        if (elapsed > WINDOW_MS) {
          startTime = performance.now();
          rawLane.track.innerHTML = "";
          debLane.track.innerHTML = "";
          thrLane.track.innerHTML = "";
          elapsed = 0;
        }
        var pct = Math.max(3, Math.min(97, (elapsed / WINDOW_MS) * 100));
        var dot = el("span", "lab58-dot " + cls);
        dot.style.left = pct.toFixed(1) + "%";
        track.appendChild(dot);
      }

      function updateSpec() {
        var saved = rawCount > 0 ? Math.round((1 - debCount / rawCount) * 100) : 0;
        lab.setSpec(
          "debounce(" + delayMs + "ms): " + debCount + " | throttle(" + delayMs + "ms): " + thrCount +
          " | raw: " + rawCount + " (절감 " + Math.max(0, saved) + "%)"
        );
      }

      function fireEvent() {
        var now = performance.now();
        var scaledDelay = Math.round(delayMs / lab.getSpeed());
        rawCount += 1;
        rawLane.countEl.textContent = String(rawCount);
        addDot(rawLane.track, "lab58-dot--raw");

        if (now - lastThrTime >= scaledDelay) {
          lastThrTime = now;
          thrCount += 1;
          thrLane.countEl.textContent = String(thrCount);
          addDot(thrLane.track, "lab58-dot--thr");
        }

        if (debTimer) window.clearTimeout(debTimer);
        debTimer = lab.trackTimer(window.setTimeout(function () {
          debCount += 1;
          debLane.countEl.textContent = String(debCount);
          addDot(debLane.track, "lab58-dot--deb");
          updateSpec();
        }, scaledDelay));

        updateSpec();
      }

      function resetAll() {
        if (debTimer) window.clearTimeout(debTimer);
        rawCount = 0; debCount = 0; thrCount = 0; lastThrTime = 0;
        startTime = performance.now();
        rawLane.track.innerHTML = ""; debLane.track.innerHTML = ""; thrLane.track.innerHTML = "";
        rawLane.countEl.textContent = "0"; debLane.countEl.textContent = "0"; thrLane.countEl.textContent = "0";
        textInput.value = "";
        updateSpec();
      }

      textInput.addEventListener("input", fireEvent);
      fireBtn.addEventListener("click", fireEvent);
      clearBtn.addEventListener("click", resetAll);

      lab.onReplay(function () {
        resetAll();
        var burst = [0, 90, 180, 270, 360, 820, 910];
        burst.forEach(function (t) {
          lab.trackTimer(window.setTimeout(fireEvent, Math.round(t / lab.getSpeed())));
        });
      });

      return lab;
    }
  });

  /* 8.9 Reduced Motion — Full Motion vs Cross-Fade Side-by-Side */
  V.registerLiveDemo("ch08-09-reduced-motion-prefers-reduced-motion", {
    title: "Reduced Motion: 큰 이동/확대 vs 크로스페이드 대체",
    badge: "DO / DON'T",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, {
        kind: "DO / DON'T",
        timed: true,
        initialSpec: "@media (prefers-reduced-motion: reduce) { .modal { transform: none; transition: opacity 150ms linear; } }"
      });

      var split = L.createDoDont(lab.stage, {
        badTitle: "Full Motion · 큰 이동 + 줌",
        goodTitle: "Reduced Motion · 부드러운 페이드"
      });

      var badBox = el("div", "lab58-rm-box");
      var badCard = el("div", "lab58-rm-card", "Zoom + Slide");
      badBox.appendChild(badCard);
      split.badEl.appendChild(badBox);

      var goodBox = el("div", "lab58-rm-box");
      var goodCard = el("div", "lab58-rm-card", "Opacity Cross-Fade");
      goodBox.appendChild(goodCard);
      split.goodEl.appendChild(goodBox);

      var osInfo = el("p", "lab58-note",
        lab.isReducedMotion()
          ? "현재 OS 설정: prefers-reduced-motion: reduce (활성 — 자동 재생 차단됨)"
          : "현재 OS 설정: prefers-reduced-motion: no-preference (표준 모션)"
      );
      lab.controls.appendChild(osInfo);

      function playTransition(explicit) {
        if (lab.isReducedMotion() && !explicit) return;
        var mul = lab.getSpeed() === 0.25 ? 4 : 1;
        badCard.style.transition = "none";
        badCard.style.opacity = "0";
        badCard.style.transform = "translateY(26px) scale(0.76)";

        goodCard.style.transition = "none";
        goodCard.style.opacity = "0";
        goodCard.style.transform = "none";

        lab.trackRaf(window.requestAnimationFrame(function () {
          lab.trackRaf(window.requestAnimationFrame(function () {
            badCard.style.transition =
              "transform " + (380 * mul) + "ms cubic-bezier(0.22, 1, 0.36, 1), opacity " + (280 * mul) + "ms ease";
            badCard.style.opacity = "1";
            badCard.style.transform = "translateY(0) scale(1)";

            goodCard.style.transition = "opacity " + (160 * mul) + "ms linear";
            goodCard.style.opacity = "1";
          }));
        }));

        lab.setSpec(
          "@media (prefers-reduced-motion: reduce) { transform: none; transition: opacity " +
          (160 * mul) + "ms linear; } /* os-reduce=" + lab.isReducedMotion() + " */"
        );
      }

      var triggerBtn = el("button", "lab58-btn lab58-btn--primary", "전환 비교 재생");
      triggerBtn.type = "button";
      triggerBtn.addEventListener("click", function () { playTransition(true); });
      lab.controls.appendChild(triggerBtn);

      lab.onReplay(function () { playTransition(true); });
      lab.onSpeedChange(function () { playTransition(true); });
      playTransition(false);
      return lab;
    }
  });
})();
