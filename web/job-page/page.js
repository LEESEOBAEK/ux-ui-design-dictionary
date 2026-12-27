(function () {
  "use strict";

  // The dictionary app's own theme choice, stored as JSON. Absent or "system" follows the device.
  var THEME_KEY = "uxdict.theme.v1";
  try {
    var theme = JSON.parse(window.localStorage.getItem(THEME_KEY));
    if (theme === "light" || theme === "dark") document.documentElement.setAttribute("data-theme", theme);
  } catch (error) {
    // Blocked or broken storage: keep following the device.
  }

  var steps = document.querySelectorAll("[data-step]");
  var openStep = null;

  function stepAt(hash) {
    var match = /^#step-(\d+)$/.exec(hash);
    return match && document.querySelector('[data-step="' + match[1] + '"]');
  }

  function show(step) {
    openStep = step;
    steps.forEach(function (other) {
      other.hidden = other !== step;
    });
    document.querySelectorAll("[data-step-link]").forEach(function (link) {
      if (link.dataset.stepLink === step.dataset.step) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
  }

  function moveTo(element) {
    element.focus({ preventScroll: true });
    element.scrollIntoView();
  }

  // --- the reader's situation ---
  // Content of one condition carries data-when="조건=값/값, 조건=값"; data-unless hides it instead.

  var picker = document.querySelector("[data-picker]");
  var conditions = JSON.parse(picker.dataset.conditions);
  var conditionNames = Object.keys(conditions);
  var TOOL = conditionNames[0];
  var STORE_KEY = "uxdict.job." + picker.dataset.picker + ".v1";
  // One record per job. Parts of it this page does not know are kept as they are.
  var record = {};
  var chosen = {};
  var canStore = true;

  function loadChoices() {
    var text = null;
    try {
      text = window.localStorage.getItem(STORE_KEY);
    } catch (error) {
      canStore = false;
    }
    try {
      var parsed = JSON.parse(text);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) record = parsed;
    } catch (error) {
      // Broken record: start from the default.
    }
    conditionNames.forEach(function (name) {
      var value = (record.conditions || {})[name];
      if (conditions[name].values.indexOf(value) >= 0) chosen[name] = value;
    });
  }

  function saveChoices() {
    record.conditions = chosen;
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(record));
      canStore = true;
    } catch (error) {
      canStore = false;
    }
  }

  function situation(choices) {
    var tool = choices[TOOL] || conditions[TOOL].values[0];
    var result = {};
    conditionNames.forEach(function (name) {
      var fixed = conditions[name].fixed[tool];
      result[name] = fixed ? fixed.value : choices[name] || conditions[name].values[0];
    });
    return result;
  }

  function matches(when, current) {
    return !when || when.split(", ").every(function (term) {
      var at = term.indexOf("=");
      return term.slice(at + 1).split("/").indexOf(current[term.slice(0, at)]) >= 0;
    });
  }

  function isShown(element, current) {
    return "when" in element.dataset ? matches(element.dataset.when, current) : !matches(element.dataset.unless, current);
  }

  function conditional(root) {
    return Array.from(root.querySelectorAll("[data-when]")).concat(Array.from(root.querySelectorAll("[data-unless]")));
  }

  function stepNumbers(list) {
    return list.map(function (step) { return step.dataset.step; }).join(", ") + "번 단계";
  }

  function showChoices(current) {
    var labels = [];
    var reasons = [];
    picker.querySelectorAll("[data-condition]").forEach(function (input) {
      var condition = conditions[input.dataset.condition];
      var fixed = condition.fixed[current[TOOL]];
      var value = current[input.dataset.condition];
      // A later value includes the ones before it, as selling includes publishing.
      input.checked = input.dataset.condition === TOOL
        ? input.value === value
        : condition.values.indexOf(input.value) <= condition.values.indexOf(value);
      input.disabled = Boolean(fixed);
      if (input.checked) labels.push(input.parentNode.textContent.trim());
      if (fixed && reasons.indexOf(fixed.reason) < 0) reasons.push(fixed.reason);
    });
    picker.querySelector("[data-picked]").textContent = labels.join(", ");
    picker.querySelector("[data-clear]").hidden = !conditionNames.some(function (name) {
      return name !== TOOL && chosen[name] && chosen[name] !== conditions[name].values[0];
    });
    return reasons;
  }

  function showSituation() {
    var current = situation(chosen);
    var byDefault = situation({});
    conditional(document).forEach(function (element) {
      element.hidden = !isShown(element, current);
    });
    var changed = [];
    var unconfirmed = [];
    steps.forEach(function (step) {
      var differs = conditional(step).some(function (element) {
        return isShown(element, current) !== isShown(element, byDefault);
      });
      if (differs) changed.push(step);
      document.querySelector('[data-step-link="' + step.dataset.step + '"]').querySelector("[data-changed]").hidden = !differs;
      var effects = step.querySelector("[data-effects]");
      if (effects) {
        var lines = Array.from(effects.querySelectorAll("[data-when]")).filter(function (line) { return !line.hidden; });
        effects.hidden = !lines.length;
        if (lines.some(function (line) { return line.querySelector("[data-unverified]"); })) unconfirmed.push(step);
      }
      showWay(step, current);
    });
    var messages = showChoices(current);
    if (changed.length) messages.push(stepNumbers(changed) + "가 달라집니다.");
    if (unconfirmed.length) messages.push("되는지 확인하지 못한 것이 있습니다: " + stepNumbers(unconfirmed) + ".");
    if (!messages.length && conditionNames.length > 1) {
      messages.push("체크하지 않으면 이렇게 봅니다. " + conditionNames.slice(1).map(function (name) {
        return name + ": " + byDefault[name];
      }).join(", "));
    }
    var notice = document.querySelector("[data-storage-notice]");
    notice.hidden = canStore;
    notice.textContent = canStore ? "" : "이 브라우저에서는 저장할 수 없습니다. 창을 닫으면 고른 것이 지워집니다.";
    picker.querySelector("[data-picker-status]").textContent = messages.join(" ");
  }

  function choose(name, value) {
    chosen[name] = value;
    changeSituation();
  }

  function changeSituation() {
    saveChoices();
    showSituation();
    clearCopied();
  }

  // The requests may have changed, so "copied" no longer describes them.
  function clearCopied() {
    document.querySelectorAll("[data-copy]").forEach(function (button) {
      document.getElementById(button.dataset.copy + "-status").textContent = "";
    });
  }

  function clearChoices() {
    chosen = chosen[TOOL] ? Object.fromEntries([[TOOL, chosen[TOOL]]]) : {};
    changeSituation();
    Array.from(picker.querySelectorAll("[data-condition]")).find(function (input) { return input.checked; }).focus();
  }

  // --- questions to settle before asking the AI ---

  function showAnswer(input) {
    document.querySelectorAll('[data-answer-row="' + input.dataset.answer + '"]').forEach(function (row) {
      row.hidden = row.dataset.value !== input.value;
    });
  }

  // --- steps ---

  // The reader's way per step. It waits while the situation has no walkthrough.
  var ways = {};

  function showWay(step, current) {
    var choice = step.querySelector("[data-way-choice]");
    if (!choice) return;
    choice.hidden = !matches(choice.dataset.wayChoice, current);
    var way = (!choice.hidden && ways[step.dataset.step]) || "ai";
    step.querySelectorAll("[data-way-panel]").forEach(function (panel) {
      panel.hidden = panel.dataset.wayPanel !== way;
    });
    step.querySelectorAll("[data-way]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.way === way);
    });
  }

  async function copyRequest(id) {
    var request = document.getElementById(id);
    var text = Array.from(request.querySelectorAll("[data-row]")).map(function (row) {
      // An answer's row sits inside its question's, which the situation may hide.
      return row.hidden || row.parentNode.hidden ? "" : row.textContent;
    }).join("").trim();
    var status = document.getElementById(id + "-status");
    var blanks = text.match(/\[[^\]]+\]/g) || [];
    var names = Array.from(new Set(blanks)).join(", ");
    var reminder = blanks.length ? " 붙여 넣은 뒤 빈칸 " + blanks.length + "곳을 채우세요: " + names : "";
    try {
      await window.navigator.clipboard.writeText(text);
      status.textContent = "복사했습니다." + reminder;
    } catch (error) {
      window.getSelection().selectAllChildren(request);
      status.textContent = "글을 선택했습니다. Ctrl+C를 누르세요." + reminder;
    }
  }

  // Steps move by their address, so back, forward and shared links all work the same way.
  window.addEventListener("hashchange", function () {
    var step = window.location.hash ? stepAt(window.location.hash) : steps[0];
    // Other addresses, such as the skip link, leave the open step alone.
    if (!step) return;
    show(step);
    moveTo(step.querySelector("[data-step-heading]"));
  });

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[type=\"button\"]");
    if (!button) return undefined;
    if (button.dataset.copy) return copyRequest(button.dataset.copy);
    if (button.dataset.way) {
      ways[openStep.dataset.step] = button.dataset.way;
      showWay(openStep, situation(chosen));
    } else if ("clear" in button.dataset) clearChoices();
    else if ("goStuck" in button.dataset) moveTo(openStep.querySelector("[data-stuck-heading]"));
    else if ("goOrder" in button.dataset) moveTo(document.querySelector('[aria-current="step"]'));
    return undefined;
  });

  picker.addEventListener("change", function (event) {
    var name = event.target.dataset.condition;
    var values = conditions[name].values;
    // Unchecking goes back to the value before it, so 판매 falls back to 공개.
    choose(name, event.target.checked ? event.target.value : values[values.indexOf(event.target.value) - 1]);
  });

  document.addEventListener("change", function (event) {
    if (!event.target.dataset.answer) return;
    showAnswer(event.target);
    clearCopied();
  });

  // A browser may bring back the answers picked before a reload.
  document.querySelectorAll("[data-answer]").forEach(function (input) {
    if (input.checked) showAnswer(input);
  });
  loadChoices();
  picker.hidden = false;
  picker.open = window.innerWidth > 600;
  showSituation();
  show(stepAt(window.location.hash) || steps[0]);
})();
