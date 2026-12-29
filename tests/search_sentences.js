#!/usr/bin/env node
/* Run the search code on the built page's cards with every sentence in search_sentences.json and compare with what was found when it was last recorded.

   A sentence is found when one of its answers is among the first three results or, with no results, among the cards asked back.
   Exits 1 when a sentence recorded as found is lost, or when an answer no longer names a card.

   node tests/search_sentences.js            compare
   node tests/search_sentences.js --record   write what the search finds now into the sentence list
   --page FILE, --sentences FILE             use another built page or sentence list */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { parseArgs } = require("node:util");
const rank = require("../web/ux-ui-dictionary/js/02b-situation-search.js");

const { values: options } = parseArgs({ options: {
  record: { type: "boolean", default: false },
  page: { type: "string", default: path.join(__dirname, "../docs/references/ux-ui-design-dictionary.html") },
  sentences: { type: "string", default: path.join(__dirname, "search_sentences.json") }
} });

const html = fs.readFileSync(options.page, "utf8");
const data = JSON.parse(html.match(/<script id="ux-dictionary-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const entries = data.dictionaries.flatMap(dictionary => dictionary.entries);
const sentences = JSON.parse(fs.readFileSync(options.sentences, "utf8"));

/* An answer may leave out the original word: "인페인팅" names "인페인팅 (Inpainting)". */
const answerNamesCard = (answer, entry) => entry.term === answer || entry.term.startsWith(answer + " (");

function shownCards(query) {
  const { results } = rank(query, entries, "");
  return results.length ? rank.topMatches(results).map(match => match.entry) : rank.askBackCards(query, entries);
}

const hasCard = answer => entries.some(entry => answerNamesCard(answer, entry));
const stale = sentences.filter(sentence => !sentence.answers.every(hasCard));
if (stale.length) {
  console.log("No card has these names. After a rename, change the answers in the sentence list:");
  stale.forEach(sentence => console.log(`  ${sentence.answers.filter(answer => !hasCard(answer)).join(", ")} <= ${sentence.query}`));
  process.exit(1);
}

const lost = [];
const gained = [];
const now = sentences.map(sentence => {
  const cards = shownCards(sentence.query);
  const found = cards.some(entry => sentence.answers.some(answer => answerNamesCard(answer, entry)));
  const line = `  ${sentence.query} => ${sentence.answers.join(", ")} | now: ${cards.map(entry => entry.term).join(" / ") || "nothing"}`;
  if (sentence.found && !found) lost.push(line);
  if (!sentence.found && found) gained.push(line);
  return { ...sentence, found };
});

const count = list => list.filter(sentence => sentence.found).length;
console.log(`Search sentences found: ${count(sentences)} -> ${count(now)} of ${now.length}, lost ${lost.length}, gained ${gained.length}`);
if (lost.length) console.log(["Lost:", ...lost].join("\n"));
if (gained.length) console.log(["Gained:", ...gained].join("\n"));

if (options.record) {
  fs.writeFileSync(options.sentences, "[\n" + now.map(sentence => JSON.stringify(sentence)).join(",\n") + "\n]\n");
} else {
  if (lost.length || gained.length) console.log("Accept these with: node tests/search_sentences.js --record");
  if (lost.length) process.exitCode = 1;
}
