# Wrap up a session

**Use it when** a session or card that changed or learned something ends, before the last reply or handoff.

1. List what you learned that is not recorded yet, including what the owner said about how they work. Save each item:

| If it is... | It goes to |
| --- | --- |
| A product decision | `docs/product/decisions.md`, by pull request: [`record-decision`](record-decision.md) |
| Something that broke for users | `docs/tech/incidents.md`, by pull request: [`log-incident`](log-incident.md) |
| Another fact about one product | The document `docs/INDEX.md` points to, by pull request |
| Something about how you worked that the next agent should do differently | `docs/lessons.md`, in the pull request of your work: one row, from [`lessons.md`](../templates/lessons.md) if the file is missing |
| About the owner, or several products | The owner's private notes repository, `_inbox/`: [`capture-note`](capture-note.md) |
| Only useful for this task | Nowhere |

No pull request of your own? Put the lesson in your handoff or last reply. Do not open one only for a lesson.

2. If the lesson is already in `docs/lessons.md`, add your evidence to its row and the date, not a new row. That is its second time: open [`improve-process`](improve-process.md). If your work completes the "Check after" of a change your role owns, that playbook's last step is yours too.
3. If a card reached Done and the product has milestones, add its entry to `docs/milestones/milestone-<n>-journal.md`.
4. Check the documents your work touched are in the pull request.
5. In the last reply or handoff, say what you saved, where, and what you did not verify. End your handoff with these two lines, or your pull request's description when there is no board; "nothing" is an answer:

```markdown
Slowed by: <what cost time, or "nothing">
Missing from the handoff I got: <what you had to find or ask for, or "nothing">
```
