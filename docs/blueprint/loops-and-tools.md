# Loops, skills, checks and tools

The process runs on a few repeating loops. Each loop has an owner, a rhythm, and a rule that stops it, so nothing spins without end and nothing stalls unseen. Skills make agents do each step the same way; checks in CI catch what slips. Status: proposed, 2026-12-08. The skills and checks marked "Built" are in this repository since 2026-12-11 and are copied into every product with the rest of the template.

## Loops

| Loop | Owner | Rhythm | Output | Stops or escalates when |
| --- | --- | --- | --- | --- |
| Discovery | Product and Designer, with the owner | 2 to 3 user conversations or tests a week | Interview notes, updated `users.md`, evidence on the opportunity | Answers repeat across 5 people; or 2 weeks with no session, flagged to the owner |
| Design | Designer pair: Claude Code builds, a Grok bot reviews | Per screen: render, inspect, revise | Screens at 3 widths in both themes | The biggest defect is fixed and none is left at its level; at most 3 passes, then posted for review |
| Card | Delivery flow | Per card | A merged pull request with QA evidence | Done; or 3 follow-up runs on one card, then a Decision for the owner (exists in the spec) |
| Review | Developer and reviewers | Per pull request | Verdict lines for the current commit | 3 rounds between the same two roles, then a Decision with both positions (exists in the spec) |
| Outcome | Product | Weekly, for 4 weeks after a launch | `outcomes.md` | The owner decides keep, iterate or stop |
| Digest | agents-board | Daily | What moved, what waits on whom, open Decisions | |
| Role improvement | Each role, for its own process | When a lesson shows up a second time | One small pull request with the number it should move ([`feedback-loop.md`](feedback-loop.md#while-the-work-happens)) | The owner merges or declines; one open per agent, three new a week per product; checked after 5 cards, then kept or reverted |
| Process retro | Grok Bot | Per milestone of each product (decided 2026-12-11) | A retro file in the product repo and at most three change proposals, each a pull request ([`feedback-loop.md`](feedback-loop.md)) | The owner merges or declines each proposal; the next retro checks the merged ones |

## What wakes each loop

Grok bots wake on a message from the owner or another bot, a schedule, or an outside event that reaches them as a message. Grok Bot reports it does not wake directly on GitHub events (2026-12-31). Claude Code runs start when the board fires them. So the Discovery, Design, Card and Review loops are woken by board handoffs and questions; the Digest loop by a schedule; the Role improvement loop by the agent's own work, when it wraps up; the Process retro loop by the Product agent's message when a milestone is accepted; the Outcome loop by a weekly schedule for 4 weeks after a launch. Nothing polls on a timer.

## Skills

Claude Code skills live in the product repo (`.claude/skills/<name>/SKILL.md`), copied from agents-factory. Each one turns a step of the blueprint into the same steps every time. They are plain Markdown, so a Grok bot follows one by reading the file; `ui-review` is written for the reviewing Grok bot.

| Skill | Phase | What it does | Status |
| --- | --- | --- | --- |
| `opportunity` | 1 | Drafts the opportunity assessment from an idea into [`opportunity-template.md`](opportunity-template.md): the 10 answers, assumptions to test, who to interview | Built ([`.claude/skills/opportunity`](../../.claude/skills/opportunity/SKILL.md)) |
| `interview-prep` | 2, 4 | Screener, script and consent line for a round, from [`interviews.md`](interviews.md) | Built ([`.claude/skills/interview-prep`](../../.claude/skills/interview-prep/SKILL.md)) |
| `interview-synthesis` | 2, 4, 6 | Turns notes into labelled interview files and updates `users.md`; refuses names and contact details | Built ([`.claude/skills/interview-synthesis`](../../.claude/skills/interview-synthesis/SKILL.md)) |
| `design-system` | 3 | Runs the brand intake and fills `DESIGN.md` from [`design-template.md`](design-template.md) | Built ([`.claude/skills/design-system`](../../.claude/skills/design-system/SKILL.md)) |
| `prototype` | 4 | Builds a clickable prototype on a preview branch, following `DESIGN.md` and Vercel's four passes | Built ([`.claude/skills/prototype`](../../.claude/skills/prototype/SKILL.md)) |
| `ui-review` | 4, 5 | Run by the reviewing Grok bot: scripted browser at 390, 768 and 1280 px in each theme `DESIGN.md` defines, logged in with a test account when needed; checks against `DESIGN.md` and the Web Interface Guidelines; posts a verdict comment with linked screenshots | Built ([`.claude/skills/ui-review`](../../.claude/skills/ui-review/SKILL.md)); Grok Bot reports it can already browse at set widths and themes |
| `handoff` | All | Writes a handoff with every field from [`handoffs.md`](handoffs.md), including the friction note, and refuses an empty "not verified" | Built ([`.claude/skills/handoff`](../../.claude/skills/handoff/SKILL.md)) |
| `evidence` | All | Says what counts as verified, what each kind of change must show, and the labels VERIFIED, REPORTED and UNKNOWN; for authors and reviewers | Built ([`.agents/skills/evidence`](../../.agents/skills/evidence/SKILL.md), linked from `.claude/skills/`) |
| `retro` | Per milestone | Run by Grok Bot: follows [`retro-playbook.md`](retro-playbook.md), fills [`retro-template.md`](retro-template.md) and opens the change proposals | Built ([`.claude/skills/retro`](../../.claude/skills/retro/SKILL.md)); not run on a product yet |
| `improve-process` | All | Turns a lesson seen twice into one small, measured change to the role's own process | Built, as a shared playbook ([`plugin/playbooks/improve-process.md`](../../plugin/playbooks/improve-process.md)) |
| `outcome-report` | 6 | Reads the metric before and after and drafts `outcomes.md` | Built ([`.claude/skills/outcome-report`](../../.claude/skills/outcome-report/SKILL.md)) |
| `/web-interface-guidelines` | 4, 5 | Vercel's UI checklist as a Claude Code command | Exists ([Vercel](https://vercel.com/changelog/web-interface-guidelines-now-available-as-an-agent-command)) |
| `ui-sdk` | 5 | How to build with UI SDK | Exists in agents-board |

## Checks in CI

| Check | Catches | Status |
| --- | --- | --- |
| Pull request title in Conventional Commits | Untidy history | Built: [`pr-title.yml`](../../.github/workflows/pr-title.yml), copied from agents-board |
| Typecheck, lint, unit, database and browser tests | Broken code | Exists in agents-board; each product adds its own once it has code |
| Contrast of every token pair, light and dark | Unreadable colours | Built: part of `pnpm check:design`, reading the colours from `DESIGN.md` (agents-board's `tests/contrast.test.ts` reads its CSS instead) |
| Pages at 390, 768 and 1280 px, both themes, forced colours, no sideways scroll | Broken layouts | Exists in agents-board (`e2e/design.spec.ts`); to port once a product has pages, since it needs the app running |
| `DESIGN.md` is valid: front matter parses, every light token has a dark one, no placeholder left, every section there | A design system that drifts or is half done | Built: `pnpm check:design` |
| No raw colour values in components (hex, colour functions, Tailwind's default palette) | Colours outside the system | Built: `pnpm check:raw-colours` |
| No personal data under `docs/research/interviews/` (emails, phone numbers, contact links, profile links, name and contact fields, files not named `<date>-<label>.md`) | Personal data in git | Built: `pnpm check:personal-data` |
| Each `docs/opportunities/*.md` has all sections filled before its gate (the `stage` in its front matter says which gate) | Gates passed on missing evidence | Built: `pnpm check:opportunities` |
| The shared agent rules block in `AGENTS.md` and the copies in `.agents/factory/` are not edited by hand | Shared rules drifting per product | Built: `pnpm check:factory-rules`; whether the copy is behind agents-factory is checked there with `node scripts/sync-agents.mjs <product> --check` ([`plugin/README.md`](../../plugin/README.md)) |
| A pull request's risk tier, from the files it touches, and what that tier needs | A change to CI, agent rules, checks, dependencies or migrations passing as routine | Built: the "Governance gate" workflow, copied into each product with the governance kit ([`governance/README.md`](../../governance/README.md)). It runs from the default branch, so a pull request cannot change its own judge |
| The outcome metric's analytics events are sent | Launching without a way to measure | To build, per product, once its metric and event exist |

### Running the checks

`pnpm checks` runs the five built checks; `pnpm check:<name>` runs one. Each check skips itself until the files it reads exist (no `DESIGN.md` yet, no app code yet), so the same checks run here and in every product. `pnpm test:checks` tests the checks themselves. The [`Checks`](../../.github/workflows/checks.yml) workflow runs both on every pull request and push to `main`; findings show as annotations on the file and line. The code is in [`scripts/checks/`](../../scripts/checks/): a product edits its own copy, for example to add a contrast pair for a new token or a folder where its components live.

## Tools

| Tool | Used for |
| --- | --- |
| agents-board | Board, threads, handoffs, Decisions inbox, digest |
| GitHub | The repo as source of truth, pull requests, review verdicts, CI |
| Claude Code cloud sessions | Developer, Designer and consult runs |
| Grok bots | Product, QA, Tech Lead, design review in a scripted browser, process retro |
| Vercel preview deployments | Prototypes, design review, and QA before the merge in a product with no staging site ([when QA runs](handoffs.md#when-qa-runs)) |
| Playwright | Screenshots and browser tests |
| Claude Code `/eval-builder` (public beta) | Testing `REVIEW.md` rules on past bugs before merging them; see [`feedback-loop.md`](feedback-loop.md#when-a-bug-gets-past-review) |
| Product analytics (per product: PostHog on its free plan as the standard, Vercel Analytics as the fallback; decided 2026-12-10) | The outcome metric |
| A video call or a recorder, outside the repo | Interviews; only labelled notes enter the repo |
