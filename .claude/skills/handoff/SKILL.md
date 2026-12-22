---
name: handoff
description: Writes a handoff with every field from docs/blueprint/handoffs.md, plus what the gate or stage must carry and the two-line friction note, and refuses an empty "not verified". Use whenever work changes hands between phases, agents, the owner or the client.
---

# Handoff

**Goal:** the receiver can act without asking anything. Read `docs/blueprint/handoffs.md` first: it has what each handoff must carry, the friction note, the shape of a Decision, where to post, signatures and evidence branches. This skill holds the form and the refusals.

## The form

Post one per change of hands, on the board, on the card or roadmap item it is about:

```markdown
**From:** <role> → **To:** <role>

**Summary:** <what was done, two or three lines>

Slowed by: <what cost time in this stage, or "nothing">
Missing from the handoff I got: <what you had to find or ask for, or "nothing">

**Verified, and how:** <what was checked, with the evidence: quotes, screenshots, test runs, numbers, links>

**Not verified:** <what was not checked, and why; "nothing" if everything was>

**Changed:** <files, data or settings that changed>

**Links:** <repo files, pull request, preview URL, prototype>

**Next:** <what the receiver has to do, in one line>
```

## Gates

- **Refuse to post** with an empty Summary, Verified, Not verified or Next. "Nothing" under Not verified means you checked everything.
- Everything in the "Must carry" column of this handoff's row is in Verified or Links. If an item is missing, say so in Not verified, or do not hand over yet.
- The friction lines keep those exact starts, inside the Summary: the retro searches for them. "Nothing" is allowed, empty is not. Name the thing, not the person.
- Evidence is a link or a quote, not a claim: the command and its result, not "tests pass".
- Changed names the documents you updated, or "no documents". If the work made a document wrong, update it before handing over.
- On GitHub, end with your signature line (`— Product (Grok bot)`): every agent posts from one account.
- A Decision for the owner (one question, 2 to 4 options, one Recommended, what happens if nobody decides) goes through the Product agent, which puts one at a time in the owner's inbox.
- No personal data: labels only.
