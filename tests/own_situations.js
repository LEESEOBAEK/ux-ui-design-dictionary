#!/usr/bin/env node
/* Type every card's own situation sentences into the search: the card must be among the first three results or, with no
   results, among the cards asked back. Exits 1 and names each sentence that does not lead to its card.

   node tests/own_situations.js [--page FILE]
   node tests/own_situations.js --card "planning > 표제어"     only show the place of each sentence of this card (0: not among the cards shown); may be repeated
   node tests/own_situations.js --try "문장"                   only show the cards any sentence leads to, such as a new wording; may be repeated */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { parseArgs } = require("node:util");
const rank = require("../web/ux-ui-dictionary/js/02b-situation-search.js");
const fullName = require("../scripts/card_name.cjs");

const { values: options } = parseArgs({ options: {
  card: { type: "string", multiple: true, default: [] },
  try: { type: "string", multiple: true, default: [] },
  page: { type: "string", default: path.join(__dirname, "../docs/references/ux-ui-design-dictionary.html") }
} });
const html = fs.readFileSync(options.page, "utf8");
const data = JSON.parse(html.match(/<script id="ux-dictionary-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const entries = data.dictionaries.flatMap(dictionary => dictionary.entries);

function shownCards(query) {
  const { results } = rank(query, entries, "");
  return results.length ? rank.topMatches(results).map(match => match.entry) : rank.askBackCards(query, entries);
}

const names = cards => cards.map(card => card.term).join(" / ") || "nothing";

const byName = new Map(entries.map(entry => [`${entry.dictionary} > ${entry.term}`, entry]));
const chosen = options.card.map(name => fullName(name, [...byName.keys()])).map(name => [name, byName.get(name)]);
const unknown = chosen.filter(([, entry]) => !entry).map(([name]) => name);
if (unknown.length) {
  console.error(`No such card: ${unknown.join(", ")}`);
  process.exit(2);
}
for (const [name, entry] of chosen) {
  console.log(name);
  for (const sentence of entry.fields["상황 문장"] || []) {
    const cards = shownCards(sentence);
    console.log(`  ${cards.indexOf(entry) + 1} | ${sentence} => ${names(cards)}`);
  }
}
for (const sentence of options.try) console.log(`${sentence} => ${names(shownCards(sentence))}`);
if (chosen.length || options.try.length) process.exit(0);

let count = 0;
const missed = [];
for (const entry of entries) {
  for (const sentence of entry.fields["상황 문장"] || []) {
    count += 1;
    const cards = shownCards(sentence);
    if (!cards.includes(entry)) missed.push(`  ${entry.dictionary} > ${entry.term}: ${sentence} | now: ${names(cards)}`);
  }
}
console.log(`Own situation sentences that find their card: ${count - missed.length} of ${count}`);
if (missed.length) {
  console.log(["Missed:", ...missed].join("\n"));
  process.exitCode = 1;
}
