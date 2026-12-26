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

  function chooseWay(step, way) {
    step.querySelectorAll("[data-way-panel]").forEach(function (panel) {
      panel.hidden = panel.dataset.wayPanel !== way;
    });
    step.querySelectorAll("[data-way]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.way === way);
    });
  }

  async function copyRequest(id) {
    var request = document.getElementById(id);
    var status = document.getElementById(id + "-status");
    var blanks = request.textContent.match(/\[[^\]]+\]/g) || [];
    var names = Array.from(new Set(blanks)).join(", ");
    var reminder = blanks.length ? " 붙여 넣은 뒤 빈칸 " + blanks.length + "곳을 채우세요: " + names : "";
    try {
      await window.navigator.clipboard.writeText(request.textContent);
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
    if (button.dataset.way) chooseWay(openStep, button.dataset.way);
    else if ("goStuck" in button.dataset) moveTo(openStep.querySelector("[data-stuck-heading]"));
    else if ("goOrder" in button.dataset) moveTo(document.querySelector('[aria-current="step"]'));
    return undefined;
  });

  document.querySelectorAll("[data-way-choice]").forEach(function (choice) {
    choice.hidden = false;
    chooseWay(choice.closest("[data-step]"), "ai");
  });
  show(stepAt(window.location.hash) || steps[0]);
})();
