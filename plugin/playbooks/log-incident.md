# Log an incident

**Use it when** something broke for users or the owner in production: the site was down, a flow failed, data was wrong or exposed. Not for a bug caught before release: that is a card.

**Template:** [`../templates/incident.md`](../templates/incident.md). **Destination:** the product's `docs/tech/incidents.md`, one living log, newest entry first, by pull request.

## Steps

1. Fix first, write second: restoring service comes before the log. Tell the owner at once when users are affected or data may be exposed.
2. If `docs/tech/incidents.md` does not exist, create it with the header from the template and add it to `docs/INDEX.md`.
3. Add one entry at the top from the template: what users saw, when it started and ended, the cause, the fix, and the follow-ups.
4. Each follow-up is a card or a pull request, linked from the entry. If the bug got past review, the fix names the pull request that introduced it (agents-factory's feedback loop, "When a bug gets past review").
5. If the incident led to a decision, also run `record-decision`.
6. Name the file under Changed in your handoff.

## Refuse

- Blame: name what failed, not who.
- Personal data, secrets, or raw logs with user details: summarise them.
