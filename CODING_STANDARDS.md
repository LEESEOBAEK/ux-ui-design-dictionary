# Coding Standards

Review-time judgement calls for this multi-context repository (`/` dictionary app and `showcase/` visual preview album). Mechanical rules live in `scripts/validate_dictionary_html.py` and `showcase/scripts/validate-entries.mjs`; add new mechanical rules there rather than here.

## Context boundaries

- **Dictionary app (`/`)**: Zero-dependency Python build (`CONTRIBUTING.md`). Keep all runtime assets self-contained in the single output HTML.
- **Showcase (`showcase/`)**: Static Vite + TypeScript shell with iframe-isolated entries (`showcase/docs/adr/0001-iframe-isolated-entries-static-shell.md`, `0002-entry-motion-and-theme-protocol.md`). Apply shared accessibility/motion discipline (no `transition: all`, honor `prefers-reduced-motion`), while scoping dictionary-only bundle budgets (`<= 1.50 MiB`) to `/`.

## Domain vocabulary

- Match the active context's `GLOSSARY.md` (`GLOSSARY-MAP.md`) in all user-facing copy, tooltips, badges, and headings. Avoid `_Avoid_` synonyms.

## Showcase shell (`showcase/src/`)

- **Pure state over DOM-coupled mutations**: Keep state transitions, filtering, URL construction, and badge branching in `showcase/src/state.ts` so `npm run test` covers them directly. Leave DOM binding and rendering in `showcase/src/main.ts`.
- **Single source for repeated markup**: Extract a render helper when the same UI block (e.g. token list, badge) appears in two or more views (album, live stage, compare overlay).
- **Explicit capability branching**: Distinguish `sourceType === 'external'` from local entries with `supportsThemeSync: false` or `supportsMotionControl: false`; never render inert controls or misleading external-URL copy for local entries.
- **Single-card playback invariant**: Keep every playback source (explicit `▶` toggle and pointer/focus loupe) in `AppState`, clear both when opening the live stage/compare overlay, scrolling a card out of view, or navigating via `hashchange`, keep button UI (`aria-pressed`, `aria-label`) synchronized with the iframe state, and never let touch `focusin` or reduced-motion loupe override the explicit `▶` toggle.
