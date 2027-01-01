## Agent skills

When the user invokes a `$<name>` or `/<name>` skill not listed in available skills, check `$HOME/.gemini/skills/` and `$HOME/.agents/skills*` before reporting it missing.

### Issue tracker

Issues and specs are tracked as local markdown files under `.scratch/`. See `docs/agents/issue-tracker.md`. Start any multi-step implementation by writing its issue file (request quote, completion criteria, checklist) so an interrupted run can resume from it.

### Triage labels

Uses the five default canonical triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Multi-context layout (`GLOSSARY-MAP.md` at repo root: `/` dictionary app and `showcase/` visual preview album). See `docs/agents/domain.md`.

### Classification

Every card has one home field. Before adding, renaming or moving a card, or adding or changing a field, follow `docs/agents/classification.md`.

### Card work

Before making a card or changing what one says, follow `docs/agents/card-work.md`: the order of steps, and when each is done.

### Card care

Every card records when its sources were last opened. Before re-checking cards, adding a card, or planning a new dictionary, follow `docs/agents/card-care.md`.

### Verification & standards

- Coding standards (review judgement calls): `CODING_STANDARDS.md`.
- Dictionary checks: `python scripts/check.py` (build → contract → classification → card care → tests → screens in Chrome; the last two read the built HTML). Details in `CONTRIBUTING.md`. Showcase checks: `cd showcase && npm run build` (entry validation, typecheck, state tests, Vite build; entry protocol in `showcase/docs/adr/`).

### Communication

Reply in plain, short Korean using `GLOSSARY.md` terms; explain technical metrics (IDF, SHA-256, regression) in everyday words.
