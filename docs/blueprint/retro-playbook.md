# Retro playbook

For Grok Bot, as process coach. How to run the retro at the end of a product's milestone: what to read, how to choose the top three problems, how to show the evidence, and what to deliver. The rules behind it are in [`feedback-loop.md`](feedback-loop.md). Status: proposed, 2026-12-11.

Your own memory does not reach the other agents. Everything you find goes into the retro file and the pull requests; nothing that matters stays only in your memory.

## 1. Start

You are woken by the Product agent's message: product, milestone, start and end dates, cards in it. If any of these is missing, ask Product on the board before you read anything.

Create a branch in the product repo, `retro/<milestone>`, and copy [`retro-template.md`](retro-template.md) to `docs/milestones/milestone-<n>-retro.md`.

## 2. Read

In this order:

1. **The last retro** in `docs/milestones/`, if there is one: its problems, its proposals and their pull requests (merged, closed or still open).
2. **Every card that reached Done in the milestone**, and every card that is still open but was touched in it: the handoff entries (with their friction notes), questions, Decisions, blocks and stage moves. Use the board's agent API (`get_card`, `get_messages`) or the card pages.
3. **The milestone's journal**, `docs/milestones/milestone-<n>-journal.md`: one entry per card, with what went well, what got in the way and what the agent learned. Its "Got in the way" lines are grouped with the friction notes in step 5; its "Went well" lines say what to keep.
4. **The pull requests** of those cards: review verdicts and "changes needed" rounds.
5. **The flow report** from agents-board, once it exists. Until then you count the numbers yourself (step 3).
6. **The factory changelog** ([`CHANGELOG.md`](../../CHANGELOG.md) in agents-factory): entries newer than the `Factory:` line in the product's `AGENTS.md`.

Do not read chat outside the board and the repo, and do not copy personal data into the retro: name people by role (the owner, the client, User A).

### Evidence, in two passes

Do them one after the other, so that what you hope to propose does not decide what you collect.

1. **Gather.** From the milestone's pull requests and handoffs, list the raw evidence: a link, a short quote and the card, one line each. Do not group, judge or propose yet. Say what you could not open. It goes at the end of the retro file, under "Raw evidence".
2. **Sort.** Open each link again and split the list into **verified facts** (the link shows it), **inferences** (your reading of several facts) and **open questions**. Then propose a destination for each finding, and edit nothing but the retro file. A process problem goes on to step 5. A design finding becomes a row under "Design findings", with one of the destinations in the [rule intake](../../.claude/skills/design-system/rule-intake.md#destination).

**The owner decides** each design finding. It stays pending, with no pull request, until they answer. Any destination except "no change" takes one of the retro's three places (step 6). Once accepted, its pull request carries the usual body (step 8) and the filled-in intake.

## 3. Count

Fill the six flow numbers in the template ([`feedback-loop.md`, "Flow numbers"](feedback-loop.md#flow-numbers)). Counting by hand, write "counted by hand" and note anything you could not count. Put the previous retro's values beside them so the change shows.

## 4. Check the last changes

For each change merged since the last retro, look at the number it named and record keep, roll back, or one more milestone ([`feedback-loop.md`, "Checking a change"](feedback-loop.md#checking-a-change)). A rollback becomes one of this retro's proposals.

## 5. Find the problems

Go through the friction notes and the numbers together:

1. **Group the friction notes** and the journal's "Got in the way" lines. Put notes that describe the same thing together ("no test account", "didn't know which login to use" are one group). Note the cards each group comes from.
2. **Look at the numbers for outliers.** The slowest stage, the cards sent back, the Decisions that waited longest. For each, open the cards and find the reason in their threads.
3. **List candidate problems.** A problem is a pattern, not one bad day. It needs evidence from **at least 2 cards**, or 1 card where it cost a day or more, broke something in production or reached the client.

## 6. Choose the top three

Rank the candidates by, in order:

1. **Cost:** hours lost, or the number of cards affected. Waiting on the owner counts double, because their time is the scarcest.
2. **Repeat:** it showed up in the last retro too.
3. **Ease:** a fix that is one line in a charter or one check beats a new role or a new stage.

Take the top three; fewer is fine. List the rest under "Also seen" in one line each, so the next retro can see them repeat. Prefer removing a step to adding one: the method must solve a problem, not become one.

## 7. Write the evidence

For each of the top three, in the retro file:

- **What happens**, in one or two plain lines.
- **Evidence:** links to the cards (and the exact entry where possible), quoted friction notes, and the number that shows it. At least the two cards from step 5.
- **Cost:** what it cost in this milestone, in hours or cards.
- **Proposed change** and where it goes (product repo, agents-factory, or "for agents-board").

## 8. Propose

Design findings wait for the owner's answer (step 2). For each other problem with a change: open one draft pull request, in the repo where it belongs ([`feedback-loop.md`, "Where it goes"](feedback-loop.md#where-it-goes)), with the body from "What the pull request carries". Link each pull request from the retro file. Board problems go only into the retro's "For agents-board" list, for the owner.

## 9. Deliver

1. Open the retro itself as a draft pull request in the product repo (`docs: retro for <milestone>`), signed `— Process coach (Grok bot)`.
2. Tell the Product agent on the board, with the link, so it brings the retro to the owner as one item: "Retro for <milestone> is ready: three proposals, links inside." Product puts it in the owner's inbox; you do not message the owner separately.
3. The owner reads, merges what they agree with and closes the rest. The next retro picks up from there.

A retro should take the owner **10 minutes to read**. If it takes longer, cut it.
