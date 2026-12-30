# The feedback loop

How the factory learns from its own work, at two speeds. **While they work**, agents write down what they learn, read what others learned, and each role fixes its own process when a problem repeats. **After every milestone**, a retro looks at how the cards actually moved, checks that the changes helped, and finds what no single role can see. Status: proposed, 2026-12-11; the first speed added 2026-12-30. No product repository holds a retro yet. The rules here work today, by hand; the parts that wait on agents-board are marked.

## Why

The blueprint is a guess about how agents and the owner should work together. Real cards show where the guess is wrong: a handoff that always misses the same thing, a stage where cards wait for days, a review that keeps sending work back. The loop turns those patterns into small, checked changes to charters, skills and checks, so the process gets easier to follow over time instead of heavier.

## Each role owns its process

A role owns the rules it works by, not only its output: its charter, its skills and the documents in its "Writes" table. Owning means it watches its numbers, notices when a problem repeats, and proposes the fix. It never means changing the rules alone: **the owner's merge is the approval, every time.**

Each role has one number to improve and one guard that must not get worse, so nobody gets faster by getting sloppier. These are the defaults; the charter holds the product's own ([`charter-template.md`](charter-template.md), "Improves").

| Role | Process it owns | Number to improve | Guard |
| --- | --- | --- | --- |
| Product | Framing, cards, how the owner is asked | Share of cards sent back, or stopped, because the card missed something | Questions to the owner per card |
| Designer | `DESIGN.md`, prototypes, interface review | Share of interface pull requests that need changes for design | Look problems found after the merge |
| Developer | Building, testing, handing over for review | Median "changes needed" rounds per pull request | Share of cards that fail QA |
| Tech Lead | Approach, code review, `REVIEW.md` | Bugs that got past review | Median hours from "ready for review" to the first verdict |
| QA | QA plans and verdicts | Bugs users or the owner found after a QA pass | Median hours from handoff to verdict |
| Process coach | This loop and the retro | Median review rounds on its process pull requests | Rules without a source: lines that trace to no decision of the owner, existing rule or evidence |

All of them can be counted by hand from pull requests and cards. Roles count their own numbers when they propose a change; the Process coach counts them again in the retro, so no role is the only judge of itself. With few cards, a number is a rough picture: say how many it was counted over.

## While the work happens

1. **Read.** Every agent reads the product's `docs/lessons.md` before it starts ([template](../../plugin/templates/lessons.md)).
2. **Write.** When something cost time, or worked and is worth repeating, the agent adds one row in the pull request of its own work, with the link that shows it ([`wrap-up`](../../plugin/playbooks/wrap-up.md)). A lesson is a hint, never a rule.
3. **Propose.** The second time a lesson shows up, the role that owns that process opens one small pull request with the number it should move ([`improve-process`](../../plugin/playbooks/improve-process.md)). It does not wait for the retro.
4. **Check.** After the next 5 cards or pull requests it applies to, the same role counts again: keep it, or revert it.

Limits, so improving does not become the work: one open process change per agent and three new ones a week per product, and the rest waits for the retro; at most 20 lessons in the file; and no role loosens a check on its own work (tests, review, QA, permissions, the governance gate).

This needs no board and no milestone: the steps travel to every product with `scripts/sync-agents.mjs`.

### Grok Bot's side

From its own answer, brought by the owner on 2026-12-31.

| Question | Answer |
| --- | --- |
| Owns | This loop's retro: [`retro-playbook.md`](retro-playbook.md), [`retro-template.md`](retro-template.md) and [Checking a change](#checking-a-change). In a product, the process documents that product gives it |
| Can count today, by hand | Review rounds, time to the owner's answer, times it was corrected, and rules it wrote without a source. It cannot see the cost per bot |
| Records | The two friction lines in every handoff; its numbers in the milestone's journal, or in the retro when there is none; never only in its own memory |
| Learns | It may fix the steps of a skill on its own machine at once. A skill others need goes into the repository by pull request, because no other agent can read its machine. A private skill never changes a rule, a check or who approves |
| Wakes | On a message or a schedule, not directly on GitHub or board events. So whoever finishes the last card a check was waiting for tells it |

