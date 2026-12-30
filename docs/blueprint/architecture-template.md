---
type: architecture
status: draft
owner: tech-lead
updated: <YYYY-MM-DD>
---

# Architecture

<!-- Becomes docs/tech/architecture.md. Written by the Tech Lead when the first build card starts,
updated in the pull request that changes what it describes. Keep it to one or two screens.
Delete this comment when filling it in. -->

## Stack

<Framework, language, hosting, database, analytics, and the versions that matter. The default for the interface is in `.claude/skills/build-ui/SKILL.md`, "Code"; say what differs and why.>

## How it fits together

<The main parts and how a request flows through them; a small diagram if it helps.>

## Data

<What is stored, where, and who can reach it. "None" for a static site.>

## Outside services

| Service | What for | Where its keys live |
| --- | --- | --- |
| <service> | <purpose> | <hosting's environment settings, never git> |

## Known gaps

- <what is not built yet or is a known weakness, marked [target] where DESIGN.md or specs promise it>
