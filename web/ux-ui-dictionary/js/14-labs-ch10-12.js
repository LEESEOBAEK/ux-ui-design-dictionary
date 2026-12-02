/* 14-labs-ch10-12.js — Ch10–12 Motion Previews (13) & 18 Interactive Labs */
(function () {
  "use strict";

  var V = window.UXDictVisuals;
  var L = window.UXDictLab;
  if (!V || !L) return;

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function mkBtn(text, onClick) {
    var b = el("button", "live-pg-btn", text);
    b.type = "button";
    if (onClick) b.addEventListener("click", onClick);
    return b;
  }

  /* ========================================================================
     2. HOVER / FOCUS MOTION PREVIEWS (13 Dynamic Ch10–12 Cards)
     ======================================================================== */
  V.registerMotionPreview("ch10-06-focus-ring-focus-visible", "lab1012-mp-focus");
  V.registerMotionPreview("ch10-07-focus-trap", "lab1012-mp-trap");
  V.registerMotionPreview("ch10-11-rtl-right-to-left", "lab1012-mp-rtl");
  V.registerMotionPreview("ch11-01-fitts-s-law", "lab1012-mp-fitts");
  V.registerMotionPreview("ch11-06-doherty-threshold", "lab1012-mp-doherty");
  V.registerMotionPreview("ch11-07-progressive-disclosure", "lab1012-mp-disclose");
  V.registerMotionPreview("ch12-01-lcp-largest-contentful-paint", "lab1012-mp-lcp");
  V.registerMotionPreview("ch12-02-inp-interaction-to-next-paint", "lab1012-mp-inp");
  V.registerMotionPreview("ch12-03-cls-cumulative-layout-shift", "lab1012-mp-cls");
  V.registerMotionPreview("ch12-04-perceived-performance", "lab1012-mp-perf");
  V.registerMotionPreview("ch12-05-prefetching-optimistic-navigation", "lab1012-mp-prefetch");
  V.registerMotionPreview("ch12-06-fouc-fout", "lab1012-mp-fout");
  V.registerMotionPreview("ch12-07-jank-frame-drop", "lab1012-mp-jank");

  /* ========================================================================
     3. UPGRADED 5 EXISTING CH10–12 LABS (UXDictLab + Live Spec Strip)
     ======================================================================== */

  function hexLum(hex) {
    var c = String(hex).replace("#", "");
    var rgb = [parseInt(c.slice(0, 2), 16) / 255, parseInt(c.slice(2, 4), 16) / 255, parseInt(c.slice(4, 6), 16) / 255];
    for (var i = 0; i < 3; i += 1) {
      rgb[i] = rgb[i] <= 0.03928 ? rgb[i] / 12.92 : Math.pow((rgb[i] + 0.055) / 1.055, 2.4);
    }
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }

  function contrastRatio(fg, bg) {
    var l1 = hexLum(fg);
    var l2 = hexLum(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function grayHex(pct) {
    var v = Math.max(0, Math.min(255, Math.round((pct / 100) * 255)));
    var h = v.toString(16);
    if (h.length < 2) h = "0" + h;
    return "#" + h + h + h;
  }

  /* Lab 1 (Upgraded): ch10-03-contrast-ratio */
  V.registerLiveDemo("ch10-03-contrast-ratio", {
    title: "명도 대비 WCAG AA / AAA 실시간 시뮬레이터",
    badge: "A11Y LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var bgMode = "light"; /* light #ffffff | dark #0b0f19 */
      var fgLightness = 28;

      var box = el("div", "lab1012-contrast-box");
      var head = el("div", "lab1012-between");
      var titleEl = el("p", "lab1012-contrast-title", "접근성 명도 대비 테스트");
      var ratioPill = el("span", "lab1012-pill");
      head.appendChild(titleEl);
      head.appendChild(ratioPill);
      var sample = el("p", "lab1012-contrast-body", "일반 본문은 4.5:1 이상(AA), 대형 텍스트·UI 아이콘은 3.0:1 이상을 충족해야 합니다.");
      box.appendChild(head);
      box.appendChild(sample);
      lab.stage.appendChild(box);

      var wcagRow = el("div", "lab1012-wcag-row");
      lab.stage.appendChild(wcagRow);

      var btnRow = el("div", "live-pg-controls");
      var presets = [
        { label: "AAA (7.6:1)", bg: "light", l: 29 },
        { label: "AA 경계 (4.6:1)", bg: "light", l: 46 },
        { label: "미달 (2.2:1)", bg: "light", l: 69 },
        { label: "다크 고대비", bg: "dark", l: 92 }
      ];
      var pBtns = [];
      var slider = L.createSlider(lab.controls, {
        label: "전경 텍스트 명도 (Lightness)",
        min: 0,
        max: 100,
        step: 1,
        value: fgLightness,
        unit: "%",
        onChange: function (v) {
          fgLightness = v;
          render();
        }
      });

      function render() {
        var bg = bgMode === "dark" ? "#0b0f19" : "#ffffff";
        var fg = grayHex(fgLightness);
        var ratio = contrastRatio(fg, bg);
        box.style.backgroundColor = bg;
        box.style.color = fg;
        ratioPill.textContent = ratio.toFixed(2) + ":1";
        ratioPill.className = "lab1012-pill " + (ratio >= 4.5 ? "is-good" : ratio >= 3.0 ? "is-warn" : "is-bad");

        var checks = [
          { name: "AA 일반 4.5:1", pass: ratio >= 4.5 },
          { name: "AA 대형 3.0:1", pass: ratio >= 3.0 },
          { name: "AAA 7.0:1", pass: ratio >= 7.0 }
        ];
        wcagRow.innerHTML = "";
        for (var i = 0; i < checks.length; i += 1) {
          var c = el("div", "lab1012-wcag-cell " + (checks[i].pass ? "is-pass" : "is-fail"));
          c.appendChild(el("span", "", checks[i].name));
          c.appendChild(el("span", "", checks[i].pass ? "PASS" : "FAIL"));
          wcagRow.appendChild(c);
        }
        var grade = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "AA Large" : "FAIL";
        lab.setSpec("color: " + fg.toUpperCase() + "; background: " + bg.toUpperCase() + "; /* " + ratio.toFixed(1) + ":1 " + grade + " */");
      }

      for (var i = 0; i < presets.length; i += 1) {
        (function (p) {
          var b = mkBtn(p.label, function () {
            bgMode = p.bg;
            fgLightness = p.l;
            slider.setValue(p.l);
            render();
          });
          pBtns.push(b);
          btnRow.appendChild(b);
        })(presets[i]);
      }
      lab.controls.insertBefore(btnRow, slider.wrap);
      render();
      return lab.cleanup;
    }
  });

  /* Lab 2 (Upgraded): ch10-09-touch-target-size */
  V.registerLiveDemo("ch10-09-touch-target-size", {
    title: "터치 타겟 실측 크기 비교 (24 / 44 / 48px)",
    badge: "TRUE SCALE",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var size = 44;
      var showFinger = true;
      var taps = 0;

      var stageRow = el("div", "lab1012-touch-stage is-finger");
      var pad = el("div", "lab1012-touch-pad");
      var liveBtn = el("button", "lab1012-touch-btn is-active", "44");
      liveBtn.type = "button";
      liveBtn.setAttribute("aria-label", "실측 터치 타겟 테스트 버튼");
      pad.appendChild(liveBtn);

      var infoCol = el("div", "lab1012-col");
      var badgeEl = el("span", "lab1012-pill is-good");
      var noteEl = el("p", "lab1012-note");
      infoCol.appendChild(badgeEl);
      infoCol.appendChild(noteEl);

      stageRow.appendChild(pad);
      stageRow.appendChild(infoCol);
      lab.stage.appendChild(stageRow);

      var btnRow = el("div", "live-pg-controls");
      var fingerBtn = mkBtn("손가락 패드(44px)", function () {
        showFinger = !showFinger;
        render();
      });
      var presets = [
        { s: 24, label: "24px (WCAG AA 최소)" },
        { s: 44, label: "44px (Apple HIG)" },
        { s: 48, label: "48px (Material 3)" }
      ];
      var slider = L.createSlider(lab.controls, {
        label: "터치 타겟 크기",
        min: 20,
        max: 56,
        step: 2,
        value: size,
        unit: "px",
        onChange: function (v) {
          size = v;
          render();
        }
      });

      function render() {
        liveBtn.style.width = size + "px";
        liveBtn.style.height = size + "px";
        liveBtn.textContent = String(size);
        stageRow.classList.toggle("is-finger", showFinger);
        fingerBtn.setAttribute("aria-pressed", showFinger ? "true" : "false");

        var std = size >= 48 ? "Material 3 권장" : size >= 44 ? "Apple HIG / AAA" : size >= 24 ? "WCAG AA 최소" : "기준 미달 (오터치 위험)";
        badgeEl.textContent = size + "×" + size + "px · " + std + " · 탭 " + taps + "회";
        badgeEl.className = "lab1012-pill " + (size >= 44 ? "is-good" : size >= 24 ? "is-warn" : "is-bad");
        noteEl.textContent =
          size >= 44
            ? "평균 손가락 끝 접촉면(약 9mm)을 안정적으로 수용합니다."
            : "손가락 패드(점선 원)보다 작아 인접 요소 오터치 위험이 높아집니다.";
        lab.setSpec("min-width: " + size + "px; min-height: " + size + "px; /* " + std + " */");
      }

      liveBtn.addEventListener("click", function () {
        taps += 1;
        render();
      });

      for (var i = 0; i < presets.length; i += 1) {
        (function (p) {
          btnRow.appendChild(mkBtn(p.label, function () {
            size = p.s;
            slider.setValue(p.s);
            render();
          }));
        })(presets[i]);
      }
      btnRow.appendChild(fingerBtn);
      lab.controls.insertBefore(btnRow, slider.wrap);
      render();
      return lab.cleanup;
    }
  });

  /* Lab 3 (Upgraded): ch11-01-fitts-s-law */
  V.registerLiveDemo("ch11-01-fitts-s-law", {
    title: "피츠의 법칙 거리(D) · 크기(W) 난이도 계산기",
    badge: "UX PSYCH LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var dist = 70;
      var width = 96;
      var hits = 0;

      var track = el("div", "lab1012-fitts-track");
      var origin = el("span", "lab1012-fitts-origin");
      origin.title = "포인터 시작점";
      var line = el("span", "lab1012-fitts-line");
      var target = el("button", "lab1012-fitts-btn", "CTA");
      target.type = "button";
      track.appendChild(origin);
      track.appendChild(line);
      track.appendChild(target);
      lab.stage.appendChild(track);

      var metricsRow = el("div", "lab1012-between");
      metricsRow.style.marginTop = "8px";
      var idPill = el("span", "lab1012-pill");
      var hitPill = el("span", "lab1012-pill");
      metricsRow.appendChild(idPill);
      metricsRow.appendChild(hitPill);
      lab.stage.appendChild(metricsRow);

      var btnRow = el("div", "live-pg-controls");
      var sDist = L.createSlider(lab.controls, {
        label: "이동 거리 D",
        min: 24,
        max: 160,
        step: 4,
        value: dist,
        unit: "px",
        onChange: function (v) { dist = v; render(); }
      });
      var sWidth = L.createSlider(lab.controls, {
        label: "타겟 너비 W",
        min: 24,
        max: 132,
        step: 4,
        value: width,
        unit: "px",
        onChange: function (v) { width = v; render(); }
      });

      function render() {
        var id = Math.log((2 * dist) / width) / Math.LN2;
        if (id < 0.3) id = 0.3;
        var estMs = Math.round(140 + 115 * id);
        line.style.width = Math.min(dist, 150) + "px";
        target.style.width = width + "px";
        target.textContent = width >= 56 ? "CTA " + width + "px" : width + "px";
        idPill.textContent = "ID = " + id.toFixed(2) + " bits · 예상 " + estMs + "ms";
        idPill.className = "lab1012-pill " + (id <= 1.6 ? "is-good" : id <= 2.6 ? "is-warn" : "is-bad");
        hitPill.textContent = "클릭 " + hits + "회";
        lab.setSpec("/* Fitts's Law */ width: " + width + "px; distance: " + dist + "px; /* ID: " + id.toFixed(2) + " bits, ~" + estMs + "ms */");
      }

      btnRow.appendChild(mkBtn("가깝고 큰 CTA", function () {
        dist = 44; width = 120; sDist.setValue(44); sWidth.setValue(120); render();
      }));
      btnRow.appendChild(mkBtn("멀고 작은 버튼", function () {
        dist = 152; width = 28; sDist.setValue(152); sWidth.setValue(28); render();
      }));
      target.addEventListener("click", function () { hits += 1; render(); });

      lab.controls.insertBefore(btnRow, sDist.wrap);
      render();
      return lab.cleanup;
    }
  });

  /* Lab 4 (Upgraded): ch11-02-thumb-zone */
  V.registerLiveDemo("ch11-02-thumb-zone", {
    title: "한 손 엄지 영역(Thumb Zone) 배치 시뮬레이터",
    badge: "ERGONOMICS",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var hand = "right";
      var zone = "easy"; /* easy | stretch | hard */

      var wrap = el("div", "lab1012-phone-wrap");
      var phone = el("div", "lab1012-phone");
      phone.setAttribute("data-hand", hand);
      phone.innerHTML =
        '<div class="lab1012-zone-arc lab1012-zone-stretch" aria-hidden="true"></div>' +
        '<div class="lab1012-zone-arc lab1012-zone-easy" aria-hidden="true"></div>';
      var cta = el("button", "lab1012-phone-cta pos-easy", "주요 CTA");
      cta.type = "button";
      phone.appendChild(cta);

      var side = el("div", "lab1012-col");
      side.style.flex = "1 1 160px";
      var zonePill = el("span", "lab1012-pill is-good");
      var note = el("p", "lab1012-note");
      side.appendChild(zonePill);
      side.appendChild(note);

      wrap.appendChild(phone);
      wrap.appendChild(side);
      lab.stage.appendChild(wrap);

      var btnRow = el("div", "live-pg-controls");
      var bHand = mkBtn("왼손/오른손 전환", function () {
        hand = hand === "right" ? "left" : "right";
        render();
      });
      var bEasy = mkBtn("하단 (Easy)", function () { zone = "easy"; render(); });
      var bStretch = mkBtn("중앙 (Stretch)", function () { zone = "stretch"; render(); });
      var bHard = mkBtn("상단 코너 (Hard)", function () { zone = "hard"; render(); });
      btnRow.appendChild(bEasy);
      btnRow.appendChild(bStretch);
      btnRow.appendChild(bHard);
      btnRow.appendChild(bHand);
      lab.controls.appendChild(btnRow);

      function render() {
        phone.setAttribute("data-hand", hand);
        cta.className = "lab1012-phone-cta pos-" + zone;
        bEasy.setAttribute("aria-pressed", zone === "easy" ? "true" : "false");
        bStretch.setAttribute("aria-pressed", zone === "stretch" ? "true" : "false");
        bHard.setAttribute("aria-pressed", zone === "hard" ? "true" : "false");
        var handKo = hand === "right" ? "오른손" : "왼손";
        if (zone === "easy") {
          cta.textContent = "결제하기 (하단)";
          zonePill.textContent = handKo + " · Easy Zone (자연 도달)";
          zonePill.className = "lab1012-pill is-good";
          note.textContent = "핵심 CTA와 하단 탭 바는 엄지가 힘들이지 않고 닿는 하단 부채꼴에 배치합니다.";
          lab.setSpec("/* Thumb Zone (" + hand + ") */ position: sticky; bottom: 16px; min-height: 48px; /* Easy */");
        } else if (zone === "stretch") {
          cta.textContent = "옵션 선택 (중앙)";
          zonePill.textContent = handKo + " · Stretch Zone (확장 도달)";
          zonePill.className = "lab1012-pill is-warn";
          note.textContent = "보조 탐색이나 카드 선택은 엄지를 약간 뻗어 도달하는 중앙 영역에 적합합니다.";
          lab.setSpec("/* Thumb Zone (" + hand + ") */ margin-block: auto; /* Stretch zone */");
        } else {
          cta.textContent = "삭제";
          zonePill.textContent = handKo + " · Hard Zone (오조작 방지)";
          zonePill.className = "lab1012-pill is-bad";
          note.textContent = "반대쪽 상단 모서리는 한 손으로 닿기 어렵습니다. 파괴적 액션이나 드문 설정에 적합합니다.";
          lab.setSpec("/* Thumb Zone (" + hand + ") */ top: 12px; /* Hard-to-reach: destructive/rare actions */");
        }
      }

      render();
      return lab.cleanup;
    }
  });

  /* Lab 5 (Upgraded, timed: true): ch12-03-cls-cumulative-layout-shift */
  V.registerLiveDemo("ch12-03-cls-cumulative-layout-shift", {
    title: "CLS 배너 지연 로딩 · 슬로모션 비교",
    badge: "PERF TIMELINE",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "TIMELINE", timed: true });
      var mode = "shift"; /* shift | safe */
      var phase = "idle";
      var timer = null;

      var topRow = el("div", "lab1012-between");
      var statusEl = el("span", "lab1012-note");
      var scorePill = el("span", "lab1012-pill");
      topRow.appendChild(statusEl);
      topRow.appendChild(scorePill);

      var viewport = el("div", "lab1012-card lab1012-col");
      viewport.style.marginTop = "8px";
      var slot = el("div", "lab1012-cls-slot is-collapsed");
      var article = el("div", "lab1012-note", "본문 요약: 아래 버튼을 클릭하려는 순간 상단 광고 배너가 늦게 로드됩니다.");
      var cta = el("button", "live-pg-btn is-active", "결제 계속하기");
      cta.type = "button";
      viewport.appendChild(slot);
      viewport.appendChild(article);
      viewport.appendChild(cta);

      lab.stage.appendChild(topRow);
      lab.stage.appendChild(viewport);

      var btnRow = el("div", "live-pg-controls");
      var bShift = mkBtn("CLS 발생 (미예약)", function () { mode = "shift"; runSim(true); });
      var bSafe = mkBtn("CLS 방지 (높이 예약)", function () { mode = "safe"; runSim(true); });
      btnRow.appendChild(bShift);
      btnRow.appendChild(bSafe);
      lab.controls.appendChild(btnRow);

      function render() {
        bShift.setAttribute("aria-pressed", mode === "shift" ? "true" : "false");
        bSafe.setAttribute("aria-pressed", mode === "safe" ? "true" : "false");
        if (mode === "shift") {
          if (phase === "loaded") {
            slot.className = "lab1012-cls-slot is-loaded-bad";
            slot.textContent = "지연 배너 삽입됨 (+46px 아래로 밀림!)";
            scorePill.className = "lab1012-pill is-bad";
            scorePill.textContent = "CLS 0.24 · Poor (> 0.1)";
            statusEl.textContent = "버튼 위치가 갑자기 밀려 오클릭 유발";
          } else {
            slot.className = "lab1012-cls-slot is-collapsed";
            slot.textContent = "";
            scorePill.className = "lab1012-pill";
            scorePill.textContent = "CLS 0.00 · 로딩 대기";
            statusEl.textContent = phase === "loading" ? "배너 비동기 로딩 중..." : "배너 공간 미예약 상태";
          }
          lab.setSpec("/* Don't: height unreserved -> CLS 0.24 */ .banner { height: auto; }");
        } else {
          if (phase === "loaded") {
            slot.className = "lab1012-cls-slot is-loaded-good";
            slot.textContent = "배너 로드 완료 (위치 이동 0px)";
            statusEl.textContent = "예약 슬롯 내부만 교체되어 안정적";
          } else {
            slot.className = "lab1012-cls-slot is-reserved";
            slot.textContent = phase === "loading" ? "예약 슬롯 (46px) 로딩 중..." : "고정 높이 예약 슬롯 (46px)";
            statusEl.textContent = "min-height / aspect-ratio 사전 예약됨";
          }
          scorePill.className = "lab1012-pill is-good";
          scorePill.textContent = "CLS 0.00 · Good (≤ 0.1)";
          lab.setSpec("aspect-ratio: 16 / 3; min-height: 46px; /* CLS: 0.00 (Good <= 0.1) */");
        }
      }

      function runSim(explicit) {
        if (timer) window.clearTimeout(timer);
        if (!explicit && lab.isReducedMotion()) {
          phase = "loaded";
          render();
          return;
        }
        phase = "loading";
        render();
        var delay = Math.round(550 / lab.getSpeed());
        timer = lab.trackTimer(window.setTimeout(function () {
          timer = null;
          phase = "loaded";
          render();
        }, delay));
      }

      lab.onReplay(function () { runSim(true); });
      runSim(false);
      return lab.cleanup;
    }
  });

  /* ========================================================================
     4. 13 NEW CH10–12 INTERACTIVE LABS
     ======================================================================== */

  /* Lab 6 (New): ch10-06-focus-ring-focus-visible */
  V.registerLiveDemo("ch10-06-focus-ring-focus-visible", {
    title: "outline: none vs :focus-visible (마우스·키보드 비교)",
    badge: "DO / DON'T",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "DO / DON'T" });
      var inputMode = "keyboard"; /* keyboard | mouse */
      var focusIdx = 0;
      var labels = ["저장", "미리보기", "취소"];

      var dd = L.createDoDont(lab.stage, {
        badTitle: "Don't (outline: none)",
        goodTitle: "Do (:focus-visible)"
      });

      var badRow = el("div", "lab1012-focus-row");
      var goodRow = el("div", "lab1012-focus-row");
      var badBtns = [];
      var goodBtns = [];

      for (var i = 0; i < labels.length; i += 1) {
        var bb = el("button", "lab1012-focus-btn lab1012-focus-btn--bad", labels[i]);
        bb.type = "button";
        var gb = el("button", "lab1012-focus-btn lab1012-focus-btn--good", labels[i]);
        gb.type = "button";
        badBtns.push(bb);
        goodBtns.push(gb);
        badRow.appendChild(bb);
        goodRow.appendChild(gb);
      }

      var badNote = el("p", "lab1012-note");
      var goodNote = el("p", "lab1012-note");
      dd.badEl.appendChild(badRow);
      dd.badEl.appendChild(badNote);
      dd.goodEl.appendChild(goodRow);
      dd.goodEl.appendChild(goodNote);

      var btnRow = el("div", "live-pg-controls");
      var bKb = mkBtn("키보드 Tab 탐색", function () { inputMode = "keyboard"; render(); });
      var bMouse = mkBtn("마우스 클릭", function () { inputMode = "mouse"; render(); });
      var bStep = mkBtn("Tab 다음 이동 →", function () {
        inputMode = "keyboard";
        focusIdx = (focusIdx + 1) % labels.length;
        render();
      });
      btnRow.appendChild(bKb);
      btnRow.appendChild(bMouse);
      btnRow.appendChild(bStep);
      lab.controls.appendChild(btnRow);

      function render() {
        bKb.setAttribute("aria-pressed", inputMode === "keyboard" ? "true" : "false");
        bMouse.setAttribute("aria-pressed", inputMode === "mouse" ? "true" : "false");
        for (var j = 0; j < labels.length; j += 1) {
          var isFocused = j === focusIdx;
          badBtns[j].classList.toggle("is-sim-focus", isFocused);
          goodBtns[j].classList.toggle("is-sim-kb", isFocused && inputMode === "keyboard");
        }
        if (inputMode === "keyboard") {
          badNote.textContent = "현재 포커스: '" + labels[focusIdx] + "' — 외곽선이 제거되어 위치를 알 수 없음!";
          goodNote.textContent = "현재 포커스: '" + labels[focusIdx] + "' — 키보드 탐색 시 선명한 2px 포커스 링 표시";
        } else {
          badNote.textContent = "마우스 클릭 시 외곽선 없음 (키보드에서도 사라지는 치명적 결함)";
          goodNote.textContent = "마우스 클릭 시 불필요한 링을 숨겨 깔끔함을 유지합니다";
        }
        lab.setSpec(":focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; } /* mode: " + inputMode + " */");
      }

      render();
      return lab.cleanup;
    }
  });

  /* Lab 7 (New): ch10-07-focus-trap */
  V.registerLiveDemo("ch10-07-focus-trap", {
    title: "모달 Focus Trap 순환 vs 배경 이탈 시뮬레이터",
    badge: "A11Y LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var trapOn = true;
      var idx = 0;

      var scene = el("div", "lab1012-trap-scene");
      var bgRow = el("div", "lab1012-trap-bg");
      var bgLabel = el("span", "lab1012-note", "배경 페이지 (모달 뒤)");
      var bgBtn1 = el("button", "lab1012-trap-ctrl", "배경 메뉴");
      var bgBtn2 = el("button", "lab1012-trap-ctrl", "배경 링크");
      bgBtn1.type = "button";
      bgBtn2.type = "button";
      bgRow.appendChild(bgLabel);
      bgRow.appendChild(bgBtn1);
      bgRow.appendChild(bgBtn2);

      var modal = el("div", "lab1012-trap-modal");
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-label", "포커스 트랩 테스트 모달");
      var mHead = el("div", "lab1012-between");
      mHead.appendChild(el("strong", "", "프로필 수정 모달"));
      var statePill = el("span", "lab1012-pill is-good");
      mHead.appendChild(statePill);

      var mRow = el("div", "lab1012-row");
      var m1 = el("button", "lab1012-trap-ctrl", "1. 이름 입력");
      var m2 = el("button", "lab1012-trap-ctrl", "2. 저장");
      var m3 = el("button", "lab1012-trap-ctrl", "3. 닫기");
      m1.type = "button"; m2.type = "button"; m3.type = "button";
      mRow.appendChild(m1);
      mRow.appendChild(m2);
      mRow.appendChild(m3);
      modal.appendChild(mHead);
      modal.appendChild(mRow);

      scene.appendChild(bgRow);
      scene.appendChild(modal);
      lab.stage.appendChild(scene);

      var modalCtrls = [m1, m2, m3];
      var allCtrls = [m1, m2, m3, bgBtn1, bgBtn2];

      function stepTab(dir) {
        var list = trapOn ? modalCtrls : allCtrls;
        idx = (idx + dir + list.length) % list.length;
        render();
      }

      var onKey = function (e) {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          bOn.focus();
          return;
        }
        if (e.key === "Tab" && trapOn) {
          e.preventDefault();
          stepTab(e.shiftKey ? -1 : 1);
          var list = modalCtrls;
          list[idx % list.length].focus();
        }
      };
      modal.addEventListener("keydown", onKey);
      lab.addCleanup(function () { modal.removeEventListener("keydown", onKey); });

      var btnRow = el("div", "live-pg-controls");
      var bOn = mkBtn("Trap ON (안전)", function () { trapOn = true; idx = idx % 3; render(); });
      var bOff = mkBtn("Trap OFF (이탈)", function () { trapOn = false; render(); });
      var bTab = mkBtn("Tab 이동 시뮬레이션 →", function () { stepTab(1); });
      btnRow.appendChild(bOn);
      btnRow.appendChild(bOff);
      btnRow.appendChild(bTab);
      lab.controls.appendChild(btnRow);

      function render() {
        bOn.setAttribute("aria-pressed", trapOn ? "true" : "false");
        bOff.setAttribute("aria-pressed", !trapOn ? "true" : "false");
        var list = trapOn ? modalCtrls : allCtrls;
        var active = list[idx % list.length];
        var escaped = active === bgBtn1 || active === bgBtn2;
        for (var i = 0; i < allCtrls.length; i += 1) {
          allCtrls[i].classList.remove("is-focused", "is-escaped");
        }
        active.classList.add(escaped ? "is-escaped" : "is-focused");
        statePill.textContent = escaped ? "경고: 배경으로 포커스 이탈!" : "모달 내부 순환 (" + ((idx % list.length) + 1) + "/" + list.length + ")";
        statePill.className = "lab1012-pill " + (escaped ? "is-bad" : "is-good");
        lab.setSpec('role="dialog" aria-modal="true" /* focusTrap: ' + (trapOn ? "ON (3 controls loop)" : "OFF (leaks to background)") + " */");
      }

      render();
      return lab.cleanup;
    }
  });

  /* Lab 8 (Upgraded): ch10-11-rtl-right-to-left */
  V.registerLiveDemo("ch10-11-rtl-right-to-left", {
    title: "LTR / RTL 레이아웃 미러링 · 아이콘 규칙 & 논리 속성",
    badge: "I18N LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var dir = "ltr";

      var appBox = el("div", "lab1012-rtl-app");
      var nav = el("div", "lab1012-rtl-nav");
      var backIcon = el("span", "lab1012-rtl-icon lab1012-rtl-icon--mirror", "←");
      backIcon.setAttribute("title", "뒤로가기 (RTL에서 반전)");
      var title = el("strong", "lab1012-rtl-title", "");
      var badge = el("span", "lab1012-rtl-badge");
      nav.appendChild(backIcon);
      nav.appendChild(title);
      nav.appendChild(badge);

      var body = el("div", "lab1012-rtl-body");
      var item = el("div", "lab1012-rtl-item");
      var propBar = el("div", "lab1012-rtl-props");
      var propPad = el("code", "lab1012-rtl-prop-pill", "padding-inline-start: 12px");
      var propMar = el("code", "lab1012-rtl-prop-pill", "margin-inline-start: auto");
      propBar.appendChild(propPad);
      propBar.appendChild(propMar);

      var iconRow = el("div", "lab1012-rtl-icon-grid");
      var mirrorCard = el("div", "lab1012-rtl-rule-card");
      mirrorCard.innerHTML =
        '<div class="lab1012-rtl-rule-head"><span>방향성 아이콘</span><span class="lab1012-rtl-tag lab1012-rtl-tag--mirror">RTL 반전</span></div>' +
        '<div class="lab1012-rtl-rule-icons">' +
        '<span class="lab1012-rtl-glyph lab1012-rtl-icon--mirror" aria-label="뒤로가기 화살표">←</span>' +
        '<span class="lab1012-rtl-glyph lab1012-rtl-icon--mirror" aria-label="다음 화살표">➔</span>' +
        "</div>";

      var keepCard = el("div", "lab1012-rtl-rule-card");
      keepCard.innerHTML =
        '<div class="lab1012-rtl-rule-head"><span>보편·미디어 아이콘</span><span class="lab1012-rtl-tag lab1012-rtl-tag--keep">원형 유지</span></div>' +
        '<div class="lab1012-rtl-rule-icons">' +
        '<span class="lab1012-rtl-glyph" aria-label="완료 체크">✓</span>' +
        '<span class="lab1012-rtl-glyph" aria-label="미디어 재생">▶</span>' +
        "</div>";
      iconRow.appendChild(mirrorCard);
      iconRow.appendChild(keepCard);

      var bar = el("div", "lab1012-rtl-bar");
      bar.appendChild(el("div", "lab1012-rtl-fill"));

      body.appendChild(item);
      body.appendChild(propBar);
      body.appendChild(iconRow);
      body.appendChild(bar);
      appBox.appendChild(nav);
      appBox.appendChild(body);
      lab.stage.appendChild(appBox);

      var btnRow = el("div", "live-pg-controls");
      var bLtr = mkBtn('dir="ltr" (한국어/EN)', function () { dir = "ltr"; render(); });
      var bRtl = mkBtn('dir="rtl" (아랍어/AR)', function () { dir = "rtl"; render(); });
      btnRow.appendChild(bLtr);
      btnRow.appendChild(bRtl);
      lab.controls.appendChild(btnRow);

      function render() {
        appBox.setAttribute("dir", dir);
        bLtr.setAttribute("aria-pressed", dir === "ltr" ? "true" : "false");
        bRtl.setAttribute("aria-pressed", dir === "rtl" ? "true" : "false");
        if (dir === "ltr") {
          title.textContent = "대시보드 홈";
          badge.textContent = "NEW · inline-end";
          item.textContent = "padding-inline-start가 좌측에, margin-inline-start 배지가 우측 끝에 정렬됩니다.";
          propPad.textContent = "padding-inline-start: 12px (Left)";
          propMar.textContent = "margin-inline-start: auto (Right)";
        } else {
          title.textContent = "لوحة التحكم";
          badge.textContent = "جديد · inline-end";
          item.textContent = "يتم عكس الحاشية والهامش المنطقي وأيقونة الرجوع تلقائيًا، مع ثبات علامة الصح والتشغيل.";
          propPad.textContent = "padding-inline-start: 12px (Right)";
          propMar.textContent = "margin-inline-start: auto (Left)";
        }
        lab.setSpec(
          'dir="' +
            dir +
            '"; padding-inline-start: 12px; margin-inline-start: auto; border-inline-start: 3px solid var(--cat-accent); mirror: [←] | keep: [✓, ▶]'
        );
      }

      render();
      return lab.cleanup;
    }
  });

  /* Lab 9 (New): ch10-12-text-expansion */
  V.registerLiveDemo("ch10-12-text-expansion", {
    title: "다국어 Text Expansion (100% → 200%) 깨짐 비교",
    badge: "DO / DON'T",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "DO / DON'T" });
      var langs = [
        { code: "EN", pct: 100, text: "Save" },
        { code: "KO", pct: 115, text: "변경 저장" },
        { code: "DE", pct: 175, text: "Änderungen speichern" },
        { code: "RU", pct: 200, text: "Сохранить изменения" }
      ];
      var active = 2;

      var expWrap = el("div", "lab1012-exp-wrap");
      lab.stage.appendChild(expWrap);
      var dd = L.createDoDont(expWrap, {
        badTitle: "Don't (width: 92px 고정)",
        goodTitle: "Do (min-width + 유연 확장)"
      });
      var badBtn = el("button", "lab1012-exp-fixed");
      badBtn.type = "button";
      var badNote = el("p", "lab1012-note");
      dd.badEl.appendChild(badBtn);
      dd.badEl.appendChild(badNote);

      var goodBtn = el("button", "lab1012-exp-flex");
      goodBtn.type = "button";
      var goodNote = el("p", "lab1012-note");
      dd.goodEl.appendChild(goodBtn);
      dd.goodEl.appendChild(goodNote);

      var btnRow = el("div", "live-pg-controls");
      var btns = [];
      for (var i = 0; i < langs.length; i += 1) {
        (function (idx) {
          var b = mkBtn(langs[idx].code + " (" + langs[idx].pct + "%)", function () {
            active = idx;
            render();
          });
          btns.push(b);
          btnRow.appendChild(b);
        })(i);
      }
      lab.controls.appendChild(btnRow);

      function render() {
        var lang = langs[active];
        for (var j = 0; j < btns.length; j += 1) {
          btns[j].setAttribute("aria-pressed", j === active ? "true" : "false");
        }
        badBtn.textContent = lang.text;
        goodBtn.textContent = lang.text;
        badNote.textContent = lang.pct > 130 ? "텍스트가 잘려 의미 전달 실패!" : "짧은 언어에서는 문제가 드러나지 않습니다.";
        goodNote.textContent = "컨테이너가 내용에 맞춰 확장되어 " + lang.pct + "% 번역도 안전합니다.";
        lab.setSpec("min-width: 92px; width: auto; padding-inline: 12px; /* " + lang.code + " " + lang.pct + "% */");
      }

      render();
      return lab.cleanup;
    }
  });

  /* Lab 10 (New): ch11-03-hick-s-law */
  V.registerLiveDemo("ch11-03-hick-s-law", {
    title: "힉의 법칙 선택지 3개 vs 16개 반응속도 측정",
    badge: "REACTION TEST",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var count = 3;
      var targetLabel = "결제 설정";
      var startAt = 0;
      var lastMs = { 3: null, 16: null };
      var pool = [
        "결제 설정", "계정 보안", "알림 관리", "언어 설정",
        "팀원 초대", "청구 내역", "API 키", "웹훅 로그",
        "테마 변경", "단축키", "데이터 내보내기", "연동 앱",
        "접근 권한", "감사 기록", "구독 플랜", "도움말"
      ];

      var top = el("div", "lab1012-between");
      var promptEl = el("strong", "", '목표: "' + targetLabel + '" 클릭');
      promptEl.style.fontSize = "12px";
      var resPill = el("span", "lab1012-pill", "항목을 클릭해 측정");
      top.appendChild(promptEl);
      top.appendChild(resPill);
      lab.stage.appendChild(top);

      var grid = el("div", "lab1012-hick-grid is-3");
      lab.stage.appendChild(grid);

      var btnRow = el("div", "live-pg-controls");
      var b3 = mkBtn("3개 선택지", function () { count = 3; buildRound(); });
      var b16 = mkBtn("16개 선택지", function () { count = 16; buildRound(); });
      var bAgain = mkBtn("새 라운드 섞기", function () { buildRound(); });
      btnRow.appendChild(b3);
      btnRow.appendChild(b16);
      btnRow.appendChild(bAgain);
      lab.controls.appendChild(btnRow);

      function buildRound() {
        b3.setAttribute("aria-pressed", count === 3 ? "true" : "false");
        b16.setAttribute("aria-pressed", count === 16 ? "true" : "false");
        var items = pool.slice(0, count);
        for (var i = items.length - 1; i > 0; i -= 1) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = items[i]; items[i] = items[j]; items[j] = tmp;
        }
        targetLabel = items[Math.floor(Math.random() * items.length)];
        promptEl.textContent = '목표: "' + targetLabel + '" 찾기 (' + count + "개 중)";
        grid.className = "lab1012-hick-grid " + (count === 3 ? "is-3" : "is-16");
        grid.innerHTML = "";
        startAt = performance.now();

        for (var k = 0; k < items.length; k += 1) {
          (function (lbl) {
            var itemBtn = el("button", "lab1012-hick-item", lbl);
            itemBtn.type = "button";
            itemBtn.addEventListener("click", function () {
              if (lbl === targetLabel) {
                var elapsed = Math.max(80, Math.round(performance.now() - startAt));
                lastMs[count] = elapsed;
                itemBtn.classList.add("is-hit");
                updateSpec(elapsed);
              }
            });
            grid.appendChild(itemBtn);
          })(items[k]);
        }
        updateSpec(lastMs[count]);
      }

      function updateSpec(ms) {
        var bits = (Math.log(count + 1) / Math.LN2).toFixed(2);
        var cmp = (lastMs[3] ? "3개=" + lastMs[3] + "ms" : "3개=미측정") + " · " + (lastMs[16] ? "16개=" + lastMs[16] + "ms" : "16개=미측정");
        resPill.textContent = ms ? ms + "ms (" + cmp + ")" : cmp;
        resPill.className = "lab1012-pill " + (count === 3 ? "is-good" : "is-warn");
        lab.setSpec("/* Hick's Law */ choices: " + count + "; /* log2(n+1)=" + bits + " bits · " + cmp + " */");
      }

      buildRound();
      return lab.cleanup;
    }
  });

  /* Lab 11 (New): ch11-06-doherty-threshold */
  V.registerLiveDemo("ch11-06-doherty-threshold", {
    title: "도허티 임계값(400ms) 응답 지연 체감기",
    badge: "LATENCY LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var latency = 100;
      var busy = false;

      var top = el("div", "lab1012-between");
      var actionBtn = mkBtn("작업 실행 (클릭해서 지연 체감)", function () { runAction(); });
      actionBtn.classList.add("is-active");
      var statusPill = el("span", "lab1012-pill is-good", "대기 중 (100ms)");
      top.appendChild(actionBtn);
      top.appendChild(statusPill);

      var track = el("div", "lab1012-bar-track");
      track.style.marginTop = "10px";
      var fill = el("div", "lab1012-bar-fill is-good");
      var mark = el("div", "lab1012-bar-mark");
      mark.style.left = "33.3%"; /* 400ms / 1200ms */
      mark.title = "400ms Doherty Threshold";
      track.appendChild(fill);
      track.appendChild(mark);

      var caption = el("p", "lab1012-note");
      caption.style.marginTop = "6px";

      lab.stage.appendChild(top);
      lab.stage.appendChild(track);
      lab.stage.appendChild(caption);

      var btnRow = el("div", "live-pg-controls");
      var presets = [
        { ms: 100, label: "100ms (즉각)", note: "시스템이 즉각 반응하는 것처럼 느껴져 몰입(Flow)이 유지됩니다." },
        { ms: 400, label: "400ms (임계값)", note: "도허티 임계값 경계입니다. 이 이상 느려지면 지연을 의식하기 시작합니다." },
        { ms: 1200, label: "1200ms (지연 체감)", note: "주의 흐름이 끊기며 스피너·스켈레톤 같은 진행 피드백이 필수입니다." }
      ];
      var pBtns = [];

      function selectLatency(ms) {
        latency = ms;
        for (var i = 0; i < presets.length; i += 1) {
          pBtns[i].setAttribute("aria-pressed", presets[i].ms === ms ? "true" : "false");
          if (presets[i].ms === ms) caption.textContent = presets[i].note;
        }
        var cls = ms <= 200 ? "is-good" : ms <= 400 ? "is-warn" : "is-bad";
        statusPill.className = "lab1012-pill " + cls;
        statusPill.textContent = "설정: " + ms + "ms";
        fill.className = "lab1012-bar-fill " + cls;
        fill.style.width = Math.min(100, Math.round((ms / 1200) * 100)) + "%";
        lab.setSpec("/* Doherty Threshold */ response-time: " + ms + "ms; /* " + (ms <= 400 ? "Flow <= 400ms" : "Needs loading feedback > 400ms") + " */");
      }

      function runAction() {
        if (busy) return;
        busy = true;
        actionBtn.disabled = true;
        statusPill.textContent = "처리 중... 0ms";
        fill.style.width = "0%";
        var t0 = performance.now();

        function tick(now) {
          var elapsed = now - t0;
          var pct = Math.min(100, (elapsed / 1200) * 100);
          fill.style.width = pct.toFixed(1) + "%";
          if (elapsed < latency) {
            statusPill.textContent = "응답 대기 " + Math.round(elapsed) + "ms";
            lab.trackRaf(window.requestAnimationFrame(tick));
          } else {
            busy = false;
            actionBtn.disabled = false;
            statusPill.textContent = "완료! " + latency + "ms 응답";
          }
        }
        lab.trackRaf(window.requestAnimationFrame(tick));
      }

      for (var i = 0; i < presets.length; i += 1) {
        (function (p) {
          var b = mkBtn(p.label, function () { selectLatency(p.ms); });
          pBtns.push(b);
          btnRow.appendChild(b);
        })(presets[i]);
      }
      lab.controls.appendChild(btnRow);
      selectLatency(100);
      return lab.cleanup;
    }
  });

  /* Lab 12 (New): ch11-07-progressive-disclosure */
  V.registerLiveDemo("ch11-07-progressive-disclosure", {
    title: "점진적 공개 (핵심 3필드 vs 12필드 일괄 노출)",
    badge: "COGNITIVE LAB",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var mode = "progressive"; /* flat | progressive */
      var expanded = false;
      var coreFields = [
        { id: "email", label: "이메일*", type: "email", placeholder: "designer@team.io" },
        { id: "pw", label: "비밀번호*", type: "password", placeholder: "8자 이상 입력" },
        { id: "name", label: "이름*", type: "text", placeholder: "홍길동" }
      ];
      var advFields = [
        { id: "org", label: "회사/조직명", type: "text", placeholder: "선택 입력" },
        { id: "role", label: "직무", type: "text", placeholder: "Product Designer" },
        { id: "domain", label: "커스텀 도메인", type: "text", placeholder: "app.example.com" },
        { id: "webhook", label: "웹훅 URL", type: "url", placeholder: "https://..." },
        { id: "region", label: "기본 리전", type: "text", placeholder: "ap-northeast-2" },
        { id: "ttl", label: "캐시 TTL(초)", type: "number", placeholder: "3600" },
        { id: "channel", label: "알림 채널", type: "text", placeholder: "#design-ops" },
        { id: "tz", label: "타임존", type: "text", placeholder: "Asia/Seoul" },
        { id: "invite", label: "초대 코드", type: "text", placeholder: "선택 입력" }
      ];

      var top = el("div", "lab1012-between");
      var pill = el("span", "lab1012-pill is-good");
      top.appendChild(el("strong", "", "회원가입 · 워크스페이스 폼"));
      top.appendChild(pill);

      var formEl = el("form", "lab1012-pd-form");
      formEl.addEventListener("submit", function (e) { e.preventDefault(); });

      var coreGrid = el("div", "lab1012-pd-core");
      for (var i = 0; i < coreFields.length; i += 1) {
        var cf = coreFields[i];
        var lbl = el("label", "lab1012-pd-label");
        lbl.appendChild(el("span", "lab1012-pd-cap is-core", cf.label));
        var inp = document.createElement("input");
        inp.className = "lab1012-pd-input";
        inp.type = cf.type;
        inp.placeholder = cf.placeholder;
        inp.setAttribute("aria-label", cf.label);
        lbl.appendChild(inp);
        coreGrid.appendChild(lbl);
      }

      var advToggle = mkBtn("고급 설정 (9개) 펼치기 ▾", function () {
        expanded = !expanded;
        render();
      });
      advToggle.className = "live-pg-btn lab1012-pd-toggle";

      var advGrid = el("div", "lab1012-pd-adv");
      for (var j = 0; j < advFields.length; j += 1) {
        var af = advFields[j];
        var albl = el("label", "lab1012-pd-label");
        albl.appendChild(el("span", "lab1012-pd-cap", af.label));
        var ainp = document.createElement("input");
        ainp.className = "lab1012-pd-input";
        ainp.type = af.type;
        ainp.placeholder = af.placeholder;
        ainp.setAttribute("aria-label", af.label);
        albl.appendChild(ainp);
        advGrid.appendChild(albl);
      }

      formEl.appendChild(coreGrid);
      formEl.appendChild(advToggle);
      formEl.appendChild(advGrid);
      lab.stage.appendChild(top);
      lab.stage.appendChild(formEl);

      var btnRow = el("div", "live-pg-controls");
      var bProg = mkBtn("점진적 공개 (3 + 펼치기)", function () { mode = "progressive"; expanded = false; render(); });
      var bFlat = mkBtn("일괄 노출 (12개 전부)", function () { mode = "flat"; render(); });
      btnRow.appendChild(bProg);
      btnRow.appendChild(bFlat);
      lab.controls.appendChild(btnRow);

      function render() {
        bProg.setAttribute("aria-pressed", mode === "progressive" ? "true" : "false");
        bFlat.setAttribute("aria-pressed", mode === "flat" ? "true" : "false");
        var showAdv = mode === "flat" || expanded;
        advGrid.hidden = !showAdv;
        advToggle.hidden = mode === "flat";
        advToggle.setAttribute("aria-expanded", showAdv ? "true" : "false");
        advToggle.textContent = expanded ? "고급 설정 (9개) 접기 ▴" : "고급 설정 (9개) 펼치기 ▾";
        var visible = showAdv ? 12 : 3;
        pill.textContent = "표시 필드: " + visible + " / 12";
        pill.className = "lab1012-pill " + (visible === 3 ? "is-good" : "is-warn");
        lab.setSpec("/* Progressive Disclosure */ initial-inputs: " + visible + "/12; /* " + (visible === 3 ? "-75% initial cognitive load" : "all 12 inputs exposed") + " */");
      }

      render();
      return lab.cleanup;
    }
  });

  /* Lab 13 (New): ch11-13-von-restorff-effect */
  V.registerLiveDemo("ch11-13-von-restorff-effect", {
    title: "폰 레스토프 고립 효과 (요금제 추천 강조 비교)",
    badge: "VISUAL SALIENCE",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var isolated = true;
      var plans = [
        { name: "Starter", price: "₩0", unit: "/월", feats: ["프로젝트 3개", "기본 리포트"], cta: "무료 시작" },
        { name: "Pro", price: "₩19,000", unit: "/월", feats: ["무제한 프로젝트", "우선 지원 · SSO"], cta: "추천 선택", recommended: true },
        { name: "Team", price: "₩49,000", unit: "/월", feats: ["팀원 20명 포함", "감사 로그 · SLA"], cta: "팀 문의" }
      ];

      var grid = el("div", "lab1012-plan-grid");
      var cards = [];
      var ribbonEl = null;

      for (var i = 0; i < plans.length; i += 1) {
        var pl = plans[i];
        var c = el("div", "lab1012-plan");
        if (pl.recommended) {
          ribbonEl = el("span", "lab1012-plan-ribbon", "추천");
          c.appendChild(ribbonEl);
        }
        var n = el("strong", "lab1012-plan-name", pl.name);
        var priceWrap = el("div", "lab1012-plan-price tabular-nums");
        priceWrap.innerHTML = "<span>" + pl.price + "</span><small>" + pl.unit + "</small>";
        var featList = el("ul", "lab1012-plan-feats");
        for (var f = 0; f < pl.feats.length; f += 1) {
          featList.appendChild(el("li", "", pl.feats[f]));
        }
        var b = el("button", "lab1012-plan-cta", pl.cta);
        b.type = "button";
        c.appendChild(n);
        c.appendChild(priceWrap);
        c.appendChild(featList);
        c.appendChild(b);
        cards.push(c);
        grid.appendChild(c);
      }
      lab.stage.appendChild(grid);

      var btnRow = el("div", "live-pg-controls");
      var bIso = mkBtn("고립 강조 (Pro 1개)", function () { isolated = true; render(); });
      var bUni = mkBtn("균일 스타일 (강조 없음)", function () { isolated = false; render(); });
      btnRow.appendChild(bIso);
      btnRow.appendChild(bUni);
      lab.controls.appendChild(btnRow);

      function render() {
        bIso.setAttribute("aria-pressed", isolated ? "true" : "false");
        bUni.setAttribute("aria-pressed", !isolated ? "true" : "false");
        cards[1].classList.toggle("is-isolated", isolated);
        if (ribbonEl) ribbonEl.hidden = !isolated;
        lab.setSpec("/* Von Restorff */ highlighted-cards: " + (isolated ? "1/3" : "0/3") + "; " + (isolated ? "border: 2px solid var(--cat-accent); ribbon: '추천';" : "border: 1px solid var(--border-subtle);"));
      }

      render();
      return lab.cleanup;
    }
  });

  /* Lab 14 (New): ch11-15-dark-pattern */
  V.registerLiveDemo("ch11-15-dark-pattern", {
    title: "다크 패턴(Confirmshaming) vs 대칭적 윤리 설계",
    badge: "DO / DON'T",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "DO / DON'T" });
      var dd = L.createDoDont(lab.stage, {
        badTitle: "Don't (다크 패턴 · 비대칭)",
        goodTitle: "Do (윤리적 대칭 선택)"
      });

      var badModal = el("div", "lab1012-dp-modal lab1012-dp-modal--bad");
      var badChrome = el("div", "lab1012-dp-chrome");
      badChrome.appendChild(el("span", "lab1012-dp-title", "혜택을 정말 포기할까요?"));
      var badClose = el("button", "lab1012-dp-close is-faint", "×");
      badClose.type = "button";
      badClose.setAttribute("aria-label", "닫기");
      badChrome.appendChild(badClose);
      var badBody = el("div", "lab1012-dp-body");
      var badStatus = el("p", "lab1012-note", "해지 버튼을 숨기고 죄책감을 유도합니다.");
      var badKeep = el("button", "lab1012-dp-big", "프리미엄 혜택 계속 유지하기");
      badKeep.type = "button";
      var badShame = el("button", "lab1012-dp-shame", "아니요, 손해를 감수하고 구독을 포기할게요");
      badShame.type = "button";
      var badChk = el("label", "lab1012-note");
      badChk.innerHTML = '<input type="checkbox" checked /> 마케팅 수신 동의 (미리 체크됨)';
      badBody.appendChild(badKeep);
      badBody.appendChild(badShame);
      badBody.appendChild(badChk);
      badModal.appendChild(badChrome);
      badModal.appendChild(badBody);
      dd.badEl.appendChild(badModal);
      dd.badEl.appendChild(badStatus);

      var goodModal = el("div", "lab1012-dp-modal");
      var goodChrome = el("div", "lab1012-dp-chrome");
      goodChrome.appendChild(el("span", "lab1012-dp-title", "구독 변경 확인"));
      var goodClose = el("button", "lab1012-dp-close", "×");
      goodClose.type = "button";
      goodClose.setAttribute("aria-label", "닫기");
      goodChrome.appendChild(goodClose);
      var goodBody = el("div", "lab1012-dp-body");
      var goodStatus = el("p", "lab1012-note", "동등한 시각 무게와 중립 문구를 제공합니다.");
      var symRow = el("div", "lab1012-row");
      var gKeep = el("button", "lab1012-dp-sym", "구독 유지");
      var gCancel = el("button", "lab1012-dp-sym", "구독 해지");
      gKeep.type = "button"; gCancel.type = "button";
      symRow.appendChild(gKeep);
      symRow.appendChild(gCancel);
      var goodChk = el("label", "lab1012-note");
      goodChk.innerHTML = '<input type="checkbox" /> 이벤트 알림 받기 (선택·기본 해제)';
      goodBody.appendChild(symRow);
      goodBody.appendChild(goodChk);
      goodModal.appendChild(goodChrome);
      goodModal.appendChild(goodBody);
      dd.goodEl.appendChild(goodModal);
      dd.goodEl.appendChild(goodStatus);

      badKeep.addEventListener("click", function () {
        badStatus.textContent = "비대칭 강조 버튼으로 원치 않는 유지를 유도했습니다.";
        lab.setSpec("/* Dark Pattern Detected */ confirmshaming: true; prechecked-optin: true;");
      });
      badShame.addEventListener("click", function () {
        badStatus.textContent = "저대비 링크를 겨우 찾아 해지했습니다 (신뢰 하락).";
        lab.setSpec("/* Dark Pattern Detected */ hidden-cancel: true; trust-impact: negative;");
      });
      badClose.addEventListener("click", function () {
        badStatus.textContent = "흐릿한 닫기(×)를 간신히 눌러 이탈했습니다.";
        lab.setSpec("/* Dark Pattern Detected */ low-contrast-close: true;");
      });
      gKeep.addEventListener("click", function () {
        goodStatus.textContent = "명확한 대칭 선택으로 구독 유지를 결정했습니다.";
        lab.setSpec("/* Ethical UX */ symmetric-actions: true; prechecked-optin: false; confirmshaming: none;");
      });
      gCancel.addEventListener("click", function () {
        goodStatus.textContent = "방해 없이 투명하게 구독을 해지했습니다.";
        lab.setSpec("/* Ethical UX */ symmetric-actions: true; easy-cancel: true; prechecked-optin: false;");
      });
      goodClose.addEventListener("click", function () {
        goodStatus.textContent = "명확한 닫기(×)로 변경 없이 창을 닫았습니다.";
        lab.setSpec("/* Ethical UX */ clear-dismiss: true; symmetric-actions: true;");
      });

      lab.setSpec("/* Ethical UX */ symmetric-actions: true; prechecked-optin: false; confirmshaming: none;");
      return lab.cleanup;
    }
  });

  /* Lab 15 (New, timed: true): ch12-01-lcp-largest-contentful-paint */
  V.registerLiveDemo("ch12-01-lcp-largest-contentful-paint", {
    title: "LCP 렌더 타임라인 리플레이 (1.8s Good vs 4.2s Poor)",
    badge: "PERF TIMELINE",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "TIMELINE", timed: true });
      var targetMs = 1800; /* 1800ms Good | 4200ms Poor */
      var maxMs = 4500;
      var raf = 0;

      var top = el("div", "lab1012-between");
      var clockEl = el("span", "lab1012-pill tabular-nums", "0.00s");
      var verdictEl = el("span", "lab1012-pill is-good", "Good ≤ 2.5s");
      top.appendChild(clockEl);
      top.appendChild(verdictEl);

      var frame = el("div", "lab1012-lcp-frame");
      frame.style.marginTop = "8px";
      var fcpLine = el("div", "lab1012-note", "FCP 대기 중...");
      var hero = el("div", "lab1012-lcp-hero", "Hero Image 로딩 중...");
      frame.appendChild(fcpLine);
      frame.appendChild(hero);

      var track = el("div", "lab1012-bar-track");
      track.style.marginTop = "8px";
      var fill = el("div", "lab1012-bar-fill is-good");
      var mark = el("div", "lab1012-bar-mark");
      mark.style.left = "55.5%"; /* 2.5s / 4.5s */
      mark.title = "2.5s LCP Good Threshold";
      track.appendChild(fill);
      track.appendChild(mark);

      lab.stage.appendChild(top);
      lab.stage.appendChild(frame);
      lab.stage.appendChild(track);

      var btnRow = el("div", "live-pg-controls");
      var bGood = mkBtn("Good (1.8s · preload)", function () { targetMs = 1800; play(true); });
      var bPoor = mkBtn("Poor (4.2s · 지연 로드)", function () { targetMs = 4200; play(true); });
      btnRow.appendChild(bGood);
      btnRow.appendChild(bPoor);
      lab.controls.appendChild(btnRow);

      function applyTime(simMs) {
        var fcpMs = targetMs === 1800 ? 500 : 1100;
        clockEl.textContent = (simMs / 1000).toFixed(2) + "s";
        fill.style.width = Math.min(100, (simMs / maxMs) * 100).toFixed(1) + "%";
        fcpLine.textContent = simMs >= fcpMs ? "✓ FCP 완료 (" + (fcpMs / 1000).toFixed(1) + "s): 헤더·텍스트 렌더" : "FCP 대기 중...";
        var painted = simMs >= targetMs;
        hero.classList.toggle("is-painted", painted);
        hero.textContent = painted ? "✓ HERO LCP 완료 (" + (targetMs / 1000).toFixed(1) + "s)" : "Hero Image 로딩 중...";
      }

      function play(explicit) {
        if (raf) window.cancelAnimationFrame(raf);
        bGood.setAttribute("aria-pressed", targetMs === 1800 ? "true" : "false");
        bPoor.setAttribute("aria-pressed", targetMs === 4200 ? "true" : "false");
        var isGood = targetMs <= 2500;
        verdictEl.textContent = isGood ? "LCP " + (targetMs / 1000).toFixed(1) + "s · Good" : "LCP " + (targetMs / 1000).toFixed(1) + "s · Poor";
        verdictEl.className = "lab1012-pill " + (isGood ? "is-good" : "is-bad");
        fill.className = "lab1012-bar-fill " + (isGood ? "is-good" : "is-bad");
        lab.setSpec(isGood ? '/* LCP: 1.8s Good */ <img fetchpriority="high" decoding="async" />' : '/* LCP: 4.2s Poor (>2.5s) */ loading="lazy" on hero image (avoid)');

        if (!explicit && lab.isReducedMotion()) {
          applyTime(targetMs);
          return;
        }
        var t0 = performance.now();
        var visualScale = 0.55; /* Compress 4.2s into ~2.3s at 1x */
        function tick(now) {
          var simMs = (now - t0) * (lab.getSpeed() / visualScale);
          if (simMs >= targetMs) {
            applyTime(targetMs);
            raf = 0;
            return;
          }
          applyTime(simMs);
          raf = lab.trackRaf(window.requestAnimationFrame(tick));
        }
        raf = lab.trackRaf(window.requestAnimationFrame(tick));
      }

      lab.onReplay(function () { play(true); });
      play(false);
      return lab.cleanup;
    }
  });

  /* Lab 16 (New): ch12-02-inp-interaction-to-next-paint */
  V.registerLiveDemo("ch12-02-inp-interaction-to-next-paint", {
    title: "INP 메인 스레드 블로킹 지연 체감 (40ms vs 380ms)",
    badge: "RESPONSIVENESS",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "LAB" });
      var delayMs = 40;
      var count = 0;
      var pending = false;

      var top = el("div", "lab1012-between");
      var tapBtn = mkBtn("+1 카운트 클릭", function () { handleClick(); });
      tapBtn.classList.add("is-active");
      var countPill = el("span", "lab1012-pill tabular-nums", "Count: 0");
      var inpPill = el("span", "lab1012-pill is-good", "INP 40ms · Good");
      top.appendChild(tapBtn);
      top.appendChild(countPill);
      top.appendChild(inpPill);

      var track = el("div", "lab1012-bar-track");
      track.style.marginTop = "10px";
      var fill = el("div", "lab1012-bar-fill is-good");
      var mark = el("div", "lab1012-bar-mark");
      mark.style.left = "40%"; /* 200ms / 500ms */
      mark.title = "200ms INP Good Threshold";
      track.appendChild(fill);
      track.appendChild(mark);

      var note = el("p", "lab1012-note");
      note.style.marginTop = "6px";
      lab.stage.appendChild(top);
      lab.stage.appendChild(track);
      lab.stage.appendChild(note);

      var btnRow = el("div", "live-pg-controls");
      var bFast = mkBtn("Fast Handler (40ms)", function () { setMode(40); });
      var bSlow = mkBtn("Main-Thread Block (380ms)", function () { setMode(380); });
      btnRow.appendChild(bFast);
      btnRow.appendChild(bSlow);
      lab.controls.appendChild(btnRow);

      function setMode(ms) {
        delayMs = ms;
        bFast.setAttribute("aria-pressed", ms === 40 ? "true" : "false");
        bSlow.setAttribute("aria-pressed", ms === 380 ? "true" : "false");
        var good = ms <= 200;
        inpPill.className = "lab1012-pill " + (good ? "is-good" : "is-bad");
        inpPill.textContent = "INP " + ms + "ms · " + (good ? "Good ≤200ms" : "Poor >200ms");
        fill.className = "lab1012-bar-fill " + (good ? "is-good" : "is-bad");
        fill.style.width = Math.min(100, Math.round((ms / 500) * 100)) + "%";
        note.textContent = good
          ? "이벤트 핸들러가 가볍게 완료되어 클릭 직후 다음 프레임에 즉시 반영됩니다."
          : "무거운 동기 연산이 메인 스레드를 380ms 점유해 클릭 후 화면이 얼어붙은 듯 반응합니다.";
        lab.setSpec("/* INP: " + ms + "ms (" + (good ? "Good <= 200ms" : "Poor > 200ms") + ") */ " + (good ? "scheduler.yield();" : "heavySyncLoop(); /* avoid */"));
      }

      function handleClick() {
        if (pending) return;
        pending = true;
        if (delayMs > 200) {
          note.textContent = "⏳ 메인 스레드 블로킹 중 (380ms 페인트 지연)...";
        }
        lab.trackTimer(window.setTimeout(function () {
          pending = false;
          count += 1;
          countPill.textContent = "Count: " + count;
          setMode(delayMs);
        }, delayMs));
      }

      setMode(40);
      return lab.cleanup;
    }
  });

  /* Lab 17 (New, timed: true): ch12-06-fouc-fout */
  V.registerLiveDemo("ch12-06-fouc-fout", {
    title: "FOUC · FOUT(swap) · FOIT(block) 깜빡임 리플레이",
    badge: "FONT TIMELINE",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "TIMELINE", timed: true });
      var mode = "fout"; /* fouc | fout | foit */
      var timer = null;

      var top = el("div", "lab1012-between");
      var phasePill = el("span", "lab1012-pill", "로딩 중");
      top.appendChild(el("strong", "", "렌더 전환 프리뷰"));
      top.appendChild(phasePill);

      var box = el("div", "lab1012-fout-box");
      box.style.marginTop = "8px";
      var h = el("strong", "lab1012-fout-text", "UX/UI 디자인 시스템 가이드");
      var p = el("span", "lab1012-fout-text lab1012-note", "웹폰트와 스타일시트 로딩 전략에 따라 초기 텍스트 노출 방식이 달라집니다.");
      box.appendChild(h);
      box.appendChild(p);
      lab.stage.appendChild(top);
      lab.stage.appendChild(box);

      var btnRow = el("div", "live-pg-controls");
      var bFouc = mkBtn("FOUC (스타일 없음)", function () { mode = "fouc"; replay(true); });
      var bFout = mkBtn("FOUT (swap)", function () { mode = "fout"; replay(true); });
      var bFoit = mkBtn("FOIT (block)", function () { mode = "foit"; replay(true); });
      btnRow.appendChild(bFouc);
      btnRow.appendChild(bFout);
      btnRow.appendChild(bFoit);
      lab.controls.appendChild(btnRow);

      function setStage(phase) {
        bFouc.setAttribute("aria-pressed", mode === "fouc" ? "true" : "false");
        bFout.setAttribute("aria-pressed", mode === "fout" ? "true" : "false");
        bFoit.setAttribute("aria-pressed", mode === "foit" ? "true" : "false");
        box.className = "lab1012-fout-box";
        if (phase === "loading") {
          if (mode === "fouc") {
            box.classList.add("is-fouc");
            phasePill.textContent = "0ms: CSS 미적용 (FOUC 깜빡임)";
            phasePill.className = "lab1012-pill is-bad";
          } else if (mode === "fout") {
            box.classList.add("is-fout-fallback");
            phasePill.textContent = "0ms: 시스템 폰트 즉시 표시 (FOUT)";
            phasePill.className = "lab1012-pill is-warn";
          } else {
            box.classList.add("is-foit-hidden");
            phasePill.textContent = "0ms: 텍스트 숨김 공백 (FOIT)";
            phasePill.className = "lab1012-pill is-bad";
          }
        } else {
          phasePill.textContent = "완료: 웹폰트·스타일 적용됨";
          phasePill.className = "lab1012-pill is-good";
        }
        var specMap = {
          fouc: "/* Prevent FOUC */ <style>/* Critical CSS inline in <head> */</style>",
          fout: "@font-face { font-display: swap; size-adjust: 100%; } /* Readable during load */",
          foit: "@font-face { font-display: block; } /* Avoid: hides text up to 3s */"
        };
        lab.setSpec(specMap[mode]);
      }

      function replay(explicit) {
        if (timer) window.clearTimeout(timer);
        if (!explicit && lab.isReducedMotion()) {
          setStage("done");
          return;
        }
        setStage("loading");
        var wait = Math.round(700 / lab.getSpeed());
        timer = lab.trackTimer(window.setTimeout(function () {
          timer = null;
          setStage("done");
        }, wait));
      }

      lab.onReplay(function () { replay(true); });
      replay(false);
      return lab.cleanup;
    }
  });

  /* Lab 18 (New, timed: true): ch12-07-jank-frame-drop */
  V.registerLiveDemo("ch12-07-jank-frame-drop", {
    title: "60fps 부드러운 모션 vs 15fps Jank 프레임 드랍",
    badge: "FRAME BUDGET",
    mount: function (bodyEl, entry, app) {
      var lab = L.createLab(bodyEl, entry, app, { kind: "TIMELINE", timed: true });
      var raf = 0;

      var wrap = el("div", "lab1012-col");
      var h60 = el("div", "lab1012-between");
      h60.appendChild(el("span", "lab1012-note", "Smooth 60fps (transform GPU 합성)"));
      var p60 = el("span", "lab1012-pill is-good", "16.6ms / frame");
      h60.appendChild(p60);
      var t60 = el("div", "lab1012-jank-track");
      var b60 = el("div", "lab1012-jank-box");
      t60.appendChild(b60);

      var h15 = el("div", "lab1012-between");
      h15.appendChild(el("span", "lab1012-note", "Janky 15fps (프레임 드랍 발생)"));
      var p15 = el("span", "lab1012-pill is-bad", "66.7ms / frame");
      h15.appendChild(p15);
      var t15 = el("div", "lab1012-jank-track");
      var b15 = el("div", "lab1012-jank-box is-janky");
      t15.appendChild(b15);

      wrap.appendChild(h60);
      wrap.appendChild(t60);
      wrap.appendChild(h15);
      wrap.appendChild(t15);
      lab.stage.appendChild(wrap);

      function start(explicit) {
        if (raf) window.cancelAnimationFrame(raf);
        lab.setSpec("transform: translate3d(var(--x), 0, 0); /* 60fps = 16.6ms budget vs 15fps = 66.7ms jank */");
        if (!explicit && lab.isReducedMotion()) {
          b60.style.transform = "translateX(120px)";
          b15.style.transform = "translateX(90px)";
          return;
        }
        var t0 = performance.now();
        var lastJankStep = -1;
        function tick(now) {
          var maxDist = Math.max(80, t60.clientWidth - 36);
          var elapsedSec = ((now - t0) / 1000) * lab.getSpeed();
          var cycle = (elapsedSec % 2.4) / 2.4;
          var pos = cycle <= 0.5 ? cycle * 2 : (1 - cycle) * 2;
          b60.style.transform = "translateX(" + (pos * maxDist).toFixed(1) + "px)";

          var jankStep = Math.floor(elapsedSec * 7.5); /* stepped low-fps feel */
          if (jankStep !== lastJankStep) {
            lastJankStep = jankStep;
            var jCycle = ((jankStep / 7.5) % 2.4) / 2.4;
            var jPos = jCycle <= 0.5 ? jCycle * 2 : (1 - jCycle) * 2;
            b15.style.transform = "translateX(" + (jPos * maxDist).toFixed(1) + "px)";
          }
          raf = lab.trackRaf(window.requestAnimationFrame(tick));
        }
        raf = lab.trackRaf(window.requestAnimationFrame(tick));
      }

      lab.onReplay(function () { start(true); });
      lab.onSpeedChange(function () { start(true); });
      start(false);
      return lab.cleanup;
    }
  });
})();
