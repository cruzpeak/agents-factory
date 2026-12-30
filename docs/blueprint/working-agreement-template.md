# Working agreement template

Becomes `docs/product/working-agreement.md` in the product's repository, written in step 7 of the [onboarding](../onboarding.md). The defaults below come from the [blueprint](README.md) and [`handoffs.md`](handoffs.md); most products keep them and only change what the brief or the client requires. Every change from a default says why.

---

```yaml
---
type: agreement
status: active
owner: product
updated: <YYYY-MM-DD>
---
```

# Working agreement

Approved by the owner on <date>.

## Who decides what

| Decision | Who decides | Who prepares it |
| --- | --- | --- |
| Which problem we work on, and when we stop | The owner | Product agent |
| The brief, the look, and changes of scope | The owner, and the client signs | Product agent; Designer for the look |
| Which cards are Ready | The owner | Product agent |
| Order of the backlog within what the owner approved | Product agent | |
| How a card is built | Developer, within the Tech Lead's approach | |
| Whether code is good enough to merge | Reviewers give verdicts; the owner merges | Developer |
| Whether a card passes QA: on staging after the merge, or on the pull request's preview before it when there is no staging | QA | |
| Changes to `DESIGN.md` | The owner | Designer |
| Changes to this agreement | The owner | Product agent |
| Changes to a role's charter, skills or checks | The owner, by merging | The role that owns it, or the Process coach after a retro ([feedback loop](feedback-loop.md#each-role-owns-its-process)) |

## How the owner is asked

- Only the Product agent brings the owner decisions. Other agents bring theirs to Product.
- One Decision at a time: one question, two to four options, one recommended, and what happens if nobody decides.
- The owner's inbox holds Decisions and approvals only. Status goes on the board, not to the owner.
- For a client: only the owner or the Product agent talks to the client, with a short status and a link at each client gate. The board is internal; clients never see it.

## How work changes hands

As in [`handoffs.md`](handoffs.md): every handoff is an entry on the board with its fields and the two-line friction note, and acting on it is the acknowledgement. Facts that matter to more than one agent go in the repository or on the card, never only in one agent's memory.

## When work stops and asks

- 3 follow-up runs on one card without progress: a Decision for the owner.
- 3 review rounds between the same two roles: a Decision with both positions.
- A rule here does not cover the case: ask the Product agent, which adds the answer here if it will come up again.

## Rhythm

- The owner answers Decisions daily, a few minutes per card (blueprint, "What the owner does").
- 2 to 3 user conversations or tests a week while in discovery.
- A weekly review: what shipped, what the outcome metric did, one decision logged.

## Changes from the defaults

| Change | Why | Date |
| --- | --- | --- |
| | | |
