# Design rule intake

Fill this in for every new or changed design rule, and put it in the body of the pull request that makes the change. An empty field means the rule is not ready. It applies to a rule from anywhere: a review comment, a retro, the owner or a client.

## Checklist

```markdown
### Design rule: <the rule, in one sentence someone can check on a screen>

- [ ] **Scope:** <which screens, components or products it covers, and which it does not>
- [ ] **Rationale:** <why: what goes wrong for the user without it>
- [ ] **Evidence:** <links to the pull requests, reviews or handoffs that show it>
- [ ] **Exceptions:** <when it does not apply, or "none known">
- [ ] **Bad example:** <what it looks like when broken, with a link or screenshot>
- [ ] **Good example:** <the same case done right, with a link or screenshot>
- [ ] **Destination:** <one row of the table below, and why>
- [ ] **New standard?** <"no: it applies <existing rule>", or "yes: owner decided in <link>">
```

Do not invent an example or a reason. If you have none, the destination is "coverage gap" or "no change".

## Destination

Pick one. Each rule lives in one file; the others link to it.

| Destination | When | File that owns it |
| --- | --- | --- |
| `DESIGN.md` | A value, or a rule for this product's look, voice or components | The product's `DESIGN.md`, in the section it belongs to |
| Reference | Guidance on how to design, build or review, true for any product | The skill or blueprint file on that subject: [`brand-to-design.md`](../../../docs/blueprint/brand-to-design.md) for the method, [`ui-review`](../ui-review/SKILL.md) for what a review looks at |
| Exemplar | The rule exists, and a merged pull request shows the reason better than words | A new file in [`exemplars/`](exemplars/_template.md) |
| Lint check | All three answers below are yes | [`scripts/checks/`](../../../scripts/checks/) or the product's own linter, with a test |
| Coverage gap | It matters, but nobody has decided the standard | A row in [`coverage-gaps.md`](coverage-gaps.md) |
| No change | One person's taste, a single case, or already covered | Nothing; say why in the pull request or the retro |

## Lint check or guidance

```text
Can a check enforce it by reading the code, without rendering the page?
- No: guidance.
- Yes: are false positives unlikely?
  - No: guidance.
  - Yes: does a violation have one concrete fix?
    - No: guidance.
    - Yes: lint check.

It needs product context to judge: guidance.
It sets a new standard: the owner decides first, whichever way the tree goes.
Either way: keep an example, or the check's test, that shows when the mistake comes back.
```

"Guidance" is any destination above except the lint check. A check that starts to need many exceptions goes back to guidance.

Look at the checks that exist before proposing one: [`raw-colours.mjs`](../../../scripts/checks/raw-colours.mjs) and [`design-md.mjs`](../../../scripts/checks/design-md.mjs) each say at the top what they enforce.

Adapted from Vercel's [Teaching agents product design at Vercel](https://vercel.com/blog/teaching-agents-product-design-at-vercel) (25 June 2026). One difference: where a violation has no concrete fix, Vercel allows "a warning or agent guidance"; here it is guidance only.
