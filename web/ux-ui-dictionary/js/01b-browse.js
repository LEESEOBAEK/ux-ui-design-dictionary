/* 01b-browse.js — Which cards the chosen conditions keep, and in what order. No DOM, so tests run it directly. */
(function (root) {
  "use strict";

  // A condition that only makes sense under another one goes away with it.
  var DEPENDENTS = {
    product: ["step"],
    group: ["area"],
    dictionary: ["chapter", "devStage", "workflow", "domain"]
  };

  // The first screen mixes the dictionaries instead of listing one to its end.
  var FIRST_DICTIONARIES = ["ux", "game", "ai", "dev", "research", "marketing"];

  // A field this large is shown topic by topic; a smaller one would fold away too little to be worth it.
  var TOPIC_FIELD_CARDS = 60;
  var TOPIC_CARDS = 4;

  function mixDictionaries(dictionaries) {
    function rank(dictionary) {
      var index = FIRST_DICTIONARIES.indexOf(dictionary.id);
      return index < 0 ? FIRST_DICTIONARIES.length : index;
    }
    var queues = dictionaries.slice().sort(function (a, b) { return rank(a) - rank(b); })
      .map(function (dictionary) { return dictionary.entries; });
    var longest = Math.max.apply(null, queues.map(function (queue) { return queue.length; }).concat(0));
    var mixed = [];
    for (var i = 0; i < longest; i += 1) {
      queues.forEach(function (queue) { if (queue[i]) mixed.push(queue[i]); });
    }
    return mixed;
  }

  function without(filters, key) {
    var next = Object.assign({}, filters);
    [key].concat(DEPENDENTS[key] || []).forEach(function (name) { delete next[name]; });
    return next;
  }

  function withFilter(filters, key, value) {
    var next = without(filters, key);
    if (value !== null && value !== undefined && value !== "" && value !== false) next[key] = value;
    return next;
  }

  /* `rules` answers what only the page knows: { hasLab(id), workflowChapters(dictionaryId, stepId) }. */
  function createBrowse(data, rules) {
    var axes = data.browse || { products: [], groups: [], areas: [], steps: [], tools: [], tasks: [] };
    var areaById = new Map(axes.areas.map(function (area) { return [area.id, area]; }));
    var stepAreas = new Map();
    axes.tasks.forEach(function (task) {
      var key = task.product + "|" + task.step;
      if (!stepAreas.has(key)) stepAreas.set(key, new Set());
      stepAreas.get(key).add(task.area);
    });
    var allEntries = mixDictionaries(data.dictionaries);

    function areasOf(entry) {
      return (entry.areas || []).map(function (id) { return areaById.get(id); }).filter(Boolean);
    }

    /* Product, field and making step must meet in one field, not each in a different one. */
    function areaMatches(area, filters) {
      if (filters.area && filters.area !== area.id) return false;
      if (filters.group && filters.group !== area.group) return false;
      if (filters.product && area.products !== "all" && area.products.indexOf(filters.product) === -1) return false;
      if (!filters.step) return true;
      var worked = stepAreas.get(filters.product + "|" + filters.step);
      return Boolean(worked && worked.has(area.id));
    }

    function accepts(entry, filters) {
      var fields = entry.fields || {};
      if (filters.dictionary && entry.dictionary !== filters.dictionary) return false;
      if (filters.chapter && entry.chapter !== filters.chapter) return false;
      if (filters.devStage && (entry.stages || []).indexOf(filters.devStage) === -1) return false;
      if (filters.workflow && rules.workflowChapters(entry.dictionary, filters.workflow).indexOf(entry.chapter) === -1) return false;
      if (filters.domain && (fields["분야"] || []).indexOf(filters.domain) === -1) return false;
      if (filters.status && entry.status !== filters.status) return false;
      if (filters.core && fields["중요도"] !== "핵심") return false;
      if (filters.labs && !rules.hasLab(entry.id)) return false;
      if (filters.tool && (entry.tools || []).indexOf(filters.tool) === -1) return false;
      if (!filters.area && !filters.group && !filters.product && !filters.step) return true;
      return areasOf(entry).some(function (area) { return areaMatches(area, filters); });
    }

    function breadth(area) {
      return !area || area.products === "all" ? Infinity : area.products.length;
    }

    /* The most specific of the card's fields that the conditions keep: why this card is in the list. */
    function closestArea(entry, filters) {
      return areasOf(entry).filter(function (area) { return areaMatches(area, filters); })
        .sort(function (a, b) { return breadth(a) === breadth(b) ? 0 : breadth(a) - breadth(b); })[0] || null;
    }

    function isCommon(entry, filters) {
      return breadth(closestArea(entry, filters)) === Infinity;
    }

    /* A search keeps its own order. Without one, fields made for the product lead and engine-only words wait. */
    function select(pool, filters, searching) {
      var kept = pool.filter(function (entry) { return accepts(entry, filters); });
      if (searching || !filters.product) return kept;
      function rank(entry) {
        var width = breadth(closestArea(entry, filters));
        var engineOnly = !filters.tool && (entry.tools || []).length > 0;
        return (width === Infinity ? 1000 : width) * 2 + Number(engineOnly);
      }
      return kept.map(function (entry) { return { entry: entry, rank: rank(entry) }; })
        .sort(function (a, b) { return a.rank - b.rank; })
        .map(function (item) { return item.entry; });
    }

    /* The chapters of a large field, in their dictionary's order, or null when the list stays one run of cards.
       Chapters too small to head a topic share the last one. */
    function topics(entries, filters, searching) {
      var onlyField = Object.keys(filters).every(function (key) { return key === "group" || key === "area"; });
      if (searching || !filters.area || !onlyField || entries.length < TOPIC_FIELD_CARDS) return null;
      var found = [];
      var rest = [];
      data.dictionaries.forEach(function (dictionary) {
        dictionary.chapters.forEach(function (chapter) {
          var inside = entries.filter(function (entry) { return entry.dictionary === dictionary.id && entry.chapter === chapter.id; });
          if (inside.length >= TOPIC_CARDS) found.push({ title: chapter.title, entries: inside });
          else rest = rest.concat(inside);
        });
      });
      return rest.length ? found.concat({ title: "그 밖", entries: rest }) : found;
    }

    /* How many cards each choice would leave, with every other condition kept. */
    function count(pool, filters, key, values) {
      var others = without(filters, key);
      // The step picker must not lose the product it hangs on, and a new product starts without a step.
      var base = pool.filter(function (entry) { return accepts(entry, others); });
      return values.map(function (value) {
        var next = withFilter(others, key, value);
        return base.reduce(function (sum, entry) { return sum + Number(accepts(entry, next)); }, 0);
      });
    }

    return {
      axes: axes,
      allEntries: allEntries,
      accepts: accepts,
      closestArea: closestArea,
      isCommon: isCommon,
      select: select,
      topics: topics,
      count: count,
      area: function (id) { return areaById.get(id) || null; },
      hasSteps: function (product) { return axes.tasks.some(function (task) { return task.product === product; }); }
    };
  }

  createBrowse.without = without;
  createBrowse.withFilter = withFilter;

  if (typeof module === "object" && module.exports) module.exports = createBrowse;
  else root.createDictionaryBrowse = createBrowse;
})(typeof window === "undefined" ? globalThis : window);
