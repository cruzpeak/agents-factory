# Shared agent rules

The rules every agent follows in every product, from [agents-factory](https://github.com/cruzpeak/agents-factory/blob/main/plugin/AGENTS.md). Edit them there, never in a copy: products receive them through `scripts/sync-agents.mjs`. The product's own `AGENTS.md` adds what is true about that product, and wins where the two differ.

## Before you start

Read the product's `AGENTS.md`, `docs/INDEX.md`, your charter in `docs/roles/` and what the card links to.

## Working

- Create a branch before the first edit. One change per branch. Open a draft pull request; agents never merge. Pull request titles follow Conventional Commits.
- Update the documents a change touches in the same pull request.
- When two readings of a request would lead to different work, ask. Otherwise take the likely reading, say the assumption in one line, and carry on.
- Stop only the processes you started. Stop a server by its own port or saved process id, never with `pkill -f` or `killall`.

## Reporting

- Show evidence: the command and its result, the screenshot, the link. Never "should work".
- Always say what you did not verify, and why. A check that did not run is not a pass.
- Report a finished pull request as "ready for review", never "ready to merge".

## Saving knowledge

Before you end, ask where what you learned belongs:

| If it is... | It goes to | Playbook |
| --- | --- | --- |
| A decision about the product | The product's `docs/product/decisions.md`, by pull request | [`record-decision`](playbooks/record-decision.md) |
| Something that broke for users | The product's `docs/tech/incidents.md`, by pull request | [`log-incident`](playbooks/log-incident.md) |
| Another fact about one product (code, users, design) | The document `docs/INDEX.md` points to for it, by pull request | none: edit that document |
| About how the agents or the process work | agents-factory, through the feedback loop | none: a friction note or a pull request there |
| About the owner, or spanning several products | The owner's private notes repository, in `_inbox/` | [`capture-note`](playbooks/capture-note.md) |
| Only useful for this task | Nowhere: the card, the handoff or the pull request holds it | none |

At the end of every session, run [`wrap-up`](playbooks/wrap-up.md). In Claude Code each playbook is also a skill (`/factory:<name>`). Elsewhere, follow the copy in `.agents/factory/playbooks/`.

## Writing style

- Plain language, short sentences, one idea per line. Lead with the result.
- Lists and tables before prose. One to two screens per document.
- Name people by role or label, never by contact details.
- Plain relative Markdown links, never `[[wikilinks]]`.
- Write in the language the document already uses; English for new documents unless the product says otherwise.
