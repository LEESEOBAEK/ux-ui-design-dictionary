#!/usr/bin/env node
/* Open the built HTML in headless Chrome and measure what the other checks cannot see: sideways overflow, controls hidden
 * under something else, and control labels broken in the middle of a word.
 *
 *   node scripts/check_layout.mjs                       check every state at every width
 *   node scripts/check_layout.mjs --shots DIR           also save a picture of each
 *   node scripts/check_layout.mjs --part 1/3            check one third of the widths; check.py runs the parts side by side
 *   node scripts/check_layout.mjs --state topics,card --width 390 --dark --shots DIR
 *   node scripts/check_layout.mjs --card "planning > 표제어" --width 1280 --shots DIR     one card, in a window tall enough to show it
 *
 * Needs Chrome or Edge (CHROME_PATH overrides the search) and Node 22+. No packages. Without a browser it is skipped
 * on a personal machine and fails in CI.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import fullName from "./card_name.cjs";

const WIDTHS = [320, 390, 719, 720, 900, 1280];

// No card fits this sentence, and the one that helps is the third choice. The choices appear once typing stops.
const ASK_BACK_QUERY = "동네에 카페가 열 군데가 넘는데 우리 가게만의 색깔을 뭘로 잡아야 할지 모르겠어요";

// The answer is kept when the dialog's close event fires, which a busy computer can delay, so wait for the event itself.
const answerFirstVisit = (value) => `new Promise((done, fail) => {
  const question = document.getElementById("missed-question");
  question.addEventListener("close", done, { once: true });
  setTimeout(() => fail(Error("첫 방문 질문이 닫히지 않음")), 10000);
  question.querySelector("[value=${value}]").click();
})`;

/* Each state is run in the page on a fresh load. Add one when a screen gains a state worth guarding. */
const STATES = {
  home: "",
  group: "app.setFilters({ group: 'dev' })",
  topics: "app.setFilters({ group: 'design-art', area: 'ux-ui' })",
  product: "app.setFilters({ product: 'game', core: true }); document.querySelector('#product-guide summary').click()",
  filters: "document.querySelector('#filter-toggle').click()",
  search: "app.search('저장 버튼을 두 번 눌렀어')",
  conversion: `
    app.search("전환");
    const choices = () => document.querySelectorAll("[data-conversion]");
    if (choices().length !== 2) throw Error("전환 맥락 누락");
    for (const button of choices()) {
      button.click();
      if (app.state.activeTermId !== button.dataset.conversion) throw Error("전환 연결 오류");
      app.search("전환");
    }
    const filters = app.state.filters;
    document.querySelector("[data-dismiss-conversion]").click();
    document.querySelector("[data-more]").click();
    if (choices().length) throw Error("더 보기 후 질문 재등장");
    app.search("환불");
    app.search("전환");
    if (choices().length !== 2) throw Error("새 검색에서 질문 누락");
    document.querySelector("[data-dismiss-conversion]").click();
    if (choices().length || app.state.searchQuery !== "전환" || app.state.filters !== filters) throw Error("취소 오류");
    for (const [area, expected] of [["ux-ui", "ch08-11-view-transition"], ["marketing", "marketing:전환율 (Conversion Rate)"]]) {
      app.setFilters({area});
      if (app.getResults().entries[0]?.id !== expected) throw Error(area + " 전환 첫 결과 오류");
    }
    if (choices().length) throw Error("분야 선택 후 중복 질문");
    app.setFilters({});
  `,
  refund: `
    for (const [query, id, limit] of [
      ["주문을 취소했는데 돈이 안 들어왔어요.", "planning:환불 확인 (Refund Tracking)", 1],
      ["카드 취소했는데 청구가 남았어요", "planning:환불 확인 (Refund Tracking)", 3],
      ["결제 버튼을 두 번 눌렀어요", "dev:멱등성 (Idempotency)", 3],
      ["광고를 눌렀는데 왜 구매로 안 잡히죠?", "marketing:기여 분석 (Attribution)", 3],
      ["구매 전환", "marketing:전환율 (Conversion Rate)", 3],
      ["화면 전환", "ch08-11-view-transition", 3],
      ["환불", "planning:환불 확인 (Refund Tracking)", 1]
    ]) {
      app.search(query);
      if (!app.getResults().entries.slice(0, limit).some(e => e.id === id) ||
          document.querySelector("[data-conversion]")) throw Error(query);
    }
    app.openCard(app.getResults().entries[0]);
    const guide = document.querySelector(".card-guide");
    guide.querySelectorAll("summary").forEach(el => el.click());
    if (guide.querySelectorAll("a").length !== 5 || guide.querySelectorAll("li").length !== 3) throw Error("환불 안내 누락");
    const draft = guide.querySelector("textarea");
    draft.value += " 부분 취소입니다.";
    let copied;
    app.copyToClipboard = text => { copied = text; };
    guide.querySelector("button").click();
    if (copied !== draft.value) throw Error("편집 내용 누락");
  `,
  empty: "app.setFilters({ tool: 'unity' }); app.search('핵심 루프')",
  "ask-back": `
    app.search(${JSON.stringify(ASK_BACK_QUERY)});
    return new Promise((done) => setTimeout(done, 500)).then(() => {
      if (document.querySelectorAll(".ask-back-choice").length !== 3) throw Error("되묻기 상황 누락");
    });
  `,
  "ask-back-card": `
    app.search(${JSON.stringify(ASK_BACK_QUERY)});
    return new Promise((done) => setTimeout(done, 500)).then(() => {
      const places = () => [...document.querySelectorAll(".ask-back-choice")].map((choice) => {
        const { left, top, width, height } = choice.getBoundingClientRect();
        return [left, top + scrollY, width, height].map(Math.round).join();
      }).join(" ");
      const before = places();
      document.querySelectorAll(".ask-back-choice span")[5].click();
      if (app.state.activeTermId !== "marketing:포지셔닝 (Positioning)") throw Error("되묻기 연결 오류");
      return new Promise((done) => setTimeout(done, 300)).then(() => {
        if (innerWidth >= 720 && places() !== before) throw Error("카드를 열 때 상황 상자가 움직임: " + before + " → " + places());
      });
    });
  `,
  "first-visit": "if (!document.getElementById('missed-question').open) throw Error('첫 방문 질문 누락')",
  "first-visit-yes": `
    return ${answerFirstVisit("yes")}.then(() => {
      if (!app.readStorage("uxdict.missedSearches.v1", {}).on) throw Error("모아 두기를 골랐는데 꺼져 있음");
    });
  `,
  "first-visit-no": `
    return ${answerFirstVisit("no")}.then(() => {
      if (app.readStorage("uxdict.missedSearches.v1", { on: true }).on) throw Error("괜찮아요를 골랐는데 켜짐");
    });
  `,
  missed: `
    const click = (id) => document.getElementById(id).click();
    const later = (ms) => new Promise((done) => setTimeout(done, ms));
    const rows = () => app.readStorage("uxdict.missedSearches.v1", { rows: [] }).rows;
    const query = ${JSON.stringify(ASK_BACK_QUERY)};
    app.search(query);
    return later(1700).then(() => {
      if (rows().length) throw Error("켜기 전에 모음");
      click("missed-open-btn");
      click("missed-toggle");
      click("ask-back-none");
      if (rows().length !== 1 || rows()[0].reason !== "none") throw Error("여기 없어요 기록 누락");
      app.search("포지셔닝");
      app.openCard(app.getResults().entries[0]);
      if (rows()[0].next !== "포지셔닝" || !rows()[0].opened.startsWith("포지셔닝")) throw Error("다시 찾은 말 기록 누락");
      if (!document.getElementById("missed-panel").matches(":popover-open")) click("missed-open-btn");
      if (document.querySelectorAll(".missed-list li").length !== 1) throw Error("목록 누락");
    });
  `,
  picker: "document.querySelector('#field-picker-btn').click()",
  card: "app.openCard(app.getDictionary('dev').entries[0])",
  comparison: "app.openCard(app.getEntryById('ch05-01-empty-state'))",
  "comparison-rows": "app.openCard(app.getEntryById('ch03-06-modal-dialog'))",
  sequence: "app.openCard(app.getEntryById('game:오브젝트 풀링 (Object Pooling)')); document.querySelector('[data-card-lab]').open = true",
  cases: "app.openCard(app.getEntryById('game:터널링 (Tunneling)'))",
  basket: "app.openCard(app.getDictionary('dev').entries[0]); document.querySelector('.inspector-basket-btn').click(); app.closeCard()",
  "basket-card": "app.openCard(app.getDictionary('dev').entries[0]); document.querySelector('.inspector-basket-btn').click()",
};

