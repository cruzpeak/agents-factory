# Record a decision

**Use it when** the owner, the client or a role decides something about the product: scope, design, data, a tool, a rule. Process decisions go to agents-factory.

**Destination:** `docs/product/decisions.md` ([template](https://github.com/cruzpeak/agents-factory/blob/main/docs/blueprint/decisions-template.md)), in the pull request of the change it decides, or its own small one.

1. Check who confirmed it, and where. If nobody did, put it under "Not yet confirmed".
2. Add a row at the top of the table: date, decision, why, who confirmed it, links. If it replaces a row, say so and leave the old one.
3. In an app with a database, a hard-to-reverse technical choice (data model, hosting, auth) also gets `docs/tech/adr/NNNN-<slug>.md`, next free number, from the [ADR template](https://github.com/cruzpeak/agents-factory/blob/main/docs/blueprint/adr-template.md), linked from the row.
4. Remove it from "Open" if it was there, and name the file under Changed in your handoff.

**Refuse:** an unconfirmed decision written as decided; personal data (roles and labels only).
