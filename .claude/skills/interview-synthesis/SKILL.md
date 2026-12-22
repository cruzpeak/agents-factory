---
name: interview-synthesis
description: Turns the owner's interview or test notes into labelled files in docs/research/interviews/ and updates docs/product/users.md (phases 2, 4 and 6). Refuses names and contact details. Use when notes or a transcript from a session arrive.
---

# Interview synthesis

Run by the Designer agent, with the Product agent for `users.md`. Follows "From notes to findings" in `docs/blueprint/interviews.md`.

## First: refuse personal data

Before writing anything, read the notes for names, emails, phone numbers, addresses, profile links, employers that identify one person, and photos of people.

- If you find any, **stop**. Do not write the notes to a file, a commit, a pull request, a comment or the board. Tell the owner which kind of detail you found (not the detail itself) and ask for the notes again with it removed, or for their go-ahead to replace it with a label.
- A person is always a label: role plus a letter, and a place if it matters ("Host B, Madrid", "Nurse A"). Use the same label for the same person across rounds.

## One file per session

`docs/research/interviews/<date>-<label>.md`, for example `2026-12-11-host-b.md`:

```markdown
# Host B, Madrid

**Who:** Host B, <segment in a few words>
**Session:** <discovery interview | usability test | value test>, <date>, phase <n>, opportunity <slug>

## Quotes
- "<their words, verbatim>"

## Pains
- <pain, in their terms>

## Current solution
<what they use today, what they like and hate about it>

## What they did
<usability tests only: where they hesitated, misread or gave up, per task>

## Commitment
<value tests only: what they committed to, or "none" (counts as a no)>

## Surprises
<anything that contradicts what we assumed>
```

Leave out a section that does not apply to the kind of session. Quotes stay verbatim; mark your own words as yours.

## After the round: update users.md

Once all the sessions of a round are in, update `docs/product/users.md`:

1. **Primary persona**: who they are, where and how they work, the job they are trying to get done.
2. **Jobs**: the jobs we heard, in their words.
3. **Top pains**, ranked by how many people raised them ("4 of 6"), each backed by at least 3 quotes that link to the session files.
4. **Journey**: today's steps for the job, and where the pains sit.
5. What changed since the last round, in one paragraph.

For phases 4 and 6, also write what the round showed into the Evidence section of the opportunity file (value, usability), with links to the session files.

## Before the pull request

- Run `pnpm check:personal-data` and fix every finding. The check catches common slips only; you are the real filter.
- The Users gate (phase 2) needs: the primary user named, their top 3 pains, at least 3 quotes for each, and the interview count. Say in the handoff (`handoff` skill) which of these are met.
