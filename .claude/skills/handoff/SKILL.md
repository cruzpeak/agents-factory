---
name: handoff
description: Writes a handoff with every field from docs/blueprint/handoffs.md - from, to, summary, verified and how, not verified, changed, links, next - plus what the gate or stage must carry and the two-line friction note, and refuses an empty "not verified". Use whenever work changes hands between phases, agents, the owner or the client.
---

# Handoff

Every change of hands is a handoff on the board, on the card or roadmap item it is about. Nobody relays a message by hand. The full rules are in `docs/blueprint/handoffs.md`; this skill writes one.

## The form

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

## Steps

1. Find the row for this handoff in `docs/blueprint/handoffs.md`: a phase gate ("Phase handoffs"), a delivery stage ("Card handoffs in delivery"), or a handoff with the owner or the client. Its "Must carry" column lists what has to be in the handoff beyond the fields above. Put each item in Verified or Links; if one is missing, say so in Not verified, or do not hand over yet.
2. Fill every field. **Refuse to post** a handoff with an empty Summary, Verified, Not verified or Next. "Not verified" is never left empty: write "nothing" only when you really checked everything, otherwise name what you did not check and why.
3. End the Summary with the two friction lines, with those exact starts so the retro can find them ("Friction note" in `docs/blueprint/handoffs.md`). One line each, specific ("QA plan had no test account; waited 5 hours for Product"), naming the thing, not the person. "nothing" is an answer; empty is not. They stay in the Summary until the board has a field for them.
4. Under Changed, name the documents you updated (see the "Writes" table in your charter in `docs/roles/`), or write "no documents". If the work changed something a document describes and the document is not in the pull request, update it before handing over.
5. Evidence is a link or a quote, not a claim. "Tests pass" becomes the command and its result; "looks right" becomes the screenshots.
6. Post it on the board, on the card or roadmap item. Until roadmap items have threads, a phase handoff goes on the roadmap item's first card.
7. When it goes on GitHub too (a pull request description or comment), end it with your signature line, for example `— Product (Grok bot)` or `— Developer (Claude Code run)`, because every agent posts as the same bot account.

## Rules

- One handoff per change of hands. The receiver does not reply "got it": acting on it is the acknowledgement.
- A handoff to the owner that needs their decision is a Decision: one question, 2 to 4 options, one marked Recommended, and what happens if nobody decides. Other agents bring those to the Product agent, which puts one at a time in the owner's inbox.
- No personal data in a handoff: labels only.