const { values: options } = parseArgs({
  options: {
    card: { type: "string", multiple: true, default: [] },
    html: { type: "string" }, shots: { type: "string" }, state: { type: "string" }, width: { type: "string" },
    part: { type: "string", default: "1/1" },
    dark: { type: "boolean", default: false },
  },
});
const root = resolve(fileURLToPath(import.meta.url), "../..");
const htmlFile = resolve(options.html ?? join(root, "docs/references/ux-ui-design-dictionary.html"));
const page = pathToFileURL(htmlFile).href;
const [part, parts] = options.part.split("/").map(Number);
if (!(part >= 1 && part <= parts)) {
  console.error("--part는 1/3처럼 씁니다.");
  process.exit(2);
}
const widths = (options.width ? options.width.split(",").map(Number) : WIDTHS).filter((_, index) => index % parts === part - 1);
const cardStates = [];
if (options.card.length) {
  const data = readFileSync(htmlFile, "utf8").match(/<script id="ux-dictionary-data" type="application\/json">([\s\S]*?)<\/script>/)[1];
  const ids = new Map(JSON.parse(data).dictionaries.flatMap(({ entries }) => entries).map((entry) => [`${entry.dictionary} > ${entry.term}`, entry.id]));
  const names = options.card.map((name) => fullName(name, [...ids.keys()]));
  const unknown = names.filter((name) => !ids.has(name));
  if (unknown.length) {
    console.error(`없는 카드: ${unknown.join(", ")}`);
    process.exit(2);
  }
  for (const name of names) {
    const state = name.replace(/[^\p{L}\p{N}]+/gu, "-"); // also the picture's file name
    cardStates.push(state);
    STATES[state] = `app.openCard(app.getEntryById(${JSON.stringify(ids.get(name))}))`;
  }
}
const chosenStates = [...(options.state ? options.state.split(",") : []), ...cardStates];
const states = chosenStates.length ? chosenStates : Object.keys(STATES);
const windowHeight = (state) => (cardStates.includes(state) ? 2300 : 800); // the tallest card at 390px is about 2,260
if (states.some((name) => !(name in STATES))) {
  console.error(`모르는 상태입니다. 고를 수 있는 것: ${Object.keys(STATES).join(", ")}`);
  process.exit(2);
}

