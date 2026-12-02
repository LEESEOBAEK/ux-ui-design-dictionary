/* 06b-lab-toolkit.js — Shared Zero-Dependency UXDictLab Engine (ADR-0001) */
(function () {
  "use strict";

  var REDUCE_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

  function isReducedMotion() {
    return (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia(REDUCE_MOTION_QUERY).matches
    );
  }

  function onReducedMotionChange(cb) {
    if (
      typeof cb !== "function" ||
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return function () {};
    }
    var mq = window.matchMedia(REDUCE_MOTION_QUERY);
    var handler = function (event) {
      cb(Boolean(event ? event.matches : mq.matches));
    };
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", handler);
      return function () {
        mq.removeEventListener("change", handler);
      };
    }
    if (typeof mq.addListener === "function") {
      mq.addListener(handler);
      return function () {
        mq.removeListener(handler);
      };
    }
    return function () {};
  }

  function copySpecText(text, callback) {
    if (
      window.UXDictApp &&
      typeof window.UXDictApp.copyToClipboard === "function"
    ) {
      window.UXDictApp.copyToClipboard(text, callback);
      return;
    }
    if (
      navigator &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          callback(true);
        })
        .catch(function () {
          callback(false);
        });
      return;
    }
    callback(false);
  }

  function createLab(container, entry, app, opts) {
    var options = opts || {};
    var kind = options.kind || "LAB";
    var timed = Boolean(options.timed);
    var currentSpec = typeof options.initialSpec === "string" ? options.initialSpec : "";
    var speed = 1;
    var reduced = isReducedMotion();

    var rafIds = [];
    var timerIds = [];
    var cleanups = [];
    var replayListeners = [];
    var speedListeners = [];
    var isCleaned = false;

    var root = document.createElement("div");
    root.className = "uxlab";
    root.setAttribute("data-lab-kind", kind);
    root.setAttribute("data-lab-speed", "1x");
    if (reduced) {
      root.setAttribute("data-lab-reduced-motion", "true");
    }

    /* Toolbar */
    var toolbar = document.createElement("div");
    toolbar.className = "uxlab-toolbar";

    var metaGroup = document.createElement("div");
    metaGroup.className = "uxlab-toolbar-meta";

    var kindBadge = document.createElement("span");
    kindBadge.className = "uxlab-kind-badge";
    kindBadge.textContent = kind;
    metaGroup.appendChild(kindBadge);

    var reducedBadge = null;

    function syncReducedMotion(isReduced) {
      reduced = Boolean(isReduced);
      if (reduced) {
        root.setAttribute("data-lab-reduced-motion", "true");
        if (!reducedBadge) {
          reducedBadge = document.createElement("span");
          reducedBadge.className = "uxlab-reduced-badge";
          reducedBadge.setAttribute(
            "title",
            "OS 모션 축소 설정 감지: 자동 재생이 차단되며 '다시 재생'으로 직접 확인할 수 있습니다."
          );
          reducedBadge.textContent = "모션 축소 감지";
          metaGroup.appendChild(reducedBadge);
        }
      } else {
        root.removeAttribute("data-lab-reduced-motion");
        if (reducedBadge && reducedBadge.parentNode) {
          reducedBadge.parentNode.removeChild(reducedBadge);
        }
        reducedBadge = null;
      }
    }

    syncReducedMotion(reduced);
    cleanups.push(onReducedMotionChange(syncReducedMotion));

    toolbar.appendChild(metaGroup);

    var speed1Btn = null;
    var speed025Btn = null;
    var replayBtn = null;

    if (timed) {
      var timeControls = document.createElement("div");
      timeControls.className = "uxlab-time-controls";

      var speedGroup = document.createElement("div");
      speedGroup.className = "uxlab-speed-group";
      speedGroup.setAttribute("role", "group");
      speedGroup.setAttribute("aria-label", "재생 속도 선택");

      speed1Btn = document.createElement("button");
      speed1Btn.type = "button";
      speed1Btn.className = "uxlab-speed-btn is-active";
      speed1Btn.setAttribute("data-lab-speed", "1x");
      speed1Btn.setAttribute("aria-pressed", "true");
      speed1Btn.textContent = "1x";

      speed025Btn = document.createElement("button");
      speed025Btn.type = "button";
      speed025Btn.className = "uxlab-speed-btn";
      speed025Btn.setAttribute("data-lab-speed", "0.25x");
      speed025Btn.setAttribute("aria-pressed", "false");
      speed025Btn.setAttribute("title", "0.25배 슬로모션으로 미세 움직임 관찰");
      speed025Btn.textContent = "0.25x";

      function setSpeed(nextSpeed) {
        var resolved = nextSpeed === 0.25 ? 0.25 : 1;
        speed = resolved;
        root.setAttribute("data-lab-speed", resolved === 0.25 ? "0.25x" : "1x");
        speed1Btn.classList.toggle("is-active", resolved === 1);
        speed1Btn.setAttribute("aria-pressed", resolved === 1 ? "true" : "false");
        speed025Btn.classList.toggle("is-active", resolved === 0.25);
        speed025Btn.setAttribute("aria-pressed", resolved === 0.25 ? "true" : "false");
        for (var i = 0; i < speedListeners.length; i += 1) {
          speedListeners[i](resolved);
        }
      }

      speed1Btn.addEventListener("click", function () {
        setSpeed(1);
      });
      speed025Btn.addEventListener("click", function () {
        setSpeed(0.25);
      });

      speedGroup.appendChild(speed1Btn);
      speedGroup.appendChild(speed025Btn);

      replayBtn = document.createElement("button");
      replayBtn.type = "button";
      replayBtn.className = "uxlab-replay-btn";
      replayBtn.setAttribute("data-lab-replay", "");
      replayBtn.textContent = "다시 재생";
      replayBtn.addEventListener("click", function () {
        for (var r = 0; r < replayListeners.length; r += 1) {
          replayListeners[r]({ explicit: true, speed: speed });
        }
      });

      timeControls.appendChild(speedGroup);
      timeControls.appendChild(replayBtn);
      toolbar.appendChild(timeControls);
    }

    /* Stage & Controls */
    var stage = document.createElement("div");
    stage.className = "uxlab-stage";

    var controls = document.createElement("div");
    controls.className = "uxlab-controls";

    /* Bottom Live Spec Strip */
    var specStrip = document.createElement("div");
    specStrip.className = "uxlab-spec-strip";
    specStrip.setAttribute("data-live-spec-strip", "");

    var specCode = document.createElement("code");
    specCode.className = "uxlab-spec-text tabular-nums";
    specCode.textContent = currentSpec || "파라미터를 조작하면 실무 스펙이 여기에 표시됩니다.";

    var specActions = document.createElement("div");
    specActions.className = "uxlab-spec-actions";

    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "uxlab-spec-btn";
    copyBtn.setAttribute("data-lab-copy", "");
    copyBtn.textContent = "복사";

    var promptBtn = document.createElement("button");
    promptBtn.type = "button";
    promptBtn.className = "uxlab-spec-btn uxlab-spec-btn--primary";
    promptBtn.setAttribute("data-lab-add-prompt", "");
    promptBtn.textContent = "프롬프트에 수치 담기";

    var copyResetTimer = null;

    copyBtn.addEventListener("click", function () {
      if (!currentSpec) return;
      copySpecText(currentSpec, function (ok) {
        if (ok) {
          if (copyResetTimer) {
            window.clearTimeout(copyResetTimer);
          }
          copyBtn.textContent = "✓ 복사됨";
          copyBtn.classList.add("is-copied");
          copyResetTimer = trackTimer(
            window.setTimeout(function () {
              copyBtn.textContent = "복사";
              copyBtn.classList.remove("is-copied");
              copyResetTimer = null;
            }, 1500)
          );
          var activeApp = app || window.UXDictApp;
          if (activeApp && typeof activeApp.showToast === "function") {
            activeApp.showToast("스펙 수치를 클립보드에 복사했습니다", "success");
          }
        }
      });
    });

    promptBtn.addEventListener("click", function () {
      if (!currentSpec) return;
      var activeApp = app || window.UXDictApp;
      var termId = entry && entry.id;
      if (activeApp && typeof activeApp.setPromptSpec === "function" && termId) {
        var saved = activeApp.setPromptSpec(termId, currentSpec);
        if (saved) {
          promptBtn.textContent = "담김 ✓";
          var tid = window.setTimeout(function () {
            promptBtn.textContent = "프롬프트에 수치 담기";
          }, 1500);
          timerIds.push(tid);
        }
      }
    });

    specActions.appendChild(copyBtn);
    specActions.appendChild(promptBtn);
    specStrip.appendChild(specCode);
    specStrip.appendChild(specActions);

    root.appendChild(toolbar);
    root.appendChild(stage);
    root.appendChild(controls);
    root.appendChild(specStrip);

    if (container) {
      container.appendChild(root);
    }

    function trackRaf(id) {
      if (id) rafIds.push(id);
      return id;
    }

    function trackTimer(id) {
      if (id) timerIds.push(id);
      return id;
    }

    function addCleanup(fn) {
      if (typeof fn === "function") {
        cleanups.push(fn);
      }
    }

    function cleanup() {
      if (isCleaned) return;
      isCleaned = true;
      for (var i = 0; i < rafIds.length; i += 1) {
        try {
          window.cancelAnimationFrame(rafIds[i]);
        } catch (_e1) {}
      }
      rafIds = [];
      for (var j = 0; j < timerIds.length; j += 1) {
        try {
          window.clearTimeout(timerIds[j]);
          window.clearInterval(timerIds[j]);
        } catch (_e2) {}
      }
      timerIds = [];
      for (var k = 0; k < cleanups.length; k += 1) {
        try {
          cleanups[k]();
        } catch (_e3) {}
      }
      cleanups = [];
      replayListeners = [];
      speedListeners = [];
    }

    return {
      root: root,
      toolbar: toolbar,
      stage: stage,
      controls: controls,
      specStrip: specStrip,
      setSpec: function (text) {
        currentSpec = String(text == null ? "" : text).trim();
        specCode.textContent = currentSpec || "—";
      },
      getSpec: function () {
        return currentSpec;
      },
      getSpeed: function () {
        return speed;
      },
      isReducedMotion: function () {
        return reduced;
      },
      onReplay: function (fn) {
        if (typeof fn === "function") replayListeners.push(fn);
      },
      onSpeedChange: function (fn) {
        if (typeof fn === "function") speedListeners.push(fn);
      },
      trackRaf: trackRaf,
      trackTimer: trackTimer,
      addCleanup: addCleanup,
      cleanup: cleanup
    };
  }

  function createDoDont(parent, opts) {
    var options = opts || {};
    var badTitle = options.badTitle || options.badLabel || "Don't";
    var goodTitle = options.goodTitle || options.goodLabel || "Do";

    var root = document.createElement("div");
    root.className = "uxlab-dodont";
    root.setAttribute("data-lab-dodont", "");

    var badCol = document.createElement("div");
    badCol.className = "uxlab-dodont-col uxlab-dodont-col--bad";
    var badHead = document.createElement("div");
    badHead.className = "uxlab-dodont-head";
    badHead.textContent = "✕ " + badTitle;
    var badEl = document.createElement("div");
    badEl.className = "uxlab-dodont-body";
    badCol.appendChild(badHead);
    badCol.appendChild(badEl);

    var goodCol = document.createElement("div");
    goodCol.className = "uxlab-dodont-col uxlab-dodont-col--good";
    var goodHead = document.createElement("div");
    goodHead.className = "uxlab-dodont-head";
    goodHead.textContent = "✓ " + goodTitle;
    var goodEl = document.createElement("div");
    goodEl.className = "uxlab-dodont-body";
    goodCol.appendChild(goodHead);
    goodCol.appendChild(goodEl);

    root.appendChild(badCol);
    root.appendChild(goodCol);

    if (parent) {
      parent.appendChild(root);
    }

    return {
      root: root,
      badEl: badEl,
      goodEl: goodEl
    };
  }

  var sliderSeq = 0;

  function createSlider(parent, opts) {
    var options = opts || {};
    sliderSeq += 1;
    var inputId = options.id || "uxlab-slider-" + sliderSeq;
    var unit = options.unit || "";
    var formatValue =
      typeof options.formatValue === "function"
        ? options.formatValue
        : function (v) {
            return String(v) + unit;
          };

    var wrap = document.createElement("div");
    wrap.className = "uxlab-slider";

    var header = document.createElement("div");
    header.className = "uxlab-slider-head";

    var labelEl = document.createElement("label");
    labelEl.className = "uxlab-slider-label";
    labelEl.setAttribute("for", inputId);
    labelEl.textContent = options.label || "Value";

    var valueEl = document.createElement("span");
    valueEl.className = "uxlab-slider-val tabular-nums";

    header.appendChild(labelEl);
    header.appendChild(valueEl);

    var input = document.createElement("input");
    input.type = "range";
    input.id = inputId;
    input.className = "uxlab-slider-input";
    if (options.min !== undefined) input.min = String(options.min);
    if (options.max !== undefined) input.max = String(options.max);
    if (options.step !== undefined) input.step = String(options.step);
    var initialVal = options.value !== undefined ? Number(options.value) : Number(options.min || 0);
    input.value = String(initialVal);
    valueEl.textContent = formatValue(initialVal);

    input.addEventListener("input", function () {
      var num = Number(input.value);
      valueEl.textContent = formatValue(num);
      if (typeof options.onChange === "function") {
        options.onChange(num);
      }
    });

    wrap.appendChild(header);
    wrap.appendChild(input);

    if (parent) {
      parent.appendChild(wrap);
    }

    return {
      wrap: wrap,
      input: input,
      valueEl: valueEl,
      setValue: function (v) {
        var num = Number(v);
        input.value = String(num);
        valueEl.textContent = formatValue(num);
      }
    };
  }

  function attachDrag(handleEl, opts) {
    if (!handleEl) return function () {};
    var options = opts || {};
    handleEl.classList.add("uxlab-drag-handle");
    handleEl.style.touchAction = "none";

    var dragging = false;
    var pointerId = null;
    var startX = 0;
    var startY = 0;

    function computeMetrics(event) {
      var boundsEl = options.boundsEl || handleEl.parentElement || handleEl;
      var rect = boundsEl.getBoundingClientRect();
      var dx = event.clientX - startX;
      var dy = event.clientY - startY;
      var ratioX = rect.width > 0 ? Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)) : 0;
      var ratioY = rect.height > 0 ? Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)) : 0;
      return {
        dx: dx,
        dy: dy,
        clientX: event.clientX,
        clientY: event.clientY,
        rect: rect,
        ratioX: ratioX,
        ratioY: ratioY,
        event: event
      };
    }

    function onPointerDown(event) {
      if (event.button !== undefined && event.button !== 0) return;
      dragging = true;
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      handleEl.classList.add("is-dragging");
      if (typeof handleEl.setPointerCapture === "function" && pointerId != null) {
        try {
          handleEl.setPointerCapture(pointerId);
        } catch (_err) {}
      }
      if (typeof options.onStart === "function") {
        options.onStart(computeMetrics(event));
      }
    }

    function onPointerMove(event) {
      if (!dragging) return;
      if (pointerId != null && event.pointerId !== pointerId) return;
      if (typeof options.onMove === "function") {
        options.onMove(computeMetrics(event));
      }
    }

    function endDrag(event) {
      if (!dragging) return;
      if (pointerId != null && event.pointerId !== pointerId) return;
      dragging = false;
      handleEl.classList.remove("is-dragging");
      if (typeof handleEl.releasePointerCapture === "function" && pointerId != null) {
        try {
          handleEl.releasePointerCapture(pointerId);
        } catch (_err) {}
      }
      pointerId = null;
      if (typeof options.onEnd === "function") {
        options.onEnd(computeMetrics(event));
      }
    }

    function onKeyDown(event) {
      if (typeof options.onKeyStep !== "function") return;
      if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
        event.preventDefault();
        options.onKeyStep(-1, event);
      } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
        event.preventDefault();
        options.onKeyStep(1, event);
      }
    }

    handleEl.addEventListener("pointerdown", onPointerDown);
    handleEl.addEventListener("pointermove", onPointerMove);
    handleEl.addEventListener("pointerup", endDrag);
    handleEl.addEventListener("pointercancel", endDrag);
    handleEl.addEventListener("keydown", onKeyDown);

    return function detach() {
      handleEl.removeEventListener("pointerdown", onPointerDown);
      handleEl.removeEventListener("pointermove", onPointerMove);
      handleEl.removeEventListener("pointerup", endDrag);
      handleEl.removeEventListener("pointercancel", endDrag);
      handleEl.removeEventListener("keydown", onKeyDown);
      handleEl.classList.remove("is-dragging");
    };
  }

  /* Lightweight spring physics solver (semi-implicit Euler at 240Hz) */
  function simulateSpring(params) {
    var p = params || {};
    var k = Math.max(10, Number(p.stiffness) || 260);
    var c = Math.max(1, Number(p.damping) || 22);
    var m = Math.max(0.1, Number(p.mass) || 1);
    var durationMs = Math.max(200, Number(p.durationMs) || 1200);
    var sampleCount = Math.max(24, Number(p.steps) || 60);
    var v = Number(p.initialVelocity) || 0;

    var dt = 1 / 240;
    var totalSteps = Math.ceil((durationMs / 1000) / dt);
    var x = 0;
    var peak = 0;
    var settleMs = durationMs;
    var settledFrames = 0;
    var hasSettled = false;

    var raw = new Array(totalSteps + 1);
    raw[0] = 0;

    for (var i = 1; i <= totalSteps; i += 1) {
      var accel = (-k * (x - 1) - c * v) / m;
      v += accel * dt;
      x += v * dt;
      raw[i] = x;
      if (x > peak) peak = x;

      if (!hasSettled) {
        if (Math.abs(x - 1) < 0.005 && Math.abs(v) < 0.02) {
          settledFrames += 1;
          if (settledFrames >= 6) {
            settleMs = Math.round(i * dt * 1000);
            hasSettled = true;
          }
        } else {
          settledFrames = 0;
        }
      }
    }

    var samples = [];
    for (var s = 0; s <= sampleCount; s += 1) {
      var t = s / sampleCount;
      var idx = Math.min(totalSteps, Math.round(t * totalSteps));
      samples.push({ t: t, x: raw[idx] });
    }

    return {
      samples: samples,
      durationMs: durationMs,
      settleMs: settleMs,
      peak: peak,
      overshoot: Math.max(0, Math.round((peak - 1) * 100))
    };
  }

  /* Exact cubic-bezier(x1, y1, x2, y2) evaluation for t in [0, 1] */
  function cubicBezier(x1, y1, x2, y2, t) {
    if (t <= 0) return 0;
    if (t >= 1) return 1;

    function sampleCurve(a, b, u) {
      var inv = 1 - u;
      return 3 * inv * inv * u * a + 3 * inv * u * u * b + u * u * u;
    }

    function sampleDeriv(a, b, u) {
      var inv = 1 - u;
      return 3 * inv * inv * a + 6 * inv * u * (b - a) + 3 * u * u * (1 - b);
    }

    var u = t;
    for (var i = 0; i < 6; i += 1) {
      var err = sampleCurve(x1, x2, u) - t;
      if (Math.abs(err) < 1e-5) break;
      var d = sampleDeriv(x1, x2, u);
      if (Math.abs(d) < 1e-6) break;
      u -= err / d;
    }

    if (u < 0 || u > 1 || isNaN(u)) {
      var lo = 0;
      var hi = 1;
      u = t;
      for (var j = 0; j < 14; j += 1) {
        var val = sampleCurve(x1, x2, u);
        if (Math.abs(val - t) < 1e-5) break;
        if (val < t) lo = u;
        else hi = u;
        u = (lo + hi) * 0.5;
      }
    }

    return sampleCurve(y1, y2, u);
  }

  /* Generate crisp inline SVG curve from normalized [{ t, x }] or [{ x, y }] points */
  function buildCurveSvg(points, opts) {
    var options = opts || {};
    var width = Number(options.width) || 240;
    var height = Number(options.height) || 100;
    var padX = Number(options.padX) || 16;
    var padY = Number(options.padY) || 14;
    var minY = options.minY !== undefined ? Number(options.minY) : -0.15;
    var maxY = options.maxY !== undefined ? Number(options.maxY) : 1.35;
    var plotW = width - padX * 2;
    var plotH = height - padY * 2;

    function mapX(t) {
      return padX + t * plotW;
    }
    function mapY(v) {
      var norm = (v - minY) / (maxY - minY);
      return padY + (1 - norm) * plotH;
    }

    var y0 = mapY(0).toFixed(1);
    var y1 = mapY(1).toFixed(1);
    var pathParts = [];
    var list = Array.isArray(points) ? points : [];
    for (var i = 0; i < list.length; i += 1) {
      var pt = list[i];
      var tVal = pt.t !== undefined ? pt.t : pt.x;
      var vVal = pt.x !== undefined && pt.t !== undefined ? pt.x : pt.y;
      var px = mapX(Number(tVal) || 0).toFixed(1);
      var py = mapY(Number(vVal) || 0).toFixed(1);
      pathParts.push((i === 0 ? "M" : "L") + px + " " + py);
    }

    var label = options.label ? String(options.label) : "Motion Curve";
    return (
      '<svg class="uxlab-curve-svg" viewBox="0 0 ' + width + " " + height + '" role="img" aria-label="' +
      label.replace(/"/g, "&quot;") + '">' +
      '<line x1="' + padX + '" y1="' + y0 + '" x2="' + (width - padX) + '" y2="' + y0 + '" stroke="var(--border-subtle)" stroke-width="1"/>' +
      '<line x1="' + padX + '" y1="' + y1 + '" x2="' + (width - padX) + '" y2="' + y1 + '" stroke="var(--cat-accent-border, var(--border))" stroke-width="1" stroke-dasharray="3 3"/>' +
      '<line x1="' + padX + '" y1="' + padY + '" x2="' + padX + '" y2="' + (height - padY) + '" stroke="var(--border-subtle)" stroke-width="1"/>' +
      (pathParts.length > 0
        ? '<path pathLength="1" class="uxlab-curve-path" d="' + pathParts.join(" ") + '" fill="none" stroke="var(--cat-accent, var(--primary))" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
        : "") +
      "</svg>"
    );
  }

  window.UXDictLab = {
    createLab: createLab,
    createDoDont: createDoDont,
    createSlider: createSlider,
    attachDrag: attachDrag,
    simulateSpring: simulateSpring,
    cubicBezier: cubicBezier,
    buildCurveSvg: buildCurveSvg,
    isReducedMotion: isReducedMotion,
    onReducedMotionChange: onReducedMotionChange
  };
})();
