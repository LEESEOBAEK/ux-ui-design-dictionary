#!/usr/bin/env node
/* Type every card's own situation sentences into the search: the card must be among the first three results or, with no
   results, among the cards asked back. Exits 1 and names each sentence that does not lead to its card.

   node tests/own_situations.js [--page FILE] */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { parseArgs } = require("node:util");
const rank = require("../web/ux-ui-dictionary/js/02b-situation-search.js");

const { values: options } = parseArgs({ options: {
  page: { type: "string", default: path.join(__dirname, "../docs/references/ux-ui-design-dictionary.html") }
} });
const html = fs.readFileSync(options.page, "utf8");
const data = JSON.parse(html.match(/<script id="ux-dictionary-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const entries = data.dictionaries.flatMap(dictionary => dictionary.entries);

let count = 0;
const missed = [];
for (const entry of entries) {
  for (const sentence of entry.fields["상황 문장"] || []) {
    count += 1;
    const { results } = rank(sentence, entries, "");
    const cards = results.length ? rank.topMatches(results).map(match => match.entry) : rank.askBackCards(sentence, entries);
    if (!cards.includes(entry)) missed.push(`  ${entry.dictionary} > ${entry.term}: ${sentence} | now: ${cards.map(card => card.term).join(" / ") || "nothing"}`);
  }
}
console.log(`Own situation sentences that find their card: ${count - missed.length} of ${count}`);
if (missed.length) {
  console.log(["Missed:", ...missed].join("\n"));
  process.exitCode = 1;
}
