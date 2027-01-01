#!/usr/bin/env node
/* Show which cards the built dictionary finds for each sentence.
   node .claude/skills/paper-reading/search.js "문장" "문장" */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "../../..");
const rank = require(path.join(root, "web/ux-ui-dictionary/js/02b-situation-search.js"));
const html = fs.readFileSync(path.join(root, "docs/references/ux-ui-design-dictionary.html"), "utf8");
const data = JSON.parse(html.match(/<script id="ux-dictionary-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const entries = data.dictionaries.flatMap(dictionary => dictionary.entries);
for (const query of process.argv.slice(2)) {
  const { results } = rank(query, entries, "");
  const cards = results.length ? rank.topMatches(results).map(match => match.entry) : rank.askBackCards(query, entries);
  console.log(`${results.length ? "바로" : "되묻기"} | ${query} => ${cards.map(entry => entry.term).join(" / ") || "없음"}`);
}
