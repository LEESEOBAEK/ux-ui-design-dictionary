/* 03-browse-controls.js — What to make, field, filters, the chosen conditions and the making order */
(function () {
  "use strict";

  if (!window.UXDictApp) return;

  var DOMAINS = ["코어", "AI", "FE", "보안", "DB", "BE", "인프라", "모바일"];

  window.UXDictApp.registerModule("browseControls", function (app) {
    var escapeHtml = function (value) { return app.escapeHtml(value); };
    var productSelect = document.getElementById("product-select");
    var fieldButton = document.getElementById("field-picker-btn");
    var fieldLabel = document.getElementById("field-picker-label");
    var filterToggle = document.getElementById("filter-toggle");
    var filterToggleLabel = document.getElementById("filter-toggle-label");
    var panel = document.getElementById("filter-panel");
    var chips = document.getElementById("active-filter-chips");
    var guide = document.getElementById("product-guide");
    var brief = document.getElementById("stage-brief");
    if (!productSelect || !panel) return;

    var axes = app.browse.axes;

    function ids(list) {
      return list.map(function (item) { return item.id; });
    }

    /* Choices that would leave no card are left out, unless one of them is the current choice. */
    function optionsHtml(key, placeholder, values, names) {
      var filters = app.state.filters;
      var counts = app.browse.count(app.getResults().pool, filters, key, values);
      return '<option value="">' + escapeHtml(placeholder) + "</option>" + values.map(function (value, index) {
        var chosen = filters[key] === value;
        if (!counts[index] && !chosen) return "";
        return '<option value="' + escapeHtml(value) + '"' + (chosen ? " selected" : "") + ">" +
          escapeHtml(names[index]) + (chosen ? "" : " · " + counts[index]) + "</option>";
      }).join("");
    }

    /* A list with nothing to choose from is not shown, unless it waits for another choice. */
    function selectHtml(key, label, placeholder, items, disabled) {
      var names = items.map(function (item) { return item.name || item.title; });
      var options = optionsHtml(key, placeholder, ids(items), names);
      if (!disabled && options.indexOf("<option", 1) < 0) return "";
      return '<label class="filter-field"><span>' + label + "</span>" +
        '<select id="filter-' + key + '" class="browse-control' + (app.state.filters[key] ? " is-chosen" : "") +
        '" data-filter="' + key + '"' + (disabled ? " disabled" : "") + ">" +
        options + "</select></label>";
    }

    function toggleHtml(key, label, attribute) {
      var on = Boolean(app.state.filters[key]);
      var count = app.browse.count(app.getResults().pool, app.state.filters, key, [true])[0];
      return '<button type="button" id="filter-' + key + '" class="filter-pill" data-filter-toggle="' + key + '" ' + (attribute || "") +
        ' aria-pressed="' + on + '"' + (count || on ? "" : " disabled") + ">" + (on ? "✓ " : "") + label + " · " + count + "</button>";
    }

    function renderPanel() {
      var filters = app.state.filters;
      var hasSteps = app.browse.hasSteps(filters.product);
      var dictionary = app.getDictionary(filters.dictionary);
      var devStages = app.getDevStages(filters.dictionary);
      var workflow = app.getWorkflowSteps(filters.dictionary);
      var focusedId = panel.contains(document.activeElement) ? document.activeElement.id : "";
      panel.innerHTML =
        '<div class="filter-group">' +
        selectHtml("step", "제작 단계", "모든 단계", axes.steps.map(function (step, index) {
          return { id: step.id, name: index + 1 + ". " + step.name };
        }), !hasSteps) +
        selectHtml("tool", "도구", "모든 도구", axes.tools) +
        '<p class="filter-help">' + (hasSteps ? "단계는 그 단계에서 일하는 분야의 카드를 모읍니다."
          : "게임, 웹·앱, 영상, 쇼핑몰을 고르면 제작 단계를 쓸 수 있어요.") + "</p></div>" +
        '<div class="filter-group">' +
        selectHtml("dictionary", "사전", "모든 사전", app.data.dictionaries) +
        selectHtml("chapter", "장", dictionary ? "모든 장" : "사전을 먼저 고르세요", dictionary ? dictionary.chapters : [], !dictionary) +
        (devStages.length ? selectHtml("devStage", "개발 단계", "모든 단계", devStages) : "") +
        (workflow.length ? selectHtml("workflow", "상황 순서", "모든 순서", workflow) : "") +
        (filters.dictionary === "dev" ? selectHtml("domain", "개발 영역", "모든 영역", DOMAINS.map(function (name) {
          return { id: name, name: name };
        })) : "") + "</div>" +
        '<div class="filter-group">' +
        selectHtml("status", "검수 상태", "모두", [
          { id: "Verified", name: "원문과 맞는 카드" }, { id: "Corrected", name: "설명을 고친 카드" }
        ]) +
        '<div class="filter-toggles">' + toggleHtml("core", "핵심만") + toggleHtml("labs", "만져 보는 카드", "data-lab-filter") + "</div></div>";
      var focused = focusedId && document.getElementById(focusedId);
      if (focused) focused.focus({ preventScroll: true });
    }

    function renderBar() {
      var filters = app.state.filters;
      productSelect.innerHTML = optionsHtml("product", "만들 것", ids(axes.products), axes.products.map(function (item) { return item.name; }));
      productSelect.classList.toggle("is-chosen", Boolean(filters.product));
      fieldButton.classList.toggle("is-chosen", Boolean(filters.area));
      fieldLabel.textContent = filters.area ? app.getFilterLabel("area", filters.area) : "분야";
      fieldButton.setAttribute("aria-label", filters.area ? "분야 바꾸기, 지금 " + fieldLabel.textContent : "분야 찾기");
      var hiddenCount = Object.keys(filters).filter(function (key) { return key !== "product" && key !== "area"; }).length;
      filterToggleLabel.textContent = "필터" + (hiddenCount ? " " + hiddenCount : "");
      filterToggle.classList.toggle("is-chosen", hiddenCount > 0);

      var keys = Object.keys(filters);
      chips.hidden = !keys.length;
      chips.innerHTML = keys.map(function (key) {
        var label = escapeHtml(app.getFilterLabel(key, filters[key]));
        return '<button type="button" class="active-filter-chip" data-remove-filter="' + key + '" aria-label="' + label + ' 해제">' +
          "<span>" + label + '</span><span aria-hidden="true">×</span></button>';
      }).join("") + (keys.length ? '<button type="button" class="text-btn" data-remove-filter="all">모두 해제</button>' : "");
    }

    /* The making order is an example, folded until the reader asks for it. */
    function renderGuide() {
      var filters = app.state.filters;
      var product = filters.product;
      var wasOpen = Boolean(guide.querySelector("details[open]"));
      guide.hidden = !product;
      if (!product) {
        guide.innerHTML = "";
        return;
      }
      var entries = app.getResults().entries;
      var common = entries.filter(function (entry) { return app.browse.isCommon(entry, filters); }).length;
      var summary = [entries.length - common ? "관련 분야 " + (entries.length - common) + "장" : "", common ? "공통 " + common + "장" : ""]
        .filter(Boolean).join(" · ");
      if (!app.browse.hasSteps(product)) {
        guide.innerHTML = '<p class="product-guide-note">' + summary + "</p>";
        return;
      }

      var counts = app.browse.count(app.getResults().pool, filters, "step", ids(axes.steps));
      var steps = axes.steps.map(function (step, index) {
        return {
          id: step.id, number: index + 1, name: step.name, count: counts[index],
          work: axes.tasks.filter(function (task) { return task.product === product && task.step === step.id; })
            .map(function (task) { return task.name; }).join(" · ")
        };
      });
      var current = steps.find(function (step) { return step.id === filters.step; });
      var next = current && steps.find(function (step) { return step.number > current.number && step.count; });
      guide.innerHTML = '<details' + (wasOpen && !current ? " open" : "") + "><summary><span><strong>" + escapeHtml(app.getFilterLabel("product", product)) +
        " 제작 순서</strong> <small>" + (current ? "단계마다 관련 분야의 카드" : summary) + "</small></span></summary>" +
        '<p class="product-guide-note">예시 순서입니다. 원하는 단계에서 시작하세요. 카드가 없는 단계도 할 일은 볼 수 있어요.</p>' +
        '<div class="product-steps">' + steps.map(function (step) {
          return '<button type="button" class="product-step" data-step="' + step.id + '" aria-pressed="' + (step === current) + '"' +
            (step.count ? "" : " disabled") + '><span class="product-step-num">' + step.number + "</span>" +
            "<span><strong>" + escapeHtml(step.name) + "</strong><small>" + escapeHtml(step.work) + "</small></span>" +
            "<em>" + (step.count ? step.count + "장" : "카드 0장") + "</em></button>";
        }).join("") + "</div></details>" +
        (current ? '<div class="product-current"><p><strong>' + current.number + "단계 · " + escapeHtml(current.name) + "</strong><br>" + escapeHtml(current.work) + "</p>" +
          '<div><button type="button" class="text-btn" data-remove-filter="step">모든 단계 보기</button>' +
          (next ? '<button type="button" class="text-btn" data-step="' + next.id + '">' + next.number + "단계로 이동 →</button>" : "") + "</div></div>" : "");
    }

    function renderBrief() {
      var filters = app.state.filters;
      var stage = app.getDevStages(filters.dictionary).find(function (item) { return item.id === filters.devStage; });
      var step = app.getWorkflowSteps(filters.dictionary).find(function (item) { return item.id === filters.workflow; });
      brief.hidden = !stage && !step;
      brief.innerHTML = stage
        ? "<h2>" + app.renderInlineMarkdown(stage.title) + "</h2><p>" + app.renderInlineMarkdown(stage.summary) + "</p>" +
          (stage.playbook_tip ? "<p>" + app.renderInlineMarkdown(stage.playbook_tip) + "</p>" : "")
        : step ? "<h2>" + escapeHtml(step.title) + "</h2><p>" + escapeHtml(step.summary) + "</p>" : "";
    }

    /* 「모두 해제」 can throw away several choices at once, so it can be undone. */
    function clearFilters() {
      var before = app.state.filters;
      app.setFilters({});
      app.showToast("조건을 모두 풀었습니다", "info", {
        actionLabel: "되돌리기",
        onAction: function () { app.setFilters(before); }
      });
    }

    app.removeFilter = function (key) {
      if (key === "all") clearFilters();
      else app.setFilter(key, null);
    };

    /* Select values are text, but chapters and stages have number ids. */
    function readValue(key, text) {
      return /^(chapter|devStage|workflow)$/.test(key) ? Number(text) : text;
    }

    productSelect.addEventListener("change", function () { app.setFilter("product", productSelect.value); });
    filterToggle.addEventListener("click", function () {
      panel.hidden = !panel.hidden;
      filterToggle.setAttribute("aria-expanded", String(!panel.hidden));
      if (!panel.hidden) renderPanel();
    });
    panel.addEventListener("change", function (event) {
      var key = event.target.dataset.filter;
      if (key) app.setFilter(key, event.target.value ? readValue(key, event.target.value) : null);
    });
    panel.addEventListener("click", function (event) {
      var toggle = event.target.closest("[data-filter-toggle]");
      if (toggle) app.setFilter(toggle.dataset.filterToggle, !app.state.filters[toggle.dataset.filterToggle]);
    });
    chips.addEventListener("click", function (event) {
      var button = event.target.closest("[data-remove-filter]");
      if (!button) return;
      app.removeFilter(button.dataset.removeFilter);
      (chips.querySelector("button") || filterToggle).focus();
    });
    guide.addEventListener("click", function (event) {
      var step = event.target.closest("[data-step]");
      var remove = event.target.closest("[data-remove-filter]");
      if (!step && !remove) return;
      app.setFilter("step", step ? step.dataset.step : null);
      var summary = guide.querySelector("summary");
      if (summary) summary.focus();
    });

    var lastPool = null;
    var lastFilters = null;
    function sync() {
      var results = app.getResults();
      if (results.pool === lastPool && results.filters === lastFilters) return;
      lastPool = results.pool;
      lastFilters = results.filters;
      renderBar();
      renderGuide();
      renderBrief();
      if (!panel.hidden) renderPanel();
    }

    app.subscribe(sync);
    sync();
  });
})();
