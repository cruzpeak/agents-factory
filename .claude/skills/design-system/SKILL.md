---
name: design-system
description: Runs the brand intake and fills DESIGN.md from docs/blueprint/design-template.md, with light and dark themes that pass contrast (phase 3). Also holds the reasons behind design rules and the intake for new ones. Use when a product needs its design system, when its look changes, or when a design rule is proposed, added or changed.
---

# Design system

Run by the Designer agent in phase 3. **Goal:** a `DESIGN.md` built from this product's own brand and proven on one real screen. Read `docs/blueprint/brand-to-design.md` first: it has the method; this skill holds the gates.

## Brand intake

- Start from what is answered: questions 12 to 17 and 24 in `docs/research/intake-<label>.md`, and `docs/product/users.md`. Add the missing lines to the intake's "Look and feel" section. Do not ask the client again.
- Ask the owner, through the Product agent, only for what is still missing: three reference products, brand assets, the light and dark choice.
- Never guess a brand colour or font.

## DESIGN.md

Copy `docs/blueprint/design-template.md` to `DESIGN.md` at the root and fill it in the order, and by the rules, of section 2 of `brand-to-design.md`. Every light token has a dark one, designed, not inverted. Cover all the component states the template lists. Leave no placeholder. Keep the template's Do's and Don'ts and add the product's own.

## Gates

- `pnpm check:design` passes (contrast 4.5:1 for text, 3:1 for controls). A new token that carries text or meaning gets its pairs in `PAIRS` in `scripts/checks/design-md.mjs`, in the same pull request.
- The tokens are CSS variables with the same names in the app's CSS (`app/globals.css`), and `pnpm check:raw-colours` passes.
- One representative screen is built, with no sideways scroll. Screenshots at 390, 768 and 1280 px in light and dark (six in all) are on an `evidence/<card>` branch.

## Hand over

Open the `DESIGN.md` pull request and send the Brand and design handoff (`handoff` skill) from Designer to the owner, with the pull request and the screenshots. The owner approves the screen; the client, if any, approves the look.

After the merge, `DESIGN.md` wins over the code. Changing it takes a pull request with before and after screenshots in both themes.

## Reasons behind the rules

`DESIGN.md` says what the rule is; these files, next to this one, say why. Open only the one you need:

- `exemplars/`: one file per decision from a merged pull request, with a bad and a good example. Read the ones that match the screen you are working on. Add one by copying `exemplars/_template.md`; an empty folder is fine, an invented example is not.
- `coverage-gaps.md`: areas with no standard yet. Check it before treating a choice of yours as a rule.
- `rule-intake.md`: the checklist every new or changed design rule fills in, and how to choose between a lint check and guidance. A new standard needs the owner's decision.

They link to the file that owns each rule and never repeat its content.
