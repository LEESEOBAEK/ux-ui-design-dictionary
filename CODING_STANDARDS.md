# Coding Standards

Review-time judgement calls for this multi-context repository (`/` dictionary app and `showcase/` visual preview album). Mechanical rules live in `scripts/check_card_parts.py` (what a card lacks outside its Markdown), `scripts/validate_dictionary_html.py` (built HTML), `scripts/check_classification.py` (fields and card homes), `scripts/check_card_care.py` (sources and check dates), `scripts/check_layout.mjs` (overflow, covered controls, broken labels), `scripts/check_sources.py` (dead links and quotes missing from their pages; needs the internet, run by hand) and `showcase/scripts/validate-entries.mjs`; add new mechanical rules there rather than here.

## Context boundaries

- **Dictionary app (`/`)**: Zero-dependency Python build (`CONTRIBUTING.md`). Keep all runtime assets self-contained in the single output HTML.
- **Showcase (`showcase/`)**: Static Vite + TypeScript shell with iframe-isolated entries (`showcase/docs/adr/0001-iframe-isolated-entries-static-shell.md`, `0002-entry-motion-and-theme-protocol.md`). Apply shared accessibility/motion discipline (no `transition: all`, honor `prefers-reduced-motion`). The dictionary bundle budget in ADR-0001 applies to `/`.

## Domain vocabulary

- Match the active context's `GLOSSARY.md` (`GLOSSARY-MAP.md`) in all user-facing copy, tooltips, badges, and headings. Avoid `_Avoid_` synonyms.

## Dictionary app (`web/ux-ui-dictionary/`)

- **One diagram kit**: Card diagrams in every dictionary draw with the helpers in `js/06a-diagram-kit.js` (`visuals.diagramKit`). A per-dictionary visuals file holds only its `register(...)` calls; a new drawing helper goes into the kit. Enforced by `tests/test_diagram_kit_rule.py` (run by `python scripts/check.py`): a `js/*visuals*.js` file may declare no named function other than `register`. This is a source lint for the rule, not a behaviour test.
- **A scene is whole without a click**: Scene diagrams (`js/06e-scene-kit.js`, data in `js/16c-card-scenes.js`) show every picture at once, because look-alikes must be compared and steps read in order. Each picture has a sentence that says the same thing; movement goes in the card's lab, and anything that starts by itself stops within five seconds (WCAG 2.2.2).
- **One answer for which visual a card gets**: Whether a card shows a static card diagram or UX chapter art is decided by `window.UXDictVisuals.usesStaticVisual(entry)`. Rendering code that needs that answer calls the predicate rather than comparing `entry.dictionary` inline. (Features that exist in only one dictionary, such as the developer workflow filters, compare the id directly.)
- **One table per dictionary in the built-HTML test**: Per-chapter checks (situation search, related links, source href, representative link) run from one data table per dictionary in `tests/test_validate_dictionary_html.py`. A new card or chapter adds a row; a second copy of the search-and-follow steps is a review finding.
- **Every source claim lives on the cited page**: Each number, date, author and recommendation in a card's `실무 기준` must appear on the exact page its link points to. A claim found on a sibling page (e.g. HIG Accessibility rather than HIG Motion) cites that page; a source's hedged reading stays hedged. Compare each new claim with the original sentence quoted in its audit entry's `notes`, then spot-check the most specific ones against the live page (`docs/agents/primary-sources.md` shows how to read each site); an unsupported or misattributed claim, or a new claim with no quoted sentence, is a review finding. Someone who did not write the card makes this comparison.
- **Shared diagram styles stay scoped**: Styles for the diagram kit are written under `.dev-diagram` (the class every kit diagram carries, in all four dictionaries), so a class name such as `.box` never restyles the app around it.
- **`[hidden]` must win over `display`**: An element that is toggled with the `hidden` attribute and also gets `display: flex` or `grid` needs a matching `[hidden] { display: none }` rule; otherwise it stays on screen.
- **Shared UI asks the app which dictionary is open**: Features that work in every dictionary ask `app.getContextDictionary()` and narrow with `app.setFilter("dictionary", id)`. They keep no second copy of the current dictionary and do not assume UX is open.
- **Re-rendering keeps keyboard focus**: Code that replaces the markup holding the focused element moves focus to the matching new element (or to the part that just appeared). Panels that are off screen are `inert`. Look for this whenever a change assigns `innerHTML` from a click or key handler.
- **A chosen filter shows in one place**: The current choice appears once, on the control that sets it (a selected tab, the button that names it). A heading, chip or card line that repeats it is a review finding.
- **Side-by-side groups share a start line**: Blocks next to each other (list and detail, fields and filters) begin at the same height, and stacked blocks begin at the same left edge. Compare pictures from `check_layout.mjs --shots` at 390 and 1280.
- **Test behaviour, not source shape**: Tests that check what the JS registers or renders run it in `node:vm` (see the developer 1:1 visuals test). Reading a JS file as text and matching a regex breaks when the code is refactored without changing behaviour.
- **Instruction comparisons stay on one scenario and keep safety requirements**: In a card's `지시 비교`, keep `나쁜 지시`, `부족한 지시`, and `좋은 지시` on the same situation and target so the contrast holds, and preserve existing accessibility or safety requirements when strengthening `좋은 지시`.

## Showcase shell (`showcase/src/`)

- **Pure state over DOM-coupled mutations**: Keep state transitions, filtering, URL construction, and badge branching in `showcase/src/state.ts` so `npm run test` covers them directly. Leave DOM binding and rendering in `showcase/src/main.ts`.
- **Single source for repeated markup**: Extract a render helper when the same UI block (e.g. token list, badge) appears in two or more views (album, live stage, compare overlay).
- **Explicit capability branching**: Distinguish `sourceType === 'external'` from local entries with `supportsThemeSync: false` or `supportsMotionControl: false`; never render inert controls or misleading external-URL copy for local entries.
- **Single-card playback invariant**: Keep every playback source (explicit `▶` toggle and pointer/focus loupe) in `AppState`, clear both when opening the live stage/compare overlay, scrolling a card out of view, or navigating via `hashchange`, keep button UI (`aria-pressed`, `aria-label`) synchronized with the iframe state, and never let touch `focusin` or reduced-motion loupe override the explicit `▶` toggle.
