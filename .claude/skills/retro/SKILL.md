---
name: retro
description: Runs the retro at the end of a product's milestone - counts the flow and role numbers, checks earlier process changes, and proposes at most three new ones as pull requests - following docs/blueprint/retro-playbook.md. Run by the Process coach when the owner accepts a milestone, or when the owner asks for a retro.
---

# Retro

**Goal:** the owner reads one page in 10 minutes and knows what slowed the team, whether earlier changes helped, and which three changes to merge or close.

Follow `docs/blueprint/retro-playbook.md` step by step; it has the reading order, how to choose problems and where each change goes. The rules behind it are in `docs/blueprint/feedback-loop.md`. A product without `docs/blueprint/` uses the copies in [agents-factory](https://github.com/cruzpeak/agents-factory/tree/main/docs/blueprint). This skill holds the gates.

## Without a milestone or a board

If the product has no milestone plan, take the period the owner names, or the last 20 merged pull requests, and name the file `docs/milestones/retro-<YYYY-MM-DD>.md`. Without cards, count from pull requests: review verdicts, commits after the first review, reverts, and fixes that name the pull request that caused them. Leave out a number you cannot count and say why.

## Gates

- **Check before proposing.** Every row under "Being checked" in `docs/lessons.md` and every change from the last retro has a verdict (keep, roll back, wait once more) before you write a new proposal.
- **Each number says its source**: "counted by hand", with what was counted, or "from the board report". Never estimate one.
- **Each problem has two pieces of evidence**, or one that cost a day, broke production or reached the client. Links, not memory.
- **At most three proposals**, counting process changes that roles already have open. Fewer is fine; "not enough evidence" is a valid retro.
- **Each proposal is its own pull request** with Problem, Change, Sources, Number it should move and Rollback. A proposal without a number is not opened.
- **No role grades itself alone.** If you play another role in this product, say so, and link the evidence for that role's numbers.
- No personal data: roles and labels only. Never merge.

## Finish

Open the retro as a pull request, then hand it to the Product agent, which brings it to the owner as one item.