**First trial:** its own process pull requests in one product. Number: approved in one review round. Guard: no rule without a source. Checked at that product's next retro.

## The pieces of the milestone loop

Each milestone runs the same pieces.

| # | Piece | Who | Where it lives | Rule |
| --- | --- | --- | --- | --- |
| 1 | Measure the flow | agents-board, later; by hand until then | The board | [Flow numbers](#flow-numbers) |
| 2 | Collect friction where it happens | Every agent, on every handoff it writes | The card's thread | [`handoffs.md`, "Friction note"](handoffs.md#friction-note) |
| 2b | Keep a journal per milestone | The agent that did each card's main work, when the card reaches Done | The product repo, `docs/milestones/milestone-<n>-journal.md` | [`documentation.md`, "Journal"](documentation.md#journal), [`journal-template.md`](journal-template.md) |
| 2c | Collect lessons, and fix what repeats | Every agent; the role that owns the process | The product repo, `docs/lessons.md` | [While the work happens](#while-the-work-happens) |
| 3 | Run a retro per milestone | Grok Bot | The product repo, `docs/milestones/` | [`retro-playbook.md`](retro-playbook.md), [`retro-template.md`](retro-template.md) |
| 4 | Turn each problem into a proposed change | Grok Bot proposes, and each role for its own process; the owner merges | A pull request to the product repo or to agents-factory | [Change proposals](#change-proposals) |
| 5 | Check that it worked | Grok Bot, in the next retro | The next retro file | [Checking a change](#checking-a-change) |

The measuring belongs to the tool (agents-board); the rules of the loop belong to the method (this repository).

## When it runs

The retro runs once per milestone, when the product's milestone is done (decided 2026-12-11, instead of weekly or monthly, so each retro has enough real work to learn from). The Product agent starts it: when the owner accepts the milestone, Product sends Grok Bot a message naming the product, the milestone, its start and end dates and the cards in it. Grok Bot wakes on that message. Nothing polls on a timer.

A milestone with fewer than 5 cards Done still gets a retro, but it may say "not enough evidence" and propose nothing; its notes carry into the next retro.

## Flow numbers

The same six numbers in every retro, so retros can be compared. Each one is per milestone, over the cards that reached Done in it.

| Number | How it is counted | What a bad value suggests |
| --- | --- | --- |
| Time per stage | Median hours a card spent in each stage, from the handoff entries' times | A stage that waits for someone or lacks something |
| Sent back | Share of cards moved to an earlier stage at least once (QA fail, changes needed, back to Refining) | Unclear criteria, a weak handoff or a missing check |
| Handoffs per card | Median number of handoff entries per card | Too many steps, or work bouncing |
| Waiting on the owner | Median hours from a question or Decision addressed to the owner (or the Approver role) to their answer, and how many there were | Too much reaching the owner, or questions they cannot answer quickly |
| Review rounds | Median "changes needed" rounds per pull request before approval | Work handed to review before it is ready |
| Friction notes | Share of agent handoffs with a friction note other than "nothing" | Where agents feel the process gets in their way |

**Until agents-board has the report** (Part 2 of the feedback loop, not built), Grok Bot counts these by hand from the cards' threads, through the board's agent API (`get_card`, `get_messages`) or the card pages. It writes "counted by hand" next to the numbers and may leave out a number it cannot count reliably, saying why. **When the report exists**, the retro copies its numbers instead; the six names stay the same so old and new retros compare.

## Change proposals

Each problem the retro picks becomes **one** pull request. A retro proposes at most three, counting the process changes roles already have open.

### Where it goes

| The change… | Goes to | Example |
| --- | --- | --- |
| Helps only this product (its users, its stack, its team) | The product repo: its charters, skills, checks or `docs/` | "The CruzPeak Designer checks the portfolio images at 390 px" |
| Would help any product run with this method | agents-factory: the blueprint, a template, a skill or a check, with a [changelog](../../CHANGELOG.md) entry | "Every UI card's handoff names the test account" |
| Is about how the board works | agents-board. The owner builds it themselves, so the retro lists it under "For agents-board" for them, and no pull request is opened there unless they ask | "The board does not show how long a card waited on the owner" |

The test for the first two rows: would this still be true for a product with different users and a different stack? Yes means agents-factory. When unsure, start in the product repo; a change that proves itself in two products moves to agents-factory.

### What the pull request carries

The pull request title follows the repository's convention (`docs: ...` for a process change). The body has these sections:

```markdown
## Problem
One or two lines, and the evidence: links to the cards and the friction notes that show it.

## Change
What changes for the agent or for the owner, in plain words.

## Sources
For each rule added: the owner's decision, the existing rule or the evidence it comes from. A rule with none is left out and listed as a follow-up.

## Number it should move
Which flow number (or another number from the retro), its value now, the value we expect, and at which retro we check it.

## Rollback
How to undo it: usually "revert this pull request".

From: <link to the retro file, or to the lesson's evidence>
— <Role> (<kind of agent>)
```

A proposal without a number to move is not opened: if we cannot tell whether it helped, it is not ready. A change to the loop itself (this file, the playbook, the template) follows the same rule and goes to agents-factory.

### Who approves

The owner merging the pull request is the approval. A comment that says "approved" is not: agents share an account, so its author proves nothing. Closing it unmerged is a decline; the next retro records it and does not propose it again unless new evidence appears. Grok Bot's reviews on other pull requests stay comments; it never merges.

## Checking a change

The role that proposed a change checks it when it is due. Every retro then checks all the changes merged since the last one, including those:

| Result | What happens |
| --- | --- |
| The number moved as expected | Keep. The retro says so. |
| It did not move, or moved the wrong way | Propose a rollback (a revert pull request), or one more milestone if the sample was too small, saying why. One extra milestone at most. |
| It could not be measured | Note it, and fix how it is measured before proposing anything else on that problem. |

A rollback is a change proposal like any other: it names the number and the owner merges it.

## When a bug gets past review

A small extra step for products whose code Claude reviews (`/code-review` or Code Review on GitHub). It uses Claude Code's [`/eval-builder`](https://code.claude.com/docs/en/eval-builder), which replays the review on old pull requests that introduced a bug we later fixed and shows which bugs it would have caught. Status: proposed, 2026-12-15, not tried yet.

1. **Name the cause.** The pull request that fixes a bug says which merged pull request introduced it ("Introduced by #<n>"), and the handoff repeats it.
2. **Add it to the test set.** That pull request joins the product's test set in `.claude/code-review/eval/`, committed by pull request, with a healthy pull request of similar size beside it.
3. **Test review rules before merging them.** A change to `REVIEW.md` (from [`review-template.md`](review-template.md)) is a change proposal like any other. Its numbers to move are the eval's **recall** (known bugs caught) and **noise** (comments per review of a healthy pull request). Run the eval twice before the change to see how much the scores vary, then once with it; keep the rule only if recall rises by more than chance and noise does not.

The retro lists bugs that got past review under "Also seen", and a pattern of them becomes a `REVIEW.md` proposal.

Limits:

- It needs bug history. agents-factory has no code and the CruzPeak site starts from scratch, so the first trial is on a product that already has bug history.
- Scores are comparable from about 20 bug-introducing pull requests and as many healthy ones. Below that, a proposal says "rough picture only".
- It runs in Claude Code in a terminal, on a Claude subscription (no API key), version 2.1.346 or later, with telemetry on, in a full clone. It counts toward the subscription's usage and is in public beta.
- It tunes Claude's review only. Grok Bot's reviews follow the same `REVIEW.md` and are not measured by it.

## How products pick up factory changes

A product repo is a copy of agents-factory, so improvements made here later do not reach it by themselves. [`CHANGELOG.md`](../../CHANGELOG.md) lists every change a product may want, newest first, with what to copy. Each product repo records the last changelog entry it took in its `AGENTS.md` (`Factory: up to <date> <title>`). In every retro, Grok Bot lists the entries added since then; the owner decides which to take, and taking one is a pull request to the product repo that updates that line.
