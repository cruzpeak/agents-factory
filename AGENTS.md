# agents-factory

The framework a new product starts from: process documents, templates, agent skills and CI checks. No application code. `README.md` says what each file is and which ones products copy; update its table when you add, move or remove a file.

## Commands

- `pnpm checks`: all process checks. Single ones: `pnpm check:design`, `check:raw-colours`, `check:personal-data`, `check:opportunities`, `check:factory-rules`.
- `pnpm test:checks`: tests of the checks.
- `pnpm sync-agents <product-dir> [--check]`: copy the shared rules into a product, or check its copy.

Run the first two before a pull request that touches `scripts/checks/`, `scripts/sync-agents.mjs`, a template the checks read, a skill or `plugin/`.

## Rules

- Follow [`plugin/AGENTS.md`](plugin/AGENTS.md), the shared rules' source, here too. Never commit on `main`: one change per branch, draft pull request into `main`. Agents never merge.
- Titles are Conventional Commits with a lowercase subject (CI checks). Descriptions say in plain words what changes for the person or agent following the process.
- This repository is the source of truth for the framework: process decisions land here as files, not only in chat.
- In the same pull request: a change to the method, or to anything products copy, adds an entry at the top of `CHANGELOG.md` (what, why, the pull request); a change to `design-template.md` or `opportunity-template.md` updates its check and tests.
- Procedures change in `plugin/playbooks/`, never in `plugin/skills/`, which only point there.
- agents-board (`cruzpeak/agents-board`) is a separate tool: link to its files, do not copy them, and keep no process documents there.
- No personal data. Interview and questionnaire answers stay outside git; summaries use labels such as "Past client A".
