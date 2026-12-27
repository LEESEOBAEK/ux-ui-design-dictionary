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

  function show(step, remember) {
    openStep = step;
    steps.forEach(function (other) {
      other.hidden = other !== step;
    });
    document.querySelectorAll("[data-step-link]").forEach(function (link) {
      if (link.dataset.stepLink === step.dataset.step) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
    if (remember) {
      record.lastStep = step.dataset.step;
      saveRecord();
    }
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
  var checks = {};
  var states = {};
  var notes = {};
  var canStore = true;

  function plainObject(value) {
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  }

  function loadRecord() {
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
    var savedConditions = plainObject(record.conditions);
    conditionNames.forEach(function (name) {
      var value = savedConditions[name];
      if (conditions[name].values.indexOf(value) >= 0) chosen[name] = value;
    });
    var savedChecks = plainObject(record.checks);
    Object.keys(savedChecks).forEach(function (id) {
      if (savedChecks[id] === true) checks[id] = true;
    });
    var savedStates = plainObject(record.states);
    Object.keys(savedStates).forEach(function (num) {
      if (savedStates[num] === "됐어요" || savedStates[num] === "막혔어요") states[num] = savedStates[num];
    });
    var savedNotes = plainObject(record.reviews);
    Object.keys(savedNotes).forEach(function (num) {
      var entry = plainObject(savedNotes[num]);
      notes[num] = {
        ai: typeof entry.ai === "string" ? entry.ai : "",
        text: typeof entry.text === "string" ? entry.text : "",
      };
    });
  }

  function saveRecord() {
    record.conditions = chosen;
    record.checks = checks;
    record.states = states;
    record.reviews = notes;
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(record));
      canStore = true;
    } catch (error) {
      canStore = false;
    }
    syncStorageNotice();
  }

  function syncStorageNotice() {
    var notice = document.querySelector("[data-storage-notice]");
    if (!notice) return;
    notice.hidden = canStore;
    notice.textContent = canStore
      ? ""
      : "이 브라우저에서는 저장할 수 없습니다. 창을 닫으면 고른 것과 기록이 지워집니다. 아래 「내 기록」에서 복사하거나 파일로 저장하세요.";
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
    syncStorageNotice();
    picker.querySelector("[data-picker-status]").textContent = messages.join(" ");
    renderProgressAndRecord();
  }

  function choose(name, value) {
    chosen[name] = value;
    changeSituation();
  }

  function changeSituation() {
    saveRecord();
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

  // --- checks, field notes, and local record ---

  var GITHUB_ISSUE_BASE = "https://github.com/LEESEOBAEK/ux-ui-design-dictionary/issues/new";

  function visibleCheckboxes(step) {
    return Array.from(step.querySelectorAll("[data-check]")).filter(function (box) {
      var item = box.closest("li");
      return !item || !item.hidden;
    });
  }

  function syncInputsFromRecord() {
    document.querySelectorAll("[data-check]").forEach(function (box) {
      box.checked = Boolean(checks[box.dataset.check]);
    });
    document.querySelectorAll("[data-note-field]").forEach(function (input) {
      var entry = notes[input.dataset.noteStep] || {};
      input.value = entry[input.dataset.noteField] || "";
    });
  }

  function buildRecordText() {
    var titleEl = document.querySelector("h1");
    var title = titleEl ? titleEl.textContent.trim() : picker.dataset.picker;
    var current = situation(chosen);
    var lines = [title + " 따라 해 본 기록", "", "내 상황"];
    conditionNames.forEach(function (name) {
      lines.push("- " + name + ": " + current[name]);
    });
    lines.push("", "단계별 기록");
    var stepLines = [];
    steps.forEach(function (step) {
      var num = step.dataset.step;
      var boxes = visibleCheckboxes(step);
      var doneCount = boxes.filter(function (box) { return Boolean(checks[box.dataset.check]); }).length;
      var state = states[num] || "";
      var note = notes[num] || {};
      var ai = (note.ai || "").trim();
      var text = (note.text || "").trim();
      if (!state && !doneCount && !ai && !text) return;
      var heading = step.querySelector("[data-step-heading]");
      var stepTitle = heading ? heading.textContent.trim() : num + "번";
      var summary = "- " + stepTitle + ": " + (state || "표시 없음");
      if (boxes.length) summary += ", " + boxes.length + "개 중 " + doneCount + "개 함";
      if (ai) summary += " (쓴 AI: " + ai + ")";
      if (text) summary += "\n  후기: " + text.replace(/\n/g, "\n  ");
      stepLines.push(summary);
    });
    lines.push(stepLines.length ? stepLines.join("\n") : "- 아직 없음");
    return lines.join("\n");
  }

  function renderProgressAndRecord() {
    steps.forEach(function (step) {
      var num = step.dataset.step;
      var link = document.querySelector('[data-step-link="' + num + '"]');
      if (!link) return;
      var stateTag = link.querySelector("[data-step-state]");
      if (stateTag) {
        var state = states[num] || "";
        stateTag.textContent = state;
        stateTag.hidden = !state;
      }
      var progressTag = link.querySelector("[data-step-progress]");
      if (progressTag) {
        var boxes = visibleCheckboxes(step);
        var doneCount = boxes.filter(function (box) { return Boolean(checks[box.dataset.check]); }).length;
        progressTag.textContent = doneCount ? boxes.length + "개 중 " + doneCount + "개 함" : "";
        progressTag.hidden = !doneCount;
      }
    });
    var recordPre = document.querySelector("[data-record-text]");
    var text = buildRecordText();
    if (recordPre) recordPre.textContent = text;
    var ghLink = document.querySelector("[data-github-send]");
    if (ghLink) {
      var titleEl = document.querySelector("h1");
      var issueTitle = (titleEl ? titleEl.textContent.trim() : picker.dataset.picker) + " 후기";
      var body = text;
      while (encodeURIComponent(body).length > 6000 && body.length > 100) {
        body = body.slice(0, -50);
      }
      if (body !== text) {
        body += "\n(길어서 뒤가 잘렸습니다. 「기록 복사」로 나머지를 붙여 넣으세요.)";
      }
      ghLink.href = GITHUB_ISSUE_BASE + "?title=" + encodeURIComponent(issueTitle) + "&body=" + encodeURIComponent(body);
    }
  }

  async function copyRecord() {
    var recordPre = document.querySelector("[data-record-text]");
    var status = document.querySelector("[data-record-status]");
    if (!recordPre || !status) return;
    try {
      await window.navigator.clipboard.writeText(recordPre.textContent);
      status.textContent = "기록을 복사했습니다.";
    } catch (error) {
      if (window.getSelection) window.getSelection().selectAllChildren(recordPre);
      status.textContent = "기록을 선택했습니다. Ctrl+C를 누르세요.";
    }
  }

  function downloadRecord() {
    var recordPre = document.querySelector("[data-record-text]");
    var status = document.querySelector("[data-record-status]");
    if (!recordPre || !status) return;
    try {
      var blob = new window.Blob([recordPre.textContent], { type: "text/plain;charset=utf-8" });
      var url = window.URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = picker.dataset.picker + "-record.txt";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      status.textContent = "파일로 저장했습니다.";
    } catch (error) {
      status.textContent = "파일 저장을 지원하지 않는 환경입니다. 「기록 복사」를 쓰세요.";
    }
  }

  function clearRecord() {
    var ok = typeof window.confirm === "function"
      ? window.confirm("이 기기에 저장한 체크와 후기를 모두 지울까요? 되돌릴 수 없습니다.")
      : true;
    if (!ok) return;
    checks = {};
    states = {};
    notes = {};
    delete record.lastStep;
    syncInputsFromRecord();
    saveRecord();
    renderProgressAndRecord();
    var status = document.querySelector("[data-record-status]");
    if (status) status.textContent = "지웠습니다.";
  }

  // Steps move by their address, so back, forward and shared links all work the same way.
  window.addEventListener("hashchange", function () {
    var step = window.location.hash ? stepAt(window.location.hash) : steps[0];
    // Other addresses, such as the skip link, leave the open step alone.
    if (!step) return;
    show(step, true);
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
    else if (button.dataset.markDone) {
      states[button.dataset.markDone] = "됐어요";
      saveRecord();
      renderProgressAndRecord();
      if (button.dataset.nextStep) {
        var next = document.querySelector('[data-step="' + button.dataset.nextStep + '"]');
        if (next) {
          show(next, true);
          moveTo(next.querySelector("[data-step-heading]"));
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, "", "#step-" + button.dataset.nextStep);
          }
        }
      } else {
        var doneStatus = openStep && openStep.querySelector("[data-step-done-status]");
        if (doneStatus) {
          doneStatus.textContent = "마지막 단계까지 끝냈습니다. 아래 「내 기록」에서 복사하거나 파일로 저장해 두세요.";
        }
      }
    } else if (button.dataset.goStuck) {
      states[button.dataset.goStuck] = "막혔어요";
      saveRecord();
      renderProgressAndRecord();
      moveTo(openStep.querySelector("[data-stuck-heading]"));
    } else if ("goOrder" in button.dataset) moveTo(document.querySelector('[aria-current="step"]'));
    else if ("copyRecord" in button.dataset) return copyRecord();
    else if ("downloadRecord" in button.dataset) downloadRecord();
    else if ("clearRecord" in button.dataset) clearRecord();
    return undefined;
  });

  picker.addEventListener("change", function (event) {
    var name = event.target.dataset.condition;
    var values = conditions[name].values;
    // Unchecking goes back to the value before it, so 판매 falls back to 공개.
    choose(name, event.target.checked ? event.target.value : values[values.indexOf(event.target.value) - 1]);
  });

  document.addEventListener("change", function (event) {
    if (event.target.dataset.answer) {
      showAnswer(event.target);
      clearCopied();
    } else if (event.target.dataset.check) {
      if (event.target.checked) checks[event.target.dataset.check] = true;
      else delete checks[event.target.dataset.check];
      saveRecord();
      renderProgressAndRecord();
    }
  });

  document.addEventListener("input", function (event) {
    if (!event.target.dataset.noteField) return;
    var stepNum = event.target.dataset.noteStep;
    notes[stepNum] = notes[stepNum] || { ai: "", text: "" };
    notes[stepNum][event.target.dataset.noteField] = event.target.value;
    saveRecord();
    renderProgressAndRecord();
    var form = event.target.closest("[data-note-form]");
    var noteStatus = form && form.querySelector("[data-note-status]");
    if (noteStatus) {
      noteStatus.textContent = canStore
        ? "이 기기에 저장했습니다. 이름, 비밀번호, 회사 자료는 적지 마세요."
        : "저장하지 못했습니다. 아래 「내 기록」에서 복사하세요.";
    }
  });

  // A browser may bring back the answers picked before a reload.
  document.querySelectorAll("[data-answer]").forEach(function (input) {
    if (input.checked) showAnswer(input);
  });
  loadRecord();
  syncInputsFromRecord();
  picker.hidden = false;
  picker.open = window.innerWidth > 600;
  showSituation();
  var savedStep = record.lastStep && document.querySelector('[data-step="' + record.lastStep + '"]');
  show(stepAt(window.location.hash) || savedStep || steps[0], false);
})();