function findBrowser() {
  const programs = [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA].filter(Boolean);
  return [
    process.env.CHROME_PATH,
    ...programs.map((folder) => join(folder, "Google/Chrome/Application/chrome.exe")),
    ...programs.map((folder) => join(folder, "Microsoft/Edge/Application/msedge.exe")),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
  ].find((path) => path && existsSync(path));
}

/* Runs inside the page and returns one line for each thing that is wrong. */
async function measure() {
  const problems = [];
  document.getElementById("toast-root").style.display = "none"; // notices go away by themselves
  const name = (element) => `「${(element.getAttribute("aria-label") || element.textContent).trim().replace(/\s+/g, " ").slice(0, 30)}」`;
  const extra = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  if (extra > 0) problems.push(`화면이 옆으로 ${extra}px 넘침`);

  // While a dialog or a menu panel is open only its own controls can be used.
  const scope = document.querySelector("dialog[open], [popover]:popover-open") ||
    [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')].find((panel) => panel.checkVisibility({ visibilityProperty: true })) || document.body;
  const controls = [...scope.querySelectorAll("button, select, summary, a[href], input")].filter((element) =>
    element.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !element.disabled && !element.closest("[inert]") &&
    !element.classList.contains("skip-link") && element.offsetWidth > 1);

  for (const control of controls) {
    control.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
    const box = control.getBoundingClientRect();
    const x = box.left + box.width / 2;
    for (const y of [box.top + 6, box.top + box.height / 2, box.bottom - 6]) {
      if (y < 0 || y >= innerHeight) continue; // taller than the window
      const top = document.elementFromPoint(x, y);
      if (top && (control.contains(top) || top.contains(control) || top.closest("label")?.contains(control))) continue;
      problems.push(`${name(control)} 버튼이 ${top ? "." + (top.closest("[class]")?.className.toString().split(" ")[0] ?? top.tagName) : "화면 밖"}에 가려짐`);
      break;
    }
  }

  // Cards and rows hold sentences, which may wrap anywhere; a control's short label may not split a word.
  for (const control of controls.filter((element) => element.matches("button") && element.textContent.trim().length <= 20)) {
    const walker = document.createTreeWalker(control, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      for (const word of walker.currentNode.data.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(walker.currentNode, word.index);
        range.setEnd(walker.currentNode, word.index + word[0].length);
        const lines = new Set([...range.getClientRects()].filter((rect) => rect.width > 1).map((rect) => Math.round(rect.top)));
        if (lines.size > 1) problems.push(`${name(control)} 버튼 글자가 낱말 가운데서 꺾임`);
      }
    }
  }
  window.scrollTo(0, 0);
  return [...new Set(problems)];
}

const browserPath = findBrowser();
if (!browserPath) {
  console.log("크롬을 찾지 못해 화면 검사를 하지 못했습니다. CHROME_PATH로 위치를 알려 주세요.");
  process.exit(process.env.CI ? 1 : 0);
}

const profile = mkdtempSync(join(tmpdir(), "layout-check-"));
const browser = spawn(browserPath, [
  "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--disable-extensions",
  "--hide-scrollbars", "--force-prefers-reduced-motion", ...(process.env.CI ? ["--no-sandbox"] : []), "about:blank",
], { stdio: "ignore" });
const closed = new Promise((done) => browser.once("exit", done));
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

async function connect() {
  const portFile = join(profile, "DevToolsActivePort");
  for (let tries = 0; tries < 300; tries += 1) {
    if (existsSync(portFile)) {
      const port = readFileSync(portFile, "utf8").split("\n")[0];
      const tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((target) => target.type === "page");
      if (tab) return new WebSocket(tab.webSocketDebuggerUrl);
    }
    await wait(100);
  }
  throw new Error("크롬이 30초 안에 열리지 않았습니다.");
}

let failures = 0;
try {
  const socket = await connect();
  await new Promise((done, fail) => { socket.onopen = done; socket.onerror = fail; });
  const pending = new Map();
  let scriptErrors = [];
  let loaded = () => {};
  let nextId = 0;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) {
      const { done, fail } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) fail(new Error(message.error.message));
      else done(message.result);
    } else if (message.method === "Runtime.exceptionThrown") {
      scriptErrors.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text);
    } else if (message.method === "Page.loadEventFired") loaded();
  };
  const send = (method, params = {}) => new Promise((done, fail) => {
    pending.set(++nextId, { done, fail });
    socket.send(JSON.stringify({ id: nextId, method, params }));
  });
  const run = async (expression) => {
    const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  };
  const open = async () => {
    const ready = new Promise((done) => { loaded = done; });
    await send("Page.navigate", { url: "about:blank" });
    await ready;
    const shown = new Promise((done) => { loaded = done; });
    await send("Page.navigate", { url: page });
    await shown;
  };

  await send("Page.enable");
  await send("Runtime.enable");
  if (options.dark) await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "dark" }, { name: "prefers-reduced-motion", value: "reduce" }] });
  if (options.shots) mkdirSync(options.shots, { recursive: true });

  for (const width of widths) {
    for (const state of states) {
      await send("Emulation.setDeviceMetricsOverride", { width, height: windowHeight(state), deviceScaleFactor: 1, mobile: false });
      scriptErrors = [];
      await open();
      await run("localStorage.clear()");
      if (!state.startsWith("first-visit")) await run(`localStorage.setItem("uxdict.missedSearches.v1", '{"on":false,"rows":[]}')`);
      await open();
      await run(`(() => { const app = window.UXDictApp; ${STATES[state]} })()`);
      await wait(350);
      if (options.shots) {
        const { data } = await send("Page.captureScreenshot", { format: "png" });
        writeFileSync(join(options.shots, `${state}-${width}${options.dark ? "-dark" : ""}.png`), Buffer.from(data, "base64"));
      }
      const problems = [...await run(`(${measure})()`), ...scriptErrors.map((error) => `스크립트 오류: ${error.split("\n")[0]}`)];
      failures += problems.length;
      for (const problem of problems) console.error(`${width}px ${state}: ${problem}`);
    }
  }
  await send("Browser.close").catch(() => {});
} finally {
  await Promise.race([closed, wait(5000)]); // asked to close above; killing it at once leaves helpers still writing
  browser.kill();
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch (error) {
    console.warn(`임시 폴더를 지우지 못했습니다(검사 결과와 관계없음): ${error.message}`);
  }
}

if (failures) {
  console.error(`화면 검사에서 ${failures}곳이 걸렸습니다. --shots 폴더 --state 이름 --width 폭 으로 그림을 볼 수 있습니다.`);
  process.exit(1);
}
console.log(`OK: 화면 검사 통과(상태 ${states.length}개 × 폭 ${widths.join(", ")})`);
