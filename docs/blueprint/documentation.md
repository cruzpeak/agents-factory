# Documentation

The documents a product keeps for its whole life: which ones, where they live, who writes them and when. Few documents, each with one job, each kept current. Decided on 2026-12-12.

## Where the documents live

Each product's repository is its own vault: its documents are Markdown files in the repository, changed by pull request like the code. The owner reads them all at once by opening their local folder of repository clones as one Obsidian vault, with code folders hidden; that setup is their and lives outside this template. Nothing in a product depends on Obsidian: every document reads the same on GitHub.

## The map

```text
AGENTS.md            how to work in this repo: commands, Definition of Ready and Done
DESIGN.md            the design system (tools and checks read it here)
REVIEW.md            the review checklist, for every reviewer
docs/
  INDEX.md           start here: every active document, by stage, one line each
  lessons.md         what agents learned while working, and the process changes being checked
  product/
    vision.md        who it is for, the problem, the goal, non-goals, metric, current objectives
    users.md         personas, jobs, top pains with quotes, journey
    decisions.md     every decision, product or technical, one row each
    outcomes.md      the measures (events, baselines) and the result of each launch
    working-agreement.md
  opportunities/     one file per problem we take on: assessment, evidence, scope, decision
  research/          intake summaries, interview plans and labelled interview notes (optional on small sites)
  milestones/        milestone-<n>.md (the plan and how it ended), milestone-<n>-journal.md, milestone-<n>-retro.md
  roles/             one charter per role
  tech/              architecture.md, release.md, incidents.md; adr/ only for apps with a database
  archive/           documents no longer in use, kept for history
specs/               living feature specs and their test table, only for apps with a database
```

`docs/blueprint/`, `.agents/skills/` and `.claude/skills/` hold the process copied from agents-factory, and `.agents/factory/` holds the shared playbooks that `scripts/sync-agents.mjs` copies there; they are not product documents.

## Each document by stage

