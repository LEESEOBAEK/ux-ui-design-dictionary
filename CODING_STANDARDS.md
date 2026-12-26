# Coding Standards

Review-time judgement calls for this multi-context repository (`/` dictionary app and `showcase/` visual preview album). Mechanical rules live in `scripts/validate_dictionary_html.py`, `scripts/validate_job_pages.py` and `showcase/scripts/validate-entries.mjs`; add new mechanical rules there rather than here.

## Context boundaries

- **Dictionary app (`/`)**: Zero-dependency Python build (`CONTRIBUTING.md`). Keep all runtime assets self-contained in each output HTML (ADR-0005: the dictionary app and one file per job).
- **Showcase (`showcase/`)**: Static Vite + TypeScript shell with iframe-isolated entries (`showcase/docs/adr/0001-iframe-isolated-entries-static-shell.md`, `0002-entry-motion-and-theme-protocol.md`). Apply shared accessibility/motion discipline (no `transition: all`, honor `prefers-reduced-motion`). The dictionary bundle budget in ADR-0001 applies to `/`.

## Domain vocabulary

- Match the active context's `GLOSSARY.md` (`GLOSSARY-MAP.md`) in all user-facing copy, tooltips, badges, and headings. Avoid `_Avoid_` synonyms.

## Dictionary app (`web/ux-ui-dictionary/`)

- **One diagram kit**: Card diagrams in every dictionary draw with the helpers in `js/06a-diagram-kit.js` (`visuals.diagramKit`). A per-dictionary visuals file holds only its `register(...)` calls; a new drawing helper goes into the kit. Enforced by `tests/test_diagram_kit_rule.py` (run by `python scripts/check.py`): a `js/*visuals*.js` file may declare no named function other than `register`. This is a source lint for the rule, not a behaviour test.
- **One answer for which visual a card gets**: Whether a card shows a static card diagram or UX chapter art is decided by `window.UXDictVisuals.usesStaticVisual(entry)`. Rendering code that needs that answer calls the predicate rather than comparing `entry.dictionary` inline. (Features that exist in only one dictionary, such as the developer workflow filters, compare the id directly.)
- **One table per dictionary in the built-HTML test**: Per-chapter checks (situation search, related links, source href, representative link) run from one data table per dictionary in `tests/test_validate_dictionary_html.py`. A new card or chapter adds a row; a second copy of the search-and-follow steps is a review finding.
- **Every source claim lives on the cited page**: Each number, date, author and recommendation in a card's `실무 기준` must appear on the exact page its link points to. A claim found on a sibling page (e.g. HIG Accessibility rather than HIG Motion) cites that page; a source's hedged reading stays hedged. Compare each new claim with the original sentence quoted in its audit entry's `notes`, then spot-check the most specific ones against the live page (`docs/agents/primary-sources.md` shows how to read each site); an unsupported or misattributed claim, or a new claim with no quoted sentence, is a review finding.
- **Shared diagram styles stay scoped**: Styles for the diagram kit are written under `.dev-diagram` (the class every kit diagram carries, in all four dictionaries), so a class name such as `.box` never restyles the app around it.
- **`[hidden]` must win over `display`**: An element that is toggled with the `hidden` attribute and also gets `display: flex` or `grid` needs a matching `[hidden] { display: none }` rule; otherwise it stays on screen.
- **Shared UI asks the app which dictionary is open**: Features that work in every dictionary read `app.state.dictionaryId` and switch with `app.selectDictionary(...)`. They keep no second copy of the current dictionary and do not assume UX is open.
- **Re-rendering keeps keyboard focus**: Code that replaces the markup holding the focused element moves focus to the matching new element (or to the part that just appeared). Panels that are off screen are `inert`. Look for this whenever a change assigns `innerHTML` from a click or key handler.
- **Test behaviour, not source shape**: Tests that check what the JS registers or renders run it in `node:vm` (see the developer 1:1 visuals test). Reading a JS file as text and matching a regex breaks when the code is refactored without changing behaviour.

## Job pages (`docs/jobs/`, `web/job-page/`)

- **Cited rows carry the whole line**: Every fact and instruction in a line marked `[근거: …]` must follow from the 원문문장 of the rows it cites, tool names included. `scripts/check_evidence_quotes.py` proves a quote exists; the review judges whether it supports the claim. A line whose rows cover only part of it needs another row or `[사이트 제안]`.
- **Every source line reaches the page or stops the build**: New syntax in `scripts/job_source.py` comes with a rejection for the misspelled and misplaced forms of it, and a test in `tests/test_job_pages.py` for each.

## Showcase shell (`showcase/src/`)

- **Pure state over DOM-coupled mutations**: Keep state transitions, filtering, URL construction, and badge branching in `showcase/src/state.ts` so `npm run test` covers them directly. Leave DOM binding and rendering in `showcase/src/main.ts`.
- **Single source for repeated markup**: Extract a render helper when the same UI block (e.g. token list, badge) appears in two or more views (album, live stage, compare overlay).
- **Explicit capability branching**: Distinguish `sourceType === 'external'` from local entries with `supportsThemeSync: false` or `supportsMotionControl: false`; never render inert controls or misleading external-URL copy for local entries.
- **Single-card playback invariant**: Keep every playback source (explicit `▶` toggle and pointer/focus loupe) in `AppState`, clear both when opening the live stage/compare overlay, scrolling a card out of view, or navigating via `hashchange`, keep button UI (`aria-pressed`, `aria-label`) synchronized with the iframe state, and never let touch `focusin` or reduced-motion loupe override the explicit `▶` toggle.
