## Agent skills

### Issue tracker

Issues live in GitHub Issues (`fskinner/ts-refresher`) via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Drill workflow

- Never write a drill solution or edit `src/` in a drill unless the user has submitted their own for review. Hints (nudges) are questions or pointers, never code.
- Don't open or quote `hidden/` until the user asks for a review.
- Reference solutions live outside the repo; don't commit them.
