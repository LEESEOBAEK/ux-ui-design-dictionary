/* Situation search shared by the inline field and command palette. */
(function (root) {
  "use strict";

  var MIN_SCORE = 0.3;
  // Too weak to show as a result, but close enough to ask "is this your situation?" about. About half of these are wrong.
  var ASK_BACK_MIN_SCORE = 0.15;
  var TOP_COUNT = 3;
  var RELATIVE_CUTOFF = 0.5;
  var NAME_BONUS = 0.3;
  var FIRST_SYLLABLE_WEIGHT = 0.3;
  var LENGTH_PENALTY = 0.3;
  // Fixed, not measured: a live average would lift every other card's score whenever one card gains text.
  var TYPICAL_CARD_SIZE = 150;
  // A little below 1, so a card that uses the searcher's own word comes first.
  var SAME_MEANING_WEIGHT = 0.8;
  // Words people swap freely. Leave out a word that means something else on some cards ("배포", "갱신", "리포트").
  var SAME_MEANING = [
    ["출시", "오픈", "런칭", "론칭"],
    ["고객", "손님"],
    ["사용자", "유저"],
    ["휴대폰", "핸드폰", "스마트폰"],
    ["홈페이지", "웹사이트"],
    ["오류", "에러"],
    ["회의", "미팅"],
    ["일정", "스케줄"],
    ["마감", "데드라인"],
    ["비밀번호", "패스워드"],
    ["내려받", "다운로드", "다운받"],
    ["댓글", "코멘트"],
    ["이모티콘", "이모지"]
  ];
  // Fixed names where such a word means something else: "오픈 웨이트" has nothing to do with a launch.
  var FIXED_NAME = /오픈(?= (?:웨이트|퀘스천))/gu;
  // Particles and endings carry no topic, so "버튼이" and "버튼을" compare as the same word.
  var WORD_ENDING = /(?:으로는|에서는|에서만|에게는|으로|에서|에게|까지|부터|처럼|보다|하고|이나|라고|는데|은데|인데|했는데|습니다|합니다|입니다|세요|어요|아요|나요|네요|이|가|을|를|은|는|에|의|도|만|와|과|로|고|며|면|요|다|서)$/u;

  function lower(text) {
    return text.toLowerCase().normalize("NFC");
  }

  function compact(text) {
    return lower(text).replace(/[^\p{L}\p{N}]/gu, "");
  }

  function latinWords(text) {
    return " " + (lower(text).match(/[a-z0-9]+/g) || []).join(" ") + " ";
  }

  function words(text) {
    var chunks = lower(text).match(/[a-z0-9]+|[^\P{L}a-z]+/gu) || [];
    return chunks.map(function (word) {
      if (/^[a-z0-9]/.test(word)) return word;
      var stem = word.replace(WORD_ENDING, "");
      return stem.length >= 2 ? stem : word;
    });
  }

  /* Latin words stay whole; Korean words become two-letter pieces plus a weak first-syllable piece ("밀린다" ~ "밀려"). */
  function pieces(word) {
    if (/^[a-z0-9]/.test(word)) return word.length > 1 && !/^\d+$/.test(word) ? [word] : [];
    var parts = [];
    for (var i = 0; i + 1 < word.length; i += 1) parts.push(word.slice(i, i + 2));
    parts.push("^" + word[0]);
    return parts;
  }

  /* Pieces of the words that mean the same as a word in the text. Without the first syllable: "유저" would make "유튜브" look common. */
  function sameMeaningPieces(text) {
    var found = words(text);
    return SAME_MEANING.flatMap(function (group) {
      var used = group.filter(function (member) {
        return found.some(function (word) { return word.startsWith(member) && !word.startsWith("오픈소스"); });
      });
      if (!used.length) return [];
      return group.filter(function (member) { return !used.includes(member); }).flatMap(pieces)
        .filter(function (part) { return part[0] !== "^"; });
    });
  }

  function termNames(term) {
    return term.split(/[(),/·&]/).map(function (name) {
      return name.replace(/`/g, "").trim();
    }).filter(function (name) { return name.length > 1; });
  }

  var cardCache = new WeakMap();
  function readCard(entry) {
    var cached = cardCache.get(entry);
    if (cached) return cached;
    var fields = entry.fields || {};
    var texts = [];
    var weights = new Map();
    var sameMeaning = new Map();
    function add(kind, text, weight, hidden) {
      if (!text) return;
      text.split(/(?<=[.!?])\s+/).forEach(function (sentence) {
        var plain = sentence.replace(FIXED_NAME, " ");
        var parts = new Set(words(plain).flatMap(pieces));
        if (!hidden) texts.push({ kind: kind, text: sentence.replace(/`/g, ""), parts: parts });
        parts.forEach(function (part) { weights.set(part, Math.max(weight, weights.get(part) || 0)); });
        sameMeaningPieces(plain).forEach(function (part) {
          sameMeaning.set(part, Math.max(weight * SAME_MEANING_WEIGHT, sameMeaning.get(part) || 0));
        });
      });
    }
    (fields["상황 문장"] || []).forEach(function (text) { add("상황 문장", text, 1); });
    (fields["별칭"] || []).forEach(function (text) { add("별칭", text, 1); });
    termNames(entry.term).forEach(function (name) { add("표제어", name, 1); });
    add("보이는 모습", fields["보이는 모습"], 1);
    add("정의", entry.description, 1);
    (fields["지시 비교"] || []).forEach(function (item) {
      // A bad instruction shown on a result line would read like advice, so only good ones are shown.
      add("지시 비교", item.text, 1, item.kind !== "good");
      add("지시 비교", item.result, 1, true);
    });
    (fields["헷갈리는 말"] || []).forEach(function (item) { add("헷갈리는 말", item.hint, 0.6); });
    // Counted before the added words, so having many of them does not make a card look long.
    var size = weights.size;
    sameMeaning.forEach(function (weight, part) { weights.set(part, Math.max(weight, weights.get(part) || 0)); });
    var card = { texts: texts, weights: weights, size: size };
    cardCache.set(entry, card);
    return card;
  }

  /* A name or alias written inside the query. Latin names must match whole words; short Korean names are too common. */
  function mentionedName(entry, queryText, queryLatin) {
    var aliases = ((entry.fields || {})["별칭"] || []).map(function (text) { return { kind: "별칭", text: text, min: 2 }; });
    var names = termNames(entry.term).map(function (text) { return { kind: "표제어", text: text, min: 3 }; });
    return aliases.concat(names).find(function (name) {
      var key = compact(name.text);
      if (/^[a-z0-9]+$/.test(key)) return key.length > 1 && queryLatin.includes(latinWords(name.text));
      return key.length >= name.min && queryText.includes(key);
    });
  }

  /* Adjacent letter pairs, which is what the result line highlights. */
  function letterPairs(parts) {
    var pairs = new Set();
    parts.forEach(function (part) {
      if (part[0] === "^") return;
      for (var i = 0; i + 1 < part.length; i += 1) pairs.add(part.slice(i, i + 2));
    });
    return Array.from(pairs);
  }

  function rankSituations(query, entries, activeDictionary, minScore = MIN_SCORE) {
    var queryText = compact(query);
    if (!queryText) return { results: [], neighbors: [] };
    var queryLatin = latinWords(query);
    var queryWords = Array.from(new Set(words(query))).map(pieces).filter(function (parts) { return parts.length; });
    var queryParts = Array.from(new Set(queryWords.flat()));
    // Most of the words must appear on the card, so one shared word does not make a match.
    // One-syllable words ("두", "번") have no pair to match and do not count.
    var pairedWords = queryWords.filter(function (parts) { return parts.some(function (part) { return part[0] !== "^"; }); });
    var wordsNeeded = Math.min(3, Math.ceil(pairedWords.length * 2 / 3));

    var cards = entries.map(readCard);
    var rarity = new Map(queryParts.map(function (part) {
      var count = cards.filter(function (card) { return card.weights.has(part); }).length;
      var value = Math.log(1 + (cards.length - count + 0.5) / (count + 0.5));
      return [part, part[0] === "^" ? value * FIRST_SYLLABLE_WEIGHT : value];
    }));
    function total(parts) {
      return parts.reduce(function (sum, part) { return sum + rarity.get(part); }, 0);
    }
    var queryTotal = total(queryParts) || 1;

    var results = [];
    entries.forEach(function (entry, index) {
      var card = cards[index];
      var name = mentionedName(entry, queryText, queryLatin);
      var matchedWords = pairedWords.filter(function (parts) {
        return parts.some(function (part) { return part[0] !== "^" && card.weights.has(part); });
      }).length;
      if (!name && (!matchedWords || matchedWords < wordsNeeded)) return;

      var score = queryParts.reduce(function (sum, part) {
        return sum + rarity.get(part) * (card.weights.get(part) || 0);
      }, 0) / queryTotal / (1 - LENGTH_PENALTY + LENGTH_PENALTY * card.size / TYPICAL_CARD_SIZE);
      if (name) score += NAME_BONUS;
      if (score < minScore) return;

      var best = null;
      card.texts.forEach(function (item) {
        var overlap = queryParts.filter(function (part) { return item.parts.has(part); });
        var value = total(overlap);
        if (value > 0 && (!best || value > best.value)) best = { item: item, overlap: overlap, value: value };
      });
      var shown = best ? best.item : name || card.texts[0];
      results.push({
        entry: entry, text: shown.text, kind: shown.kind, score: score,
        overlap: best ? letterPairs(best.overlap) : []
      });
    });

    var topScore = results.reduce(function (top, result) { return Math.max(top, result.score); }, 0);
    results = results.filter(function (result) { return result.score >= topScore * RELATIVE_CUTOFF; });
    results.sort(function (a, b) {
      return Number(b.entry.dictionary === activeDictionary) - Number(a.entry.dictionary === activeDictionary) ||
        b.score - a.score || a.entry.term.localeCompare(b.entry.term, "ko");
    });

    var seen = new Set(results.flatMap(function (result) { return [result.entry.id, result.entry.term]; }));
    var neighbors = [];
    results.forEach(function (result) {
      ((result.entry.fields || {})["헷갈리는 말"] || []).forEach(function (item) {
        if (seen.has(item.targetId) || seen.has(item.term)) return;
        seen.add(item.targetId || item.term);
        seen.add(item.term);
        neighbors.push(item);
      });
    });
    return { results: results, neighbors: neighbors };
  }

  /* The best matches whichever dictionary is open. */
  rankSituations.topMatches = function (results) {
    return results.slice().sort(function (a, b) {
      return b.score - a.score || a.entry.id.localeCompare(b.entry.id);
    }).slice(0, TOP_COUNT);
  };

  rankSituations.askBackCards = function (query, entries) {
    return rankSituations.topMatches(rankSituations(query, entries, "", ASK_BACK_MIN_SCORE).results)
      .map(function (match) { return match.entry; });
  };

  if (typeof module === "object" && module.exports) module.exports = rankSituations;
  else root.rankDictionarySituations = rankSituations;
})(typeof window === "undefined" ? globalThis : window);
