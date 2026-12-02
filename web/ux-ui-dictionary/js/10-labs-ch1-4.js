/* 10-labs-ch1-4.js — Ch1-4 Hover Motion Previews, 16 Upgraded + 10 New Labs */
(function () {
  "use strict";

  var V = window.UXDictVisuals;
  var L = window.UXDictLab;
  if (!V || !L) return;

  /* ==========================================================================
     PART 2. HOVER / FOCUS MOTION PREVIEWS (18 CH2-4 DYNAMIC CARDS)
     ========================================================================== */

  var motionMap = {
    "ch02-13-segmented-control": "lab14-mp-seg",
    "ch02-14-command-palette-cmd-k": "lab14-mp-cmdk",
    "ch02-15-stepper-wizard": "lab14-mp-stepper",
    "ch02-16-pagination-infinite-scroll-load-more": "lab14-mp-scroll",
    "ch03-01-hud-heads-up-display": "lab14-mp-hud",
    "ch03-06-modal-dialog": "lab14-mp-modal",
    "ch03-08-drawer-side-sheet": "lab14-mp-drawer",
    "ch03-09-bottom-sheet": "lab14-mp-sheet",
    "ch03-10-popover-dropdown": "lab14-mp-popover",
    "ch03-11-tooltip": "lab14-mp-tooltip",
    "ch03-12-toast-snackbar": "lab14-mp-toast",
    "ch03-15-fab-floating-action-button": "lab14-mp-fab",
    "ch03-17-pip-picture-in-picture": "lab14-mp-pip",
    "ch04-04-checkbox-radio-switch-toggle": "lab14-mp-switch",
    "ch04-05-slider-range-slider": "lab14-mp-slider",
    "ch04-09-virtualized-list": "lab14-mp-vlist",
    "ch04-10-accordion-collapsible": "lab14-mp-acc",
    "ch04-12-carousel": "lab14-mp-carousel"
  };

  Object.keys(motionMap).forEach(function (termId) {
    V.registerMotionPreview(termId, motionMap[termId]);
  });

  /* ==========================================================================
     PART 3. UPGRADE ALL 16 EXISTING CH1-4 LIVE DEMOS WITH UXDictLab SPEC STRIP
     ========================================================================== */

  /* 3.1 HUD & 4-Quadrant Game UI Matrix (5 IDs) */
  V.registerLiveDemo(
    [
      "ch03-01-hud-heads-up-display",
      "ch03-02-diegetic-ui-ui",
      "ch03-03-non-diegetic-ui",
      "ch03-04-spatial-ui-ui",
      "ch03-05-meta-ui-ui"
    ],
    {
      title: "HUD · 4분면 게임/공간 UI 시뮬레이터",
      badge: "4-QUADRANT LAB",
      mount: function (bodyEl, entry, app) {
        var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
        var modes = [
          {
            key: "diegetic",
            termId: "ch03-02-diegetic-ui-ui",
            title: "Diegetic UI",
            axes: "공간 O · 서사 O",
            badge: "DIEGETIC · 장비 홀로그램",
            spec: "layer: 3d-world-mesh; narrative: in-world; rig-gauge: spine-bar; holo-ammo: world-projected",
            caption: "캐릭터 등짝 게이지·무기 홀로그램 탄약처럼 3D 공간과 세계관 안에 실제 사물로 존재합니다."
          },
          {
            key: "nondiegetic",
            termId: "ch03-03-non-diegetic-ui",
            title: "Non-diegetic UI",
            axes: "공간 X · 서사 X",
            badge: "NON-DIEGETIC · 고정 HP·미니맵",
            spec: "layer: 2d-hud-fixed; safe-area-margin: 16px; widgets: hp-bar + minimap; contrast: >= 4.5:1",
            caption: "화면 모서리 고정 HP바·미니맵·점수판처럼 3D 공간과 세계관 바깥 평면에 고정된 전통 HUD입니다."
          },
          {
            key: "spatial",
            termId: "ch03-04-spatial-ui-ui",
            title: "Spatial UI",
            axes: "공간 O · 서사 X",
            badge: "SPATIAL · 3D 웨이포인트 핀",
            spec: "layer: 3d-billboard; narrative: non-diegetic; anchor: world-to-screen; waypoint: 42m",
            caption: "3D 오브젝트 위 웨이포인트 핀·머리 위 체력바처럼 3D 좌표에 붙어 있지만 세계관 속 사물은 아닙니다."
          },
          {
            key: "meta",
            termId: "ch03-05-meta-ui-ui",
            title: "Meta UI",
            axes: "공간 X · 서사 O",
            badge: "META · 피격 비네팅 오버레이",
            spec: "layer: 2d-fullscreen-overlay; narrative: in-world-feedback; effect: radial-vignette; pointer-events: none",
            caption: "피격 시 화면 가장자리 붉은 비네팅·물방울처럼 수치 대신 서사적 상태(부상)를 화면 연출로 전달합니다."
          }
        ];

        var entryId = entry && entry.id ? entry.id : "ch03-01-hud-heads-up-display";
        var nativeKey = "nondiegetic";
        if (entryId === "ch03-02-diegetic-ui-ui") nativeKey = "diegetic";
        else if (entryId === "ch03-03-non-diegetic-ui") nativeKey = "nondiegetic";
        else if (entryId === "ch03-04-spatial-ui-ui") nativeKey = "spatial";
        else if (entryId === "ch03-05-meta-ui-ui") nativeKey = "meta";

        var current = nativeKey;
        var criticalHp = entryId === "ch03-05-meta-ui-ui";

        var grid = document.createElement("div");
        grid.className = "demo15-hud-grid";

        var stateRow = document.createElement("div");
        stateRow.className = "lab14-row lab14-row--between";
        var hpBtn = document.createElement("button");
        hpBtn.type = "button";
        hpBtn.className = "live-pg-btn";
        var stateHint = document.createElement("span");
        stateHint.className = "lab14-pill";
        stateRow.appendChild(hpBtn);
        stateRow.appendChild(stateHint);

        var viewport = document.createElement("div");
        viewport.className = "lab14-hud-viewport";
        var captionEl = document.createElement("p");
        captionEl.className = "live-pg-caption";
        var buttons = {};

        function render() {
          var hpPct = criticalHp ? 24 : 82;
          hpBtn.textContent = criticalHp ? "체력 회복 (82%)" : "피격 시뮬레이션 (24%)";
          hpBtn.setAttribute("aria-pressed", criticalHp ? "true" : "false");
          stateHint.textContent = "HP " + hpPct + "% · " + (criticalHp ? "CRITICAL" : "NORMAL");
          stateHint.className = "lab14-pill " + (criticalHp ? "lab14-pill--bad" : "lab14-pill--ok");

          var activeMode = modes[0];
          for (var i = 0; i < modes.length; i += 1) {
            var m = modes[i];
            buttons[m.key].setAttribute("aria-pressed", m.key === current ? "true" : "false");
            if (m.key === current) {
              activeMode = m;
              captionEl.textContent = m.title + " (" + m.axes + ") — " + m.caption;
              lab.setSpec(m.spec + " | hp: " + hpPct + "%");
            }
          }

          viewport.setAttribute("data-hud-mode", current);
          viewport.setAttribute("data-hp-state", criticalHp ? "critical" : "normal");

          var html =
            '<div class="lab14-hud-sky"></div>' +
            '<div class="lab14-hud-floor"></div>' +
            '<div class="lab14-hud-mode-tag">' + activeMode.badge + "</div>";

          if (current === "diegetic") {
            html +=
              '<div class="lab14-hud-rig">' +
              '<div class="lab14-hud-rig-head"></div>' +
              '<div class="lab14-hud-rig-body">' +
              '<div class="lab14-hud-spine" aria-label="등짝 체력 게이지">' +
              '<div class="lab14-hud-spine-fill" style="height:' + hpPct + '%"></div>' +
              "</div>" +
              "</div>" +
              '<div class="lab14-hud-holo">' +
              '<span class="lab14-hud-holo-val">' + (criticalHp ? "06" : "24") + "/30</span>" +
              '<span class="lab14-hud-holo-sub">HOLO AMMO</span>' +
              "</div>" +
              "</div>";
          } else if (current === "nondiegetic") {
            html +=
              '<div class="lab14-hud-safe-frame"></div>' +
              '<div class="lab14-hud-nd-tl">' +
              '<div class="lab14-hud-nd-row"><span>HP</span><strong>' + hpPct + "/100</strong></div>" +
              '<div class="lab14-hud-nd-track"><div class="lab14-hud-nd-fill" style="width:' + hpPct + '%"></div></div>' +
              "</div>" +
              '<div class="lab14-hud-minimap" aria-label="미니맵">' +
              '<div class="lab14-hud-minimap-ring"></div>' +
              '<div class="lab14-hud-minimap-blip"></div>' +
              '<div class="lab14-hud-minimap-self"></div>' +
              '<span class="lab14-hud-minimap-lbl">N</span>' +
              "</div>" +
              '<div class="lab14-hud-nd-br">SCORE 1,420 · 24/120</div>';
          } else if (current === "spatial") {
            html +=
              '<div class="lab14-hud-waypoint">' +
              '<div class="lab14-hud-wp-diamond"><span>◆</span></div>' +
              '<div class="lab14-hud-wp-label">42m · OBJECTIVE</div>' +
              '<div class="lab14-hud-wp-stem"></div>' +
              "</div>" +
              '<div class="lab14-hud-npc">' +
              '<div class="lab14-hud-spatial-plate">' +
              '<span>Lv.14 Scout</span>' +
              '<div class="lab14-hud-spatial-hp"><div style="width:' + hpPct + '%"></div></div>' +
              "</div>" +
              '<div class="lab14-hud-npc-sil"></div>' +
              "</div>";
          } else {
            html +=
              '<div class="lab14-hud-meta-vig"></div>' +
              '<div class="lab14-hud-meta-drops" aria-hidden="true">' +
              "<span></span><span></span><span></span>" +
              "</div>" +
              '<div class="lab14-hud-meta-center">' +
              '<span class="lab14-hud-meta-pill">' +
              (criticalHp ? "CRITICAL DAMAGE · VIGNETTE 85%" : "LIGHT SCRATCH · VIGNETTE 32%") +
              "</span>" +
              "</div>";
          }

          viewport.innerHTML = html;
        }

        modes.forEach(function (m) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "demo15-hud-cell";
          var isEntryFocus = entryId !== "ch03-01-hud-heads-up-display" && m.key === nativeKey;
          btn.innerHTML =
            '<span class="demo15-hud-cell-title">' +
            m.title +
            (isEntryFocus ? ' <em class="lab14-hud-focus-dot">현재</em>' : "") +
            '</span><span class="demo15-hud-cell-axes">' +
            m.axes +
            "</span>";
          btn.addEventListener("click", function () {
            current = m.key;
            render();
          });
          buttons[m.key] = btn;
          grid.appendChild(btn);
        });

        hpBtn.addEventListener("click", function () {
          criticalHp = !criticalHp;
          render();
        });

        lab.stage.appendChild(viewport);
        lab.stage.appendChild(captionEl);
        lab.controls.appendChild(grid);
        lab.controls.appendChild(stateRow);
        render();
        return lab.cleanup;
      }
    }
  );

  /* 3.2 Modal / Dialog & Alert Dialog (2 IDs) */
  V.registerLiveDemo(["ch03-06-modal-dialog", "ch03-07-alert-dialog"], {
    title: "Modal vs Alert Dialog 동작 비교",
    badge: "OVERLAY LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var mode = entry && entry.id === "ch03-07-alert-dialog" ? "alert" : "modal";
      var isOpen = false;
      var lastAction = "아직 열지 않음";

      var controls = document.createElement("div");
      controls.className = "live-pg-controls";
      var btnModal = document.createElement("button");
      btnModal.type = "button";
      btnModal.className = "live-pg-btn";
      btnModal.textContent = "일반 Modal";
      var btnAlert = document.createElement("button");
      btnAlert.type = "button";
      btnAlert.className = "live-pg-btn";
      btnAlert.textContent = "경고 Alert Dialog";
      var btnOpen = document.createElement("button");
      btnOpen.type = "button";
      btnOpen.className = "demo15-btn demo15-btn--primary";
      controls.appendChild(btnModal);
      controls.appendChild(btnAlert);
      controls.appendChild(btnOpen);

      var frame = document.createElement("div");
      frame.className = "demo15-frame";
      var statusEl = document.createElement("div");
      statusEl.className = "demo15-status";

      function onKeyDown(ev) {
        if (ev.key === "Escape" && isOpen) {
          ev.stopPropagation();
          isOpen = false;
          lastAction = "Esc 키로 닫힘";
          render();
        }
      }
      document.addEventListener("keydown", onKeyDown, true);
      lab.addCleanup(function () {
        document.removeEventListener("keydown", onKeyDown, true);
      });

      function render() {
        btnModal.setAttribute("aria-pressed", mode === "modal" ? "true" : "false");
        btnAlert.setAttribute("aria-pressed", mode === "alert" ? "true" : "false");
        btnOpen.textContent = mode === "alert" ? "Alert 열기" : "모달 열기";
        statusEl.textContent = "상태: " + lastAction;
        lab.setSpec(
          mode === "alert"
            ? 'role="alertdialog"; aria-modal="true"; scrim-dismiss: false; focus-trap: true; destructive-confirm: explicit'
            : 'role="dialog"; aria-modal="true"; scrim-dismiss: true; esc-dismiss: true; focus-trap: true'
        );

        frame.innerHTML =
          '<div class="demo15-frame-bg">' +
          '<div class="demo15-skeleton-bar" style="width:52%"></div>' +
          '<div class="demo15-skeleton-bar" style="width:82%"></div>' +
          '<p class="live-pg-caption" style="margin-top:6px">' +
          (mode === "alert"
            ? "Alert Dialog는 파괴적 작업을 보호하므로 Scrim 클릭으로 닫히지 않습니다."
            : "일반 Modal은 Scrim 클릭 또는 Esc 키로 닫을 수 있습니다.") +
          "</p></div>";

        if (isOpen) {
          var scrim = document.createElement("div");
          scrim.className = "demo15-scrim";
          scrim.addEventListener("click", function (e) {
            if (e.target !== scrim) return;
            if (mode === "modal") {
              isOpen = false;
              lastAction = "배경(Scrim) 클릭으로 닫힘";
              render();
            } else {
              lastAction = "Alert Dialog는 Scrim 클릭 차단됨 (명시적 버튼 필요)";
              statusEl.textContent = "상태: " + lastAction;
            }
          });
          var card = document.createElement("div");
          card.className = "demo15-modal-card";
          card.setAttribute("role", mode === "alert" ? "alertdialog" : "dialog");
          card.setAttribute("aria-modal", "true");
          card.innerHTML =
            '<h5 class="demo15-modal-title">' +
            (mode === "alert" ? "⚠ 프로젝트를 영구 삭제할까요?" : "공유 링크 설정") +
            '</h5><p class="demo15-modal-desc">' +
            (mode === "alert"
              ? "삭제 후에는 복구할 수 없습니다. 취소 또는 삭제를 직접 선택하세요."
              : "팀원에게 읽기 권한 링크를 공유합니다. Esc 또는 배경 클릭으로 닫습니다.") +
            "</p>";
          var actions = document.createElement("div");
          actions.className = "demo15-modal-actions";
          var cancelBtn = document.createElement("button");
          cancelBtn.type = "button";
          cancelBtn.className = "demo15-btn demo15-btn--ghost";
          cancelBtn.textContent = "취소";
          cancelBtn.addEventListener("click", function () {
            isOpen = false;
            lastAction = "취소 선택";
            render();
          });
          var confirmBtn = document.createElement("button");
          confirmBtn.type = "button";
          confirmBtn.className = mode === "alert" ? "demo15-btn demo15-btn--destructive" : "demo15-btn demo15-btn--primary";
          confirmBtn.textContent = mode === "alert" ? "영구 삭제" : "링크 복사";
          confirmBtn.addEventListener("click", function () {
            isOpen = false;
            lastAction = mode === "alert" ? "영구 삭제 확정" : "공유 링크 복사 완료";
            render();
          });
          actions.appendChild(cancelBtn);
          actions.appendChild(confirmBtn);
          card.appendChild(actions);
          scrim.appendChild(card);
          frame.appendChild(scrim);
        }
      }

      btnModal.addEventListener("click", function () {
        mode = "modal";
        isOpen = false;
        render();
      });
      btnAlert.addEventListener("click", function () {
        mode = "alert";
        isOpen = false;
        render();
      });
      btnOpen.addEventListener("click", function () {
        isOpen = true;
        lastAction = (mode === "alert" ? "Alert Dialog" : "Modal") + " 열림";
        render();
      });

      lab.controls.appendChild(controls);
      lab.stage.appendChild(frame);
      lab.stage.appendChild(statusEl);
      render();
      return lab.cleanup;
    }
  });

  /* 3.3 Drawer / Side Sheet & Bottom Sheet (2 IDs, timed) */
  V.registerLiveDemo(["ch03-08-drawer-side-sheet", "ch03-09-bottom-sheet"], {
    title: "Drawer & Bottom Sheet 슬라이드 랩",
    badge: "SHEET LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB", timed: true });
      var activeSheet = entry && entry.id === "ch03-09-bottom-sheet" ? "bottom" : "drawer";

      var controls = document.createElement("div");
      controls.className = "live-pg-controls";
      var btnDrawer = document.createElement("button");
      btnDrawer.type = "button";
      btnDrawer.className = "live-pg-btn";
      btnDrawer.textContent = "Side Drawer";
      var btnBottom = document.createElement("button");
      btnBottom.type = "button";
      btnBottom.className = "live-pg-btn";
      btnBottom.textContent = "Bottom Sheet";
      var btnClose = document.createElement("button");
      btnClose.type = "button";
      btnClose.className = "live-pg-btn";
      btnClose.textContent = "닫기";
      controls.appendChild(btnDrawer);
      controls.appendChild(btnBottom);
      controls.appendChild(btnClose);

      var stage = document.createElement("div");
      stage.className = "demo15-sheet-frame";
      stage.innerHTML =
        '<div class="demo15-frame-bg"><div class="demo15-skeleton-bar" style="width:48%"></div><div class="demo15-skeleton-bar" style="width:78%"></div><div class="demo15-skeleton-bar" style="width:62%"></div></div>';
      var scrim = document.createElement("div");
      scrim.className = "demo15-sheet-scrim";
      var drawer = document.createElement("div");
      drawer.className = "demo15-drawer-panel";
      drawer.innerHTML =
        '<div class="demo15-row demo15-row--between"><strong style="font-size:12px">필터 Drawer</strong><button type="button" class="live-pg-btn" data-close-sheet="true" style="min-height:24px;padding:2px 6px">✕</button></div>' +
        '<div class="demo15-skeleton-bar" style="width:85%"></div><p class="live-pg-caption">우측에서 진입해 문맥을 유지합니다.</p>';
      var bottom = document.createElement("div");
      bottom.className = "demo15-bottom-sheet";
      bottom.innerHTML =
        '<div class="demo15-grab-handle"></div><div class="demo15-row demo15-row--between"><strong style="font-size:12px">옵션 Bottom Sheet</strong><button type="button" class="live-pg-btn" data-close-sheet="true" style="min-height:24px;padding:2px 6px">닫기</button></div>' +
        '<p class="live-pg-caption">모바일 엄지 영역에 맞춘 하단 슬라이드 시트입니다.</p>';
      stage.appendChild(scrim);
      stage.appendChild(drawer);
      stage.appendChild(bottom);

      function applySpeed() {
        var dur = lab.getSpeed() === 0.25 ? "960ms" : "240ms";
        drawer.style.transitionDuration = dur;
        bottom.style.transitionDuration = dur;
        scrim.style.transitionDuration = dur;
      }

      function render() {
        applySpeed();
        btnDrawer.setAttribute("aria-pressed", activeSheet === "drawer" ? "true" : "false");
        btnBottom.setAttribute("aria-pressed", activeSheet === "bottom" ? "true" : "false");
        scrim.classList.toggle("is-open", activeSheet !== "none");
        drawer.classList.toggle("is-open", activeSheet === "drawer");
        bottom.classList.toggle("is-open", activeSheet === "bottom");
        var durLabel = lab.getSpeed() === 0.25 ? "960ms (0.25x)" : "240ms";
        if (activeSheet === "bottom") {
          lab.setSpec("type: bottom-sheet; transform: translateY(0); transition: " + durLabel + " cubic-bezier(0.2, 0, 0, 1); grab-handle: 32x4px");
        } else if (activeSheet === "drawer") {
          lab.setSpec("type: side-drawer; width: 320px; transform: translateX(0); transition: " + durLabel + " cubic-bezier(0.2, 0, 0, 1)");
        } else {
          lab.setSpec("type: sheet-closed; scrim: opacity 0; pointer-events: none");
        }
      }

      lab.onSpeedChange(render);
      lab.onReplay(function () {
        var target = activeSheet === "none" ? (entry && entry.id === "ch03-09-bottom-sheet" ? "bottom" : "drawer") : activeSheet;
        activeSheet = "none";
        render();
        lab.trackTimer(window.setTimeout(function () {
          activeSheet = target;
          render();
        }, 80));
      });

      btnDrawer.addEventListener("click", function () {
        activeSheet = activeSheet === "drawer" ? "none" : "drawer";
        render();
      });
      btnBottom.addEventListener("click", function () {
        activeSheet = activeSheet === "bottom" ? "none" : "bottom";
        render();
      });
      btnClose.addEventListener("click", function () {
        activeSheet = "none";
        render();
      });
      scrim.addEventListener("click", function () {
        activeSheet = "none";
        render();
      });
      stage.querySelectorAll("[data-close-sheet]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeSheet = "none";
          render();
        });
      });

      lab.controls.appendChild(controls);
      lab.stage.appendChild(stage);
      render();
      return lab.cleanup;
    }
  });

  /* 3.4 Popover / Dropdown & Tooltip (2 IDs) */
  V.registerLiveDemo(["ch03-10-popover-dropdown", "ch03-11-tooltip"], {
    title: "Popover(클릭) vs Tooltip(호버/포커스)",
    badge: "OVERLAY LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var popOpen = entry && entry.id === "ch03-10-popover-dropdown";
      var tipVisible = entry && entry.id === "ch03-11-tooltip";
      var picked = "최신순";

      var stage = document.createElement("div");
      stage.className = "demo15-overlay-stage";

      var popAnchor = document.createElement("div");
      popAnchor.className = "demo15-anchor";
      var popBtn = document.createElement("button");
      popBtn.type = "button";
      popBtn.className = "demo15-btn demo15-btn--secondary";
      popBtn.textContent = "정렬 기준 ▾";
      var popMenu = document.createElement("div");
      popMenu.className = "demo15-popover-menu";
      popMenu.setAttribute("role", "menu");
      ["최신순", "인기순", "이름순"].forEach(function (opt) {
        var item = document.createElement("button");
        item.type = "button";
        item.className = "demo15-popover-item";
        item.setAttribute("role", "menuitem");
        item.textContent = opt;
        item.addEventListener("click", function () {
          picked = opt;
          popOpen = false;
          render();
        });
        popMenu.appendChild(item);
      });
      popAnchor.appendChild(popBtn);
      popAnchor.appendChild(popMenu);

      var tipWrap = document.createElement("div");
      tipWrap.className = "demo15-tooltip-wrap";
      var tipBtn = document.createElement("button");
      tipBtn.type = "button";
      tipBtn.className = "demo15-btn demo15-btn--ghost";
      tipBtn.textContent = "ⓘ 저장 (호버/포커스)";
      var tipBubble = document.createElement("div");
      tipBubble.className = "demo15-tooltip-bubble";
      tipBubble.setAttribute("role", "tooltip");
      tipBubble.textContent = "변경 사항 저장 · ⌘S";
      tipWrap.appendChild(tipBtn);
      tipWrap.appendChild(tipBubble);

      stage.appendChild(popAnchor);
      stage.appendChild(tipWrap);

      var status = document.createElement("div");
      status.className = "demo15-status";

      function render() {
        popBtn.setAttribute("aria-expanded", popOpen ? "true" : "false");
        popMenu.hidden = !popOpen;
        tipBubble.classList.toggle("is-visible", tipVisible);
        status.textContent = "Popover 선택: " + picked + " · Tooltip은 비대화형 보조 힌트";
        if (tipVisible && !popOpen) {
          lab.setSpec('role="tooltip"; trigger: hover+focus; interactive: false; delay: 300ms; offset: 7px');
        } else {
          lab.setSpec('role="menu"; trigger: click; aria-expanded: ' + (popOpen ? "true" : "false") + "; selected: " + picked + "; offset: 6px");
        }
      }

      popBtn.addEventListener("click", function () {
        popOpen = !popOpen;
        render();
      });
      tipBtn.addEventListener("mouseenter", function () { tipVisible = true; render(); });
      tipBtn.addEventListener("mouseleave", function () { tipVisible = false; render(); });
      tipBtn.addEventListener("focus", function () { tipVisible = true; render(); });
      tipBtn.addEventListener("blur", function () { tipVisible = false; render(); });

      lab.stage.appendChild(stage);
      lab.stage.appendChild(status);
      render();
      return lab.cleanup;
    }
  });

  /* 3.5 Toast / Snackbar with Undo (1 ID, timed) */
  V.registerLiveDemo("ch03-12-toast-snackbar", {
    title: "Snackbar & 실행 취소(Undo) 랩",
    badge: "TIMED LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "TIMELINE", timed: true });
      var timerId = null;
      var deleted = false;
      var toastMsg = "";
      var showUndo = false;

      var stage = document.createElement("div");
      stage.className = "demo15-toast-stage";

      function clearToast() {
        if (timerId !== null) {
          window.clearTimeout(timerId);
          timerId = null;
        }
      }

      function showToast(msg, canUndo) {
        clearToast();
        toastMsg = msg;
        showUndo = !!canUndo;
        var baseMs = canUndo ? 4000 : 3000;
        var effectiveMs = Math.round(baseMs / lab.getSpeed());
        lab.setSpec('role="status"; aria-live="polite"; auto-dismiss: ' + baseMs + "ms; undo-action: " + (canUndo ? "true" : "false"));
        render();
        timerId = lab.trackTimer(window.setTimeout(function () {
          toastMsg = "";
          showUndo = false;
          timerId = null;
          render();
        }, effectiveMs));
      }

      function render() {
        stage.innerHTML = "";
        var item = document.createElement("div");
        item.className = "demo15-toast-item";
        var label = document.createElement("span");
        label.textContent = deleted ? "항목이 보관함에서 삭제됨" : "📄 design-tokens-v2.json";
        if (deleted) label.style.opacity = "0.5";

        var btnWrap = document.createElement("div");
        btnWrap.className = "demo15-row";
        var copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "live-pg-btn";
        copyBtn.textContent = "복사";
        copyBtn.addEventListener("click", function () {
          showToast("클립보드에 복사되었습니다.", false);
        });
        var delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "live-pg-btn";
        delBtn.textContent = deleted ? "복원" : "삭제";
        delBtn.addEventListener("click", function () {
          if (deleted) {
            deleted = false;
            showToast("항목이 복원되었습니다.", false);
          } else {
            deleted = true;
            showToast("항목을 삭제했습니다.", true);
          }
        });
        btnWrap.appendChild(copyBtn);
        btnWrap.appendChild(delBtn);
        item.appendChild(label);
        item.appendChild(btnWrap);
        stage.appendChild(item);

        if (toastMsg) {
          var bar = document.createElement("div");
          bar.className = "demo15-snackbar";
          bar.setAttribute("role", "status");
          bar.setAttribute("aria-live", "polite");
          var txt = document.createElement("span");
          txt.textContent = toastMsg;
          bar.appendChild(txt);
          if (showUndo) {
            var undoBtn = document.createElement("button");
            undoBtn.type = "button";
            undoBtn.className = "demo15-snackbar-undo";
            undoBtn.textContent = "실행 취소";
            undoBtn.addEventListener("click", function () {
              deleted = false;
              showToast("삭제를 취소했습니다.", false);
            });
            bar.appendChild(undoBtn);
          }
          stage.appendChild(bar);
        }
      }

      lab.onReplay(function () {
        deleted = true;
        showToast("항목을 삭제했습니다.", true);
      });

      lab.stage.appendChild(stage);
      lab.setSpec('role="status"; aria-live="polite"; auto-dismiss: 3000-4000ms; non-blocking: true');
      render();
      return lab.cleanup;
    }
  });

  /* 3.6 Button Hierarchy (1 ID) */
  V.registerLiveDemo("ch04-02-button-hierarchy", {
    title: "버튼 시각 위계 4단계 랩",
    badge: "COMPONENT LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var isDisabled = false;
      var selected = "primary";

      var toggles = document.createElement("div");
      toggles.className = "live-pg-controls";
      var disToggle = document.createElement("button");
      disToggle.type = "button";
      disToggle.className = "live-pg-btn";
      disToggle.textContent = "Disabled 상태 전환";
      toggles.appendChild(disToggle);

      var group = document.createElement("div");
      group.className = "demo15-btn-group";
      var specs = [
        { key: "primary", cls: "demo15-btn--primary", label: "저장하기 (Primary)", desc: "화면의 유일한 핵심 행동(CTA)", css: "variant: primary; fill: var(--cat-accent); max-per-view: 1; contrast: >= 4.5:1" },
        { key: "secondary", cls: "demo15-btn--secondary", label: "미리보기 (Secondary)", desc: "주요 동작을 보조하는 대안 행동", css: "variant: secondary; border: 1px solid var(--cat-accent-border); emphasis: medium" },
        { key: "ghost", cls: "demo15-btn--ghost", label: "취소 (Ghost)", desc: "낮은 시각 무게의 중립 동작", css: "variant: ghost; background: transparent; emphasis: low; min-height: 36px" },
        { key: "destructive", cls: "demo15-btn--destructive", label: "삭제 (Destructive)", desc: "되돌리기 어려운 위험 동작 경고", css: "variant: destructive; fill: var(--danger); confirm-dialog: required" }
      ];

      var status = document.createElement("div");
      status.className = "demo15-status";
      var btns = [];

      function sync() {
        disToggle.setAttribute("aria-pressed", isDisabled ? "true" : "false");
        for (var j = 0; j < btns.length; j += 1) {
          btns[j].disabled = isDisabled;
        }
        var activeSpec = specs[0];
        for (var k = 0; k < specs.length; k += 1) {
          if (specs[k].key === selected) activeSpec = specs[k];
        }
        status.textContent = activeSpec.label + " — " + activeSpec.desc;
        lab.setSpec(activeSpec.css + (isDisabled ? "; state: disabled (opacity: 0.45)" : "; state: enabled"));
      }

      specs.forEach(function (sp) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "demo15-btn " + sp.cls;
        b.textContent = sp.label;
        b.addEventListener("click", function () {
          selected = sp.key;
          sync();
        });
        btns.push(b);
        group.appendChild(b);
      });

      disToggle.addEventListener("click", function () {
        isDisabled = !isDisabled;
        sync();
      });

      lab.controls.appendChild(toggles);
      lab.stage.appendChild(group);
      lab.stage.appendChild(status);
      sync();
      return lab.cleanup;
    }
  });

  /* 3.7 Checkbox / Radio / Switch(Toggle) (1 ID) */
  V.registerLiveDemo("ch04-04-checkbox-radio-switch-toggle", {
    title: "Checkbox · Radio · Switch 선택 컨트롤 랩",
    badge: "CONTROLS LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var checks = { email: true, push: false };
      var radioVal = "daily";
      var switchOn = true;

      var grid = document.createElement("div");
      grid.className = "demo15-controls-grid";

      var cbBox = document.createElement("div");
      cbBox.className = "demo15-control-box";
      cbBox.innerHTML = '<span class="demo15-control-label">Checkbox (다중)</span>';
      function makeCheck(key, text) {
        var lbl = document.createElement("label");
        lbl.className = "demo15-check-row";
        var inp = document.createElement("input");
        inp.type = "checkbox";
        inp.checked = checks[key];
        inp.addEventListener("change", function () {
          checks[key] = inp.checked;
          update();
        });
        lbl.appendChild(inp);
        lbl.appendChild(document.createTextNode(text));
        return lbl;
      }
      cbBox.appendChild(makeCheck("email", "이메일"));
      cbBox.appendChild(makeCheck("push", "푸시 알림"));

      var rdBox = document.createElement("div");
      rdBox.className = "demo15-control-box";
      rdBox.innerHTML = '<span class="demo15-control-label">Radio (단일)</span>';
      function makeRadio(val, text) {
        var lbl = document.createElement("label");
        lbl.className = "demo15-check-row";
        var inp = document.createElement("input");
        inp.type = "radio";
        inp.name = "lab14-freq";
        inp.value = val;
        inp.checked = radioVal === val;
        inp.addEventListener("change", function () {
          if (inp.checked) {
            radioVal = val;
            update();
          }
        });
        lbl.appendChild(inp);
        lbl.appendChild(document.createTextNode(text));
        return lbl;
      }
      rdBox.appendChild(makeRadio("daily", "매일 요약"));
      rdBox.appendChild(makeRadio("weekly", "주간 요약"));

      var swBox = document.createElement("div");
      swBox.className = "demo15-control-box";
      swBox.innerHTML = '<span class="demo15-control-label">Switch (즉시)</span>';
      var swRow = document.createElement("div");
      swRow.className = "demo15-row demo15-row--between";
      var swLabel = document.createElement("span");
      swLabel.style.fontSize = "var(--text-xs)";
      swLabel.textContent = "자동 저장";
      var swBtn = document.createElement("button");
      swBtn.type = "button";
      swBtn.className = "demo15-switch-btn";
      swBtn.setAttribute("role", "switch");
      swBtn.setAttribute("aria-label", "자동 저장 전환");
      swBtn.setAttribute("aria-checked", "true");
      swBtn.innerHTML = '<span class="demo15-switch-thumb"></span>';
      swBtn.addEventListener("click", function () {
        switchOn = !switchOn;
        swBtn.setAttribute("aria-checked", switchOn ? "true" : "false");
        update();
      });
      swRow.appendChild(swLabel);
      swRow.appendChild(swBtn);
      swBox.appendChild(swRow);

      grid.appendChild(cbBox);
      grid.appendChild(rdBox);
      grid.appendChild(swBox);

      var status = document.createElement("div");
      status.className = "demo15-status";

      function update() {
        var picked = [];
        if (checks.email) picked.push("email");
        if (checks.push) picked.push("push");
        status.textContent =
          "다중=[" + (picked.length ? picked.join(",") : "none") + "] · 단일=" + radioVal + " · 자동저장=" + (switchOn ? "ON" : "OFF");
        lab.setSpec(
          "checkbox(multi): [" + (picked.join(",") || "none") + "]; radio(single): " + radioVal + '; switch(immediate): aria-checked="' + (switchOn ? "true" : "false") + '"'
        );
      }

      lab.stage.appendChild(grid);
      lab.stage.appendChild(status);
      update();
      return lab.cleanup;
    }
  });

  /* 3.8 Segmented Control (1 ID, timed) */
  V.registerLiveDemo("ch02-13-segmented-control", {
    title: "Segmented Control 뷰 모드 전환 랩",
    badge: "ANIMATED PILL",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB", timed: true });
      var views = [
        { key: "day", label: "일간", heights: [32, 64, 48, 88, 56, 40], summary: "일간 피크: 목요일 (88건)" },
        { key: "week", label: "주간", heights: [52, 60, 74, 68, 92, 80], summary: "주간 피크: 5주차 (92건)" },
        { key: "month", label: "월간", heights: [42, 55, 62, 78, 84, 96], summary: "월간 피크: 6월 (96건)" }
      ];
      var idx = 0;

      var seg = document.createElement("div");
      seg.className = "demo15-segmented";
      seg.setAttribute("role", "tablist");
      var thumb = document.createElement("div");
      thumb.className = "demo15-seg-thumb";
      seg.appendChild(thumb);

      var segBtns = [];
      views.forEach(function (v, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "demo15-seg-btn";
        b.setAttribute("role", "tab");
        b.textContent = v.label;
        b.addEventListener("click", function () {
          idx = i;
          render();
        });
        segBtns.push(b);
        seg.appendChild(b);
      });

      var barsWrap = document.createElement("div");
      barsWrap.className = "demo15-seg-bars";
      var status = document.createElement("div");
      status.className = "demo15-status";

      function render() {
        var dur = lab.getSpeed() === 0.25 ? "880ms" : "220ms";
        thumb.style.transitionDuration = dur;
        thumb.style.transform = "translateX(" + idx * 100 + "%)";
        segBtns.forEach(function (btn, j) {
          btn.setAttribute("aria-selected", j === idx ? "true" : "false");
        });
        var current = views[idx];
        var maxH = Math.max.apply(null, current.heights);
        barsWrap.innerHTML = "";
        current.heights.forEach(function (h) {
          var bar = document.createElement("div");
          bar.className = "demo15-seg-bar" + (h === maxH ? " is-peak" : "");
          bar.style.height = Math.round((h / 100) * 38) + "px";
          barsWrap.appendChild(bar);
        });
        status.textContent = current.summary;
        lab.setSpec("active: " + current.key + " (" + (idx + 1) + "/3); transform: translateX(" + idx * 100 + "%); transition: " + dur + " cubic-bezier(0.2, 0, 0, 1)");
      }

      lab.onSpeedChange(render);
      lab.onReplay(function () {
        idx = (idx + 1) % views.length;
        render();
      });

      lab.stage.appendChild(seg);
      lab.stage.appendChild(barsWrap);
      lab.stage.appendChild(status);
      render();
      return lab.cleanup;
    }
  });

  /* 3.9 Accordion / Collapsible (1 ID) */
  V.registerLiveDemo("ch04-10-accordion-collapsible", {
    title: "Accordion 펼침/접힘 랩",
    badge: "DISCLOSURE LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var items = [
        { q: "언제 Accordion을 쓰나요?", a: "FAQ, 필터 그룹, 긴 설정 목록처럼 필요한 섹션만 선택해 펼쳐 볼 때 세로 공간을 절약합니다." },
        { q: "접근성 필수 속성은?", a: "트리거 버튼에 aria-expanded와 aria-controls를 연결하고 Enter/Space로 조작할 수 있어야 합니다." },
        { q: "피해야 할 경우는?", a: "사용자가 모든 내용을 순차적으로 반드시 읽어야 하는 짧은 문서에는 클릭 비용만 늘어납니다." }
      ];
      var multiMode = false;
      var openMap = { 0: true, 1: false, 2: false };

      var controls = document.createElement("div");
      controls.className = "live-pg-controls";
      var btnSingle = document.createElement("button");
      btnSingle.type = "button";
      btnSingle.className = "live-pg-btn";
      btnSingle.textContent = "단일 펼침 (Exclusive)";
      var btnMulti = document.createElement("button");
      btnMulti.type = "button";
      btnMulti.className = "live-pg-btn";
      btnMulti.textContent = "다중 펼침 (Multi)";
      controls.appendChild(btnSingle);
      controls.appendChild(btnMulti);

      var wrap = document.createElement("div");
      wrap.className = "demo15-accordion";

      function render() {
        btnSingle.setAttribute("aria-pressed", !multiMode ? "true" : "false");
        btnMulti.setAttribute("aria-pressed", multiMode ? "true" : "false");
        wrap.innerHTML = "";
        var openCount = 0;
        items.forEach(function (it, i) {
          var isOpen = !!openMap[i];
          if (isOpen) openCount += 1;
          var row = document.createElement("div");
          row.className = "demo15-acc-item";
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "demo15-acc-trigger";
          btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
          btn.innerHTML = "<span>" + it.q + '</span><span class="demo15-acc-chevron" aria-hidden="true">▾</span>';
          btn.addEventListener("click", function () {
            if (!multiMode) {
              openMap = { 0: false, 1: false, 2: false };
              openMap[i] = !isOpen;
            } else {
              openMap[i] = !isOpen;
            }
            render();
          });
          row.appendChild(btn);
          if (isOpen) {
            var panel = document.createElement("div");
            panel.className = "demo15-acc-panel";
            panel.textContent = it.a;
            row.appendChild(panel);
          }
          wrap.appendChild(row);
        });
        lab.setSpec("mode: " + (multiMode ? "multi-expand" : "single-exclusive") + "; open-panels: " + openCount + "/3; a11y: button[aria-expanded]");
      }

      btnSingle.addEventListener("click", function () {
        multiMode = false;
        openMap = { 0: true, 1: false, 2: false };
        render();
      });
      btnMulti.addEventListener("click", function () {
        multiMode = true;
        render();
      });

      lab.controls.appendChild(controls);
      lab.stage.appendChild(wrap);
      render();
      return lab.cleanup;
    }
  });

  /* ==========================================================================
     PART 4. 10 NEW CH2-4 INTERACTIVE LABS
     ========================================================================== */

  /* 4.1 Pagination / Infinite Scroll / Load More */
  V.registerLiveDemo("ch02-16-pagination-infinite-scroll-load-more", {
    title: "Pagination · Infinite Scroll · Load More 비교 랩",
    badge: "NAV LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var totalItems = 40;
      var pageSize = 8;
      var mode = "pagination"; /* pagination | infinite | loadmore */
      var page = 1;
      var loaded = 8;

      var controls = document.createElement("div");
      controls.className = "live-pg-controls";
      var modes = [
        { k: "pagination", label: "Pagination (페이지 번호)" },
        { k: "loadmore", label: "Load More (더 보기)" },
        { k: "infinite", label: "Infinite Scroll (무한 스크롤)" }
      ];
      var modeBtns = {};
      modes.forEach(function (m) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "live-pg-btn";
        b.textContent = m.label;
        b.addEventListener("click", function () {
          mode = m.k;
          page = 1;
          loaded = pageSize;
          render();
          feed.scrollTop = 0;
        });
        modeBtns[m.k] = b;
        controls.appendChild(b);
      });

      var metaRow = document.createElement("div");
      metaRow.className = "lab14-row lab14-row--between";
      var feed = document.createElement("div");
      feed.className = "lab14-feed-box";
      var navBar = document.createElement("div");
      navBar.className = "lab14-row lab14-row--between";

      feed.addEventListener("scroll", function () {
        if (mode !== "infinite") return;
        if (loaded < totalItems && feed.scrollTop + feed.clientHeight >= feed.scrollHeight - 16) {
          loaded = Math.min(totalItems, loaded + pageSize);
          render();
        }
      });

      function render() {
        modes.forEach(function (m) {
          modeBtns[m.k].setAttribute("aria-pressed", mode === m.k ? "true" : "false");
        });

        var start = mode === "pagination" ? (page - 1) * pageSize + 1 : 1;
        var end = mode === "pagination" ? Math.min(totalItems, page * pageSize) : loaded;
        var footerReachable = mode !== "infinite" || loaded >= totalItems;

        metaRow.innerHTML =
          '<span class="lab14-pill">표시: #' + start + "–#" + end + " / " + totalItems + "</span>" +
          '<span class="lab14-pill ' + (footerReachable ? "lab14-pill--ok" : "lab14-pill--warn") + '">' +
          (footerReachable ? "✓ 푸터 도달 가능" : "⚠ 무한 스크롤로 푸터 밀려남") +
          "</span>";

        feed.innerHTML = "";
        for (var i = start; i <= end; i += 1) {
          var row = document.createElement("div");
          row.className = "lab14-feed-item";
          row.innerHTML = "<span>항목 #" + (i < 10 ? "0" + i : i) + '</span><span style="color:var(--on-surface-muted);font-family:var(--font-mono)">item-' + i + "</span>";
          feed.appendChild(row);
        }
        var footer = document.createElement("div");
        footer.className = "lab14-feed-footer";
        footer.textContent = mode === "infinite" && loaded < totalItems ? "↓ 아래로 스크롤하면 자동 로드..." : "FOOTER · 이용약관 / 고객센터";
        feed.appendChild(footer);

        navBar.innerHTML = "";
        if (mode === "pagination") {
          var totalPages = Math.ceil(totalItems / pageSize);
          for (var p = 1; p <= totalPages; p += 1) {
            (function (pNum) {
              var pb = document.createElement("button");
              pb.type = "button";
              pb.className = "live-pg-btn";
              pb.textContent = String(pNum);
              pb.setAttribute("aria-pressed", page === pNum ? "true" : "false");
              pb.addEventListener("click", function () {
                page = pNum;
                render();
                feed.scrollTop = 0;
              });
              navBar.appendChild(pb);
            })(p);
          }
          lab.setSpec("pattern: pagination; page: " + page + "/" + totalPages + "; page-size: " + pageSize + "; footer-reachable: true; url-sync: ?page=" + page);
        } else if (mode === "loadmore") {
          var moreBtn = document.createElement("button");
          moreBtn.type = "button";
          moreBtn.className = "demo15-btn demo15-btn--secondary";
          moreBtn.textContent = loaded >= totalItems ? "모든 항목 로드 완료" : "더 보기 (+" + pageSize + "개)";
          moreBtn.disabled = loaded >= totalItems;
          moreBtn.addEventListener("click", function () {
            loaded = Math.min(totalItems, loaded + pageSize);
            render();
          });
          navBar.appendChild(moreBtn);
          lab.setSpec("pattern: load-more; loaded: " + loaded + "/" + totalItems + "; footer-reachable: true; user-controlled: true");
        } else {
          var hint = document.createElement("span");
          hint.className = "live-pg-caption";
          hint.textContent = loaded >= totalItems ? "전체 40개 로드 완료 — 이제 푸터에 도달했습니다." : "리스트를 끝까지 스크롤하면 8개씩 자동 추가됩니다.";
          navBar.appendChild(hint);
          lab.setSpec("pattern: infinite-scroll; loaded: " + loaded + "/" + totalItems + "; footer-reachable: " + (footerReachable ? "true" : "false") + "; trigger-offset: 16px");
        }
      }

      lab.controls.appendChild(controls);
      lab.stage.appendChild(metaRow);
      lab.stage.appendChild(feed);
      lab.stage.appendChild(navBar);
      render();
      return lab.cleanup;
    }
  });

  /* 4.2 Stepper / Wizard */
  V.registerLiveDemo("ch02-15-stepper-wizard", {
    title: "3단계 Stepper / Wizard 검증 랩",
    badge: "FLOW LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var step = 1;
      var projectName = "";
      var plan = "Pro";
      var errMsg = "";
      var done = false;

      var track = document.createElement("div");
      track.className = "lab14-stepper-track";
      var card = document.createElement("div");
      card.className = "lab14-wizard-card";

      function render() {
        var labels = ["1. 프로젝트", "2. 플랜", "3. 확인"];
        track.innerHTML = "";
        labels.forEach(function (lbl, idx) {
          var num = idx + 1;
          var node = document.createElement("div");
          node.className = "lab14-step-node" + (done || num < step ? " is-done" : num === step ? " is-active" : "");
          node.innerHTML = '<span class="lab14-step-num">' + (done || num < step ? "✓" : num) + "</span><span>" + lbl + "</span>";
          track.appendChild(node);
        });

        card.innerHTML = "";
        if (done) {
          card.innerHTML =
            '<strong style="font-size:12px;color:var(--success)">✓ 설정 완료!</strong>' +
            '<p class="live-pg-caption">프로젝트 "' + projectName + '" (' + plan + " 플랜)이 생성되었습니다.</p>";
          var resetBtn = document.createElement("button");
          resetBtn.type = "button";
          resetBtn.className = "live-pg-btn";
          resetBtn.textContent = "처음부터 다시";
          resetBtn.addEventListener("click", function () {
            step = 1;
            done = false;
            errMsg = "";
            render();
          });
          card.appendChild(resetBtn);
        } else if (step === 1) {
          var lbl1 = document.createElement("label");
          lbl1.style.fontSize = "11px";
          lbl1.style.fontWeight = "600";
          lbl1.textContent = "프로젝트 이름 (필수)";
          var inp = document.createElement("input");
          inp.type = "text";
          inp.className = "lab14-input";
          inp.placeholder = "예: Design System v3";
          inp.value = projectName;
          inp.addEventListener("input", function () {
            projectName = inp.value;
            if (errMsg && projectName.trim()) {
              errMsg = "";
              errEl.textContent = "";
            }
          });
          var errEl = document.createElement("div");
          errEl.className = "lab14-err-msg";
          errEl.textContent = errMsg;
          card.appendChild(lbl1);
          card.appendChild(inp);
          if (errMsg) card.appendChild(errEl);
        } else if (step === 2) {
          var lbl2 = document.createElement("div");
          lbl2.style.fontSize = "11px";
          lbl2.style.fontWeight = "600";
          lbl2.textContent = "워크스페이스 플랜 선택";
          var planRow = document.createElement("div");
          planRow.className = "live-pg-controls";
          ["Free", "Pro", "Enterprise"].forEach(function (p) {
            var pb = document.createElement("button");
            pb.type = "button";
            pb.className = "live-pg-btn";
            pb.textContent = p;
            pb.setAttribute("aria-pressed", plan === p ? "true" : "false");
            pb.addEventListener("click", function () {
              plan = p;
              render();
            });
            planRow.appendChild(pb);
          });
          card.appendChild(lbl2);
          card.appendChild(planRow);
        } else {
          card.innerHTML =
            '<div style="font-size:12px;font-weight:700">최종 검토</div>' +
            '<div class="demo15-status">프로젝트: ' + projectName + " · 플랜: " + plan + "</div>";
        }

        if (!done) {
          var nav = document.createElement("div");
          nav.className = "lab14-row lab14-row--between";
          var backBtn = document.createElement("button");
          backBtn.type = "button";
          backBtn.className = "live-pg-btn";
          backBtn.textContent = "← 이전";
          backBtn.disabled = step === 1;
          backBtn.addEventListener("click", function () {
            step = Math.max(1, step - 1);
            errMsg = "";
            render();
          });
          var nextBtn = document.createElement("button");
          nextBtn.type = "button";
          nextBtn.className = "demo15-btn demo15-btn--primary";
          nextBtn.textContent = step === 3 ? "완료" : "다음 →";
          nextBtn.addEventListener("click", function () {
            if (step === 1 && !projectName.trim()) {
              errMsg = "프로젝트 이름을 입력해야 다음 단계로 이동할 수 있습니다.";
              render();
              return;
            }
            if (step < 3) {
              step += 1;
            } else {
              done = true;
            }
            render();
          });
          nav.appendChild(backBtn);
          nav.appendChild(nextBtn);
          card.appendChild(nav);
        }

        lab.setSpec(
          "steps: 3; current: " + (done ? "completed" : step + "/3") + "; validation: linear-gate; back-preserve-state: true"
        );
      }

      lab.stage.appendChild(track);
      lab.stage.appendChild(card);
      render();
      return lab.cleanup;
    }
  });

  /* 4.3 Master-Detail / Split View */
  V.registerLiveDemo("ch02-09-master-detail-split-view", {
    title: "Master-Detail 분할 & 모바일 접힘 랩",
    badge: "LAYOUT LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var items = [
        { id: "m1", title: "디자인 토큰 감사", tag: "System", body: "Color/Spacing/Radius 3계층 토큰의 다크 모드 대비(>=4.5:1)를 검증합니다." },
        { id: "m2", title: "결제 퍼널 개선", tag: "UX", body: "3단계 Stepper 도입으로 이탈률을 42%에서 19%로 단축했습니다." },
        { id: "m3", title: "모바일 시트 제스처", tag: "UI", body: "Bottom Sheet 스냅 포인트(50%/90%)와 드래그 핸들을 적용합니다." },
        { id: "m4", title: "가상화 테이블 적용", tag: "Perf", body: "10,000행 리스트에서 마운트 DOM 노드를 14개로 제한해 60fps를 유지합니다." }
      ];
      var selectedIdx = 0;
      var mobileMode = false;
      var mobileShowingDetail = false;

      var controls = document.createElement("div");
      controls.className = "live-pg-controls";
      var btnDesk = document.createElement("button");
      btnDesk.type = "button";
      btnDesk.className = "live-pg-btn";
      btnDesk.textContent = "데스크톱 2단 (Split)";
      var btnMob = document.createElement("button");
      btnMob.type = "button";
      btnMob.className = "live-pg-btn";
      btnMob.textContent = "모바일 1단 전환 (Drill-down)";
      controls.appendChild(btnDesk);
      controls.appendChild(btnMob);

      var split = document.createElement("div");
      split.className = "lab14-split";

      function render() {
        btnDesk.setAttribute("aria-pressed", !mobileMode ? "true" : "false");
        btnMob.setAttribute("aria-pressed", mobileMode ? "true" : "false");
        split.classList.toggle("is-mobile", mobileMode);
        split.innerHTML = "";

        var showMaster = !mobileMode || !mobileShowingDetail;
        var showDetail = !mobileMode || mobileShowingDetail;

        if (showMaster) {
          var master = document.createElement("div");
          master.className = "lab14-master-list";
          master.setAttribute("role", "listbox");
          items.forEach(function (it, i) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "lab14-master-item";
            btn.setAttribute("role", "option");
            btn.setAttribute("aria-selected", i === selectedIdx ? "true" : "false");
            btn.innerHTML = "<span>" + it.title + '</span><span style="font-size:10px;opacity:0.7">' + it.tag + "</span>";
            btn.addEventListener("click", function () {
              selectedIdx = i;
              if (mobileMode) mobileShowingDetail = true;
              render();
            });
            master.appendChild(btn);
          });
          split.appendChild(master);
        }

        if (showDetail) {
          var cur = items[selectedIdx];
          var detail = document.createElement("div");
          detail.className = "lab14-detail-pane";
          if (mobileMode) {
            var back = document.createElement("button");
            back.type = "button";
            back.className = "live-pg-btn";
            back.style.alignSelf = "flex-start";
            back.textContent = "← 목록으로";
            back.addEventListener("click", function () {
              mobileShowingDetail = false;
              render();
            });
            detail.appendChild(back);
          }
          var head = document.createElement("div");
          head.className = "lab14-row lab14-row--between";
          head.innerHTML = '<strong style="font-size:12px">' + cur.title + '</strong><span class="lab14-pill">' + cur.tag + "</span>";
          var desc = document.createElement("p");
          desc.className = "live-pg-caption";
          desc.textContent = cur.body;
          detail.appendChild(head);
          detail.appendChild(desc);
          split.appendChild(detail);
        }

        lab.setSpec(
          mobileMode
            ? "layout: mobile-drilldown; active-pane: " + (mobileShowingDetail ? "detail" : "master") + "; breakpoint: < 768px"
            : "layout: master-detail; grid-template-columns: 38% 1fr; selected: " + items[selectedIdx].id + "; context-preserved: true"
        );
      }

      btnDesk.addEventListener("click", function () {
        mobileMode = false;
        mobileShowingDetail = false;
        render();
      });
      btnMob.addEventListener("click", function () {
        mobileMode = true;
        mobileShowingDetail = false;
        render();
      });

      lab.controls.appendChild(controls);
      lab.stage.appendChild(split);
      render();
      return lab.cleanup;
    }
  });

  /* 4.4 Mini Command Palette (Cmd+K) */
  V.registerLiveDemo("ch02-14-command-palette-cmd-k", {
    title: "미니 Command Palette (↑↓ / Enter)",
    badge: "KEYBOARD LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var commands = [
        { id: "theme", label: "다크/라이트 테마 전환", kbd: "T", kw: "theme dark light 테마" },
        { id: "new", label: "새 디자인 토큰 생성", kbd: "N", kw: "new token create 생성" },
        { id: "export", label: "CSS 변수로 내보내기", kbd: "E", kw: "export css variables 내보내기" },
        { id: "a11y", label: "WCAG 명도 대비 검사", kbd: "A", kw: "a11y contrast wcag 접근성" },
        { id: "grid", label: "12컬럼 그리드 오버레이 토글", kbd: "G", kw: "grid layout overlay 그리드" },
        { id: "reset", label: "모든 필터 초기화", kbd: "R", kw: "reset clear filter 초기화" }
      ];
      var query = "";
      var activeIdx = 0;
      var lastRun = "명령어를 검색하고 ↑/↓ + Enter로 실행해 보세요.";

      var box = document.createElement("div");
      box.className = "lab14-cmdk-box";
      var head = document.createElement("div");
      head.className = "lab14-cmdk-head";
      var input = document.createElement("input");
      input.type = "text";
      input.className = "lab14-input";
      input.placeholder = "명령 검색 (예: theme, grid, a11y)...";
      input.setAttribute("aria-label", "미니 커맨드 팔레트 검색");
      var kbdHint = document.createElement("span");
      kbdHint.className = "lab14-kbd";
      kbdHint.textContent = "⌘K";
      head.appendChild(input);
      head.appendChild(kbdHint);

      var listEl = document.createElement("div");
      listEl.className = "lab14-cmdk-list";
      listEl.setAttribute("role", "listbox");
      box.appendChild(head);
      box.appendChild(listEl);

      var status = document.createElement("div");
      status.className = "demo15-status";

      function getFiltered() {
        var q = query.trim().toLowerCase();
        if (!q) return commands;
        return commands.filter(function (c) {
          return c.label.toLowerCase().indexOf(q) !== -1 || c.kw.indexOf(q) !== -1;
        });
      }

      function runCmd(cmd) {
        if (!cmd) return;
        lastRun = "실행됨 ✓ " + cmd.label + " (" + cmd.kbd + ")";
        render();
      }

      function render() {
        var items = getFiltered();
        if (activeIdx >= items.length) activeIdx = Math.max(0, items.length - 1);
        listEl.innerHTML = "";
        if (!items.length) {
          var empty = document.createElement("div");
          empty.className = "live-pg-caption";
          empty.style.padding = "8px";
          empty.textContent = "일치하는 명령어가 없습니다.";
          listEl.appendChild(empty);
        } else {
          items.forEach(function (cmd, i) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "lab14-cmdk-item" + (i === activeIdx ? " is-active" : "");
            btn.setAttribute("role", "option");
            btn.setAttribute("aria-selected", i === activeIdx ? "true" : "false");
            btn.innerHTML = "<span>" + cmd.label + '</span><span class="lab14-kbd">' + cmd.kbd + "</span>";
            btn.addEventListener("click", function () {
              activeIdx = i;
              runCmd(cmd);
            });
            listEl.appendChild(btn);
          });
        }
        status.textContent = lastRun;
        lab.setSpec(
          'shortcut: Mod+K; matches: ' + items.length + "/" + commands.length + "; active-index: " + activeIdx + '; aria: combobox+listbox'
        );
      }

      input.addEventListener("input", function () {
        query = input.value;
        activeIdx = 0;
        render();
      });
      input.addEventListener("keydown", function (ev) {
        var items = getFiltered();
        if (ev.key === "ArrowDown") {
          ev.preventDefault();
          if (items.length) activeIdx = (activeIdx + 1) % items.length;
          render();
        } else if (ev.key === "ArrowUp") {
          ev.preventDefault();
          if (items.length) activeIdx = (activeIdx - 1 + items.length) % items.length;
          render();
        } else if (ev.key === "Enter") {
          ev.preventDefault();
          if (items[activeIdx]) runCmd(items[activeIdx]);
        }
      });

      lab.stage.appendChild(box);
      lab.stage.appendChild(status);
      render();
      return lab.cleanup;
    }
  });

  /* 4.5 Scrim / Backdrop (Do/Don't + Opacity/Blur sliders) */
  V.registerLiveDemo("ch03-14-scrim-backdrop", {
    title: "Scrim 투명도·블러 & 클릭 투과 차단 비교",
    badge: "DO / DON'T",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "DO / DON'T" });
      var opacityPct = 48;
      var blurPx = 4;
      var badHits = 0;
      var goodBlocks = 0;

      var split = L.createDoDont(lab.stage, {
        badTitle: "Don't (배경 클릭 투과)",
        goodTitle: "Do (Scrim 입력 차단)"
      });

      /* Bad box */
      var badBox = document.createElement("div");
      badBox.className = "lab14-scrim-box";
      var badBgBtn = document.createElement("button");
      badBgBtn.type = "button";
      badBgBtn.className = "live-pg-btn";
      badBgBtn.textContent = "배경 버튼 (클릭해 보세요)";
      var badLayer = document.createElement("div");
      badLayer.className = "lab14-scrim-layer lab14-scrim-layer--pass";
      badLayer.innerHTML = '<div class="lab14-scrim-card">모달</div>';
      badBox.appendChild(badBgBtn);
      badBox.appendChild(badLayer);
      var badLog = document.createElement("div");
      badLog.className = "lab14-pill lab14-pill--bad";
      badLog.textContent = "투과 클릭: 0회";
      split.badEl.appendChild(badBox);
      split.badEl.appendChild(badLog);

      /* Good box */
      var goodBox = document.createElement("div");
      goodBox.className = "lab14-scrim-box";
      var goodBgBtn = document.createElement("button");
      goodBgBtn.type = "button";
      goodBgBtn.className = "live-pg-btn";
      goodBgBtn.textContent = "배경 버튼 (차단됨)";
      var goodLayer = document.createElement("div");
      goodLayer.className = "lab14-scrim-layer";
      goodLayer.innerHTML = '<div class="lab14-scrim-card">모달</div>';
      goodBox.appendChild(goodBgBtn);
      goodBox.appendChild(goodLayer);
      var goodLog = document.createElement("div");
      goodLog.className = "lab14-pill lab14-pill--ok";
      goodLog.textContent = "차단됨: 0회";
      split.goodEl.appendChild(goodBox);
      split.goodEl.appendChild(goodLog);

      badBgBtn.addEventListener("click", function () {
        badHits += 1;
        badLog.textContent = "⚠ 배경 오클릭 투과: " + badHits + "회";
      });
      goodLayer.addEventListener("click", function (ev) {
        if (ev.target === goodLayer) {
          goodBlocks += 1;
          goodLog.textContent = "✓ Scrim이 배경 입력 차단: " + goodBlocks + "회";
        }
      });

      function sync() {
        var alpha = (opacityPct / 100).toFixed(2);
        var bg = "rgba(15, 23, 42, " + alpha + ")";
        var bf = blurPx > 0 ? "blur(" + blurPx + "px)" : "none";
        badLayer.style.background = "rgba(15, 23, 42, 0.12)";
        goodLayer.style.background = bg;
        goodLayer.style.backdropFilter = bf;
        goodLayer.style.webkitBackdropFilter = bf;
        lab.setSpec("background: " + bg + "; backdrop-filter: " + bf + "; pointer-events: auto; background-inert: true");
      }

      L.createSlider(lab.controls, {
        label: "Scrim 불투명도 (Opacity)",
        min: 0,
        max: 80,
        step: 4,
        value: opacityPct,
        unit: "%",
        onChange: function (v) {
          opacityPct = v;
          sync();
        }
      });
      L.createSlider(lab.controls, {
        label: "배경 블러 (backdrop-filter)",
        min: 0,
        max: 12,
        step: 1,
        value: blurPx,
        unit: "px",
        onChange: function (v) {
          blurPx = v;
          sync();
        }
      });

      sync();
      return lab.cleanup;
    }
  });

  /* 4.6 PIP (Picture-in-Picture) Draggable 4-Corner Snap */
  V.registerLiveDemo("ch03-17-pip-picture-in-picture", {
    title: "PIP 드래그 & 4모서리 자석 스냅 랩",
    badge: "DRAG + SNAP",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var corners = [
        { key: "tl", label: "좌상단", inset: "10px auto auto 10px" },
        { key: "tr", label: "우상단", inset: "10px 10px auto auto" },
        { key: "bl", label: "좌하단", inset: "auto auto 10px 10px" },
        { key: "br", label: "우하단", inset: "auto 10px 10px auto" }
      ];
      var cornerIdx = 3; /* bottom-right */
      var pad = 10;
      var cardW = 92;
      var cardH = 54;

      var stage = document.createElement("div");
      stage.className = "lab14-pip-stage";

      /* Corner guides */
      ["tl", "tr", "bl", "br"].forEach(function (k) {
        var g = document.createElement("div");
        g.className = "lab14-pip-guide";
        if (k === "tl" || k === "bl") g.style.left = pad + "px";
        else g.style.right = pad + "px";
        if (k === "tl" || k === "tr") g.style.top = pad + "px";
        else g.style.bottom = pad + "px";
        stage.appendChild(g);
      });

      var pip = document.createElement("div");
      pip.className = "lab14-pip-card";
      pip.setAttribute("tabindex", "0");
      pip.setAttribute("role", "button");
      pip.setAttribute("aria-label", "PIP 창 드래그 또는 화살표 키로 모서리 이동");
      pip.innerHTML = "<span>▶ PIP 16:9</span><span style='font-size:9px;opacity:0.85'>드래그 이동</span>";
      stage.appendChild(pip);

      var controls = document.createElement("div");
      controls.className = "live-pg-controls";
      var cornerBtns = [];

      function getCornerPos(idx) {
        var w = stage.clientWidth || 300;
        var h = stage.clientHeight || 152;
        var maxX = Math.max(pad, w - cardW - pad);
        var maxY = Math.max(pad, h - cardH - pad);
        var k = corners[idx].key;
        return {
          x: k === "tl" || k === "bl" ? pad : maxX,
          y: k === "tl" || k === "tr" ? pad : maxY
        };
      }

      function snapToCorner(idx) {
        cornerIdx = (idx + 4) % 4;
        var pos = getCornerPos(cornerIdx);
        pip.style.left = pos.x + "px";
        pip.style.top = pos.y + "px";
        cornerBtns.forEach(function (b, i) {
          b.setAttribute("aria-pressed", i === cornerIdx ? "true" : "false");
        });
        var c = corners[cornerIdx];
        lab.setSpec("position: fixed; corner: " + c.key + "; inset: " + c.inset + "; aspect-ratio: 16/9; snap: 4-corner");
      }

      corners.forEach(function (c, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "live-pg-btn";
        b.textContent = c.label;
        b.addEventListener("click", function () {
          snapToCorner(i);
        });
        cornerBtns.push(b);
        controls.appendChild(b);
      });

      var dragOriginX = 0;
      var dragOriginY = 0;
      var detach = L.attachDrag(pip, {
        boundsEl: stage,
        onStart: function () {
          dragOriginX = parseFloat(pip.style.left) || pad;
          dragOriginY = parseFloat(pip.style.top) || pad;
        },
        onMove: function (m) {
          var maxX = Math.max(pad, (m.rect.width || 300) - cardW - pad);
          var maxY = Math.max(pad, (m.rect.height || 152) - cardH - pad);
          var nx = Math.max(pad, Math.min(maxX, dragOriginX + m.dx));
          var ny = Math.max(pad, Math.min(maxY, dragOriginY + m.dy));
          pip.style.left = nx + "px";
          pip.style.top = ny + "px";
        },
        onEnd: function (m) {
          var cx = (parseFloat(pip.style.left) || 0) + cardW / 2;
          var cy = (parseFloat(pip.style.top) || 0) + cardH / 2;
          var isRight = cx >= (m.rect.width || 300) / 2;
          var isBottom = cy >= (m.rect.height || 152) / 2;
          var nextIdx = !isRight && !isBottom ? 0 : isRight && !isBottom ? 1 : !isRight && isBottom ? 2 : 3;
          snapToCorner(nextIdx);
        },
        onKeyStep: function (dir) {
          snapToCorner(cornerIdx + dir);
        }
      });
      lab.addCleanup(detach);

      lab.stage.appendChild(stage);
      lab.controls.appendChild(controls);
      lab.trackRaf(window.requestAnimationFrame(function () {
        snapToCorner(cornerIdx);
      }));
      return lab.cleanup;
    }
  });

  /* 4.7 Combobox / Autocomplete */
  V.registerLiveDemo("ch04-03-combobox-autocomplete", {
    title: "Combobox 실시간 필터 & ARIA 하이라이트 랩",
    badge: "ARIA LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var allOptions = [
        "Modal / Dialog",
        "Bottom Sheet",
        "Command Palette",
        "Segmented Control",
        "Popover / Dropdown",
        "Toast / Snackbar",
        "Virtualized List",
        "Accordion / Collapsible"
      ];
      var query = "";
      var selected = "Modal / Dialog";
      var hiIdx = 0;

      var wrap = document.createElement("div");
      wrap.className = "lab14-combo-wrap";
      var row = document.createElement("div");
      row.className = "lab14-row";
      var input = document.createElement("input");
      input.type = "text";
      input.className = "lab14-input";
      input.style.flex = "1";
      input.setAttribute("role", "combobox");
      input.setAttribute("aria-autocomplete", "list");
      input.setAttribute("aria-expanded", "true");
      input.placeholder = "컴포넌트 검색 (예: modal, sheet, list)...";
      var clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "live-pg-btn";
      clearBtn.textContent = "초기화";
      row.appendChild(input);
      row.appendChild(clearBtn);

      var list = document.createElement("div");
      list.className = "lab14-combo-list";
      list.setAttribute("role", "listbox");
      wrap.appendChild(row);
      wrap.appendChild(list);

      function getMatches() {
        var q = query.trim().toLowerCase();
        if (!q) return allOptions;
        return allOptions.filter(function (o) {
          return o.toLowerCase().indexOf(q) !== -1;
        });
      }

      function render() {
        var matches = getMatches();
        if (hiIdx >= matches.length) hiIdx = Math.max(0, matches.length - 1);
        list.innerHTML = "";
        if (!matches.length) {
          var none = document.createElement("div");
          none.className = "live-pg-caption";
          none.style.padding = "6px 8px";
          none.textContent = "검색 결과 없음";
          list.appendChild(none);
          input.removeAttribute("aria-activedescendant");
        } else {
          matches.forEach(function (opt, i) {
            var optId = "lab14-cb-opt-" + i;
            var item = document.createElement("div");
            item.id = optId;
            item.className = "lab14-combo-opt" + (i === hiIdx ? " is-highlighted" : "");
            item.setAttribute("role", "option");
            item.setAttribute("aria-selected", opt === selected ? "true" : "false");
            item.innerHTML = "<span>" + opt + "</span>" + (opt === selected ? "<span>✓</span>" : "");
            item.addEventListener("click", function () {
              selected = opt;
              hiIdx = i;
              input.value = opt;
              query = opt;
              render();
            });
            list.appendChild(item);
            if (i === hiIdx) input.setAttribute("aria-activedescendant", optId);
          });
        }
        lab.setSpec('role="combobox"; aria-autocomplete="list"; matches: ' + matches.length + "/" + allOptions.length + "; selected: " + selected);
      }

      input.addEventListener("input", function () {
        query = input.value;
        hiIdx = 0;
        render();
      });
      input.addEventListener("keydown", function (ev) {
        var matches = getMatches();
        if (ev.key === "ArrowDown") {
          ev.preventDefault();
          if (matches.length) hiIdx = (hiIdx + 1) % matches.length;
          render();
        } else if (ev.key === "ArrowUp") {
          ev.preventDefault();
          if (matches.length) hiIdx = (hiIdx - 1 + matches.length) % matches.length;
          render();
        } else if (ev.key === "Enter" && matches[hiIdx]) {
          ev.preventDefault();
          selected = matches[hiIdx];
          input.value = selected;
          query = selected;
          render();
        } else if (ev.key === "Escape") {
          query = "";
          input.value = "";
          hiIdx = 0;
          render();
        }
      });
      clearBtn.addEventListener("click", function () {
        query = "";
        input.value = "";
        hiIdx = 0;
        render();
      });

      lab.stage.appendChild(wrap);
      render();
      return lab.cleanup;
    }
  });

  /* 4.8 Dual Range Slider */
  V.registerLiveDemo("ch04-05-slider-range-slider", {
    title: "Dual Range Slider (Min/Max + Step) 랩",
    badge: "RANGE LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var minVal = 200;
      var maxVal = 750;
      var step = 50;

      var vis = document.createElement("div");
      vis.className = "lab14-range-vis";
      var track = document.createElement("div");
      track.className = "lab14-range-track";
      var fill = document.createElement("div");
      fill.className = "lab14-range-fill";
      var thumbMin = document.createElement("div");
      thumbMin.className = "lab14-range-thumb";
      var thumbMax = document.createElement("div");
      thumbMax.className = "lab14-range-thumb";
      track.appendChild(fill);
      track.appendChild(thumbMin);
      track.appendChild(thumbMax);
      vis.appendChild(track);

      var badgeRow = document.createElement("div");
      badgeRow.className = "lab14-row lab14-row--between";

      var stepRow = document.createElement("div");
      stepRow.className = "live-pg-controls";
      var stepBtns = {};
      [10, 50, 100].forEach(function (st) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "live-pg-btn";
        b.textContent = "Step " + st;
        b.addEventListener("click", function () {
          step = st;
          minSlider.input.step = String(st);
          maxSlider.input.step = String(st);
          minVal = Math.round(minVal / st) * st;
          maxVal = Math.max(minVal + st, Math.round(maxVal / st) * st);
          if (maxVal > 1000) maxVal = 1000;
          minSlider.setValue(minVal);
          maxSlider.setValue(maxVal);
          render();
        });
        stepBtns[st] = b;
        stepRow.appendChild(b);
      });

      var minSlider = L.createSlider(lab.controls, {
        label: "최솟값 (Min)",
        min: 0,
        max: 950,
        step: step,
        value: minVal,
        unit: "ms",
        onChange: function (v) {
          minVal = Math.min(v, maxVal - step);
          minSlider.setValue(minVal);
          render();
        }
      });
      var maxSlider = L.createSlider(lab.controls, {
        label: "최댓값 (Max)",
        min: 50,
        max: 1000,
        step: step,
        value: maxVal,
        unit: "ms",
        onChange: function (v) {
          maxVal = Math.max(v, minVal + step);
          maxSlider.setValue(maxVal);
          render();
        }
      });

      function render() {
        [10, 50, 100].forEach(function (st) {
          stepBtns[st].setAttribute("aria-pressed", step === st ? "true" : "false");
        });
        var pMin = (minVal / 1000) * 100;
        var pMax = (maxVal / 1000) * 100;
        fill.style.left = pMin + "%";
        fill.style.width = Math.max(0, pMax - pMin) + "%";
        thumbMin.style.left = pMin + "%";
        thumbMax.style.left = pMax + "%";
        badgeRow.innerHTML =
          '<span class="lab14-pill">Min: ' + minVal + "ms</span>" +
          '<span class="lab14-pill lab14-pill--ok">범위 폭: ' + (maxVal - minVal) + "ms</span>" +
          '<span class="lab14-pill">Max: ' + maxVal + "ms</span>";
        lab.setSpec("min: " + minVal + "; max: " + maxVal + "; step: " + step + "; span: " + (maxVal - minVal) + "; dual-thumb-clamp: true");
      }

      lab.controls.insertBefore(stepRow, lab.controls.firstChild);
      lab.stage.appendChild(badgeRow);
      lab.stage.appendChild(vis);
      render();
      return lab.cleanup;
    }
  });

  /* 4.9 Virtualized List (10,000 rows DOM comparison) */
  V.registerLiveDemo("ch04-09-virtualized-list", {
    title: "10,000행 Virtualized List DOM 노드 비교 랩",
    badge: "PERF LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var totalRows = 10000;
      var rowH = 28;
      var viewH = 140;
      var overscan = 3;

      var metrics = document.createElement("div");
      metrics.className = "lab14-vlist-metrics";
      var vp = document.createElement("div");
      vp.className = "lab14-vlist-viewport";
      var spacer = document.createElement("div");
      spacer.className = "lab14-vlist-spacer";
      spacer.style.height = totalRows * rowH + "px";
      vp.appendChild(spacer);

      var jumpRow = document.createElement("div");
      jumpRow.className = "live-pg-controls";
      [
        { label: "행 #1", idx: 0 },
        { label: "행 #5,000", idx: 4999 },
        { label: "행 #10,000", idx: 9995 }
      ].forEach(function (j) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "live-pg-btn";
        b.textContent = j.label;
        b.addEventListener("click", function () {
          vp.scrollTop = j.idx * rowH;
          renderRows();
        });
        jumpRow.appendChild(b);
      });

      function renderRows() {
        var scrollTop = vp.scrollTop || 0;
        var visibleCount = Math.ceil(viewH / rowH);
        var startIdx = Math.max(0, Math.floor(scrollTop / rowH) - overscan);
        var endIdx = Math.min(totalRows - 1, startIdx + visibleCount + overscan * 2);
        var mounted = endIdx - startIdx + 1;
        var savedPct = (((totalRows - mounted) / totalRows) * 100).toFixed(2);

        spacer.innerHTML = "";
        for (var i = startIdx; i <= endIdx; i += 1) {
          var r = document.createElement("div");
          r.className = "lab14-vlist-row";
          r.style.top = i * rowH + "px";
          r.innerHTML = "<span>Row #" + (i + 1) + '</span><span style="color:var(--on-surface-muted)">y=' + i * rowH + "px</span>";
          spacer.appendChild(r);
        }

        metrics.innerHTML =
          '<div class="lab14-metric-card"><span class="lab14-metric-label">Virtualized DOM 노드</span><span class="lab14-metric-val tabular-nums">' + mounted + "개</span></div>" +
          '<div class="lab14-metric-card"><span class="lab14-metric-label">비-가상화 시 DOM 노드</span><span class="lab14-metric-val tabular-nums" style="color:var(--danger)">10,000개 (' + savedPct + "% 절감)</span></div>";

        lab.setSpec(
          "total-rows: 10000; row-height: " + rowH + "px; overscan: " + overscan + "; mounted-dom: " + mounted + "; window: #" + (startIdx + 1) + "-#" + (endIdx + 1)
        );
      }

      vp.addEventListener("scroll", renderRows);

      L.createSlider(lab.controls, {
        label: "오버스캔 버퍼 (Overscan Rows)",
        min: 1,
        max: 6,
        step: 1,
        value: overscan,
        unit: "행",
        onChange: function (v) {
          overscan = v;
          renderRows();
        }
      });
      lab.controls.appendChild(jumpRow);

      lab.stage.appendChild(metrics);
      lab.stage.appendChild(vp);
      renderRows();
      return lab.cleanup;
    }
  });

  /* 4.10 Carousel (Slides, Dots, Keyboard, Autoplay + Reduced-Motion Guard) */
  V.registerLiveDemo("ch04-12-carousel", {
    title: "Carousel 슬라이드 · 키보드 · 모션 축소 가드 랩",
    badge: "TIMED LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "TIMELINE", timed: true });
      var slides = [
        { tag: "SLIDE 1", title: "명확한 좌우 컨트롤 & 현재 위치 표시", desc: "자동 재생에만 의존하지 않고 이전/다음 버튼과 인디케이터를 함께 제공합니다." },
        { tag: "SLIDE 2", title: "키보드 화살표(←/→) 탐색 지원", desc: "스테이지 포커스 상태에서 ArrowLeft/ArrowRight로 슬라이드를 전환합니다." },
        { tag: "SLIDE 3", title: "prefers-reduced-motion 자동 정지", desc: "모션 축소 설정 사용자는 자동 재생이 기본 비활성화되어 멀미를 예방합니다." },
        { tag: "SLIDE 4", title: "핵심 콘텐츠는 첫 슬라이드에 배치", desc: "사용자 상당수는 2번 이후 슬라이드를 넘기지 않으므로 중요 정보를 1번에 둡니다." }
      ];
      var idx = 0;
      var autoplay = false;
      var intervalId = null;

      var stageBox = document.createElement("div");
      stageBox.className = "lab14-carousel-stage";
      stageBox.setAttribute("tabindex", "0");
      stageBox.setAttribute("role", "region");
      stageBox.setAttribute("aria-roledescription", "carousel");
      stageBox.setAttribute("aria-label", "캐러셀 인터랙티브 랩");

      var controls = document.createElement("div");
      controls.className = "lab14-row lab14-row--between";

      var navBtns = document.createElement("div");
      navBtns.className = "lab14-row";
      var prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "live-pg-btn";
      prevBtn.textContent = "← 이전";
      var nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "live-pg-btn";
      nextBtn.textContent = "다음 →";
      var autoBtn = document.createElement("button");
      autoBtn.type = "button";
      autoBtn.className = "live-pg-btn";
      navBtns.appendChild(prevBtn);
      navBtns.appendChild(nextBtn);
      navBtns.appendChild(autoBtn);

      var dotsWrap = document.createElement("div");
      dotsWrap.className = "lab14-carousel-dots";
      dotsWrap.setAttribute("role", "tablist");

      controls.appendChild(navBtns);
      controls.appendChild(dotsWrap);

      function stopAuto() {
        if (intervalId !== null) {
          window.clearInterval(intervalId);
          intervalId = null;
        }
      }

      function startAuto() {
        stopAuto();
        if (!autoplay) return;
        var ms = Math.round(2200 / lab.getSpeed());
        intervalId = lab.trackTimer(window.setInterval(function () {
          idx = (idx + 1) % slides.length;
          render();
        }, ms));
      }

      function render() {
        var s = slides[idx];
        stageBox.innerHTML =
          '<div class="lab14-row lab14-row--between">' +
          '<span class="lab14-pill">' + s.tag + " (" + (idx + 1) + "/" + slides.length + ")</span>" +
          (lab.isReducedMotion() ? '<span class="lab14-pill lab14-pill--warn">모션 축소: 자동재생 기본 OFF</span>' : "") +
          "</div>" +
          '<strong style="font-size:13px;color:var(--on-surface)">' + s.title + "</strong>" +
          '<p class="live-pg-caption">' + s.desc + "</p>";

        autoBtn.textContent = autoplay ? "자동 재생 정지" : "자동 재생";
        autoBtn.setAttribute("aria-pressed", autoplay ? "true" : "false");

        dotsWrap.innerHTML = "";
        slides.forEach(function (_sl, i) {
          var d = document.createElement("button");
          d.type = "button";
          d.className = "lab14-carousel-dot";
          d.setAttribute("role", "tab");
          d.setAttribute("aria-label", (i + 1) + "번 슬라이드");
          d.setAttribute("aria-selected", i === idx ? "true" : "false");
          d.addEventListener("click", function () {
            idx = i;
            render();
          });
          dotsWrap.appendChild(d);
        });

        lab.setSpec(
          'slides: 4; active: ' + (idx + 1) + "/4; autoplay: " + (autoplay ? "on" : "off") + "; interval: " + Math.round(2200 / lab.getSpeed()) + 'ms; aria-roledescription="carousel"'
        );
      }

      prevBtn.addEventListener("click", function () {
        idx = (idx - 1 + slides.length) % slides.length;
        render();
      });
      nextBtn.addEventListener("click", function () {
        idx = (idx + 1) % slides.length;
        render();
      });
      autoBtn.addEventListener("click", function () {
        autoplay = !autoplay;
        if (autoplay) startAuto();
        else stopAuto();
        render();
      });
      stageBox.addEventListener("keydown", function (ev) {
        if (ev.key === "ArrowLeft") {
          ev.preventDefault();
          idx = (idx - 1 + slides.length) % slides.length;
          render();
        } else if (ev.key === "ArrowRight") {
          ev.preventDefault();
          idx = (idx + 1) % slides.length;
          render();
        }
      });

      lab.onSpeedChange(function () {
        if (autoplay) startAuto();
        render();
      });
      lab.onReplay(function () {
        idx = 0;
        render();
      });
      lab.addCleanup(stopAuto);

      lab.stage.appendChild(stageBox);
      lab.controls.appendChild(controls);
      render();
      return lab.cleanup;
    }
  });

  /* ==========================================================================
     PART 5. CHAPTER 1 (UX RESEARCH) NEW INTERACTIVE LABS (4 LABS)
     ========================================================================== */

  /* 5.1 User Flow — Branching Path Simulator (ch01-02-user-flow) */
  V.registerLiveDemo("ch01-02-user-flow", {
    title: "User Flow 분기 경로 시뮬레이터 (회원/결제 조건)",
    badge: "FLOW LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var isMember = true;
      var paymentOk = true;

      var flowBox = document.createElement("div");
      flowBox.className = "lab14-ch1-flow";
      lab.stage.appendChild(flowBox);

      var ctrlWrap = document.createElement("div");
      ctrlWrap.className = "lab14-ch1-ctrl-stack";

      var rowUser = document.createElement("div");
      rowUser.className = "live-pg-controls";
      var btnMember = document.createElement("button");
      btnMember.type = "button";
      btnMember.className = "live-pg-btn";
      btnMember.textContent = "회원 (Member)";
      var btnGuest = document.createElement("button");
      btnGuest.type = "button";
      btnGuest.className = "live-pg-btn";
      btnGuest.textContent = "비회원 (Guest)";
      rowUser.appendChild(btnMember);
      rowUser.appendChild(btnGuest);

      var rowPay = document.createElement("div");
      rowPay.className = "live-pg-controls";
      var btnPayOk = document.createElement("button");
      btnPayOk.type = "button";
      btnPayOk.className = "live-pg-btn";
      btnPayOk.textContent = "결제 성공 (Happy)";
      var btnPayFail = document.createElement("button");
      btnPayFail.type = "button";
      btnPayFail.className = "live-pg-btn";
      btnPayFail.textContent = "결제 실패 (Edge)";
      rowPay.appendChild(btnPayOk);
      rowPay.appendChild(btnPayFail);

      ctrlWrap.appendChild(rowUser);
      ctrlWrap.appendChild(rowPay);
      lab.controls.appendChild(ctrlWrap);

      function nodeHtml(label, sub, state) {
        return (
          '<div class="lab14-ch1-node lab14-ch1-node--' +
          state +
          '"><strong>' +
          label +
          "</strong><span>" +
          sub +
          "</span></div>"
        );
      }

      function render() {
        btnMember.setAttribute("aria-pressed", isMember ? "true" : "false");
        btnGuest.setAttribute("aria-pressed", !isMember ? "true" : "false");
        btnPayOk.setAttribute("aria-pressed", paymentOk ? "true" : "false");
        btnPayFail.setAttribute("aria-pressed", !paymentOk ? "true" : "false");

        var steps = isMember ? 4 : 5;
        if (!paymentOk) steps += 1;

        var pathNames = ["상품 진입"];
        if (isMember) {
          pathNames.push("자동 로그인");
        } else {
          pathNames.push("비회원 인증", "배송지 입력");
        }
        pathNames.push("결제 시도");
        pathNames.push(paymentOk ? "주문 완료" : "오류 복구·재시도");

        flowBox.innerHTML =
          '<div class="lab14-ch1-flow-track">' +
          nodeHtml("1. 상품 진입", "Entry", "active") +
          '<div class="lab14-ch1-branch-pair">' +
          nodeHtml("회원 자동로그인", "1-Step", isMember ? "active" : "dim") +
          nodeHtml("비회원 인증+배송지", "2-Step", !isMember ? "active" : "dim") +
          "</div>" +
          nodeHtml("결제 시도", "Checkout", "active") +
          '<div class="lab14-ch1-branch-pair">' +
          nodeHtml("주문 완료", "Happy Path", paymentOk ? "success" : "dim") +
          nodeHtml("오류 복구·재시도", "Edge Case", !paymentOk ? "danger" : "dim") +
          "</div>" +
          "</div>" +
          '<div class="lab14-ch1-flow-summary">' +
          '<span class="lab14-pill tabular-nums">총 ' +
          steps +
          "단계</span>" +
          '<span class="lab14-ch1-flow-path">' +
          pathNames.join(" → ") +
          "</span>" +
          "</div>";

        lab.setSpec(
          "branch: " +
            (isMember ? "member" : "guest") +
            " + " +
            (paymentOk ? "payment-ok" : "payment-fail") +
            "; steps: " +
            steps +
            "; path: " +
            pathNames.join(" -> ")
        );
      }

      btnMember.addEventListener("click", function () { isMember = true; render(); });
      btnGuest.addEventListener("click", function () { isMember = false; render(); });
      btnPayOk.addEventListener("click", function () { paymentOk = true; render(); });
      btnPayFail.addEventListener("click", function () { paymentOk = false; render(); });

      render();
      return lab.cleanup;
    }
  });

  /* 5.2 Card Sorting & Tree Testing — IA Classification Lab (ch01-11-card-sorting-tree-testing) */
  V.registerLiveDemo("ch01-11-card-sorting-tree-testing", {
    title: "Card Sorting & Tree Testing: IA 분류 일치율 실험",
    badge: "IA LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });

      var categories = [
        { id: "account", label: "계정" },
        { id: "billing", label: "결제" },
        { id: "settings", label: "설정" }
      ];

      var cards = [
        { id: "pw", label: "비밀번호 변경", expected: "account" },
        { id: "card", label: "결제 수단 등록", expected: "billing" },
        { id: "notif", label: "알림 수신 설정", expected: "settings" },
        { id: "2fa", label: "2단계 인증", expected: "account" },
        { id: "receipt", label: "영수증 다운로드", expected: "billing" },
        { id: "theme", label: "언어·테마 설정", expected: "settings" }
      ];

      var placed = {
        pw: "account",
        card: "billing",
        notif: null,
        "2fa": null,
        receipt: null,
        theme: null
      };

      var board = document.createElement("div");
      board.className = "lab14-ch1-sort-board";
      lab.stage.appendChild(board);

      var ctrlRow = document.createElement("div");
      ctrlRow.className = "live-pg-controls";
      var autoBtn = document.createElement("button");
      autoBtn.type = "button";
      autoBtn.className = "live-pg-btn";
      autoBtn.textContent = "권장 IA 자동 분류";
      var resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "live-pg-btn";
      resetBtn.textContent = "초기화";
      ctrlRow.appendChild(autoBtn);
      ctrlRow.appendChild(resetBtn);
      lab.controls.appendChild(ctrlRow);

      function render() {
        var sortedCount = 0;
        var matchedCount = 0;
        var bucketCounts = { account: 0, billing: 0, settings: 0 };

        cards.forEach(function (c) {
          var assigned = placed[c.id];
          if (assigned) {
            sortedCount += 1;
            bucketCounts[assigned] += 1;
            if (assigned === c.expected) matchedCount += 1;
          }
        });

        var agreement = sortedCount > 0 ? Math.round((matchedCount / sortedCount) * 100) : 0;
        var maxBucket = Math.max(bucketCounts.account, bucketCounts.billing, bucketCounts.settings);
        var depthLabel = maxBucket >= 4 ? "Depth 3 (과밀 경고)" : "Depth 2 (균형)";

        board.innerHTML = "";

        var metrics = document.createElement("div");
        metrics.className = "lab14-ch1-sort-metrics";
        metrics.innerHTML =
          '<span class="lab14-pill tabular-nums">분류 ' +
          sortedCount +
          "/6</span>" +
          '<span class="lab14-pill tabular-nums">IA 일치율 ' +
          agreement +
          "%</span>" +
          '<span class="lab14-pill">' +
          depthLabel +
          "</span>";
        board.appendChild(metrics);

        var list = document.createElement("div");
        list.className = "lab14-ch1-sort-list";
        cards.forEach(function (c) {
          var row = document.createElement("div");
          row.className = "lab14-ch1-sort-item";
          var assigned = placed[c.id];
          if (assigned) {
            row.classList.add(assigned === c.expected ? "is-match" : "is-mismatch");
          }

          var nameEl = document.createElement("span");
          nameEl.className = "lab14-ch1-sort-name";
          nameEl.textContent = c.label;
          row.appendChild(nameEl);

          var btns = document.createElement("div");
          btns.className = "lab14-ch1-sort-cats";
          categories.forEach(function (cat) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "lab14-ch1-cat-btn";
            b.textContent = cat.label;
            b.setAttribute("aria-pressed", assigned === cat.id ? "true" : "false");
            b.addEventListener("click", function () {
              placed[c.id] = assigned === cat.id ? null : cat.id;
              render();
            });
            btns.appendChild(b);
          });
          row.appendChild(btns);
          list.appendChild(row);
        });
        board.appendChild(list);

        var buckets = document.createElement("div");
        buckets.className = "lab14-ch1-buckets";
        categories.forEach(function (cat) {
          var col = document.createElement("div");
          col.className = "lab14-ch1-bucket";
          col.innerHTML =
            '<div class="lab14-ch1-bucket-head"><strong>' +
            cat.label +
            '</strong><span class="tabular-nums">' +
            bucketCounts[cat.id] +
            "개</span></div>";
          buckets.appendChild(col);
        });
        board.appendChild(buckets);

        lab.setSpec(
          "sorted: " +
            sortedCount +
            "/6; ia-agreement: " +
            agreement +
            "%; buckets: [" +
            bucketCounts.account +
            "," +
            bucketCounts.billing +
            "," +
            bucketCounts.settings +
            "]; tree-depth: " +
            (maxBucket >= 4 ? "L3-overloaded" : "L2-balanced")
        );
      }

      autoBtn.addEventListener("click", function () {
        cards.forEach(function (c) {
          placed[c.id] = c.expected;
        });
        render();
      });
      resetBtn.addEventListener("click", function () {
        cards.forEach(function (c) {
          placed[c.id] = null;
        });
        render();
      });

      render();
      return lab.cleanup;
    }
  });

  /* 5.3 Funnel & Drop-off — 4-Stage Conversion Bottleneck Calculator (ch01-15-funnel-drop-off) */
  V.registerLiveDemo("ch01-15-funnel-drop-off", {
    title: "Funnel 4단계 전환율 & 최대 이탈 병목 시뮬레이터",
    badge: "FUNNEL LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var rates = { signup: 45, active: 58, paid: 28 };
      var BASE_USERS = 10000;

      var funnelEl = document.createElement("div");
      funnelEl.className = "lab14-ch1-funnel";
      lab.stage.appendChild(funnelEl);

      function render() {
        var uVisit = BASE_USERS;
        var uSignup = Math.round(uVisit * (rates.signup / 100));
        var uActive = Math.round(uSignup * (rates.active / 100));
        var uPaid = Math.round(uActive * (rates.paid / 100));

        var stages = [
          { key: "visit", label: "1. 방문 (Visit)", users: uVisit, pct: 100, drop: 0, dropLabel: "기준 100%" },
          { key: "signup", label: "2. 가입 (Sign-up)", users: uSignup, pct: rates.signup, drop: 100 - rates.signup, dropLabel: "이탈 -" + (100 - rates.signup) + "%" },
          { key: "active", label: "3. 활성 (Activation)", users: uActive, pct: (uActive / BASE_USERS) * 100, drop: 100 - rates.active, dropLabel: "이탈 -" + (100 - rates.active) + "%" },
          { key: "paid", label: "4. 결제 (Purchase)", users: uPaid, pct: (uPaid / BASE_USERS) * 100, drop: 100 - rates.paid, dropLabel: "이탈 -" + (100 - rates.paid) + "%" }
        ];

        var bottleneckIdx = 1;
        for (var i = 2; i < stages.length; i += 1) {
          if (stages[i].drop > stages[bottleneckIdx].drop) {
            bottleneckIdx = i;
          }
        }
        var bottleneck = stages[bottleneckIdx];
        var cumulativeCvr = ((uPaid / BASE_USERS) * 100).toFixed(1);

        var rowsHtml = stages
          .map(function (st, idx) {
            var isBottleneck = idx === bottleneckIdx;
            var barW = Math.max(6, Math.round(st.pct * 10) / 10);
            return (
              '<div class="lab14-ch1-funnel-row' +
              (isBottleneck ? " is-bottleneck" : "") +
              '">' +
              '<div class="lab14-ch1-funnel-head">' +
              "<strong>" +
              st.label +
              "</strong>" +
              '<span class="lab14-ch1-funnel-meta tabular-nums">' +
              st.users.toLocaleString() +
              "명 · " +
              (isBottleneck
                ? '<span class="lab14-ch1-bn-badge">최대 병목 ' + st.dropLabel + "</span>"
                : st.dropLabel) +
              "</span>" +
              "</div>" +
              '<div class="lab14-ch1-funnel-track">' +
              '<div class="lab14-ch1-funnel-fill" style="width:' +
              barW +
              '%;"></div>' +
              "</div>" +
              "</div>"
            );
          })
          .join("");

        funnelEl.innerHTML =
          rowsHtml +
          '<div class="lab14-ch1-funnel-foot">' +
          '<span class="lab14-pill tabular-nums">누적 전환율 ' +
          cumulativeCvr +
          "%</span>" +
          '<span class="lab14-pill tabular-nums">최종 결제 ' +
          uPaid.toLocaleString() +
          "명 / 10,000명</span>" +
          "</div>";

        lab.setSpec(
          "cumulative-cvr: " +
            cumulativeCvr +
            "%; bottleneck: " +
            bottleneck.label +
            " (-" +
            bottleneck.drop +
            "%); users: 10,000 -> " +
            uPaid.toLocaleString()
        );
      }

      L.createSlider(lab.controls, {
        label: "방문 → 가입 전환율",
        min: 10,
        max: 90,
        step: 1,
        value: rates.signup,
        unit: "%",
        onChange: function (v) {
          rates.signup = v;
          render();
        }
      });
      L.createSlider(lab.controls, {
        label: "가입 → 활성 전환율",
        min: 10,
        max: 90,
        step: 1,
        value: rates.active,
        unit: "%",
        onChange: function (v) {
          rates.active = v;
          render();
        }
      });
      L.createSlider(lab.controls, {
        label: "활성 → 결제 전환율",
        min: 5,
        max: 80,
        step: 1,
        value: rates.paid,
        unit: "%",
        onChange: function (v) {
          rates.paid = v;
          render();
        }
      });

      render();
      return lab.cleanup;
    }
  });

  /* 5.4 TTV (Time to Value) — Onboarding Friction & D1 Retention Simulator (ch01-16-ttv-time-to-value) */
  V.registerLiveDemo("ch01-16-ttv-time-to-value", {
    title: "TTV (Time to Value): 온보딩 단계 · 스킵 허용 시뮬레이터",
    badge: "TTV LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var stepCount = 5;
      var allowSkip = false;

      var ttvBox = document.createElement("div");
      ttvBox.className = "lab14-ch1-ttv";
      lab.stage.appendChild(ttvBox);

      L.createSlider(lab.controls, {
        label: "온보딩 단계 수",
        min: 2,
        max: 7,
        step: 1,
        value: stepCount,
        formatValue: function (v) {
          return v + "단계";
        },
        onChange: function (v) {
          stepCount = v;
          render();
        }
      });

      var toggleRow = document.createElement("div");
      toggleRow.className = "live-pg-controls";
      var skipBtn = document.createElement("button");
      skipBtn.type = "button";
      skipBtn.className = "live-pg-btn";
      skipBtn.addEventListener("click", function () {
        allowSkip = !allowSkip;
        render();
      });
      toggleRow.appendChild(skipBtn);
      lab.controls.appendChild(toggleRow);

      function render() {
        var rawSec = stepCount * 18;
        var ttvSec = allowSkip ? Math.max(18, Math.round(rawSec * 0.55)) : rawSec;
        var retention = Math.round(Math.max(14, Math.min(78, 72 - ttvSec * 0.38 + (allowSkip ? 8 : 0))));
        var pct = Math.min(100, Math.round((ttvSec / 130) * 100));

        var grade = "보통";
        var gradeCls = "warn";
        if (ttvSec <= 45) {
          grade = "빠른 Aha! 도달 (우수)";
          gradeCls = "good";
        } else if (ttvSec >= 90) {
          grade = "초기 이탈 위험 높음";
          gradeCls = "bad";
        }

        skipBtn.textContent = allowSkip ? "둘러보기 스킵 허용: ON" : "둘러보기 스킵 허용: OFF";
        skipBtn.setAttribute("aria-pressed", allowSkip ? "true" : "false");

        var dots = "";
        for (var i = 1; i <= stepCount; i += 1) {
          dots += '<span class="lab14-ch1-ttv-step' + (allowSkip && i > 2 ? " is-skippable" : "") + '">' + i + "</span>";
        }

        ttvBox.innerHTML =
          '<div class="lab14-ch1-ttv-kpis">' +
          '<div class="lab14-ch1-kpi">' +
          '<span class="lab14-ch1-kpi-label">첫 가치 도달 시간 (TTV)</span>' +
          '<strong class="lab14-ch1-kpi-val tabular-nums">' +
          ttvSec +
          "초</strong>" +
          "</div>" +
          '<div class="lab14-ch1-kpi">' +
          '<span class="lab14-ch1-kpi-label">예상 1일차 잔존율 (D1)</span>' +
          '<strong class="lab14-ch1-kpi-val tabular-nums">' +
          retention +
          "%</strong>" +
          "</div>" +
          "</div>" +
          '<div class="lab14-ch1-ttv-bar-wrap">' +
          '<div class="lab14-ch1-ttv-bar-head"><span>온보딩 마찰 타임라인</span><span class="lab14-ch1-grade lab14-ch1-grade--' +
          gradeCls +
          '">' +
          grade +
          "</span></div>" +
          '<div class="lab14-ch1-ttv-track"><div class="lab14-ch1-ttv-fill lab14-ch1-ttv-fill--' +
          gradeCls +
          '" style="width:' +
          pct +
          '%;"></div></div>' +
          '<div class="lab14-ch1-ttv-steps">' +
          dots +
          '<span class="lab14-ch1-ttv-aha">★ Aha!</span>' +
          "</div>" +
          "</div>";

        lab.setSpec(
          "onboarding-steps: " +
            stepCount +
            "; skip-tour: " +
            (allowSkip ? "allowed" : "blocked") +
            "; ttv: " +
            ttvSec +
            "s; est-d1-retention: " +
            retention +
            "%"
        );
      }

      render();
      return lab.cleanup;
    }
  });
})();
