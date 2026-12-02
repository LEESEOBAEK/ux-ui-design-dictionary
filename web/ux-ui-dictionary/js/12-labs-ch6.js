/* 12-labs-ch6.js — Chapter 6 Layout & Grid Interactive Labs (12/12) & Hover Motion Previews */
(function () {
  "use strict";

  if (!window.UXDictVisuals || !window.UXDictLab) return;
  var V = window.UXDictVisuals;
  var L = window.UXDictLab;

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function makeBtnGroup(parent, items, activeKey, onSelect) {
    var row = el("div", "live-pg-controls");
    var btns = {};
    for (var i = 0; i < items.length; i += 1) {
      (function (item) {
        var b = el("button", "live-pg-btn", item.label);
        b.type = "button";
        b.setAttribute("aria-pressed", item.key === activeKey ? "true" : "false");
        b.addEventListener("click", function () {
          setActive(item.key);
          onSelect(item.key);
        });
        btns[item.key] = b;
        row.appendChild(b);
      })(items[i]);
    }
    function setActive(key) {
      var keys = Object.keys(btns);
      for (var k = 0; k < keys.length; k += 1) {
        btns[keys[k]].setAttribute("aria-pressed", keys[k] === key ? "true" : "false");
      }
    }
    if (parent) parent.appendChild(row);
    return { row: row, setActive: setActive };
  }

  /* ========================================================================
     1. Register Pure-CSS Hover/Focus Motion Previews for Dynamic Ch6 Cards
     ======================================================================== */
  V.registerMotionPreview("ch06-01-grid-system-column-gutter-margin", "lab6-mp-grid");
  V.registerMotionPreview("ch06-03-responsive-vs-adaptive-design", "lab6-mp-responsive");
  V.registerMotionPreview("ch06-04-breakpoint", "lab6-mp-breakpoint");
  V.registerMotionPreview("ch06-05-mobile-first", "lab6-mp-mobile-first");
  V.registerMotionPreview("ch06-08-sticky-fixed-positioning", "lab6-mp-sticky");
  V.registerMotionPreview("ch06-09-bento-grid", "lab6-mp-bento");
  V.registerMotionPreview("ch06-10-masonry-grid", "lab6-mp-masonry");
  V.registerMotionPreview("ch06-12-z-index-stacking-context", "lab6-mp-zindex");

  /* ========================================================================
     6.1 Grid System (Column / Gutter / Margin)
     ======================================================================== */
  V.registerLiveDemo("ch06-01-grid-system-column-gutter-margin", {
    title: "12-Column Grid 구조 시뮬레이터",
    badge: "GRID LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, { kind: "GRID" });
      var state = { cols: 12, gutter: 16, margin: 24, showContent: true };

      var canvas = el("div", "lab6-grid-canvas");
      var mLeft = el("div", "lab6-grid-margin-left");
      var mRight = el("div", "lab6-grid-margin-right");
      var colsEl = el("div", "lab6-grid-cols");
      var contentEl = el("div", "lab6-grid-content");
      canvas.appendChild(mLeft);
      canvas.appendChild(mRight);
      canvas.appendChild(colsEl);
      canvas.appendChild(contentEl);
      lab.stage.appendChild(canvas);

      function render() {
        var visMargin = Math.round(state.margin * 0.55);
        var visGutter = Math.max(3, Math.round(state.gutter * 0.45));
        mLeft.style.width = visMargin + "px";
        mRight.style.width = visMargin + "px";

        colsEl.style.paddingInline = visMargin + "px";
        colsEl.style.gridTemplateColumns = "repeat(" + state.cols + ", minmax(0, 1fr))";
        colsEl.style.columnGap = visGutter + "px";
        colsEl.innerHTML = "";
        for (var i = 1; i <= state.cols; i += 1) {
          colsEl.appendChild(el("div", "lab6-grid-col", String(i)));
        }

        contentEl.style.paddingInline = visMargin + "px";
        contentEl.style.gridTemplateColumns = "repeat(" + state.cols + ", minmax(0, 1fr))";
        contentEl.style.gap = visGutter + "px";
        contentEl.innerHTML = "";
        contentEl.hidden = !state.showContent;

        if (state.showContent) {
          var heroSpan = state.cols;
          var sideSpan = state.cols === 12 ? 4 : state.cols === 8 ? 3 : 2;
          var mainSpan = state.cols - sideSpan;

          var hero = el("div", "lab6-grid-card lab6-grid-card--hero");
          hero.style.gridColumn = "span " + heroSpan;
          hero.appendChild(el("span", "", "Header"));
          hero.appendChild(el("span", "lab6-chip", "span " + heroSpan));

          var side = el("div", "lab6-grid-card lab6-grid-card--sub");
          side.style.gridColumn = "span " + sideSpan;
          side.appendChild(el("span", "", "Side"));
          side.appendChild(el("span", "lab6-chip lab6-chip--muted", "span " + sideSpan));

          var main = el("div", "lab6-grid-card lab6-grid-card--sub");
          main.style.gridColumn = "span " + mainSpan;
          main.appendChild(el("span", "", "Main"));
          main.appendChild(el("span", "lab6-chip", "span " + mainSpan));

          contentEl.appendChild(hero);
          contentEl.appendChild(side);
          contentEl.appendChild(main);
        }

        lab.setSpec(
          "display: grid; grid-template-columns: repeat(" +
            state.cols +
            ", 1fr); gap: " +
            state.gutter +
            "px; padding-inline: " +
            state.margin +
            "px;"
        );
      }

      var topRow = el("div", "lab6-row");
      makeBtnGroup(
        topRow,
        [
          { key: "4", label: "4 Columns" },
          { key: "8", label: "8 Columns" },
          { key: "12", label: "12 Columns" }
        ],
        "12",
        function (k) {
          state.cols = Number(k);
          render();
        }
      );

      var overlayBtn = el("button", "live-pg-btn", "콘텐츠 오버레이");
      overlayBtn.type = "button";
      overlayBtn.setAttribute("aria-pressed", "true");
      overlayBtn.addEventListener("click", function () {
        state.showContent = !state.showContent;
        overlayBtn.setAttribute("aria-pressed", state.showContent ? "true" : "false");
        render();
      });
      topRow.appendChild(overlayBtn);
      lab.controls.appendChild(topRow);

      var sliders = el("div", "lab6-sliders-grid");
      L.createSlider(sliders, {
        label: "Gutter (열 간격)",
        min: 8,
        max: 32,
        step: 4,
        value: 16,
        unit: "px",
        onChange: function (v) {
          state.gutter = v;
          render();
        }
      });
      L.createSlider(sliders, {
        label: "Margin (외곽 여백)",
        min: 12,
        max: 48,
        step: 4,
        value: 24,
        unit: "px",
        onChange: function (v) {
          state.margin = v;
          render();
        }
      });
      lab.controls.appendChild(sliders);

      render();
      return lab.cleanup;
    }
  });

  /* ========================================================================
     6.2 4px / 8px Spacing Scale
     ======================================================================== */
  V.registerLiveDemo("ch06-02-4px-8px-spacing-scale", {
    title: "4px / 8px 스케일 리듬 & 임의 픽셀 비교",
    badge: "DO / DON'T",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, { kind: "DO / DON'T" });
      var state = { base: 8, density: 2 };

      var ruler = el("div", "lab6-scale-ruler");
      lab.stage.appendChild(ruler);

      var pair = L.createDoDont(lab.stage, {
        badTitle: "임의 픽셀 (11px / 7px / 19px)",
        goodTitle: "4px / 8px 스케일 토큰"
      });

      var badCard = el("div", "lab6-spacing-card lab6-spacing-card--bad");
      badCard.innerHTML =
        '<div class="lab6-spacing-title"><span>프로필 카드</span><span class="lab6-chip lab6-chip--danger">11/19px</span></div>' +
        '<div class="lab6-spacing-lines" style="gap:5px"><div class="lab6-spacing-bar" style="width:88%"></div><div class="lab6-spacing-bar" style="width:63%"></div></div>' +
        '<div class="lab6-spacing-actions" style="gap:7px"><span class="lab6-spacing-btn" style="padding:3px 11px">취소</span><span class="lab6-spacing-btn" style="padding:5px 13px">저장</span></div>';
      pair.badEl.appendChild(badCard);
      pair.badEl.appendChild(el("p", "lab6-note", "규칙 없는 여백은 정렬선과 리듬을 깨뜨립니다."));

      var goodCard = el("div", "lab6-spacing-card");
      var goodTitle = el("div", "lab6-spacing-title");
      var goodLines = el("div", "lab6-spacing-lines");
      var goodActions = el("div", "lab6-spacing-actions");
      goodCard.appendChild(goodTitle);
      goodCard.appendChild(goodLines);
      goodCard.appendChild(goodActions);
      pair.goodEl.appendChild(goodCard);
      var goodNote = el("p", "lab6-note");
      pair.goodEl.appendChild(goodNote);

      function render() {
        var unit = state.base;
        var steps = unit === 4 ? [4, 8, 12, 16, 24, 32] : [8, 16, 24, 32, 40, 48];
        ruler.innerHTML = "";
        for (var i = 0; i < steps.length; i += 1) {
          var stepBox = el("div", "lab6-scale-step");
          var bar = el("div", "lab6-scale-bar");
          bar.style.height = Math.round(6 + (steps[i] / 48) * 28) + "px";
          stepBox.appendChild(bar);
          stepBox.appendChild(el("span", "lab6-scale-lbl tabular-nums", steps[i] + "px"));
          ruler.appendChild(stepBox);
        }

        var pad = unit * (state.density + 1);
        var gap = unit * state.density;
        var btnY = unit === 4 ? 4 * state.density : 8;
        var btnX = unit * (state.density + 1);

        goodCard.style.padding = pad + "px";
        goodCard.style.gap = gap + "px";
        goodTitle.innerHTML =
          '<span>프로필 카드</span><span class="lab6-chip lab6-chip--success">p:' +
          pad +
          " g:" +
          gap +
          "</span>";
        goodLines.style.gap = unit + "px";
        goodLines.innerHTML =
          '<div class="lab6-spacing-bar" style="width:88%"></div><div class="lab6-spacing-bar" style="width:64%"></div>';
        goodActions.style.gap = unit + "px";
        goodActions.innerHTML =
          '<span class="lab6-spacing-btn" style="padding:' +
          btnY +
          "px " +
          btnX +
          'px">취소</span>' +
          '<span class="lab6-spacing-btn" style="padding:' +
          btnY +
          "px " +
          btnX +
          'px">저장</span>';
        goodNote.textContent = "모든 패딩·간격이 " + unit + "px 배수로 정렬되어 시각적 리듬이 일관됩니다.";

        lab.setSpec(
          "--space-unit: " +
            unit +
            "px; padding: " +
            pad +
            "px; gap: " +
            gap +
            "px; /* scale: " +
            steps.join(", ") +
            "px */"
        );
      }

      makeBtnGroup(
        lab.controls,
        [
          { key: "4", label: "4px Base (정밀 UI)" },
          { key: "8", label: "8px Base (표준 레이아웃)" }
        ],
        "8",
        function (k) {
          state.base = Number(k);
          render();
        }
      );

      L.createSlider(lab.controls, {
        label: "여백 밀도 배수",
        min: 1,
        max: 3,
        step: 1,
        value: 2,
        formatValue: function (v) {
          return v === 1 ? "Compact (1x)" : v === 2 ? "Default (2x)" : "Airy (3x)";
        },
        onChange: function (v) {
          state.density = v;
          render();
        }
      });

      render();
      return lab.cleanup;
    }
  });

  /* ========================================================================
     6.3 / 6.4 / 6.5 Shared Viewport Width Resizer Engine (Tailored per Term)
     ======================================================================== */
  function getBreakpointInfo(width) {
    if (width < 640) return { key: "xs", label: "< 640px (Mobile)", cols: 1, snap: 360 };
    if (width < 768) return { key: "sm", label: "640px–767px (SM)", cols: 2, snap: 640 };
    if (width < 1024) return { key: "md", label: "768px–1023px (Tablet)", cols: 2, snap: 768 };
    return { key: "lg", label: "1024px+ (Desktop)", cols: 3, snap: 1080 };
  }

  function mountViewportLab(container, entry, app, opts) {
    var lab = L.createLab(container, entry, app, { kind: opts.kind || "VIEWPORT" });
    var state = {
      width: opts.initialWidth || 768,
      mode: opts.initialMode || "responsive"
    };

    var head = el("div", "lab6-vp-header");
    var widthBadge = el("span", "lab6-chip tabular-nums");
    var bpBadge = el("span", "lab6-chip lab6-chip--muted");
    head.appendChild(widthBadge);
    head.appendChild(bpBadge);
    lab.stage.appendChild(head);

    var ruler = null;
    var zones = {};
    if (opts.showRuler) {
      ruler = el("div", "lab6-vp-ruler");
      var zDefs = [
        { key: "xs", text: "<640" },
        { key: "sm", text: "640" },
        { key: "md", text: "768" },
        { key: "lg", text: "1024+" }
      ];
      for (var z = 0; z < zDefs.length; z += 1) {
        var zEl = el("div", "lab6-vp-zone", zDefs[z].text);
        zones[zDefs[z].key] = zEl;
        ruler.appendChild(zEl);
      }
      lab.stage.appendChild(ruler);
    }

    var track = el("div", "lab6-vp-track");
    var frame = el("div", "lab6-vp-frame");
    var chrome = el("div", "lab6-vp-chrome");
    chrome.innerHTML = '<span class="lab6-vp-dots"><span></span><span></span><span></span></span>';
    var chromeInfo = el("span", "tabular-nums");
    chrome.appendChild(chromeInfo);

    var grid = el("div", "lab6-vp-grid");
    var handle = el("div", "lab6-vp-handle");
    handle.setAttribute("role", "slider");
    handle.setAttribute("tabindex", "0");
    handle.setAttribute("aria-label", "뷰포트 너비 조절 핸들");
    handle.setAttribute("aria-valuemin", "320");
    handle.setAttribute("aria-valuemax", "1280");

    frame.appendChild(chrome);
    frame.appendChild(grid);
    frame.appendChild(handle);
    track.appendChild(frame);
    lab.stage.appendChild(track);

    var cascadeBox = null;
    var mfRules = [];
    if (opts.showCascade) {
      cascadeBox = el("div", "lab6-mf-cascade");
      var ruleSpecs = [
        { min: 0, code: "Base (0px+)", desc: "1열 스택 · 핵심 CTA 우선", css: ".grid { grid-template-columns: 1fr; }" },
        { min: 640, code: "@media (min-width: 640px)", desc: "2열 카드 그리드 확장", css: "@media (min-width: 640px) { .grid { grid-template-columns: repeat(2, 1fr); } }" },
        { min: 1024, code: "@media (min-width: 1024px)", desc: "3열 대시보드 확장", css: "@media (min-width: 1024px) { .grid { grid-template-columns: repeat(3, 1fr); } }" }
      ];
      for (var r = 0; r < ruleSpecs.length; r += 1) {
        var rEl = el("div", "lab6-mf-rule");
        var codeEl = el("span", "lab6-mf-code", ruleSpecs[r].code);
        var stateEl = el("span", "lab6-mf-state", "IDLE");
        rEl.appendChild(codeEl);
        rEl.appendChild(stateEl);
        cascadeBox.appendChild(rEl);
        mfRules.push({ min: ruleSpecs[r].min, css: ruleSpecs[r].css, el: rEl, stateEl: stateEl });
      }
      lab.stage.appendChild(cascadeBox);
    }

    var sliderApi = null;
    var presetApi = null;

    function applyWidth(nextW, fromSlider) {
      var clamped = Math.max(320, Math.min(1280, Math.round(nextW / 4) * 4));
      state.width = clamped;
      var bp = getBreakpointInfo(clamped);
      var effW = state.mode === "adaptive" ? bp.snap : clamped;
      var pct = 34 + ((effW - 320) / (1280 - 320)) * 66;

      frame.style.width = pct.toFixed(1) + "%";
      handle.setAttribute("aria-valuenow", String(clamped));
      widthBadge.textContent =
        state.mode === "adaptive"
          ? "Viewport " + clamped + "px → Snap " + effW + "px"
          : "Viewport " + clamped + "px";
      bpBadge.textContent = bp.label + " · " + bp.cols + "열";
      chromeInfo.textContent = effW + "px (" + bp.cols + "-col)";

      if (ruler) {
        var zKeys = Object.keys(zones);
        for (var zi = 0; zi < zKeys.length; zi += 1) {
          zones[zKeys[zi]].classList.toggle("is-active", zKeys[zi] === bp.key);
        }
      }

      grid.style.gridTemplateColumns = "repeat(" + bp.cols + ", minmax(0, 1fr))";
      grid.innerHTML = "";
      var cardData =
        opts.showCascade && bp.cols === 3
          ? [
              { av: "NV", title: "탐색 사이드바", meta: "12개 메뉴" },
              { av: "PR", title: "주요 피드", meta: "방금 전 · 4m" },
              { av: "DT", title: "상세 속성", meta: "토큰 AA" }
            ]
          : [
              { av: "UX", title: "디자인 시스템", meta: "방금 전 · 4m" },
              { av: "UI", title: "반응형 그리드", meta: "12분 전 · v2" },
              { av: "A1", title: "접근성 검수", meta: "통과 · AA" }
            ];
      for (var c = 0; c < 3; c += 1) {
        var item = cardData[c];
        var card = el("div", "lab6-vp-card" + (c === 0 ? " lab6-vp-card--lead" : ""));
        var headRow = el("div", "lab6-vp-card-head");
        headRow.appendChild(el("span", "lab6-vp-avatar", item.av));
        var txtCol = el("div", "lab6-vp-card-txt");
        txtCol.appendChild(el("span", "lab6-vp-card-title", item.title));
        txtCol.appendChild(el("span", "lab6-vp-card-meta", item.meta));
        headRow.appendChild(txtCol);
        card.appendChild(headRow);
        grid.appendChild(card);
      }

      var activeRuleCss = ".grid { grid-template-columns: 1fr; }";
      if (cascadeBox) {
        var highestIdx = 0;
        for (var m = 0; m < mfRules.length; m += 1) {
          if (clamped >= mfRules[m].min) highestIdx = m;
        }
        for (var m2 = 0; m2 < mfRules.length; m2 += 1) {
          var matched = clamped >= mfRules[m2].min;
          var isCurrent = m2 === highestIdx;
          mfRules[m2].el.classList.toggle("is-matched", matched);
          mfRules[m2].el.classList.toggle("is-current", isCurrent);
          mfRules[m2].stateEl.textContent = isCurrent ? "ACTIVE" : matched ? "BASE" : "IDLE";
          if (isCurrent) activeRuleCss = mfRules[m2].css;
        }
      }

      if (sliderApi && !fromSlider) {
        sliderApi.setValue(clamped);
      }
      if (presetApi) {
        var pKey = clamped <= 420 ? "375" : clamped <= 820 ? "768" : clamped >= 1200 ? "1280" : "";
        presetApi.setActive(pKey);
      }

      if (opts.specKind === "responsive") {
        if (state.mode === "adaptive") {
          lab.setSpec(
            "/* Adaptive */ .container { width: " +
              effW +
              "px; } /* viewport " +
              clamped +
              "px → " +
              bp.cols +
              " cols */"
          );
        } else {
          lab.setSpec(
            "/* Responsive */ .grid { display: grid; grid-template-columns: repeat(" +
              bp.cols +
              ", minmax(0, 1fr)); width: 100%; } /* @" +
              clamped +
              "px */"
          );
        }
      } else if (opts.specKind === "breakpoint") {
        var mq =
          bp.key === "xs"
            ? "/* Base <640px */"
            : bp.key === "sm"
              ? "@media (min-width: 640px)"
              : bp.key === "md"
                ? "@media (min-width: 768px)"
                : "@media (min-width: 1024px)";
        lab.setSpec(mq + " { .grid { grid-template-columns: repeat(" + bp.cols + ", 1fr); } } /* " + clamped + "px */");
      } else {
        lab.setSpec(activeRuleCss + " /* active @" + clamped + "px */");
      }
    }

    var detachDrag = L.attachDrag(handle, {
      boundsEl: track,
      onStart: function () {
        frame.classList.add("is-dragging");
      },
      onMove: function (m) {
        var norm = Math.max(0, Math.min(1, (m.ratioX - 0.34) / 0.66));
        applyWidth(320 + norm * (1280 - 320), false);
      },
      onEnd: function () {
        frame.classList.remove("is-dragging");
      },
      onKeyStep: function (dir) {
        applyWidth(state.width + dir * 32, false);
      }
    });
    lab.addCleanup(detachDrag);

    if (opts.allowModeToggle) {
      makeBtnGroup(
        lab.controls,
        [
          { key: "responsive", label: "Responsive (유동 %)" },
          { key: "adaptive", label: "Adaptive (단계 스냅)" }
        ],
        state.mode,
        function (k) {
          state.mode = k;
          applyWidth(state.width, false);
        }
      );
    }

    presetApi = makeBtnGroup(
      lab.controls,
      [
        { key: "375", label: "Mobile 375px" },
        { key: "768", label: "Tablet 768px" },
        { key: "1280", label: "Desktop 1280px" }
      ],
      String(state.width),
      function (k) {
        applyWidth(Number(k), false);
      }
    );

    sliderApi = L.createSlider(lab.controls, {
      label: "뷰포트 너비 (드래그 핸들 연동)",
      min: 320,
      max: 1280,
      step: 8,
      value: state.width,
      unit: "px",
      onChange: function (v) {
        applyWidth(v, true);
      }
    });

    applyWidth(state.width, false);
    return lab.cleanup;
  }

  V.registerLiveDemo("ch06-03-responsive-vs-adaptive-design", {
    title: "Responsive vs Adaptive 뷰포트 리사이저",
    badge: "RESIZER LAB",
    mount: function (container, entry, app) {
      return mountViewportLab(container, entry, app, {
        kind: "RESIZER",
        initialWidth: 768,
        initialMode: "responsive",
        allowModeToggle: true,
        showRuler: true,
        showCascade: false,
        specKind: "responsive"
      });
    }
  });

  V.registerLiveDemo("ch06-04-breakpoint", {
    title: "Breakpoint 임계점 전환 시뮬레이터",
    badge: "BREAKPOINT",
    mount: function (container, entry, app) {
      return mountViewportLab(container, entry, app, {
        kind: "BREAKPOINT",
        initialWidth: 768,
        initialMode: "responsive",
        allowModeToggle: false,
        showRuler: true,
        showCascade: false,
        specKind: "breakpoint"
      });
    }
  });

  V.registerLiveDemo("ch06-05-mobile-first", {
    title: "Mobile-First min-width 점진 확장",
    badge: "MOBILE-FIRST",
    mount: function (container, entry, app) {
      return mountViewportLab(container, entry, app, {
        kind: "CASCADE",
        initialWidth: 375,
        initialMode: "responsive",
        allowModeToggle: false,
        showRuler: true,
        showCascade: true,
        specKind: "mobile-first"
      });
    }
  });

  /* ========================================================================
     6.6 Safe Area (Notch & Home Indicator Do/Don't + Orientation)
     ======================================================================== */
  V.registerLiveDemo("ch06-06-safe-area", {
    title: "Safe Area 노치·홈 인디케이터 침범 비교",
    badge: "DO / DON'T",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, { kind: "DO / DON'T" });
      var orientation = "portrait";

      var pair = L.createDoDont(lab.stage, {
        badTitle: "Safe Area 미적용 (UI 가림)",
        goodTitle: "env(safe-area-inset-*) 적용"
      });

      function buildPhone(isSafe) {
        var phone = el("div", "lab6-phone " + (isSafe ? "lab6-phone--safe" : "lab6-phone--bad"));
        phone.appendChild(el("div", "lab6-phone-notch"));
        phone.appendChild(el("div", "lab6-phone-unsafe-top"));
        phone.appendChild(el("div", "lab6-phone-unsafe-bot"));
        phone.appendChild(el("div", "lab6-phone-home"));

        var inner = el("div", "lab6-phone-inner");
        var topBar = el("div", "lab6-phone-bar");
        topBar.innerHTML = "<span>← 뒤로</span><span>설정</span>";
        var cta = el("div", "lab6-phone-cta", isSafe ? "안전하게 클릭 가능" : "홈 바에 가려짐");
        inner.appendChild(topBar);
        inner.appendChild(cta);
        phone.appendChild(inner);
        return phone;
      }

      var badPhone = buildPhone(false);
      var goodPhone = buildPhone(true);
      pair.badEl.appendChild(badPhone);
      pair.badEl.appendChild(el("p", "lab6-note", "상단 노치와 하단 홈 인디케이터가 버튼과 겹칩니다."));
      pair.goodEl.appendChild(goodPhone);
      pair.goodEl.appendChild(el("p", "lab6-note", "시스템 안전 여백 안쪽에 인터랙션 요소를 배치합니다."));

      function render() {
        var isLand = orientation === "landscape";
        badPhone.classList.toggle("is-landscape", isLand);
        goodPhone.classList.toggle("is-landscape", isLand);
        if (isLand) {
          lab.setSpec(
            "padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); /* landscape: left/right 44px */"
          );
        } else {
          lab.setSpec(
            "padding-top: env(safe-area-inset-top); padding-bottom: env(safe-area-inset-bottom); /* portrait: top 59px, bottom 34px */"
          );
        }
      }

      makeBtnGroup(
        lab.controls,
        [
          { key: "portrait", label: "Portrait (세로)" },
          { key: "landscape", label: "Landscape (가로 회전)" }
        ],
        "portrait",
        function (k) {
          orientation = k;
          render();
        }
      );

      render();
      return lab.cleanup;
    }
  });

  /* ========================================================================
     6.7 Full-bleed vs Container-bound
     ======================================================================== */
  V.registerLiveDemo("ch06-07-full-bleed", {
    title: "Container-bound vs Full-bleed 미디어 밴드",
    badge: "LAYOUT LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, { kind: "LAYOUT" });
      var state = { fullBleed: true, margin: 24 };

      var frame = el("div", "lab6-bleed-frame");
      var guideL = el("div", "lab6-bleed-guide-l");
      var guideR = el("div", "lab6-bleed-guide-r");
      var article = el("div", "lab6-bleed-article");

      var topText = el("div", "lab6-bleed-text");
      topText.innerHTML =
        '<div class="lab6-bleed-line" style="width:52%"></div>' +
        '<div class="lab6-bleed-line" style="width:94%"></div>' +
        '<div class="lab6-bleed-line" style="width:82%"></div>';

      var hero = el("div", "lab6-bleed-hero");
      var heroLbl = el("span");
      var heroTag = el("span", "lab6-chip");
      hero.appendChild(heroLbl);
      hero.appendChild(heroTag);

      var botText = el("div", "lab6-bleed-text");
      botText.innerHTML =
        '<div class="lab6-bleed-line" style="width:90%"></div>' +
        '<div class="lab6-bleed-line" style="width:74%"></div>';

      article.appendChild(topText);
      article.appendChild(hero);
      article.appendChild(botText);
      frame.appendChild(guideL);
      frame.appendChild(guideR);
      frame.appendChild(article);
      lab.stage.appendChild(frame);

      function render() {
        var m = state.margin;
        guideL.style.left = m + "px";
        guideR.style.right = m + "px";
        topText.style.paddingInline = m + "px";
        botText.style.paddingInline = m + "px";

        if (state.fullBleed) {
          hero.style.marginInline = "0px";
          hero.style.borderRadius = "0px";
          heroLbl.textContent = "FULL-BLEED HERO (100%)";
          heroTag.textContent = "edge-to-edge";
          lab.setSpec(
            ".full-bleed { grid-column: 1 / -1; width: 100%; margin-inline: 0; } /* container margin: " +
              m +
              "px */"
          );
        } else {
          hero.style.marginInline = m + "px";
          hero.style.borderRadius = "6px";
          heroLbl.textContent = "CONTAINER-BOUND";
          heroTag.textContent = "inset " + m + "px";
          lab.setSpec(
            ".media-box { max-width: 68ch; margin-inline: " +
              m +
              "px; border-radius: 6px; }"
          );
        }
      }

      makeBtnGroup(
        lab.controls,
        [
          { key: "contained", label: "Container-bound (여백 유지)" },
          { key: "fullbleed", label: "Full-bleed (화면 끝까지)" }
        ],
        "fullbleed",
        function (k) {
          state.fullBleed = k === "fullbleed";
          render();
        }
      );

      L.createSlider(lab.controls, {
        label: "본문 컨테이너 좌우 여백",
        min: 12,
        max: 44,
        step: 4,
        value: 24,
        unit: "px",
        onChange: function (v) {
          state.margin = v;
          render();
        }
      });

      render();
      return lab.cleanup;
    }
  });

  /* ========================================================================
     6.8 Sticky / Fixed Positioning (Real Scrollable Mini Container)
     ======================================================================== */
  V.registerLiveDemo("ch06-08-sticky-fixed-positioning", {
    title: "Sticky 섹션 헤더 vs Fixed 플로팅 버튼 (직접 스크롤)",
    badge: "SCROLL LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, { kind: "SCROLL" });
      var stickyTop = 0;

      var shell = el("div", "lab6-scroll-shell");
      var pane = el("div", "lab6-scroll-pane");
      pane.setAttribute("tabindex", "0");
      pane.setAttribute("aria-label", "Sticky와 Fixed 동작을 확인하는 스크롤 영역");

      pane.appendChild(el("div", "lab6-scroll-intro", "↓ 아래로 스크롤해 섹션 헤더(Sticky)가 교체되고 우하단 버튼(Fixed)이 고정되는 차이를 확인하세요."));

      var sections = [
        { id: "A", title: "STICKY · 섹션 A (기본 레이아웃)", rows: ["A-1. 상단 임계점 도달 시 헤더 고정", "A-2. 부모 섹션 범위 안에서만 유지", "A-3. 다음 섹션이 올라오면 자연스럽게 밀림"] },
        { id: "B", title: "STICKY · 섹션 B (그리드 규칙)", rows: ["B-1. 섹션 A 헤더를 밀어내고 교체", "B-2. 테이블 헤더·카테고리 바에 최적", "B-3. 부모에 overflow: hidden 있으면 미동작"] },
        { id: "C", title: "STICKY · 섹션 C (컴포넌트)", rows: ["C-1. Fixed는 부모와 무관하게 뷰포트 고정", "C-2. FAB·글로벌 툴바에 사용", "C-3. 스크롤 끝까지 고정 유지"] }
      ];

      var stickyHeads = [];
      var sectionNodes = [];
      for (var s = 0; s < sections.length; s += 1) {
        var sec = el("div", "lab6-sticky-section");
        var sh = el("div", "lab6-sticky-head");
        sh.appendChild(el("span", "", sections[s].title));
        sh.appendChild(el("span", "tabular-nums", "top: 0px"));
        stickyHeads.push(sh);

        var items = el("div", "lab6-sticky-items");
        for (var r = 0; r < sections[s].rows.length; r += 1) {
          items.appendChild(el("div", "lab6-sticky-row", sections[s].rows[r]));
        }
        sec.appendChild(sh);
        sec.appendChild(items);
        pane.appendChild(sec);
        sectionNodes.push(sec);
      }

      var fab = el("div", "lab6-fixed-fab tabular-nums", "FIXED · y=0px");
      shell.appendChild(pane);
      shell.appendChild(fab);
      lab.stage.appendChild(shell);

      function updateScroll() {
        var y = Math.round(pane.scrollTop);
        fab.textContent = "FIXED · y=" + y + "px";
      }

      function updateSpec() {
        for (var i = 0; i < stickyHeads.length; i += 1) {
          stickyHeads[i].style.top = stickyTop + "px";
          stickyHeads[i].lastChild.textContent = "top: " + stickyTop + "px";
        }
        lab.setSpec(
          ".section-header { position: sticky; top: " +
            stickyTop +
            "px; z-index: 10; } .fab { position: fixed; right: 16px; bottom: 16px; }"
        );
      }

      pane.addEventListener("scroll", updateScroll, { passive: true });
      lab.addCleanup(function () {
        pane.removeEventListener("scroll", updateScroll);
      });

      var jumpRow = el("div", "live-pg-controls");
      var jumps = [
        { label: "맨 위로", fn: function () { pane.scrollTop = 0; } },
        { label: "섹션 B로", fn: function () { pane.scrollTop = sectionNodes[1].offsetTop; } },
        { label: "맨 아래로", fn: function () { pane.scrollTop = pane.scrollHeight; } }
      ];
      for (var j = 0; j < jumps.length; j += 1) {
        (function (item) {
          var btn = el("button", "live-pg-btn", item.label);
          btn.type = "button";
          btn.addEventListener("click", function () {
            item.fn();
            updateScroll();
          });
          jumpRow.appendChild(btn);
        })(jumps[j]);
      }
      lab.controls.appendChild(jumpRow);

      L.createSlider(lab.controls, {
        label: "Sticky top 오프셋",
        min: 0,
        max: 24,
        step: 4,
        value: 0,
        unit: "px",
        onChange: function (v) {
          stickyTop = v;
          updateSpec();
        }
      });

      updateSpec();
      return lab.cleanup;
    }
  });

  /* ========================================================================
     6.9 Bento Grid
     ======================================================================== */
  V.registerLiveDemo("ch06-09-bento-grid", {
    title: "Bento Grid 비대칭 셀 스팬 & 프리셋",
    badge: "BENTO LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, { kind: "BENTO" });
      var state = { preset: "dashboard", gap: 10 };

      var PRESETS = {
        dashboard: {
          cols: 4,
          cells: [
            { k: "REVENUE", v: "+24.8%", icon: "↗", cSpan: 2, rSpan: 2, cls: "lab6-bento-cell--solid" },
            { k: "USERS", v: "18.4k", icon: "●", cSpan: 1, rSpan: 1, cls: "lab6-bento-cell--accent" },
            { k: "UPTIME", v: "99.9%", icon: "✓", cSpan: 1, rSpan: 2, cls: "" },
            { k: "PING", v: "42ms", icon: "⚡", cSpan: 1, rSpan: 1, cls: "" },
            { k: "TRAFFIC", v: "Live 1.2k/m", icon: "▮", cSpan: 3, rSpan: 1, cls: "lab6-bento-cell--accent" },
            { k: "ALERTS", v: "0", icon: "○", cSpan: 1, rSpan: 1, cls: "" }
          ]
        },
        marketing: {
          cols: 4,
          cells: [
            { k: "HERO", v: "Zero-Dep", icon: "★", cSpan: 3, rSpan: 2, cls: "lab6-bento-cell--solid" },
            { k: "FPS", v: "60", icon: "⚡", cSpan: 1, rSpan: 1, cls: "lab6-bento-cell--accent" },
            { k: "A11Y", v: "AA", icon: "✓", cSpan: 1, rSpan: 1, cls: "" },
            { k: "THEMES", v: "Light / Dark", icon: "◐", cSpan: 2, rSpan: 1, cls: "lab6-bento-cell--accent" },
            { k: "TOKENS", v: "4px / 8px", icon: "⊞", cSpan: 2, rSpan: 1, cls: "" }
          ]
        },
        compact: {
          cols: 3,
          cells: [
            { k: "TERMS", v: "150", icon: "▤", cSpan: 2, rSpan: 1, cls: "lab6-bento-cell--solid" },
            { k: "LABS", v: "12/12", icon: "★", cSpan: 1, rSpan: 2, cls: "lab6-bento-cell--accent" },
            { k: "GRID", v: "12-Col", icon: "⊞", cSpan: 1, rSpan: 1, cls: "" },
            { k: "SCALE", v: "8px", icon: "↕", cSpan: 1, rSpan: 1, cls: "" }
          ]
        }
      };

      var gridEl = el("div", "lab6-bento");
      lab.stage.appendChild(gridEl);

      function render() {
        var cfg = PRESETS[state.preset] || PRESETS.dashboard;
        gridEl.className = "lab6-bento lab6-bento--cols-" + cfg.cols;
        gridEl.style.gap = state.gap + "px";
        gridEl.innerHTML = "";

        for (var i = 0; i < cfg.cells.length; i += 1) {
          var c = cfg.cells[i];
          var cell = el(
            "div",
            "lab6-bento-cell lab6-bento-c" + c.cSpan + " lab6-bento-r" + c.rSpan + (c.cls ? " " + c.cls : "")
          );
          var top = el("div", "lab6-bento-top");
          top.appendChild(el("span", "lab6-bento-k", c.k));
          top.appendChild(el("span", "lab6-bento-ico", c.icon));
          cell.appendChild(top);
          cell.appendChild(el("span", "lab6-bento-v tabular-nums", c.v));
          gridEl.appendChild(cell);
        }

        lab.setSpec(
          "display: grid; grid-template-columns: repeat(" +
            cfg.cols +
            ", 1fr); gap: " +
            state.gap +
            "px; /* <=380px: 2-col fallback, hero: span " +
            cfg.cells[0].cSpan +
            " / span " +
            cfg.cells[0].rSpan +
            " */"
        );
      }

      makeBtnGroup(
        lab.controls,
        [
          { key: "dashboard", label: "Dashboard" },
          { key: "marketing", label: "Marketing" },
          { key: "compact", label: "Compact (3-col)" }
        ],
        "dashboard",
        function (k) {
          state.preset = k;
          render();
        }
      );

      L.createSlider(lab.controls, {
        label: "Cell Gap",
        min: 6,
        max: 20,
        step: 2,
        value: 10,
        unit: "px",
        onChange: function (v) {
          state.gap = v;
          render();
        }
      });

      render();
      return lab.cleanup;
    }
  });

  /* ========================================================================
     6.10 Masonry Grid vs Equal-Row Grid (Do/Don't)
     ======================================================================== */
  V.registerLiveDemo("ch06-10-masonry-grid", {
    title: "일반 균등 행 Grid vs Masonry 가변 높이 적재",
    badge: "DO / DON'T",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, { kind: "DO / DON'T" });
      var state = { cols: 3, gap: 6 };
      var ITEMS = [
        { id: "#1", h: 34, accent: true },
        { id: "#2", h: 64, accent: false },
        { id: "#3", h: 28, accent: false },
        { id: "#4", h: 52, accent: true },
        { id: "#5", h: 30, accent: false },
        { id: "#6", h: 48, accent: true }
      ];

      var pair = L.createDoDont(lab.stage, {
        badTitle: "일반 Grid (행 높이 강제 여백)",
        goodTitle: "Masonry (빈틈없는 수직 적재)"
      });

      var eqGrid = el("div", "lab6-eq-grid");
      pair.badEl.appendChild(eqGrid);
      pair.badEl.appendChild(el("p", "lab6-note", "같은 행의 가장 높은 카드에 맞춰 빈 공간이 생깁니다."));

      var masonryWrap = el("div", "lab6-masonry-cols");
      pair.goodEl.appendChild(masonryWrap);
      pair.goodEl.appendChild(el("p", "lab6-note", "가장 짧은 열에 다음 카드를 쌓아 여백 낭비를 없앱니다."));

      function render() {
        /* Equal-row Grid */
        eqGrid.style.gridTemplateColumns = "repeat(" + state.cols + ", minmax(0, 1fr))";
        eqGrid.style.gap = state.gap + "px";
        eqGrid.innerHTML = "";
        for (var i = 0; i < ITEMS.length; i += 1) {
          var slot = el("div", "lab6-eq-slot");
          var tile = el("div", "lab6-tile" + (ITEMS[i].accent ? " lab6-tile--accent" : ""));
          tile.style.height = ITEMS[i].h + "px";
          tile.textContent = ITEMS[i].id;
          slot.appendChild(tile);
          eqGrid.appendChild(slot);
        }

        /* Masonry shortest-column packing */
        masonryWrap.style.gap = state.gap + "px";
        masonryWrap.innerHTML = "";
        var colEls = [];
        var colHeights = [];
        for (var c = 0; c < state.cols; c += 1) {
          var colEl = el("div", "lab6-masonry-col");
          colEl.style.gap = state.gap + "px";
          masonryWrap.appendChild(colEl);
          colEls.push(colEl);
          colHeights.push(0);
        }
        for (var m = 0; m < ITEMS.length; m += 1) {
          var minIdx = 0;
          for (var k = 1; k < colHeights.length; k += 1) {
            if (colHeights[k] < colHeights[minIdx]) minIdx = k;
          }
          var mTile = el("div", "lab6-tile" + (ITEMS[m].accent ? " lab6-tile--accent" : ""));
          mTile.style.height = ITEMS[m].h + "px";
          mTile.textContent = ITEMS[m].id;
          colEls[minIdx].appendChild(mTile);
          colHeights[minIdx] += ITEMS[m].h + state.gap;
        }

        lab.setSpec(
          "columns: " +
            state.cols +
            "; column-gap: " +
            state.gap +
            "px; /* item: break-inside: avoid; margin-bottom: " +
            state.gap +
            "px; */"
        );
      }

      var sliders = el("div", "lab6-sliders-grid");
      L.createSlider(sliders, {
        label: "열 개수 (Columns)",
        min: 2,
        max: 4,
        step: 1,
        value: 3,
        unit: " cols",
        onChange: function (v) {
          state.cols = v;
          render();
        }
      });
      L.createSlider(sliders, {
        label: "Gap (간격)",
        min: 4,
        max: 14,
        step: 2,
        value: 6,
        unit: "px",
        onChange: function (v) {
          state.gap = v;
          render();
        }
      });
      lab.controls.appendChild(sliders);

      render();
      return lab.cleanup;
    }
  });

  /* ========================================================================
     6.11 Aspect Ratio & Object-Fit
     ======================================================================== */
  V.registerLiveDemo("ch06-11-aspect-ratio", {
    title: "Aspect Ratio 비율 고정 & object-fit 비교",
    badge: "MEDIA LAB",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, { kind: "MEDIA" });
      var state = { ratio: "16/9", fit: "cover" };

      var wrap = el("div", "lab6-ratio-stage");
      var box = el("div", "lab6-ratio-box");
      var badge = el("span", "lab6-ratio-badge tabular-nums");
      var svgHost = el("div");
      svgHost.style.width = "100%";
      svgHost.style.height = "100%";
      box.appendChild(svgHost);
      box.appendChild(badge);
      wrap.appendChild(box);
      lab.stage.appendChild(wrap);

      function render() {
        var par = state.fit === "cover" ? "xMidYMid slice" : "xMidYMid meet";
        box.style.aspectRatio = state.ratio.replace("/", " / ");
        box.classList.toggle("lab6-ratio-box--tall", state.ratio === "9/16");
        badge.textContent = state.ratio + " · " + state.fit;

        svgHost.innerHTML =
          '<svg viewBox="0 0 240 160" preserveAspectRatio="' +
          par +
          '" role="img" aria-label="종횡비 테스트 샘플 이미지" xmlns="http://www.w3.org/2000/svg">' +
          '<rect width="240" height="160" fill="var(--cat-accent-soft)"/>' +
          '<circle cx="176" cy="46" r="22" fill="var(--cat-accent)" opacity="0.85"/>' +
          '<polygon points="0,160 76,66 146,160" fill="var(--cat-accent)" opacity="0.45"/>' +
          '<polygon points="94,160 162,78 240,160" fill="var(--cat-accent)" opacity="0.72"/>' +
          '<rect x="92" y="54" width="56" height="52" rx="6" fill="none" stroke="var(--on-surface)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<text x="120" y="84" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--on-surface)">SUBJECT</text>' +
          "</svg>";

        lab.setSpec(
          "aspect-ratio: " +
            state.ratio.replace("/", " / ") +
            "; object-fit: " +
            state.fit +
            "; width: 100%; /* prevents CLS */"
        );
      }

      makeBtnGroup(
        lab.controls,
        [
          { key: "16/9", label: "16:9 (와이드)" },
          { key: "4/3", label: "4:3 (표준)" },
          { key: "1/1", label: "1:1 (정방형)" },
          { key: "9/16", label: "9:16 (쇼츠)" }
        ],
        "16/9",
        function (k) {
          state.ratio = k;
          render();
        }
      );

      makeBtnGroup(
        lab.controls,
        [
          { key: "cover", label: "object-fit: cover (꽉 채움)" },
          { key: "contain", label: "object-fit: contain (전체 보존)" }
        ],
        "cover",
        function (k) {
          state.fit = k;
          render();
        }
      );

      render();
      return lab.cleanup;
    }
  });

  /* ========================================================================
     6.12 Z-index / Stacking Context (Do/Don't Trap vs isolation/Portal)
     ======================================================================== */
  V.registerLiveDemo("ch06-12-z-index-stacking-context", {
    title: "z-index: 9999 함정 vs Stacking Context 격리 해결",
    badge: "DO / DON'T",
    mount: function (container, entry, app) {
      var lab = L.createLab(container, entry, app, { kind: "DO / DON'T" });
      var state = { open: true, trap: "transform: translateZ(0)" };

      var pair = L.createDoDont(lab.stage, {
        badTitle: "부모 Stacking Context에 갇힘",
        goodTitle: "isolation: isolate / Portal 분리"
      });

      /* Don't side */
      var badScene = el("div", "lab6-z-scene");
      var badCardA = el("div", "lab6-z-card lab6-z-card--a-trap");
      var badHeadA = el("div", "lab6-z-head");
      var badTrapTag = el("span", "lab6-chip lab6-chip--danger");
      badHeadA.appendChild(el("span", "", "Card A (z:1)"));
      badHeadA.appendChild(badTrapTag);
      var badDrop = el("div", "lab6-z-dropdown");
      badDrop.innerHTML =
        '<div class="lab6-z-item">Dropdown (z-index: 9999)</div>' +
        '<div class="lab6-z-item">항목 2 — Card B에 가려짐!</div>';
      badCardA.appendChild(badHeadA);
      badCardA.appendChild(badDrop);

      var badCardB = el("div", "lab6-z-card lab6-z-card--b");
      badCardB.innerHTML =
        '<div class="lab6-z-head"><span>Card B (z:2)</span><span class="lab6-chip lab6-chip--muted">형제 레이어</span></div>' +
        '<p class="lab6-note" style="margin-top:4px">z-index: 2가 부모(z:1) 안의 9999를 덮어씁니다.</p>';
      badScene.appendChild(badCardA);
      badScene.appendChild(badCardB);
      pair.badEl.appendChild(badScene);

      /* Do side */
      var goodScene = el("div", "lab6-z-scene");
      var goodCardA = el("div", "lab6-z-card lab6-z-card--a-safe");
      goodCardA.innerHTML =
        '<div class="lab6-z-head"><span>Card A</span><span class="lab6-chip lab6-chip--success">isolation: isolate</span></div>';
      var goodCardB = el("div", "lab6-z-card lab6-z-card--b");
      goodCardB.innerHTML =
        '<div class="lab6-z-head"><span>Card B (z:2)</span><span class="lab6-chip lab6-chip--muted">하위 레이어</span></div>' +
        '<p class="lab6-note" style="margin-top:4px">Portal 오버레이가 모든 형제 카드 위에 안전하게 뜹니다.</p>';
      var goodDrop = el("div", "lab6-z-dropdown lab6-z-dropdown--portal");
      goodDrop.innerHTML =
        '<div class="lab6-z-item">Portal Dropdown (z:50)</div>' +
        '<div class="lab6-z-item">항목 2 — 정상 클릭 가능 ✓</div>';
      goodScene.appendChild(goodCardA);
      goodScene.appendChild(goodCardB);
      goodScene.appendChild(goodDrop);
      pair.goodEl.appendChild(goodScene);

      function render() {
        badDrop.hidden = !state.open;
        goodDrop.hidden = !state.open;
        badCardA.style.transform = "";
        badCardA.style.opacity = "";
        badCardA.style.filter = "";

        if (state.trap.indexOf("transform") === 0) {
          badCardA.style.transform = "translateZ(0)";
          badTrapTag.textContent = "transform";
        } else if (state.trap.indexOf("opacity") === 0) {
          badCardA.style.opacity = "0.99";
          badTrapTag.textContent = "opacity:0.99";
        } else {
          badCardA.style.filter = "blur(0px)";
          badTrapTag.textContent = "filter";
        }

        lab.setSpec(
          "/* Trap: " +
            state.trap +
            " */ .card { isolation: isolate; } .dropdown-portal { position: fixed; z-index: 50; }"
        );
      }

      var ctrlRow = el("div", "lab6-row");
      var toggleBtn = el("button", "live-pg-btn", "드롭다운 열림");
      toggleBtn.type = "button";
      toggleBtn.setAttribute("aria-pressed", "true");
      toggleBtn.addEventListener("click", function () {
        state.open = !state.open;
        toggleBtn.textContent = state.open ? "드롭다운 열림" : "드롭다운 닫힘";
        toggleBtn.setAttribute("aria-pressed", state.open ? "true" : "false");
        render();
      });
      ctrlRow.appendChild(toggleBtn);

      makeBtnGroup(
        ctrlRow,
        [
          { key: "transform: translateZ(0)", label: "transform 함정" },
          { key: "opacity: 0.99", label: "opacity 함정" },
          { key: "filter: blur(0px)", label: "filter 함정" }
        ],
        "transform: translateZ(0)",
        function (k) {
          state.trap = k;
          render();
        }
      );
      lab.controls.appendChild(ctrlRow);

      render();
      return lab.cleanup;
    }
  });
})();
