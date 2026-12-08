/* Situation search shared by the inline field and command palette. */
(function (root) {
  "use strict";

  function normalize(text) {
    return text.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}]/gu, "");
  }

  function situationText(text) {
    return normalize(text).replace(/(?:고싶(?:어요?|습니다)|해줘(?:요)?|해주세요)$/u, "");
  }

  function bigrams(text) {
    var parts = new Set();
    for (var i = 0; i + 1 < text.length; i += 1) parts.add(text.slice(i, i + 2));
    return parts;
  }

  function rankSituations(query, entries, activeDictionary) {
    var queryText = normalize(query);
    var queryParts = bigrams(situationText(query));
    if (!queryText) return { results: [], neighbors: [] };
    var results = [];

    entries.forEach(function (entry) {
      var fields = entry.fields || {};
      var best = null;
      ["상황 문장", "별칭"].forEach(function (kind) {
        (fields[kind] || []).forEach(function (text) {
          var normalized = kind === "별칭" ? normalize(text) : situationText(text);
          if (!normalized) return;
          var overlap = [];
          bigrams(normalized).forEach(function (part) {
            if (queryParts.has(part)) overlap.push(part);
          });
          var score = overlap.length / Math.max(1, queryParts.size);
          if (kind === "별칭" && queryText.includes(normalized)) {
            score = Math.max(0.8, score);
          }
          if (score >= 0.2 && (!best || score > best.score)) {
            best = { entry: entry, text: text, kind: kind, score: score, overlap: overlap };
          }
        });
      });
      if (best) results.push(best);
    });

    results.sort(function (a, b) {
      return Number(b.entry.dictionary === activeDictionary) - Number(a.entry.dictionary === activeDictionary) ||
        b.score - a.score || a.entry.term.localeCompare(b.entry.term, "ko");
    });

    var seen = new Set(results.flatMap(function (result) { return [result.entry.id, result.entry.term]; }));
    var neighbors = [];
    results.forEach(function (result) {
      (result.entry.fields["헷갈리는 말"] || []).forEach(function (item) {
        if (seen.has(item.targetId) || seen.has(item.term)) return;
        seen.add(item.targetId || item.term);
        seen.add(item.term);
        neighbors.push(item);
      });
    });
    return { results: results, neighbors: neighbors };
  }

  if (typeof module === "object" && module.exports) module.exports = rankSituations;
  else root.rankDictionarySituations = rankSituations;
})(typeof window === "undefined" ? globalThis : window);