| Stage | Document | Written by | Updated |
| --- | --- | --- | --- |
| Always | `docs/INDEX.md` | Product agent | When a document is added, renamed or archived |
| Always | `docs/lessons.md` | Every agent (`wrap-up` playbook); kept tidy by the Process coach | In the pull request of the work that taught it; created with the first lesson |
| Always | `AGENTS.md` | Tech Lead; the shared rules block between the factory markers comes from agents-factory | When commands, workflow or review rules change; the block only through `scripts/sync-agents.mjs` |
| Always | `REVIEW.md` | Tech Lead | When a bug gets past review, through the [feedback loop](feedback-loop.md#when-a-bug-gets-past-review) |
| Always | `docs/product/decisions.md` | Product agent; Tech Lead for technical rows | When a decision is taken, in the same pull request |
| Onboarding | `docs/roles/<role>.md`, `docs/product/working-agreement.md` | Product agent, approved by the owner | When a role or a rule changes |
| 1. Frame | `docs/product/vision.md`; `docs/opportunities/<slug>.md`; `docs/research/intake-<label>.md` | Product agent | Vision on a change of direction, and its objectives each quarter; the opportunity through phases 1 to 4 |
| 2. Users | `docs/product/users.md`; `docs/research/interviews/` | Designer and Product agents | After each round of interviews |
| 3. Brand and design | `DESIGN.md` | Designer | Only by pull request with screenshots |
| 4. Discover | The opportunity gains its evidence, scope, acceptance criteria and decision | Product, Designer, Tech Lead | Until it is built or dropped |
| 5. Build | `docs/milestones/milestone-<n>.md`; `docs/tech/architecture.md`; `docs/tech/release.md`; `specs/` when there is one | Product agent; Tech Lead | Milestone at its start and end; tech files when what they describe changes |
| 5. Build | `docs/milestones/milestone-<n>-journal.md` | The agent that did the card's main work | One entry when each card reaches Done, in its last pull request |
| Always | `docs/tech/incidents.md` | The agent that fixed it (`log-incident` playbook) | When something broke for users, newest entry first; created with the first incident |
| 6. Launch | `docs/product/outcomes.md` | Product agent (`outcome-report` skill) | Weekly for 4 weeks after a launch |
| 7. Grow | `docs/milestones/milestone-<n>-retro.md` | Process coach (Grok bot) | Once, at the end of each milestone |

Not in the repository on purpose: handoffs, friction notes, QA evidence and card discussion live on the board; names and contact details stay outside git.

## How agents know what to write

The table above is copied, role by role, into the "Writes" section of each charter ([`charter-template.md`](charter-template.md)), so an agent finds its documents in the one file it already reads. `AGENTS.md` says documents change in the same pull request as the work, and the `handoff` skill refuses a handoff whose Changed field leaves out a document the work touched. When this table changes, the charters change in the same pull request.

## Rules

1. **Start at the index.** Agents read `AGENTS.md`, `docs/INDEX.md`, `docs/lessons.md`, their charter and what the card links to, and nothing else by default. `INDEX.md` fits on one screen.
2. **One place per fact.** A rule or a number lives in one file; others link to it.
3. **Living documents only.** A document is updated in place, and git keeps its history. No dates or versions in file names, except interview notes and ADRs, which are records by nature.
4. **No one-off snapshots.** An audit, a health check or the notes of a fix go in the pull request or on the card, not in a new file. If something from it must last, it goes into the living document it concerns.
5. **Retire, do not leave behind.** A document no longer in use moves to `docs/archive/` with `status: archived` and leaves `INDEX.md`.
6. **Short.** Aim for one to two screens. Tables, lists and checklists before prose. A file that grows past that is split by subject.
7. **Status lives on the board and in pull requests.** Documents say what is true and what was decided, not what is in progress. In `DESIGN.md` and specs, mark what is not built yet with `[target]`.

## Journal

Each milestone keeps one journal, `docs/milestones/milestone-<n>-journal.md` ([`journal-template.md`](journal-template.md)), shared by every agent, so how the work went is kept in the repository and not only on the board. The agent that did a card's main work adds one entry, newest first, in the pull request that finishes the card: what it delivered, what went well, what got in the way, and one learning. Five lines at most. It complements the friction notes, which stay on each handoff on the board: the journal looks back at the whole card. A learning the next card needs also goes to `docs/lessons.md`, which agents read before they start; the journal is read at the retro. The Process coach reads it for the retro, and it closes with the milestone; the next milestone starts a new one.

## Decisions

Every product keeps one log, `docs/product/decisions.md`, from [`decisions-template.md`](decisions-template.md): what was decided, why, who confirmed it, the date, and a section for what is still open. Apps with a database also keep a numbered ADR in `docs/tech/adr/NNNN-<slug>.md` ([`adr-template.md`](adr-template.md)) for each technical choice that is hard to reverse (data model, hosting, auth), with a one-line row in the log that links to it. Commits and pull requests cite ADRs by number.

## Header

Every document starts with four properties, which Obsidian shows as properties and agents can filter:

```yaml
---
type: vision        # index, vision, users, decisions, outcomes, agreement, opportunity, research, milestone, journal, retro, charter, architecture, release, adr, incidents, lessons
status: active      # draft, active, superseded, archived
owner: product      # the role that keeps it current
updated: 2026-12-12
---
```

Opportunities also keep `stage` and `client`, which the opportunities check reads. `DESIGN.md` keeps the token front matter of its own format.

## Names and links

- Lowercase kebab-case file names: `repeat-questions.md`, `tech-lead.md`.
- Interview notes: `<date>-<label>.md` (`2026-12-11-host-b.md`); ADRs: `0001-<slug>.md`.
- Links are plain relative Markdown links, `[DESIGN.md](../DESIGN.md)`, never `[[wikilinks]]`: they work on GitHub, in Obsidian (with "Use [[Wikilinks]]" off and links set to relative paths) and for agents.

## Templates

| Template | Becomes |
| --- | --- |
| [`index-template.md`](index-template.md) | `docs/INDEX.md` |
| [`agents-template.md`](agents-template.md) | `AGENTS.md` |
| [`vision-template.md`](vision-template.md) | `docs/product/vision.md` |
| [`decisions-template.md`](decisions-template.md) | `docs/product/decisions.md` |
| [`working-agreement-template.md`](working-agreement-template.md) | `docs/product/working-agreement.md` |
| [`opportunity-template.md`](opportunity-template.md) | `docs/opportunities/<slug>.md` |
| [`milestone-template.md`](milestone-template.md) | `docs/milestones/milestone-<n>.md` |
| [`journal-template.md`](journal-template.md) | `docs/milestones/milestone-<n>-journal.md` |
| [`retro-template.md`](retro-template.md) | `docs/milestones/milestone-<n>-retro.md` |
| [`charter-template.md`](charter-template.md) | `docs/roles/<role>.md` |
| [`architecture-template.md`](architecture-template.md) | `docs/tech/architecture.md` |
| [`release-template.md`](release-template.md) | `docs/tech/release.md` |
| [`adr-template.md`](adr-template.md) | `docs/tech/adr/NNNN-<slug>.md` |
| [`incident.md`](../../plugin/templates/incident.md) (shared playbook template) | `docs/tech/incidents.md` |
| [`lessons.md`](../../plugin/templates/lessons.md) (shared playbook template) | `docs/lessons.md` |
| [`design-template.md`](design-template.md) | `DESIGN.md` |

`users.md`, `outcomes.md` and the interview notes take their shape from the skills that write them (`interview-synthesis`, `outcome-report`).
