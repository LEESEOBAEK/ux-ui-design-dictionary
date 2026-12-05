## Agent skills

### Issue tracker

Issues and specs are tracked as local markdown files under `.scratch/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five default canonical triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Multi-context layout (`GLOSSARY-MAP.md` at repo root: `/` dictionary app and `showcase/` visual preview album). See `docs/agents/domain.md`.

### Verification & standards

- Coding standards (review judgement calls): `CODING_STANDARDS.md`.
- Dictionary checks: see `CONTRIBUTING.md`. Showcase checks: `cd showcase && npm run build` (entry validation, typecheck, state tests, Vite build; entry protocol in `showcase/docs/adr/`).
