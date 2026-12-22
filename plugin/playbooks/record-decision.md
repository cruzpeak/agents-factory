# Record a decision

**Use it when** the owner, the client or a role decides something about the product: scope, design, data, a tool, a rule. Not for a decision about the process itself: that goes to agents-factory.

**Template:** the product's `docs/product/decisions.md`, made from agents-factory's [`decisions-template.md`](https://github.com/cruzpeak/agents-factory/blob/main/docs/blueprint/decisions-template.md); for a hard-to-reverse technical choice in an app with a database, also [`adr-template.md`](https://github.com/cruzpeak/agents-factory/blob/main/docs/blueprint/adr-template.md). **Destination:** the product's repository, in the same pull request as the change it decides, or in its own small pull request.

## Steps

1. Check it is decided: who confirmed it, and where (a message, a decision card, a review). If nobody confirmed it yet, add it under "Not yet confirmed" instead.
2. Add one row at the top of the table: the date, the decision in one line, why in one line, who confirmed it, and links (pull request, opportunity, card).
3. If it replaces an earlier row, say so in the new row and leave the old one as it is.
4. For a technical choice that is hard to reverse (data model, hosting, auth) in an app with a database: write `docs/tech/adr/NNNN-<slug>.md` from the ADR template, with the next free number, and link it from the row.
5. If the decision answers something under "Open", remove it there.
6. Name the file under Changed in your handoff.

## Refuse

- A decision nobody confirmed, written as decided.
- Personal data: roles and labels only.
