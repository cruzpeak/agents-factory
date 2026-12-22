# agents-factory

The framework and template a new product starts from: process documents, templates, agent skills (`.claude/skills/`) and the CI checks (`scripts/checks/`). No application code. `README.md` says what each file is and which ones a new product copies.

## Commands

- `pnpm install`
- `pnpm checks`: the process checks (`pnpm check:design`, `check:raw-colours`, `check:personal-data`, `check:opportunities`, `check:factory-rules` run one each)
- `pnpm sync-agents <product-dir> [--check]`: copy the shared agent rules into a product clone, or check that its copy is current ([`plugin/README.md`](plugin/README.md))
- `pnpm test:checks`: tests of the checks themselves

Run both before opening a pull request that touches `scripts/checks/`, `scripts/sync-agents.mjs`, a template the checks read, a skill or `plugin/`.

## Workflow

- Create a branch before the first edit. Never commit on `main`.
- One change per branch. Open a draft pull request into `main`. Agents never merge.
- PR titles follow Conventional Commits with a lowercase subject: `docs: ...`, `feat: ...`, `chore: ...`.
- Explain each pull request in plain words: what changes for the person or agent following the process.

## Rules

- This repository is the source of truth for the framework. Decisions about the process land here as files, not only in chat.
- agents-board is a separate tool with its own repository (`cruzpeak/agents-board`). Link to its files instead of copying them here, and do not keep process documents there.
- No personal data. Interview and questionnaire answers stay outside git; summaries use labels such as "Past client A".
- A change to the method is recorded in `CHANGELOG.md` (what changes, why, the pull request), not only in chat.
- Keep `README.md`'s file table up to date when you add, move or remove a file.
- A change that a product repo should copy (a blueprint rule, template, skill or check) adds an entry at the top of `CHANGELOG.md` in the same pull request.
- When a template changes (`design-template.md`, `opportunity-template.md`), change the check that reads it and its tests in the same pull request.
- The rules every agent follows in every product live in `plugin/AGENTS.md`, with their playbooks in `plugin/playbooks/`. A skill in `plugin/skills/` only points at its playbook: change the steps in the playbook, never in the skill.
