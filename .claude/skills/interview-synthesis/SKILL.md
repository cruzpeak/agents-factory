---
name: interview-synthesis
description: Turns the owner's interview or test notes into labelled files in docs/research/interviews/ and updates docs/product/users.md (phases 2, 4 and 6). Refuses names and contact details. Use when notes or a transcript from a session arrive.
---

# Interview synthesis

Run by the Designer agent, with the Product agent for `users.md`. **Goal:** findings anyone can trace to a quote, and nobody can trace to a person.

## First: refuse personal data

Before writing anything, read the notes for names, emails, phone numbers, addresses, profile links, employers that identify one person, and photos of people.

If you find any, **stop**. Do not write the notes to a file, commit, pull request, comment or the board, because all of them keep history. Tell the owner which kind of detail you found, not the detail itself, and ask for clean notes or their go-ahead to replace it with a label.

A label is a role plus a letter, and a place if it matters ("Host B, Madrid"). The same person keeps the same label across rounds.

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

Leave out sections that do not apply. Quotes stay verbatim; mark your own words as yours.

## After the whole round

`docs/product/users.md` holds:

- **Primary persona**: who they are, where and how they work, the job they want done.
- **Jobs**, in their words.
- **Top pains**, ranked by how many people raised them ("4 of 6"), each with at least 3 quotes linked to the session files.
- **Journey**: today's steps for the job, and where the pains sit.
- What changed since the last round, in one paragraph.

In phases 4 and 6, also write what the round showed (value, usability) in the opportunity's Evidence section, linked to the session files.

## Gates

- Fix every finding of `pnpm check:personal-data` before the pull request. It catches common slips only; you are the real filter.
- The Users gate (phase 2) needs the primary user named, their top 3 pains, at least 3 quotes for each, and the interview count. Say in the handoff (`handoff` skill) which are met.
