# Wrap up a session

**Use it when** a session or card that changed or learned something ends, before the last reply or handoff.

1. List what you learned that is not recorded yet, including what the owner said about how they work. Save each item:

| If it is... | It goes to |
| --- | --- |
| A product decision | `docs/product/decisions.md`, by pull request: [`record-decision`](record-decision.md) |
| Something that broke for users | `docs/tech/incidents.md`, by pull request: [`log-incident`](log-incident.md) |
| Another fact about one product | The document `docs/INDEX.md` points to, by pull request |
| How agents or the process work | agents-factory: a friction note in your handoff, or a pull request there |
| About the owner, or several products | The owner's private notes repository, `_inbox/`: [`capture-note`](capture-note.md) |
| Only useful for this task | Nowhere |

2. If a card reached Done and the product has milestones, add its entry to `docs/milestones/milestone-<n>-journal.md`.
3. Check the documents your work touched are in the pull request.
4. In the last reply or handoff, say what you saved, where, and what you did not verify.
