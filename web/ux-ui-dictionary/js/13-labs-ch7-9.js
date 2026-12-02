/* 13-labs-ch7-9.js — Ch7 Typography & Visual (13 Interactive Labs) + Ch9 Design System (4 Interactive Labs) + Motion Previews */
(function () {
  "use strict";

  var V = window.UXDictVisuals;
  var L = window.UXDictLab;
  if (!V || !L) return;

  /* =========================================================================
     0. Hover / Focus Motion Previews (6 Dynamic Ch7 & Ch9 Cards)
     ========================================================================= */
  if (typeof V.registerMotionPreview === "function") {
    V.registerMotionPreview("ch07-07-tabular-figures-tabular-nums", "lab79-mp-tabular");
    V.registerMotionPreview("ch07-10-elevation", "lab79-mp-elevation");
    V.registerMotionPreview("ch07-11-glassmorphism", "lab79-mp-glass");
    V.registerMotionPreview("ch09-02-design-token", "lab79-mp-token");
    V.registerMotionPreview("ch09-03-variant-prop", "lab79-mp-variant");
    V.registerMotionPreview("ch09-05-atomic-design", "lab79-mp-atomic");
  }

  /* Helper: create a toggleable button group */
  function makeButtonGroup(parent, items, activeValue, onSelect, ariaLabel) {
    var group = document.createElement("div");
    group.className = "lab79-btn-group";
    group.setAttribute("role", "group");
    if (ariaLabel) group.setAttribute("aria-label", ariaLabel);
    var btns = [];

    function sync(val) {
      for (var i = 0; i < btns.length; i += 1) {
        var on = btns[i].value === val;
        btns[i].el.classList.toggle("is-active", on);
        btns[i].el.setAttribute("aria-pressed", on ? "true" : "false");
      }
    }

    for (var j = 0; j < items.length; j += 1) {
      (function (item) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "lab79-chip";
        b.textContent = item.label;
        b.addEventListener("click", function () {
          sync(item.value);
          onSelect(item.value);
        });
        btns.push({ value: item.value, el: b });
        group.appendChild(b);
      })(items[j]);
    }

    sync(activeValue);
    if (parent) parent.appendChild(group);
    return { el: group, setValue: sync };
  }

  /* =========================================================================
     CHAPTER 7: TYPOGRAPHY & VISUAL STYLE (13 / 13 LABS)
     ========================================================================= */

  /* 1. ch07-01-visual-hierarchy (NEW) */
  V.registerLiveDemo("ch07-01-visual-hierarchy", {
    title: "Visual Hierarchy 계층 축 조합 (안티패턴 비교)",
    badge: "DO / DON'T",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "DO / DON'T" });
      var cmp = L.createDoDont(lab.stage, {
        badTitle: "Don't · 평면 텍스트",
        goodTitle: "Do · 위계 적용"
      });

      cmp.badEl.innerHTML =
        '<div class="lab79-hier-card lab79-hier-card--flat">' +
        "<div>릴리즈 노트 v2.4</div>" +
        "<div>결제 흐름 전환율 18% 개선</div>" +
        "<div>원클릭 카드 등록과 인라인 검증을 적용해 이탈 구간을 줄였습니다.</div>" +
        "<div>변경 내역 보기</div>" +
        "</div>";

      var goodCard = document.createElement("div");
      goodCard.className = "lab79-hier-card";
      goodCard.innerHTML =
        '<div class="lab79-hier-eyebrow">릴리즈 노트 v2.4</div>' +
        '<div class="lab79-hier-title">결제 흐름 전환율 18% 개선</div>' +
        '<p class="lab79-hier-desc">원클릭 카드 등록과 인라인 검증을 적용해 이탈 구간을 줄였습니다.</p>' +
        '<span class="lab79-hier-cta">변경 내역 보기</span>';
      cmp.goodEl.appendChild(goodCard);

      var axes = { size: true, weight: true, contrast: true, spacing: true };
      var axisDefs = [
        { key: "size", label: "크기 (Size)", cls: "has-size" },
        { key: "weight", label: "굵기 (Weight)", cls: "has-weight" },
        { key: "contrast", label: "대비 (Contrast)", cls: "has-contrast" },
        { key: "spacing", label: "여백 (Spacing)", cls: "has-spacing" }
      ];

      var row = document.createElement("div");
      row.className = "lab79-btn-group";
      row.setAttribute("role", "group");
      row.setAttribute("aria-label", "시각 위계 축 토글");

      function update() {
        var activeNames = [];
        for (var i = 0; i < axisDefs.length; i += 1) {
          var d = axisDefs[i];
          var on = axes[d.key];
          goodCard.classList.toggle(d.cls, on);
          if (on) activeNames.push(d.key);
        }
        lab.setSpec(
          "hierarchy-axes: [" +
            (activeNames.length ? activeNames.join(", ") : "none") +
            "]; title: " +
            (axes.size ? "17px" : "13px") +
            " / " +
            (axes.weight ? "800" : "400") +
            "; cta: " +
            (axes.contrast ? "primary-filled" : "muted")
        );
      }

      for (var i = 0; i < axisDefs.length; i += 1) {
        (function (def) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "lab79-chip is-active";
          btn.setAttribute("aria-pressed", "true");
          btn.textContent = def.label;
          btn.addEventListener("click", function () {
            axes[def.key] = !axes[def.key];
            btn.classList.toggle("is-active", axes[def.key]);
            btn.setAttribute("aria-pressed", axes[def.key] ? "true" : "false");
            update();
          });
          row.appendChild(btn);
        })(axisDefs[i]);
      }

      lab.controls.appendChild(row);
      update();
      return lab.cleanup;
    }
  });

  /* 2. ch07-02-type-scale (NEW) */
  V.registerLiveDemo("ch07-02-type-scale", {
    title: "Type Scale 모듈러 비율 계산기",
    badge: "TYPE SCALE",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var ratio = 1.25;
      var basePx = 15;

      var list = document.createElement("div");
      list.className = "lab79-scale-list";
      lab.stage.appendChild(list);

      var steps = [
        { name: "H1", power: 3, weight: 800, text: "Design System Scale" },
        { name: "H2", power: 2, weight: 700, text: "타이포그래피 위계" },
        { name: "H3", power: 1, weight: 700, text: "섹션 소제목 Heading" },
        { name: "Body", power: 0, weight: 400, text: "본문 가독성 기준 크기" },
        { name: "Caption", power: -1, weight: 500, text: "보조 메타 정보 Caption" }
      ];

      function render() {
        list.innerHTML = "";
        var computed = {};
        for (var i = 0; i < steps.length; i += 1) {
          var s = steps[i];
          var px = Math.round(basePx * Math.pow(ratio, s.power) * 10) / 10;
          var displayPx = Math.min(38, px);
          computed[s.name] = Math.round(px);

          var row = document.createElement("div");
          row.className = "lab79-scale-row";
          var sample = document.createElement("span");
          sample.className = "lab79-scale-sample";
          sample.style.fontSize = displayPx + "px";
          sample.style.fontWeight = String(s.weight);
          sample.textContent = s.text;

          var meta = document.createElement("span");
          meta.className = "lab79-scale-meta tabular-nums";
          meta.textContent = s.name + " · " + px.toFixed(1) + "px (" + (px / 16).toFixed(2) + "rem)";

          row.appendChild(sample);
          row.appendChild(meta);
          list.appendChild(row);
        }
        lab.setSpec(
          "type-scale: ratio " +
            ratio +
            ", base " +
            basePx +
            "px (H1 " +
            computed.H1 +
            "px / H2 " +
            computed.H2 +
            "px / H3 " +
            computed.H3 +
            "px / Body " +
            computed.Body +
            "px)"
        );
      }

      makeButtonGroup(
        lab.controls,
        [
          { value: 1.125, label: "1.125 Major Second" },
          { value: 1.25, label: "1.25 Major Third" },
          { value: 1.414, label: "1.414 Aug Fourth" }
        ],
        ratio,
        function (val) {
          ratio = val;
          render();
        },
        "타입 스케일 비율 선택"
      );

      L.createSlider(lab.controls, {
        label: "기본 본문 크기 (Base)",
        min: 13,
        max: 20,
        step: 1,
        value: basePx,
        unit: "px",
        onChange: function (v) {
          basePx = v;
          render();
        }
      });

      render();
      return lab.cleanup;
    }
  });

  /* 3. ch07-03-line-height-leading (NEW) */
  V.registerLiveDemo("ch07-03-line-height-leading", {
    title: "Line Height (행간) 가독성 구간 실험",
    badge: "READABILITY",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var lh = 1.6;

      var head = document.createElement("div");
      head.className = "lab79-row";
      head.style.marginBottom = "8px";
      var zoneBadge = document.createElement("span");
      zoneBadge.className = "lab79-zone-badge";
      var hint = document.createElement("span");
      hint.className = "lab79-note";
      head.appendChild(zoneBadge);
      head.appendChild(hint);

      var box = document.createElement("div");
      box.className = "lab79-typo-box";
      var koP = document.createElement("p");
      koP.style.margin = "0";
      koP.textContent =
        "한글 본문은 자음과 모음이 네모꼴로 꽉 차 있어 영문보다 행간을 조금 더 여유 있게 두어야 다음 줄로 시선이 매끄럽게 이동합니다.";
      var enP = document.createElement("p");
      enP.className = "lab79-typo-en";
      enP.textContent =
        "Comfortable leading prevents vertical crowding while keeping multi-line paragraphs visually cohesive.";
      box.appendChild(koP);
      box.appendChild(enP);

      lab.stage.appendChild(head);
      lab.stage.appendChild(box);

      function render() {
        box.style.lineHeight = String(lh);
        var cls = "lab79-zone-badge ";
        var status = "";
        var note = "";
        if (lh < 1.35) {
          cls += "lab79-zone-badge--bad";
          status = "좁음 <1.35";
          note = "줄 간격이 겹쳐 보여 장문 피로도가 급증합니다.";
        } else if (lh >= 1.45 && lh <= 1.7) {
          cls += "lab79-zone-badge--good";
          status = "권장 1.45~1.7";
          note = "한글·영문 본문 모두 안정적인 리듬을 유지합니다.";
        } else if (lh > 1.85) {
          cls += "lab79-zone-badge--warn";
          status = "넓음 >1.85";
          note = "문단 결속력이 약해져 줄이 따로 노는 느낌을 줍니다.";
        } else {
          cls += "lab79-zone-badge--warn";
          status = "경계 구간";
          note = "짧은 설명문에는 가능하나 장문은 1.5~1.65가 유리합니다.";
        }
        zoneBadge.className = cls;
        zoneBadge.textContent = status;
        hint.textContent = note;
        lab.setSpec("line-height: " + lh.toFixed(2) + "; /* zone: " + status + " */");
      }

      L.createSlider(lab.controls, {
        label: "행간 (line-height)",
        min: 1.0,
        max: 2.2,
        step: 0.05,
        value: lh,
        formatValue: function (v) {
          return v.toFixed(2);
        },
        onChange: function (v) {
          lh = v;
          render();
        }
      });

      render();
      return lab.cleanup;
    }
  });

  /* 4. ch07-04-letter-spacing-tracking (NEW) */
  V.registerLiveDemo("ch07-04-letter-spacing-tracking", {
    title: "Letter Spacing (자간) 제목 vs 대문자 라벨",
    badge: "TRACKING",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var tracking = -0.02;

      var grid = document.createElement("div");
      grid.className = "lab79-track-grid";

      var hCard = document.createElement("div");
      hCard.className = "lab79-track-card";
      hCard.innerHTML = '<span class="lab79-control-label">큰 제목 (Display / Heading)</span>';
      var hSample = document.createElement("div");
      hSample.className = "lab79-track-heading";
      hSample.textContent = "Design Precision 디자인 정밀도";
      hCard.appendChild(hSample);

      var cCard = document.createElement("div");
      cCard.className = "lab79-track-card";
      cCard.innerHTML = '<span class="lab79-control-label">작은 대문자 라벨 (Uppercase)</span>';
      var cSample = document.createElement("div");
      cSample.className = "lab79-track-caps";
      cSample.textContent = "DESIGN SYSTEM · TOKEN SPEC · LIVE";
      cCard.appendChild(cSample);

      grid.appendChild(hCard);
      grid.appendChild(cCard);
      lab.stage.appendChild(grid);

      var noteEl = document.createElement("p");
      noteEl.className = "lab79-note";
      noteEl.style.marginTop = "8px";
      lab.stage.appendChild(noteEl);

      function render() {
        var emStr = (tracking >= 0 ? "+" : "") + tracking.toFixed(2) + "em";
        hSample.style.letterSpacing = tracking.toFixed(2) + "em";
        cSample.style.letterSpacing = tracking.toFixed(2) + "em";

        if (tracking <= -0.01) {
          noteEl.textContent = "음수 자간(-0.02~-0.04em)은 큰 제목의 밀도를 조여주지만 작은 대문자 라벨은 답답해집니다.";
        } else if (tracking >= 0.05) {
          noteEl.textContent = "넓은 자간(+0.06~+0.12em)은 작은 대문자 라벨의 판독성을 높이지만 큰 제목은 산만해집니다.";
        } else {
          noteEl.textContent = "중립 자간(0em)은 일반 본문에 적합합니다. 용도에 따라 제목과 라벨 자간을 분리하세요.";
        }
        lab.setSpec("letter-spacing: " + emStr + "; /* heading: -0.02em, uppercase-label: +0.08em */");
      }

      var slider = L.createSlider(lab.controls, {
        label: "자간 (letter-spacing)",
        min: -0.05,
        max: 0.15,
        step: 0.01,
        value: tracking,
        formatValue: function (v) {
          return (v >= 0 ? "+" : "") + v.toFixed(2) + "em";
        },
        onChange: function (v) {
          tracking = v;
          render();
        }
      });

      makeButtonGroup(
        lab.controls,
        [
          { value: -0.03, label: "제목 타이트 (-0.03em)" },
          { value: 0, label: "본문 기본 (0em)" },
          { value: 0.08, label: "대문자 라벨 (+0.08em)" }
        ],
        -0.03,
        function (val) {
          tracking = val;
          slider.setValue(val);
          render();
        },
        "자간 프리셋"
      );

      render();
      return lab.cleanup;
    }
  });

  /* 5. ch07-05-measure (NEW) */
  V.registerLiveDemo("ch07-05-measure", {
    title: "Measure (행 길이 45~75ch) 시선 복귀 실험",
    badge: "MEASURE",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var chVal = 62;

      var top = document.createElement("div");
      top.className = "lab79-row";
      top.style.marginBottom = "8px";
      var badge = document.createElement("span");
      badge.className = "lab79-zone-badge";
      var warn = document.createElement("span");
      warn.className = "lab79-note";
      top.appendChild(badge);
      top.appendChild(warn);

      var frame = document.createElement("div");
      frame.className = "lab79-measure-frame";
      var text = document.createElement("p");
      text.className = "lab79-measure-text";
      text.textContent =
        "Optimal line length (45–75ch) lets the eye sweep back to the next line effortlessly without losing its place. 한 줄이 너무 길면 다음 줄 시작점을 찾기 어렵고, 너무 짧으면 리듬이 자주 끊깁니다.";
      frame.appendChild(text);

      var bar = document.createElement("div");
      bar.className = "lab79-zone-bar";
      bar.setAttribute("aria-hidden", "true");
      bar.innerHTML = "<span></span><span></span><span></span>";

      lab.stage.appendChild(top);
      lab.stage.appendChild(frame);
      lab.stage.appendChild(bar);

      function render() {
        text.style.maxWidth = chVal + "ch";
        var status = "";
        if (chVal < 45) {
          badge.className = "lab79-zone-badge lab79-zone-badge--warn";
          status = "좁음 <45ch";
          warn.textContent = "줄바꿈이 너무 잦아 읽기 리듬이 끊깁니다.";
        } else if (chVal <= 75) {
          badge.className = "lab79-zone-badge lab79-zone-badge--good";
          status = "최적 45~75ch";
          warn.textContent = "시선 복귀가 안정적인 권장 행 길이입니다.";
        } else {
          badge.className = "lab79-zone-badge lab79-zone-badge--bad";
          status = "과도 >75ch (시선 복귀 경고)";
          warn.textContent = "줄 끝에서 다음 줄 첫 단어를 놓치기 쉽습니다.";
        }
        badge.textContent = chVal + "ch · " + status;
        lab.setSpec("max-width: " + chVal + "ch; /* optimal: 45ch–75ch */");
      }

      L.createSlider(lab.controls, {
        label: "행 길이 (max-width)",
        min: 25,
        max: 95,
        step: 1,
        value: chVal,
        unit: "ch",
        onChange: function (v) {
          chVal = v;
          render();
        }
      });

      render();
      return lab.cleanup;
    }
  });

  /* 6. ch07-06-truncation-ellipsis (NEW) */
  V.registerLiveDemo("ch07-06-truncation-ellipsis", {
    title: "Truncation & Ellipsis 깨짐 vs 말줄임 비교",
    badge: "DO / DON'T",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "DO / DON'T" });
      var clampMode = "1";
      var cardWidth = 220;
      var sampleTitle = "2026 Q4 글로벌 디자인 시스템 토큰 마이그레이션 및 다크모드 명도 대비 최종 검수 리포트";

      var cmp = L.createDoDont(lab.stage, {
        badTitle: "Don't · 넘침/깨짐",
        goodTitle: "Do · 말줄임 적용"
      });

      var badShell = document.createElement("div");
      badShell.className = "lab79-trunc-shell";
      badShell.innerHTML =
        '<div class="lab79-trunc-title lab79-trunc-bad">' +
        sampleTitle +
        '</div><div class="lab79-trunc-meta">컨테이너 경계를 뚫고 레이아웃 붕괴</div>';
      cmp.badEl.appendChild(badShell);

      var goodShell = document.createElement("div");
      goodShell.className = "lab79-trunc-shell";
      var goodTitle = document.createElement("div");
      goodTitle.className = "lab79-trunc-title";
      goodTitle.textContent = sampleTitle;
      goodTitle.title = sampleTitle;
      var goodMeta = document.createElement("div");
      goodMeta.className = "lab79-trunc-meta";
      goodShell.appendChild(goodTitle);
      goodShell.appendChild(goodMeta);
      cmp.goodEl.appendChild(goodShell);

      function render() {
        badShell.style.width = cardWidth + "px";
        goodShell.style.width = cardWidth + "px";
        goodTitle.className =
          "lab79-trunc-title " + (clampMode === "1" ? "lab79-trunc-line1" : "lab79-trunc-line2");
        goodMeta.textContent =
          clampMode === "1" ? "1줄 말줄임 + title 툴팁으로 원문 보존" : "2줄 line-clamp로 핵심 맥락 유지";
        lab.setSpec(
          clampMode === "1"
            ? "white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: " + cardWidth + "px;"
            : "display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; max-width: " +
                cardWidth +
                "px;"
        );
      }

      makeButtonGroup(
        lab.controls,
        [
          { value: "1", label: "1줄 Ellipsis" },
          { value: "2", label: "2줄 Line Clamp" }
        ],
        clampMode,
        function (val) {
          clampMode = val;
          render();
        },
        "말줄임 방식 선택"
      );

      L.createSlider(lab.controls, {
        label: "카드 너비",
        min: 140,
        max: 260,
        step: 10,
        value: cardWidth,
        unit: "px",
        onChange: function (v) {
          cardWidth = v;
          render();
        }
      });

      render();
      return lab.cleanup;
    }
  });

  /* 7. ch07-07-tabular-figures-tabular-nums (UPGRADED with UXDictLab + 1x/0.25x + Play/Pause) */
  V.registerLiveDemo("ch07-07-tabular-figures-tabular-nums", {
    title: "Tabular Figures vs Proportional 실시간 흔들림 비교",
    badge: "TIMED LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "TIMELINE", timed: true });
      var seq = [11111, 88888, 10110, 49876, 11101, 80898, 21112, 98765];
      var idx = 0;
      var playing = !lab.isReducedMotion();
      var elapsed = 0;
      var lastTs = 0;
      var rafId = 0;

      var grid = document.createElement("div");
      grid.className = "lab79-tab-grid";

      var propBox = document.createElement("div");
      propBox.className = "lab79-tab-box";
      propBox.innerHTML = '<span class="lab79-control-label">Proportional (기본 · 폭 흔들림)</span>';
      var propNum = document.createElement("span");
      propNum.className = "lab79-tab-num";
      var propSub = document.createElement("span");
      propSub.className = "lab79-tab-sub";
      propSub.textContent = "오른쪽 빨간 기준선이 좌우로 흔들림";
      propBox.appendChild(propNum);
      propBox.appendChild(propSub);

      var tabBox = document.createElement("div");
      tabBox.className = "lab79-tab-box lab79-tab-box--good";
      tabBox.innerHTML = '<span class="lab79-control-label">Tabular (tabular-nums · 고정 폭)</span>';
      var tabNum = document.createElement("span");
      tabNum.className = "lab79-tab-num lab79-tab-num--tabular";
      var tabSub = document.createElement("span");
      tabSub.className = "lab79-tab-sub";
      tabSub.textContent = "초록 기준선이 0px 흔들림으로 고정";
      tabBox.appendChild(tabNum);
      tabBox.appendChild(tabSub);

      grid.appendChild(propBox);
      grid.appendChild(tabBox);
      lab.stage.appendChild(grid);

      var toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "lab79-chip";
      var stepBtn = document.createElement("button");
      stepBtn.type = "button";
      stepBtn.className = "lab79-chip";
      stepBtn.textContent = "다음 숫자 (+1)";

      var ctrlRow = document.createElement("div");
      ctrlRow.className = "lab79-btn-group";
      ctrlRow.appendChild(toggleBtn);
      ctrlRow.appendChild(stepBtn);
      lab.controls.appendChild(ctrlRow);

      function renderVal() {
        var n = seq[idx % seq.length];
        var formatted = "₩" + n.toLocaleString("en-US") + "." + String((idx * 17) % 100).padStart(2, "0");
        propNum.textContent = formatted;
        tabNum.textContent = formatted;
        toggleBtn.textContent = playing ? "일시정지" : "재생";
        toggleBtn.classList.toggle("is-active", playing);
        toggleBtn.setAttribute("aria-pressed", playing ? "true" : "false");
        lab.setSpec(
          "font-variant-numeric: tabular-nums; /* speed: " +
            lab.getSpeed() +
            "x, sample: " +
            formatted +
            " */"
        );
      }

      function tick(ts) {
        if (!playing) {
          lastTs = 0;
          return;
        }
        if (!lastTs) lastTs = ts;
        var dt = ts - lastTs;
        lastTs = ts;
        elapsed += dt * lab.getSpeed();
        if (elapsed >= 320) {
          elapsed = 0;
          idx = (idx + 1) % seq.length;
          renderVal();
        }
        rafId = lab.trackRaf(window.requestAnimationFrame(tick));
      }

      function startLoop() {
        if (rafId) window.cancelAnimationFrame(rafId);
        lastTs = 0;
        if (playing) {
          rafId = lab.trackRaf(window.requestAnimationFrame(tick));
        }
      }

      toggleBtn.addEventListener("click", function () {
        playing = !playing;
        renderVal();
        startLoop();
      });

      stepBtn.addEventListener("click", function () {
        idx = (idx + 1) % seq.length;
        renderVal();
      });

      lab.onReplay(function () {
        idx = 0;
        elapsed = 0;
        playing = true;
        renderVal();
        startLoop();
      });

      lab.onSpeedChange(function () {
        renderVal();
      });

      renderVal();
      startLoop();
      return lab.cleanup;
    }
  });

  /* 8. ch07-08-semantic-color (NEW) */
  V.registerLiveDemo("ch07-08-semantic-color", {
    title: "Semantic Color 의도별 Light / Dark 역할 매핑",
    badge: "SEMANTIC COLOR",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var intent = "primary";

      var intents = {
        primary: {
          label: "Primary",
          msg: "주요 브랜드 액션 및 포커스 강조",
          cta: "저장하기",
          light: { accent: "#1d4ed8", on: "#ffffff", soft: "#eff6ff", border: "#93c5fd" },
          dark: { accent: "#60a5fa", on: "#0b0f19", soft: "rgba(96,165,250,0.16)", border: "rgba(96,165,250,0.42)" }
        },
        success: {
          label: "Success",
          msg: "결제·저장 완료 및 정상 검증 상태",
          cta: "완료 확인",
          light: { accent: "#15803d", on: "#ffffff", soft: "#f0fdf4", border: "#86efac" },
          dark: { accent: "#4ade80", on: "#052e16", soft: "rgba(74,222,128,0.14)", border: "rgba(74,222,128,0.38)" }
        },
        warning: {
          label: "Warning",
          msg: "세션 만료 임박 등 사전 주의 안내",
          cta: "세션 연장",
          light: { accent: "#b45309", on: "#ffffff", soft: "#fffbeb", border: "#fcd34d" },
          dark: { accent: "#fbbf24", on: "#1c1917", soft: "rgba(251,191,36,0.15)", border: "rgba(251,191,36,0.4)" }
        },
        danger: {
          label: "Danger",
          msg: "삭제·취소 등 되돌릴 수 없는 위험 동작",
          cta: "영구 삭제",
          light: { accent: "#b91c1c", on: "#ffffff", soft: "#fef2f2", border: "#fca5a5" },
          dark: { accent: "#f87171", on: "#1f0909", soft: "rgba(248,113,113,0.16)", border: "rgba(248,113,113,0.4)" }
        }
      };

      var preview = document.createElement("div");
      preview.className = "lab79-sem-preview";
      lab.stage.appendChild(preview);

      function renderPane(mode, data, pal) {
        var pane = document.createElement("div");
        pane.className = "lab79-sem-pane lab79-sem-pane--" + mode;
        pane.innerHTML =
          '<span class="lab79-control-label">' +
          (mode === "light" ? "Light Theme" : "Dark Theme") +
          "</span>" +
          '<div class="lab79-sem-alert" style="background:' +
          pal.soft +
          ";border-color:" +
          pal.border +
          ";color:" +
          pal.accent +
          ';">' +
          data.msg +
          "</div>" +
          '<span class="lab79-sem-btn" style="background:' +
          pal.accent +
          ";color:" +
          pal.on +
          ';">' +
          data.cta +
          "</span>" +
          '<div class="lab79-sem-swatch-row"><span class="lab79-swatch-dot" style="background:' +
          pal.accent +
          '"></span><span>--' +
          intent +
          ": " +
          pal.accent +
          "</span></div>";
        return pane;
      }

      function render() {
        var d = intents[intent];
        preview.innerHTML = "";
        preview.appendChild(renderPane("light", d, d.light));
        preview.appendChild(renderPane("dark", d, d.dark));
        lab.setSpec(
          "--color-" +
            intent +
            ": " +
            d.light.accent +
            " (light) / " +
            d.dark.accent +
            " (dark); --color-on-" +
            intent +
            ": " +
            d.light.on +
            " / " +
            d.dark.on +
            ";"
        );
      }

      makeButtonGroup(
        lab.controls,
        [
          { value: "primary", label: "Primary" },
          { value: "success", label: "Success" },
          { value: "warning", label: "Warning" },
          { value: "danger", label: "Danger" }
        ],
        intent,
        function (val) {
          intent = val;
          render();
        },
        "의미론적 컬러 의도 선택"
      );

      render();
      return lab.cleanup;
    }
  });

  /* 9. ch07-09-surface-on-surface (NEW) */
  V.registerLiveDemo("ch07-09-surface-on-surface", {
    title: "Surface / On-Surface 계층 쌍 & 대비 구조",
    badge: "SURFACE PAIR",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var themeMode = "dark";
      var activeLayer = "surface-container";

      var palettes = {
        light: {
          bg: "#f1f5f9",
          on: "#0f172a",
          muted: "#475569",
          border: "#cbd5e1",
          layers: [
            { id: "background", label: "Background", hex: "#f1f5f9", role: "앱 전체 최하단 캔버스" },
            { id: "surface", label: "Surface", hex: "#ffffff", role: "기본 카드·본문 콘텐츠 면" },
            { id: "surface-container", label: "Surface Container", hex: "#f8fafc", role: "보조 패널·사이드바 구획" },
            { id: "surface-elevated", label: "Elevated Surface", hex: "#ffffff", role: "모달·팝오버 상위 레이어" }
          ]
        },
        dark: {
          bg: "#070b14",
          on: "#f1f5f9",
          muted: "#94a3b8",
          border: "#263248",
          layers: [
            { id: "background", label: "Background", hex: "#070b14", role: "앱 전체 최하단 캔버스" },
            { id: "surface", label: "Surface", hex: "#0b0f19", role: "기본 카드·본문 콘텐츠 면" },
            { id: "surface-container", label: "Surface Container", hex: "#111827", role: "보조 패널·사이드바 구획" },
            { id: "surface-elevated", label: "Elevated Surface", hex: "#1a2438", role: "밝기 상승으로 고도 표현" }
          ]
        }
      };

      var stack = document.createElement("div");
      stack.className = "lab79-surf-stack";
      lab.stage.appendChild(stack);

      function render() {
        var pal = palettes[themeMode];
        stack.style.background = pal.bg;
        stack.style.borderColor = pal.border;
        stack.innerHTML = "";

        var chosen = pal.layers[0];
        for (var i = 0; i < pal.layers.length; i += 1) {
          (function (layer) {
            if (layer.id === activeLayer) chosen = layer;
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "lab79-surf-layer" + (layer.id === activeLayer ? " is-selected" : "");
            btn.style.background = layer.hex;
            btn.style.borderColor = pal.border;
            btn.style.color = pal.on;
            btn.innerHTML =
              '<div class="lab79-row"><strong style="font-size:12px;">' +
              layer.label +
              '</strong><code style="font-size:10.5px;color:' +
              pal.muted +
              ';">' +
              layer.hex +
              "</code></div>" +
              '<div style="font-size:11px;margin-top:3px;color:' +
              pal.muted +
              ';">' +
              layer.role +
              " · on-surface: " +
              pal.on +
              "</div>";
            btn.addEventListener("click", function () {
              activeLayer = layer.id;
              render();
            });
            stack.appendChild(btn);
          })(pal.layers[i]);
        }

        lab.setSpec(
          "--" +
            chosen.id +
            ": " +
            chosen.hex +
            "; --on-surface: " +
            pal.on +
            "; --on-surface-muted: " +
            pal.muted +
            "; /* " +
            themeMode +
            " */"
        );
      }

      makeButtonGroup(
        lab.controls,
        [
          { value: "dark", label: "Dark Mode (톤 상승)" },
          { value: "light", label: "Light Mode (명도 구분)" }
        ],
        themeMode,
        function (val) {
          themeMode = val;
          render();
        },
        "Surface 테마 전환"
      );

      render();
      return lab.cleanup;
    }
  });

  /* 10. ch07-10-elevation (UPGRADED with UXDictLab + M3 Dark Surface Tint Overlay) */
  V.registerLiveDemo("ch07-10-elevation", {
    title: "Elevation 0–5 단계 (Shadow + M3 Dark Surface Tint)",
    badge: "ELEVATION",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var level = 2;

      var tiers = [
        { lv: 0, name: "Level 0 · Flat", tint: "0%", alpha: 0, tintCss: "rgba(255,255,255,0)", lift: 0, shadow: "none", use: "기본 캔버스·인라인 영역" },
        { lv: 1, name: "Level 1 · Card", tint: "5%", alpha: 0.05, tintCss: "rgba(255,255,255,0.05)", lift: -1, shadow: "0 1px 3px rgba(15,23,42,0.12)", use: "일반 카드·리스트 아이템" },
        { lv: 2, name: "Level 2 · Raised", tint: "8%", alpha: 0.08, tintCss: "rgba(255,255,255,0.08)", lift: -2, shadow: "0 4px 12px rgba(15,23,42,0.16)", use: "호버 카드·Sticky 바" },
        { lv: 3, name: "Level 3 · Popover", tint: "11%", alpha: 0.11, tintCss: "rgba(255,255,255,0.11)", lift: -4, shadow: "0 10px 24px rgba(15,23,42,0.20)", use: "드롭다운·툴팁·FAB" },
        { lv: 4, name: "Level 4 · Drawer", tint: "12%", alpha: 0.12, tintCss: "rgba(255,255,255,0.12)", lift: -6, shadow: "0 16px 36px rgba(15,23,42,0.26)", use: "사이드 시트·바텀 시트" },
        { lv: 5, name: "Level 5 · Modal", tint: "14%", alpha: 0.14, tintCss: "rgba(255,255,255,0.14)", lift: -8, shadow: "0 24px 48px rgba(15,23,42,0.34)", use: "최상위 다이얼로그·커맨드 팔레트" }
      ];

      var stageBox = document.createElement("div");
      stageBox.className = "lab79-elev-stage";

      var card = document.createElement("div");
      card.className = "lab79-elev-card";
      stageBox.appendChild(card);

      var m3Strip = document.createElement("div");
      m3Strip.className = "lab79-elev-m3-strip";
      stageBox.appendChild(m3Strip);

      lab.stage.appendChild(stageBox);

      function render() {
        var t = tiers[level] || tiers[0];
        card.style.boxShadow = t.shadow;
        card.style.transform = "translateY(" + t.lift + "px)";
        card.style.setProperty("--elev-tint", t.tintCss);
        card.innerHTML =
          '<div class="lab79-elev-tint-layer" style="background:' +
          t.tintCss +
          ';" aria-hidden="true"></div>' +
          '<div class="lab79-elev-card-body">' +
          '<div class="lab79-row"><strong style="font-size:13px;">' +
          t.name +
          '</strong><span class="lab79-zone-badge tabular-nums">Tint +' +
          t.tint +
          "</span></div>" +
          '<p class="lab79-note" style="margin-top:6px;">' +
          t.use +
          "</p>" +
          "</div>";

        m3Strip.innerHTML =
          '<div class="lab79-elev-m3-head">' +
          '<span class="lab79-elev-m3-title">M3 Dark Surface Tint 비교</span>' +
          '<code class="lab79-elev-m3-code tabular-nums">' +
          t.tintCss +
          "</code>" +
          "</div>" +
          '<div class="lab79-elev-m3-swatches">' +
          '<div class="lab79-elev-m3-swatch"><span>Base (#0b0f19)</span><span class="tabular-nums">0%</span></div>' +
          '<div class="lab79-elev-m3-swatch lab79-elev-m3-swatch--tinted" style="background-image:linear-gradient(' +
          t.tintCss +
          "," +
          t.tintCss +
          ');"><span>Lv ' +
          t.lv +
          ' Overlay</span><span class="tabular-nums">+' +
          t.tint +
          "</span></div>" +
          "</div>";

        lab.setSpec(
          "elevation: Lv" +
            t.lv +
            "; box-shadow: " +
            t.shadow +
            "; surface-tint: " +
            t.tintCss +
            " (+" +
            t.tint +
            ");"
        );
      }

      L.createSlider(lab.controls, {
        label: "고도 단계 (Elevation Level)",
        min: 0,
        max: 5,
        step: 1,
        value: level,
        formatValue: function (v) {
          return "Level " + v;
        },
        onChange: function (v) {
          level = v;
          render();
        }
      });

      render();
      return lab.cleanup;
    }
  });

  /* 11. ch07-11-glassmorphism (UPGRADED with UXDictLab + Backdrop Preset + Blur & Tint Sliders) */
  V.registerLiveDemo("ch07-11-glassmorphism", {
    title: "Glassmorphism 블러 · 틴트 & 배경 명도 대비 실험",
    badge: "GLASSMORPHISM",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var blurPx = 12;
      var tintAlpha = 0.28;
      var backdrop = "night";

      var canvas = document.createElement("div");
      canvas.className = "lab79-glass-stage";
      canvas.setAttribute("data-glass-bg", backdrop);
      canvas.innerHTML =
        '<span class="lab79-glass-orb lab79-glass-orb--1" aria-hidden="true"></span>' +
        '<span class="lab79-glass-orb lab79-glass-orb--2" aria-hidden="true"></span>';

      var panel = document.createElement("div");
      panel.className = "lab79-glass-panel";
      panel.innerHTML =
        '<div class="lab79-row"><strong style="font-size:13px;">Now Playing · HUD</strong><span class="lab79-zone-badge" data-glass-badge></span></div>' +
        '<div style="font-size:11.5px;margin-top:6px;opacity:0.95;" data-glass-copy></div>';
      canvas.appendChild(panel);
      lab.stage.appendChild(canvas);

      var statusBadge = panel.querySelector("[data-glass-badge]");
      var copyEl = panel.querySelector("[data-glass-copy]");

      function render() {
        canvas.setAttribute("data-glass-bg", backdrop);
        var bg = "rgba(15, 23, 42, " + tintAlpha.toFixed(2) + ")";
        panel.style.background = bg;
        panel.style.backdropFilter = "blur(" + blurPx + "px)";
        panel.style.webkitBackdropFilter = "blur(" + blurPx + "px)";

        var warnText = "가독성 안정";
        var badgeCls = "lab79-zone-badge lab79-zone-badge--good";
        if (backdrop === "bright") {
          copyEl.textContent = "밝은 사진풍 배경에서는 틴트 불투명도를 52% 이상 높여야 흰 텍스트 대비(>=4.5:1)가 유지됩니다.";
          if (tintAlpha < 0.44) {
            warnText = "대비 붕괴 (밝은 배경)";
            badgeCls = "lab79-zone-badge lab79-zone-badge--bad";
          } else if (tintAlpha < 0.56 || blurPx < 8) {
            warnText = "주의 (틴트 보강 필요)";
            badgeCls = "lab79-zone-badge lab79-zone-badge--warn";
          }
        } else {
          copyEl.textContent = "어두운 밤풍 배경에서는 낮은 틴트에서도 안정적이지만, 블러가 6px 미만이면 배경 요소가 간섭합니다.";
          if (tintAlpha < 0.18 || blurPx < 6) {
            warnText = "대비 부족 경고";
            badgeCls = "lab79-zone-badge lab79-zone-badge--bad";
          } else if (tintAlpha < 0.28 && blurPx < 10) {
            warnText = "주의 (배경 간섭)";
            badgeCls = "lab79-zone-badge lab79-zone-badge--warn";
          }
        }
        statusBadge.className = badgeCls;
        statusBadge.textContent = warnText;

        lab.setSpec(
          "backdrop-filter: blur(" +
            blurPx +
            "px); background: " +
            bg +
            "; /* scene: " +
            backdrop +
            ", status: " +
            warnText +
            " */"
        );
      }

      makeButtonGroup(
        lab.controls,
        [
          { value: "night", label: "어두운 밤풍 배경" },
          { value: "bright", label: "밝은 사진풍 배경" }
        ],
        backdrop,
        function (val) {
          backdrop = val;
          render();
        },
        "배경 명도 프리셋"
      );

      L.createSlider(lab.controls, {
        label: "배경 블러 (backdrop-filter: blur)",
        min: 0,
        max: 24,
        step: 1,
        value: blurPx,
        unit: "px",
        onChange: function (v) {
          blurPx = v;
          render();
        }
      });

      L.createSlider(lab.controls, {
        label: "어두운 틴트 불투명도 (Tint Alpha)",
        min: 0.08,
        max: 0.72,
        step: 0.04,
        value: tintAlpha,
        formatValue: function (v) {
          return Math.round(v * 100) + "%";
        },
        onChange: function (v) {
          tintAlpha = v;
          render();
        }
      });

      render();
      return lab.cleanup;
    }
  });

  /* 12. ch07-12-skeuomorphism-flat-neumorphism (NEW) */
  V.registerLiveDemo("ch07-12-skeuomorphism-flat-neumorphism", {
    title: "Skeuomorphism / Flat / Neumorphism 3스타일 비교",
    badge: "STYLE COMPARE",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var styleKey = "flat";

      var metaMap = {
        skeuo: {
          note: "현실 재질·그라데이션·강한 하이라이트로 클릭 가능성(Affordance)은 높지만 시각 노이즈와 유지보수 비용이 큽니다.",
          spec: "style: skeuomorphism; /* strong bevel + gradient + high affordance, high visual weight */"
        },
        flat: {
          note: "명확한 단색 대비와 깔끔한 경계로 스캔 속도·WCAG 명도 대비·반응형 확장이 가장 안정적입니다.",
          spec: "style: flat; /* crisp border + high contrast >=4.5:1 + best scalability */"
        },
        neuro: {
          note: "배경과 동일한 색에 양각/음각 그림자만 사용해 부드럽지만, 경계 대비가 낮아 저시력 접근성(3:1) 위반 위험이 높습니다.",
          spec: "style: neumorphism; box-shadow: 7px 7px 14px #bec8d6, -7px -7px 14px #fff; /* low border contrast warning */"
        }
      };

      var canvas = document.createElement("div");
      canvas.className = "lab79-style-canvas";
      var card = document.createElement("div");
      card.className = "lab79-style-card";
      card.innerHTML =
        '<div><strong style="font-size:13px;display:block;">Audio Output</strong><span style="font-size:11px;opacity:0.78;">Studio Monitor · 72%</span></div>';
      var actionBtn = document.createElement("button");
      actionBtn.type = "button";
      actionBtn.className = "lab79-style-btn";
      actionBtn.textContent = "Toggle";
      var pressed = false;
      actionBtn.addEventListener("click", function () {
        pressed = !pressed;
        actionBtn.textContent = pressed ? "Active ✓" : "Toggle";
        actionBtn.setAttribute("aria-pressed", pressed ? "true" : "false");
      });
      card.appendChild(actionBtn);

      var note = document.createElement("p");
      note.className = "lab79-note";
      note.style.marginTop = "8px";

      canvas.appendChild(card);
      lab.stage.appendChild(canvas);
      lab.stage.appendChild(note);

      function render() {
        canvas.setAttribute("data-visual-style", styleKey);
        note.textContent = metaMap[styleKey].note;
        lab.setSpec(metaMap[styleKey].spec);
      }

      makeButtonGroup(
        lab.controls,
        [
          { value: "skeuo", label: "Skeuomorphism" },
          { value: "flat", label: "Flat" },
          { value: "neuro", label: "Neumorphism" }
        ],
        styleKey,
        function (val) {
          styleKey = val;
          render();
        },
        "시각 스타일 전환"
      );

      render();
      return lab.cleanup;
    }
  });

  /* 13. ch07-13-whitespace-negative-space (NEW) */
  V.registerLiveDemo("ch07-13-whitespace-negative-space", {
    title: "Whitespace (여백) 밀도 & 스캔 가독성 실험",
    badge: "WHITESPACE",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var spacePx = 16;

      var top = document.createElement("div");
      top.className = "lab79-row";
      top.style.marginBottom = "8px";
      var badge = document.createElement("span");
      badge.className = "lab79-zone-badge";
      var desc = document.createElement("span");
      desc.className = "lab79-note";
      top.appendChild(badge);
      top.appendChild(desc);

      var grid = document.createElement("div");
      grid.className = "lab79-ws-grid";
      var items = [
        { k: "활성 사용자", v: "12,480", s: "+8.4% 전주 대비" },
        { k: "전환율", v: "4.92%", s: "목표치 초과 달성" }
      ];
      var itemEls = [];
      for (var i = 0; i < items.length; i += 1) {
        var el = document.createElement("div");
        el.className = "lab79-ws-item";
        el.innerHTML =
          '<span style="font-size:11px;color:var(--on-surface-muted);">' +
          items[i].k +
          '</span><strong class="tabular-nums" style="font-size:17px;color:var(--on-surface);">' +
          items[i].v +
          '</strong><span style="font-size:11px;color:var(--cat-accent,var(--primary));">' +
          items[i].s +
          "</span>";
        grid.appendChild(el);
        itemEls.push(el);
      }

      lab.stage.appendChild(top);
      lab.stage.appendChild(grid);

      function render() {
        grid.style.padding = spacePx + "px";
        grid.style.gap = spacePx + "px";
        var innerGap = Math.max(2, Math.round(spacePx * 0.35));
        for (var i = 0; i < itemEls.length; i += 1) {
          itemEls[i].style.padding = spacePx + "px";
          itemEls[i].style.gap = innerGap + "px";
        }
        if (spacePx <= 8) {
          badge.className = "lab79-zone-badge lab79-zone-badge--bad";
          badge.textContent = "과밀 (" + spacePx + "px)";
          desc.textContent = "그룹 경계가 흐려져 시선이 빠르게 피로해집니다.";
        } else if (spacePx <= 18) {
          badge.className = "lab79-zone-badge lab79-zone-badge--good";
          badge.textContent = "권장 (" + spacePx + "px)";
          desc.textContent = "정보 밀도와 시각적 호흡이 균형을 이룹니다.";
        } else {
          badge.className = "lab79-zone-badge lab79-zone-badge--good";
          badge.textContent = "여유 (" + spacePx + "px)";
          desc.textContent = "에디토리얼·랜딩 카드에 적합한 여유로운 리듬입니다.";
        }
        lab.setSpec("padding: " + spacePx + "px; gap: " + spacePx + "px; /* inner-gap: " + innerGap + "px */");
      }

      L.createSlider(lab.controls, {
        label: "여백 밀도 (padding / gap)",
        min: 4,
        max: 24,
        step: 2,
        value: spacePx,
        unit: "px",
        onChange: function (v) {
          spacePx = v;
          render();
        }
      });

      render();
      return lab.cleanup;
    }
  });

  /* =========================================================================
     CHAPTER 9: DESIGN SYSTEM (4 LABS)
     ========================================================================= */

  /* 14. ch09-02-design-token (UPGRADED with Theme-Aware Light/Dark WCAG AA Token Pairs) */
  V.registerLiveDemo("ch09-02-design-token", {
    title: "Design Token 3계층 전파 (Light/Dark AA 자동 보정)",
    badge: "3-TIER TOKENS",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var brandKey = "blue";

      function isDarkMode() {
        var attr = document.documentElement.getAttribute("data-theme");
        if (attr === "dark") return true;
        if (attr === "light") return false;
        return typeof window.matchMedia === "function" && window.matchMedia("(prefers-color-scheme: dark)").matches;
      }

      var brands = {
        blue: {
          label: "Blue",
          light: { prim: "--blue-700", hex: "#1d4ed8", on: "#ffffff", soft: "rgba(29,78,216,0.12)", pillText: "#1d4ed8", ratio: "6.70:1" },
          dark: { prim: "--blue-400", hex: "#60a5fa", on: "#0b0f19", soft: "rgba(96,165,250,0.18)", pillText: "#93c5fd", ratio: "7.92:1" }
        },
        violet: {
          label: "Violet",
          light: { prim: "--violet-700", hex: "#6d28d9", on: "#ffffff", soft: "rgba(109,40,217,0.12)", pillText: "#6d28d9", ratio: "7.09:1" },
          dark: { prim: "--violet-400", hex: "#a78bfa", on: "#0b0f19", soft: "rgba(167,139,250,0.18)", pillText: "#c4b5fd", ratio: "6.98:1" }
        },
        emerald: {
          label: "Emerald",
          light: { prim: "--emerald-700", hex: "#047857", on: "#ffffff", soft: "rgba(4,120,87,0.12)", pillText: "#047857", ratio: "5.48:1" },
          dark: { prim: "--emerald-400", hex: "#34d399", on: "#0b0f19", soft: "rgba(52,211,153,0.18)", pillText: "#6ee7b7", ratio: "10.2:1" }
        },
        amber: {
          label: "Amber",
          light: { prim: "--amber-800", hex: "#92400e", on: "#ffffff", soft: "rgba(146,64,14,0.12)", pillText: "#92400e", ratio: "7.10:1" },
          dark: { prim: "--amber-400", hex: "#fbbf24", on: "#0b0f19", soft: "rgba(251,191,36,0.18)", pillText: "#fde68a", ratio: "11.5:1" }
        },
        rose: {
          label: "Rose",
          light: { prim: "--rose-700", hex: "#be123c", on: "#ffffff", soft: "rgba(190,18,60,0.12)", pillText: "#be123c", ratio: "6.26:1" },
          dark: { prim: "--rose-400", hex: "#fb7185", on: "#0b0f19", soft: "rgba(251,113,133,0.18)", pillText: "#fda4af", ratio: "6.94:1" }
        }
      };

      var flow = document.createElement("div");
      flow.className = "lab79-token-flow";
      lab.stage.appendChild(flow);

      var consumer = document.createElement("div");
      consumer.className = "lab79-row";
      consumer.style.marginTop = "10px";
      consumer.style.padding = "10px 12px";
      consumer.style.borderRadius = "var(--radius-sm)";
      consumer.style.border = "1px solid var(--border-subtle)";
      consumer.style.background = "var(--surface)";
      lab.stage.appendChild(consumer);

      function render() {
        var dark = isDarkMode();
        var mode = dark ? "dark" : "light";
        var b = brands[brandKey][mode];
        flow.innerHTML =
          '<div class="lab79-token-col">' +
          '<span class="lab79-token-tier">1. Primitive (' + (dark ? "Dark" : "Light") + ")</span>" +
          '<div class="lab79-sem-swatch-row"><span class="lab79-swatch-dot" style="background:' +
          b.hex +
          '"></span><code class="lab79-token-code">' +
          b.prim +
          "</code></div>" +
          '<span class="lab79-note">' +
          b.hex +
          " / on: " +
          b.on +
          "</span>" +
          "</div>" +
          '<div class="lab79-token-col">' +
          '<span class="lab79-token-tier">2. Semantic</span>' +
          '<code class="lab79-token-code">--color-action-primary</code>' +
          '<span class="lab79-note">theme=' + mode + " → var(" + b.prim + ")</span>" +
          "</div>" +
          '<div class="lab79-token-col">' +
          '<span class="lab79-token-tier">3. Component</span>' +
          '<code class="lab79-token-code">--btn-primary-bg</code>' +
          '<span class="lab79-note">WCAG AA ' + b.ratio + " 자동 보장</span>" +
          "</div>";

        consumer.innerHTML =
          '<span class="lab79-note">테마(' + (dark ? "Dark" : "Light") + ') 자동 대비 <strong class="tabular-nums">AA ' + b.ratio + "</strong></span>" +
          '<div class="lab79-btn-group">' +
          '<span style="padding:5px 12px;border-radius:6px;font-size:12px;font-weight:700;background:' +
          b.hex +
          ";color:" +
          b.on +
          ';">Primary Button</span>' +
          '<span style="padding:4px 9px;border-radius:999px;font-size:11px;font-weight:700;background:' +
          b.soft +
          ";color:" +
          b.pillText +
          ';">Status Pill</span>' +
          "</div>";

        lab.setSpec(
          "theme: " +
            mode +
            "; " +
            b.prim +
            ": " +
            b.hex +
            "; --btn-primary-fg: " +
            b.on +
            "; contrast: " +
            b.ratio +
            " (WCAG AA)"
        );
      }

      if (typeof MutationObserver === "function") {
        var obs = new MutationObserver(render);
        obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
        lab.addCleanup(function () {
          obs.disconnect();
        });
      }
      if (typeof window.matchMedia === "function") {
        var mq = window.matchMedia("(prefers-color-scheme: dark)");
        var onMq = function () { render(); };
        if (typeof mq.addEventListener === "function") {
          mq.addEventListener("change", onMq);
          lab.addCleanup(function () { mq.removeEventListener("change", onMq); });
        }
      }

      makeButtonGroup(
        lab.controls,
        [
          { value: "blue", label: "Blue" },
          { value: "violet", label: "Violet" },
          { value: "emerald", label: "Emerald" },
          { value: "amber", label: "Amber" },
          { value: "rose", label: "Rose" }
        ],
        brandKey,
        function (val) {
          brandKey = val;
          render();
        },
        "브랜드 Primitive 토큰 선택"
      );

      render();
      return lab.cleanup;
    }
  });

  /* 15. ch09-03-variant-prop (NEW) */
  V.registerLiveDemo("ch09-03-variant-prop", {
    title: "Variant & Prop 조합 매트릭스 (Button / Badge)",
    badge: "PROP MATRIX",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var variant = "solid";
      var size = "md";
      var state = "default";

      var preview = document.createElement("div");
      preview.className = "lab79-var-stage";
      var btnEl = document.createElement("button");
      btnEl.type = "button";
      btnEl.className = "lab79-var-btn";
      var badgeNote = document.createElement("span");
      badgeNote.className = "lab79-note";
      preview.appendChild(btnEl);
      preview.appendChild(badgeNote);
      lab.stage.appendChild(preview);

      function render() {
        btnEl.setAttribute("data-variant", variant);
        btnEl.setAttribute("data-size", size);
        btnEl.setAttribute("data-state", state);
        btnEl.disabled = state === "disabled";
        if (state === "loading") {
          btnEl.innerHTML = '<span class="lab79-var-spinner" aria-hidden="true"></span><span>저장 중...</span>';
        } else if (state === "disabled") {
          btnEl.textContent = "비활성 버튼";
        } else {
          btnEl.textContent = "Deploy Release";
        }
        badgeNote.textContent = "총 3 × 3 × 3 = 27가지 조합을 하나의 컴포넌트 API로 제어합니다.";
        var extraProps = state === "loading" ? " loading" : state === "disabled" ? " disabled" : "";
        lab.setSpec('<Button variant="' + variant + '" size="' + size + '"' + extraProps + ">Deploy</Button>");
      }

      function addRow(label, items, current, onPick) {
        var wrap = document.createElement("div");
        wrap.className = "lab79-row";
        var lbl = document.createElement("span");
        lbl.className = "lab79-control-label";
        lbl.textContent = label;
        wrap.appendChild(lbl);
        makeButtonGroup(wrap, items, current, onPick, label);
        lab.controls.appendChild(wrap);
      }

      addRow(
        "variant",
        [
          { value: "solid", label: "solid" },
          { value: "outline", label: "outline" },
          { value: "ghost", label: "ghost" }
        ],
        variant,
        function (v) {
          variant = v;
          render();
        }
      );

      addRow(
        "size",
        [
          { value: "sm", label: "sm" },
          { value: "md", label: "md" },
          { value: "lg", label: "lg" }
        ],
        size,
        function (v) {
          size = v;
          render();
        }
      );

      addRow(
        "state",
        [
          { value: "default", label: "default" },
          { value: "loading", label: "loading" },
          { value: "disabled", label: "disabled" }
        ],
        state,
        function (v) {
          state = v;
          render();
        }
      );

      render();
      return lab.cleanup;
    }
  });

  /* 16. ch09-04-slot (UPGRADED — Avatar, Mini Chart, Action Bar Components + var(--cat-accent)) */
  V.registerLiveDemo("ch09-04-slot", {
    title: "Slot 교체 체험 (아바타 · 미니 차트 · 액션바 합성)",
    badge: "COMPOSITION",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var slots = { header: "avatar", media: "chart", footer: "actionbar" };

      var card = document.createElement("div");
      card.className = "lab79-slot-card";
      lab.stage.appendChild(card);

      function render() {
        var parts = [];
        if (slots.header !== "none") {
          var hContent =
            slots.header === "avatar"
              ? '<div class="lab79-slot-avatar-row">' +
                '<span class="lab79-slot-avatar" aria-hidden="true">SJ</span>' +
                '<div class="lab79-slot-author"><strong>서진 · Design Ops</strong><span>토큰 시스템 v2.4</span></div>' +
                '<span class="lab79-zone-badge lab79-zone-badge--good">LIVE</span>' +
                "</div>"
              : '<div class="lab79-row"><strong style="font-size:12.5px;">Design Tokens</strong><span class="lab79-zone-badge lab79-zone-badge--good">v2.4</span></div>';
          parts.push('<div class="lab79-slot-zone"><span class="lab79-slot-tag">slot: header</span>' + hContent + "</div>");
        }
        if (slots.media !== "none") {
          var mContent =
            slots.media === "banner"
              ? '<div class="lab79-slot-banner"><span>Token Release Banner</span></div>'
              : '<div class="lab79-slot-chart">' +
                '<div class="lab79-slot-chart-head"><span>컴포넌트 채택률</span><strong class="tabular-nums">+24.8%</strong></div>' +
                '<div class="lab79-slot-bars" aria-hidden="true">' +
                '<span style="height:38%;opacity:0.4;"></span>' +
                '<span style="height:54%;opacity:0.55;"></span>' +
                '<span style="height:68%;opacity:0.7;"></span>' +
                '<span style="height:82%;opacity:0.85;"></span>' +
                '<span style="height:100%;opacity:1;"></span>' +
                "</div>" +
                "</div>";
          parts.push('<div class="lab79-slot-zone"><span class="lab79-slot-tag">slot: media</span>' + mContent + "</div>");
        }
        parts.push(
          '<div class="lab79-slot-zone"><span class="lab79-slot-tag">default body</span><p class="lab79-note">Card 코어 레이아웃은 그대로 두고 Header·Media·Footer 슬롯에 실제 하위 컴포넌트를 주입합니다.</p></div>'
        );
        if (slots.footer !== "none") {
          var fContent =
            slots.footer === "primary"
              ? '<div class="lab79-slot-actionbar"><span class="lab79-note">단일 액션 슬롯</span><span class="lab79-chip is-active">문서 열기</span></div>'
              : '<div class="lab79-slot-actionbar">' +
                '<div class="lab79-slot-icon-actions"><span class="lab79-slot-icon-btn" title="북마크">★</span><span class="lab79-slot-icon-btn" title="공유">↗</span></div>' +
                '<div class="lab79-btn-group"><span class="lab79-chip">미리보기</span><span class="lab79-chip is-active">배포 적용</span></div>' +
                "</div>";
          parts.push('<div class="lab79-slot-zone"><span class="lab79-slot-tag">slot: footer</span>' + fContent + "</div>");
        }
        card.innerHTML = parts.join("");

        lab.setSpec(
          "<Card header={" +
            slots.header +
            "} media={" +
            slots.media +
            "} footer={" +
            slots.footer +
            "} /> /* accent: var(--cat-accent) */"
        );
      }

      function addSlotRow(key, label, opts) {
        var wrap = document.createElement("div");
        wrap.className = "lab79-row";
        var lbl = document.createElement("span");
        lbl.className = "lab79-control-label";
        lbl.textContent = label;
        wrap.appendChild(lbl);
        makeButtonGroup(wrap, opts, slots[key], function (v) {
          slots[key] = v;
          render();
        }, label);
        lab.controls.appendChild(wrap);
      }

      addSlotRow("header", "Header", [
        { value: "none", label: "None" },
        { value: "avatar", label: "Avatar" },
        { value: "badge", label: "Badge" }
      ]);
      addSlotRow("media", "Media", [
        { value: "none", label: "None" },
        { value: "chart", label: "Mini Chart" },
        { value: "banner", label: "Banner" }
      ]);
      addSlotRow("footer", "Footer", [
        { value: "none", label: "None" },
        { value: "actionbar", label: "Action Bar" },
        { value: "primary", label: "Primary" }
      ]);

      render();
      return lab.cleanup;
    }
  });

  /* 17. ch09-05-atomic-design (NEW) */
  V.registerLiveDemo("ch09-05-atomic-design", {
    title: "Atomic Design 5단계 분해 · 조립 탐색기",
    badge: "ATOMIC TIERS",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var tier = "organism";

      var stageBox = document.createElement("div");
      stageBox.className = "lab79-atomic-stage";
      lab.stage.appendChild(stageBox);

      var tiers = {
        atom: {
          desc: "더 이상 쪼갤 수 없는 최소 UI 요소(Label, Input, Button).",
          html:
            '<div class="lab79-atomic-box">' +
            '<span class="lab79-atomic-atom">Label: 검색</span>' +
            '<span class="lab79-atomic-atom">Input: text</span>' +
            '<span class="lab79-atomic-atom lab79-atomic-atom--accent">Button: 찾기</span>' +
            "</div>",
          spec: "atomic-tier: Atom (Label + Input + Button)"
        },
        molecule: {
          desc: "원자 2~3개가 하나의 기능 단위(SearchForm)로 결합됩니다.",
          html:
            '<div class="lab79-atomic-box">' +
            '<span class="lab79-slot-tag">Molecule: SearchBar</span>' +
            '<span class="lab79-atomic-atom" style="flex:1;">용어 검색...</span>' +
            '<span class="lab79-atomic-atom lab79-atomic-atom--accent">검색</span>' +
            "</div>",
          spec: "atomic-tier: Molecule (SearchBar = Input + Button)"
        },
        organism: {
          desc: "로고·내비게이션·검색 분자가 모여 독립적인 상단 헤더(Organism)를 구성합니다.",
          html:
            '<div class="lab79-atomic-box" style="justify-content:space-between;">' +
            '<span class="lab79-atomic-atom" style="font-weight:800;">◆ Brand</span>' +
            '<span class="lab79-note">Docs · Tokens · Labs</span>' +
            '<span class="lab79-atomic-atom lab79-atomic-atom--accent">SearchBar</span>' +
            "</div>",
          spec: "atomic-tier: Organism (Header = Logo + Nav + SearchBar)"
        },
        template: {
          desc: "실제 데이터 없이 Organism 배치와 그리드 골격만 정의한 페이지 뼈대입니다.",
          html:
            '<div class="lab79-atomic-box" style="flex-direction:column;align-items:stretch;">' +
            '<div class="lab79-atomic-atom">Header Organism (Fixed)</div>' +
            '<div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;">' +
            '<div class="lab79-atomic-atom">Sidebar Slot</div><div class="lab79-atomic-atom">Content Grid Slot</div>' +
            "</div></div>",
          spec: "atomic-tier: Template (Header + Sidebar + MainGrid wireframe)"
        },
        page: {
          desc: "Template에 실제 카피·데이터·상태를 채워 최종 사용자 화면(Page)을 검증합니다.",
          html:
            '<div class="lab79-atomic-box" style="flex-direction:column;align-items:stretch;">' +
            '<div class="lab79-row"><strong style="font-size:12px;">◆ UX/UI 용어 사전</strong><span class="lab79-zone-badge lab79-zone-badge--good">150 Terms</span></div>' +
            '<div class="lab79-note">실제 데이터(한국어 제목, 배지, 검색 결과)를 주입해 말줄임·오버플로를 최종 검수합니다.</div>' +
            "</div>",
          spec: "atomic-tier: Page (Template + Real Data & Edge States)"
        }
      };

      function render() {
        var t = tiers[tier];
        stageBox.innerHTML =
          '<div class="lab79-row"><strong style="font-size:12.5px;">' +
          tier.toUpperCase() +
          '</strong><span class="lab79-note">' +
          t.desc +
          "</span></div>" +
          t.html;
        lab.setSpec(t.spec);
      }

      makeButtonGroup(
        lab.controls,
        [
          { value: "atom", label: "1. Atom" },
          { value: "molecule", label: "2. Molecule" },
          { value: "organism", label: "3. Organism" },
          { value: "template", label: "4. Template" },
          { value: "page", label: "5. Page" }
        ],
        tier,
        function (val) {
          tier = val;
          render();
        },
        "Atomic Design 단계 선택"
      );

      render();
      return lab.cleanup;
    }
  });
})();
