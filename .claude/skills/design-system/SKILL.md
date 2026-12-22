---
name: design-system
description: Runs the brand intake and fills DESIGN.md from docs/blueprint/design-template.md, with light and dark themes that pass contrast (phase 3). Use when a product needs its design system, or when its look changes.
---

# Design system

Run by the Designer agent (Claude Code) in phase 3. Follows `docs/blueprint/brand-to-design.md`, which has the full method; this skill is the order of work and the checks. Each product gets its own look, built from its own brand.

## 1. Brand intake

Start from the answers already given: questions 12 to 17 and 24 of the intake questionnaire, summarised in `docs/research/intake-<label>.md`, and `docs/product/users.md`. Map them onto the nine questions of section 1 of `brand-to-design.md` and add the missing lines to the intake summary's "Look and feel" section, one line per answer. Do not ask the client again what the questionnaire already asked. Ask the owner, through the Product agent, only for what is still missing: the three reference products, brand assets, the light and dark choice. Do not guess a brand colour or font.

## 2. Fill DESIGN.md

Copy `docs/blueprint/design-template.md` to `DESIGN.md` at the repository root, then fill it in the order of section 2 of `brand-to-design.md`:

1. **Brand position** in the Overview: who, where, how it should feel and never feel.
2. **Colours**, by role, in both themes. The brand colour becomes `accent`. Every light token has a dark one; dark is designed, not inverted. Keep brand colours that fail contrast for the logo and large shapes only.
3. **Type**: the brand's font if it has a licence for the web, otherwise system fonts. One scale, sentence case.
4. **Space, radius, elevation** from the mood: 4 px grid.
5. **Voice**: buttons, errors and empty states, written from the three words.
6. **Components and states**: rest, hover, focus, active, disabled, pending, invalid, selected.
7. **Layout**: mobile first, checked at 390, 768 and 1280 px, no sideways scroll.

Replace every `<placeholder>`. Remove nothing from the template's Do's and Don'ts; add the product's own.

## 3. Check it

Run `pnpm check:design`. It checks that the front matter parses, every light colour has a dark one, no placeholder is left, every section is there, and the colour pairs meet WCAG contrast (4.5:1 for text, 3:1 for controls). When you add a token that carries text or meaning, add its pairs to `PAIRS` in `scripts/checks/design-md.mjs` in the same pull request.

## 4. Prove it on one screen

Put the tokens in the app's CSS (`app/globals.css`) as variables with the same names, and build one representative screen. Take screenshots in light and dark at 390, 768 and 1280 px, commit them to an `evidence/<card>` branch, and link them. Run `pnpm check:raw-colours`: components use tokens only.

## 5. Hand it over

Open the `DESIGN.md` pull request and write the Brand and design handoff (`handoff` skill): from Designer to the owner, carrying the pull request and the six screenshots. The owner approves the sample screen; the client approves the look when there is one. After it merges, `DESIGN.md` wins over the code: a change to it is a pull request with before and after screenshots in both themes.
