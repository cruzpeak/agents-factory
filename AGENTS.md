# agents-factory

The framework a new product starts from: process documents, templates, agent skills and CI checks. No application code. `README.md` says what each file is and which ones products copy; update its table when you add, move or remove a file.

## Commands

- `pnpm checks`: all process checks. Single ones: `pnpm check:design`, `check:raw-colours`, `check:personal-data`, `check:opportunities`, `check:factory-rules`.
- `pnpm test:checks`: tests of the checks and of the governance gate.
- `pnpm sync-agents <product-dir> [--check]`: copy the shared rules, the `evidence` skill and the governance kit into a product, or check its copy. `--only rules` or `--only governance` does one part ([`plugin/README.md`](plugin/README.md), [`governance/README.md`](governance/README.md)).

Run the first two before a pull request that touches `scripts/checks/`, `scripts/sync-agents.mjs`, a template the checks read, a skill, `plugin/` or `governance/`.

## Rules

- Follow [`plugin/AGENTS.md`](plugin/AGENTS.md), the shared rules' source, here too. Never commit on `main`: one change per branch, draft pull request into `main`. Agents never merge.
- Before you claim something is verified, done or ready, or review someone else's claim, read [`.agents/skills/evidence/SKILL.md`](.agents/skills/evidence/SKILL.md). Label claims VERIFIED, REPORTED or UNKNOWN; the pull request template has the sections.
- Titles are Conventional Commits with a lowercase subject (CI checks). Descriptions say in plain words what changes for the person or agent following the process.
- This repository is the source of truth for the framework: process decisions land here as files, not only in chat.
- In the same pull request: a change to the method, or to anything products copy, adds an entry at the top of `CHANGELOG.md` (what, why, the pull request); a change to `design-template.md` or `opportunity-template.md` updates its check and tests.
- Procedures change in `plugin/playbooks/`, never in `plugin/skills/`, which only point there.
- agents-board (`cruzpeak/agents-board`) is a separate tool: link to its files, do not copy them, and keep no process documents there.
- No personal data. Interview and questionnaire answers stay outside git; summaries use labels such as "Past client A".
- The governance kit in `governance/` runs in the products, not here. The gate judges untrusted pull requests with the product's token: it only reads, runs nothing from the pull request, and uses no packages. Keep it that way, and add a test for every way around it that you find.
