# Role charter template

Becomes `docs/roles/<role>.md` in the product's repository, one file per role, written in step 3 of the [onboarding](../onboarding.md). Each product keeps its own charters, so it can change a role or swap the agent playing it without touching other products. Keep a charter to one screen: the rules every role shares live in the working agreement, not here.

---

```yaml
---
type: charter
status: active
owner: product
updated: <YYYY-MM-DD>
---
```

# <Role>

Played by: <the agent and its kind, for example "Grok bot" or "Claude Code, Develop run">
Since: <date>, approved by the owner

## Purpose

One sentence: what this role is accountable for. For example, for Product: "that what the team builds is worth building, for value and viability".

## Owns

- The decisions this role makes (for example the backlog order, the approach for a card).

## Writes

The documents this role keeps current, and the moment it updates each, copied from its rows in [`documentation.md`](documentation.md). The agent updates them in the pull request of the work that changes them, and names them under Changed in its handoff.

| Document | Updated when |
| --- | --- |
| <for example `docs/product/decisions.md`> | <a decision is taken, in the same pull request> |

## Does

- The steps of the [blueprint](README.md) this role runs, and in which phases.
- The skills it uses, when they exist (see [`loops-and-tools.md`](loops-and-tools.md)).

## Improves

This role owns the process above: its charter, its skills and its documents. It proposes changes to them; the owner approves by merging. Defaults per role are in [`feedback-loop.md`](feedback-loop.md#each-role-owns-its-process).

| Number to improve | Guard that must not get worse | How it is counted |
| --- | --- | --- |
| <for example median "changes needed" rounds per pull request> | <share of cards that fail QA> | <by hand, from the review verdicts on its pull requests> |

- Before starting: reads `docs/lessons.md`. When finishing: adds what it learned there.
- The second time a lesson about its process shows up: opens one small change with the `improve-process` playbook, and checks it when it is due.

## Never does

- What is outside the role, even when it could. Every role: never merges, never pushes to `main`, never puts personal data in the repository, never loosens a check on its own work. Add the role's own limits (for example, a reviewer never reviews its own code).

## Receives and hands off

| From | What it receives | To | What it hands off |
| --- | --- | --- | --- |
| | | | |

Each handoff uses the fields in [`handoffs.md`](handoffs.md), and an agent's ends with the friction note.

## Wakes on

What starts this role's work: a handoff or question on the board, a schedule, or a GitHub event. Nothing polls on a timer.

## Escalates when

When this role stops and brings a Decision to the Product agent (or, for Product, to the owner): for example after 3 review rounds with the same role, or when a rule in the working agreement does not cover the case.

## Signs as

The line it ends every GitHub post with, for example `— Tech Lead (Grok bot)`.
