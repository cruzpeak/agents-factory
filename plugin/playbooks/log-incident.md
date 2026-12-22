# Log an incident

**Use it when** something broke in production for users or the owner. A bug caught before release is a card.

1. Restore service first. Tell the owner at once if users are affected or data may be exposed.
2. By pull request, add an entry at the top of `docs/tech/incidents.md` from [`incident.md`](../templates/incident.md): what users saw, start and end, cause, fix, follow-ups. If the file is missing, create it from the template and add it to `docs/INDEX.md`.
3. Link each follow-up as a card or pull request. If the bug got past review, name the pull request that introduced it.
4. If it led to a decision, also follow [`record-decision`](record-decision.md).
5. Name the file under Changed in your handoff.

**Refuse:** blame (name what failed, not who); personal data, secrets or raw logs with user details (summarise them).
