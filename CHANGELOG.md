# Changelog

Changes to the method that a product repo may want to pick up, newest first. A product repo is a copy of this template, so changes made here later reach it only when someone copies them; this file says what to copy. Each product records the last entry it took in its `AGENTS.md` (`Factory: up to <date> <title>`), and every retro lists the entries added since ([`docs/blueprint/feedback-loop.md`](docs/blueprint/feedback-loop.md#how-products-pick-up-factory-changes)).

Changes that concern only the factory itself (its plan, its reviews) are not listed.

## How to write an entry

```markdown
## <YYYY-MM-DD> <Short title>

- **What changes:** what an agent or the owner does differently, in one or two lines.
- **Why:** the problem it solves; link the retro when it came from one.
- **Copy:** the files a product copies or edits, and how.
- **Pick up:** Recommended (every product should) or Optional (only if it has the problem).
- **Pull request:** <link>
```

## 2027-01-02 Rules for cutting cards

- **What changes:** each card in a milestone is a vertical slice that a user or tester can see working, fits in one agent session, and lists the cards that block it. The milestone's card table has two new columns for this. On the board, the Blocked flag's reason names the blocking cards, because the board has no field for them yet.
- **Why:** the only rule was "small enough to finish in a few days", which allowed cards too big for one session and cards that show nothing until another one is done. The idea comes from the [`to-tickets` skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md) in mattpocock/skills.
- **Copy:** `docs/blueprint/milestone-template.md`. Use it from the next milestone; do not recut cards already on the board.
- **Pick up:** Recommended.
- **Pull request:** the pull request that added this entry.

## 2027-01-02 The retro builds a check by default

- **What changes:** when a check can catch a mistake reliably, the retro proposes a new check in `scripts/checks/` with a test, not a written rule. `REVIEW.md` and written rules are for judgement calls. The limit of three changes per retro stays.
- **Why:** a written rule works only when an agent reads and follows it; a check runs every time. The idea comes from the [`retro` skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md) in mattpocock/skills.
- **Copy:** `docs/blueprint/feedback-loop.md` and `docs/blueprint/retro-playbook.md`.
- **Pick up:** Recommended.
- **Pull request:** the pull request that added this entry.

## 2027-01-02 Say whether a pull request can be undone

- **What changes:** every pull request says "Undo: two-way / one-way", with a one-line reason, and its "Blast radius", what it could break if it is wrong. A one-way pull request gets a full read from the owner whatever its risk tier. The owner still merges everything.
- **Why:** the risk tier comes from the files a pull request touches, so it does not show a change that cannot be taken back. The idea comes from the [`pr` skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/pr/SKILL.md) in mattpocock/skills.
- **Copy:** the "Risk" section of `.github/pull_request_template.md`, into the product's own template if it has one. Run `node scripts/sync-agents.mjs <product-dir> --only governance` for the governance kit's README.
- **Pick up:** Recommended.
- **Pull request:** the pull request that added this entry.

## 2026-12-29 Phase handoffs live on card #1 for now

- **What changes:** a phase handoff is a comment on the project's card `#1`, starting with `Phase handoff: <gate> · <slug>`. Before that card exists it waits in the gate's pull request. The rule ends when agents-board can record a phase handoff on a roadmap item.
- **Why:** the only mention was one sentence at the end of `handoffs.md`, and it pointed to a roadmap item's first card, which the board does not have yet.
- **Copy:** `docs/blueprint/handoffs.md`. In a product already running, post its latest phase handoff on card `#1`.
- **Pick up:** Recommended.
- **Pull request:** the pull request that added this entry.

## 2026-12-29 One rule for when QA runs

- **What changes:** QA checks every card on the last environment before production. A product with a staging site keeps QA after the merge. A product with previews only gets QA on the pull request's preview, after the reviews and before the merge; the owner merges after a pass, and a new commit needs QA again.
- **Why:** the handoff table always put QA after the merge. Without a staging site that means checking production, and it contradicted [agents-board decision 37](https://github.com/cruzpeak/agents-board/blob/main/docs/product/decisions.md).
- **Copy:** `docs/blueprint/`. In the product's `AGENTS.md`, add the QA line under Workflow and reword the Definition of Done (`agents-template.md`); update the QA lines of its working agreement and `docs/tech/release.md` if it has them.
- **Pick up:** Recommended for a product with no staging site, Optional for the others.
- **Pull request:** the pull request that added this entry.

## 2026-12-28 Reviewers load the author's skills

- **What changes:** before reviewing, every reviewer, any tool, reads `AGENTS.md`, `REVIEW.md`, the `evidence` skill and every skill or area rule that matches the changed files, from the base branch. A pull request that changes those instructions is not judged by its own new rules. The review ends with `Skills read:` and the base SHA.
- **Why:** authors and reviewers worked from different instructions, and Grok bots do not load repository skills by themselves, so nobody could tell which rules a review had applied.
- **Copy:** add the "Before reviewing" section of `docs/blueprint/review-template.md` to the product's `REVIEW.md`. It names `.agents/skills/evidence/SKILL.md`, so the product needs that skill first. Name `REVIEW.md` in the message or routine prompt that asks a bot for a review.
- **Pick up:** Recommended.
- **Pull request:** the pull request that added this entry.

## 2026-12-28 Shared evidence skill

- **What changes:** a new skill, `evidence`, says what counts as verified. Authors and reviewers label each claim VERIFIED, REPORTED or UNKNOWN, and each kind of change has the evidence it must show. A pull request template has the matching sections, and the review template treats missing evidence as a blocker.
- **Why:** the shared rules ask for evidence but do not say what is enough, so each agent decided for itself.
- **Copy:** `.agents/skills/evidence/` and the link `.claude/skills/evidence`; the new line under "Always check" in `review-template.md`, into `REVIEW.md`; `.github/pull_request_template.md`, or its sections if the product has its own. Point to the skill from the product's `AGENTS.md`. `scripts/sync-agents.mjs` does not copy these files.
- **Pick up:** Recommended.
- **Pull request:** the pull request that added this entry.

## 2026-12-22 Drafts and titles follow the product

- **What changes:** the shared rules no longer force draft pull requests or Conventional Commits titles. A pull request is a draft when the product says so, and its title follows the product's convention, Conventional Commits when it names none.
- **Why:** Monreal opens normal pull requests and names milestone ones by task (`T40: …`); the owner chose to leave both to each product.
- **Copy:** run `node scripts/sync-agents.mjs <product-dir>`.
- **Pick up:** Recommended.
- **Pull request:** the pull request that added this entry.

## 2026-12-22 Safeguards for work and secrets

- **What changes:** two shared rules are added: agents do not discard work (`git reset --hard`, `git clean`, plain `--force` push), and they do not print or commit secrets. This repository also gets a `.claude/settings.json` that blocks those commands, reading `.env` files, merging and pushing to `main` in Claude Code.
- **Why:** several agents share one machine and its clones, so discarded work may be someone else's. A setting backs up the sentence, but not every session loads settings, so both exist.
- **Copy:** run `node scripts/sync-agents.mjs <product-dir>`. Copy `.claude/settings.json` too, adjusted to the product's branches and tools; try one blocked command afterwards.
- **Pick up:** Recommended.
- **Pull request:** the pull request that added this entry.

## 2026-12-22 Lean agent rules

- **What changes:** the shared rules every session loads are one short list, and the table of where knowledge goes moved into the `wrap-up` playbook. `wrap-up` runs when a session changed or learned something, not after every question. The branch rule covers product repositories only. An agent is done when its pull request is ready for review; the owner merges. The eight process skills state goals, gates and output forms instead of steps, and `ui-review` and `prototype` check each theme `DESIGN.md` defines. The review checklist lives in `REVIEW.md`, and `AGENTS.md` points every reviewer to it.
- **Why:** current models need fewer steps, and some rules contradicted each other ("done" meant merged, but agents never merge). Based on [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/).
- **Copy:** run `node scripts/sync-agents.mjs <product-dir>`. Copy `.claude/skills/` if the product has it. Move the review checklist from `AGENTS.md` to `REVIEW.md` and reword the Definition of Done (`agents-template.md`, `review-template.md`). If the owner's own agent setup does not name their notes repository, name it in the product's `AGENTS.md`, unless that repository is public.
- **Pick up:** Recommended.
- **Pull request:** the pull request that added this entry.

## 2026-12-22 Governance kit: risk gate

- **What changes:** every pull request in a product shows a risk tier (Low, Medium, High) decided by the files it touches, not by an agent. High covers CI, hooks, skills, agent rules, charters, scripts, configuration, dependencies and migrations, plus the paths the product adds. A High pull request says in its description what it loosens (`Loosens: ...`). The gate runs from the default branch, so a pull request cannot change its own judge. The owner still merges everything.
- **Why:** nothing marked a change to the checks or the agents' own rules as riskier than a change to a page.
- **Copy:** run `node scripts/sync-agents.mjs <product-dir> --only governance` from agents-factory, then add the product's risky paths to `.github/governance.json`. It starts in warning mode.
- **Pick up:** Recommended.
- **Pull request:** see this repository's pull request "feat: add the governance kit with a risk gate".

## 2026-12-20 Owner role instead of a name, generic notes repository

- **What changes:** the process says "the owner" (the person who decides and merges) instead of naming one person. The capture-note playbook writes to the owner's private notes repository, whose address lives in the owner's own agent setup, not in the rules. How the plugin and sync script work is now in `plugin/README.md`.
- **Why:** so anyone can follow the method for their own products, and so the shared rules do not carry one person's private addresses.
- **Copy:** run `node scripts/sync-agents.mjs <product-dir>` to refresh the shared rules and playbooks; replace the owner's name with "the owner" in copied templates only if the product is shared with others.
- **Pick up:** Optional (wording; the capture-note change matters only if the product's agents save notes).
- **Pull request:** see this repository's history for "docs: clean up agents-factory for the public snapshot".

## 2026-12-20 Bot account named in one place, board renamed, MIT license

- **What changes:** the onboarding and the handoff rules no longer name a specific bot account: each product sets up its own bot account in onboarding step 2 and writes its name in its own `AGENTS.md`. Past clients are named only by label ("Past client A"). The board app is now called agents-board (`cruzpeak/agents-board`). The factory is MIT licensed.
- **Why:** to prepare agents-factory to be public: no client names, and no account names that only fit the owner's setup.
- **Copy:** the bot account bullet in step 2 of `docs/onboarding.md` and the bot account paragraph of `docs/blueprint/handoffs.md`; replace "agents-office" with "agents-board" in the product's own docs. A product picks its own license.
- **Pick up:** Optional (wording only; nothing changes for a product that already names its bot).
- **Pull request:** see this repository's pull request "docs: prepare agents-factory to be public".

## 2026-12-19 Shared agent rules

- **What changes:** the rules every agent follows in every product (branch and pull request workflow, documents in the same pull request, ask or state the assumption, show evidence and what was not verified, "ready for review", stop only your own processes, where knowledge goes, writing style) live once, in agents-factory's `plugin/AGENTS.md`, and arrive as a marked block at the end of the product's `AGENTS.md`. Four playbooks say how to capture a note (to the owner's vault), record a decision, log an incident and wrap up a session. Claude Code gets one skill per playbook from the plugin "factory". A new living log, `docs/tech/incidents.md`, joins the documentation map.
- **Why:** each product carried its own copy of the general rules, and nothing told agents when or where to save knowledge.
- **Copy:** run `node scripts/sync-agents.mjs <product-dir>` from agents-factory; then remove from the product's own `AGENTS.md` the rules the block now holds (keep everything specific to the product). Copy `scripts/checks/factory-rules.mjs`, its test and the `run-all.mjs` and `package.json` lines, the `agents-template.md` change and the `incidents.md` rows of `documentation.md`. Then update the `Factory:` line (the sync does it when the line exists).
- **Pick up:** Recommended.
- **Pull request:** https://github.com/cruzpeak/agents-factory/pull/9

## 2026-12-15 Review rules and review eval

- **What changes:** the product has a `REVIEW.md` with review-only rules for Claude's code review. A bug fix names the pull request that introduced the bug; that pull request joins the eval test set in `.claude/code-review/eval/`, and a `REVIEW.md` rule change is tested with `/eval-builder` (recall and noise) before it is merged.
- **Why:** to learn which bugs Claude's review misses and close the gaps with rules we can show helped. Only pays off with bug history, so an existing product with bug history first.
- **Copy:** write `REVIEW.md` from `docs/blueprint/review-template.md`; copy the "When a bug gets past review" section of `docs/blueprint/feedback-loop.md`, the `REVIEW.md` rows of `documentation.md` and the tool row of `loops-and-tools.md`. Then update the `Factory:` line in `AGENTS.md`.
- **Pick up:** Optional (products with code that Claude reviews, and bug history).
- **Pull request:** the pull request that added this entry.

## 2026-12-12 Documentation map

- **What changes:** every product keeps its documents in a fixed map: `docs/INDEX.md` first, then `docs/product/`, `opportunities/`, `research/`, `milestones/`, `roles/`, `tech/` and `archive/`, each file with a four-field header (type, status, owner, updated) and plain Markdown links. One decisions log per product; ADRs only for apps with a database. `AGENTS.md` now carries the commands, Definition of Ready and Done, and the review checklist. Each milestone keeps a shared journal (`docs/milestones/milestone-<n>-journal.md`, one short entry per card when it reaches Done) that the retro reads. Each charter gains a "Writes" table (which documents the role updates, and when), and the handoff names the documents it changed. Paths moved: opportunities to `docs/opportunities/<slug>.md`, interview notes to `docs/research/interviews/`, intake summaries (including the brand intake) to `docs/research/`, retros to `docs/milestones/milestone-<n>-retro.md`, quarterly objectives into `vision.md`.
- **Why:** so people and agents find the right document first, and stop keeping stale, repeated or one-off files (survey of four existing product repositories).
- **Copy:** `docs/blueprint/documentation.md` and the new templates (`index`, `agents`, `decisions`, `milestone`, `journal`, `architecture`, `release`, `adr`); the updated `opportunities` and `personal-data` checks and their tests; `charter-template.md` (add the "Writes" table to each charter); the skills `handoff`, `opportunity`, `interview-prep`, `interview-synthesis`, `design-system`, `outcome-report`; `retro-playbook.md`, `retro-template.md`, `interviews.md`, `brand-to-design.md`, `working-agreement-template.md`. Move existing files to the new paths with `git mv` and add the header. Then update the `Factory:` line in `AGENTS.md`.
- **Pick up:** Recommended.
- **Pull request:** the pull request that added this entry.

## 2026-12-11 Feedback loop

- **What changes:** every agent ends its handoffs with a two-line friction note, and Grok Bot runs a retro at the end of each milestone that proposes at most three changes, each naming the number it should move.
- **Why:** to understand how the agents' flow really works and improve it from evidence.
- **Copy:** `docs/blueprint/feedback-loop.md`, `retro-playbook.md`, `retro-template.md`, the "Friction note" section of `handoffs.md` and `.claude/skills/handoff/SKILL.md`; add the line `Factory: up to 2026-12-11 Feedback loop` to the product's `AGENTS.md`.
- **Pick up:** Recommended.
- **Pull request:** the pull request that added this file.
