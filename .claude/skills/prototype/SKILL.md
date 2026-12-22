---
name: prototype
description: Builds a clickable prototype on a preview branch (phase 4) that follows DESIGN.md and Vercel's four passes, to test an opportunity's riskiest step with users. Use when a risk needs a prototype before any card is built.
---

# Prototype

Run by the Designer agent (Claude Code, Design run) in phase 4. A prototype is the cheapest thing that answers a question with users (blueprint principle 4). It is not the product.

## Inputs

- The opportunity file: the assumptions to test, and which risk this prototype answers (usually value or usability).
- `DESIGN.md` and `docs/product/users.md`.
- The story map, if there is one: build only the steps the test needs.

## Steps

1. **Branch.** Work on `prototype/<slug>`, a preview branch. Prototype code is not merged into `main`; if the idea passes, delivery builds it properly from cards. (Simplest reading of "a prototype on a preview deployment"; a product can decide to keep parts.)
2. **Pass 1, frame the job.** Write in two lines who uses this screen, on what device, and what they must get done. Every element serves that job.
3. **Pass 2, choose the composition.** Name the obvious layout, then reject it unless the content earns it. Mobile first, at 390 px.
4. **Pass 3, apply the system.** Tokens from `DESIGN.md` only (`pnpm check:raw-colours`), its type scale, radii and voice. Real content from the interviews, never lorem ipsum or fake numbers that look real.
5. **Pass 4, inspect and revise.** Render at 390, 768 and 1280 px in light and dark. Fix the biggest defect; repeat until none is left at that level, at most 3 passes. Run `/web-interface-guidelines` on the screens.
6. **States.** Cover what the test will hit: empty, loading, error, long text, both themes, 390 px.
7. **Deploy.** Push the branch so Vercel builds a preview deployment. Check the link works logged out, on a phone width.
8. **Hand it over** with the `handoff` skill, from Designer to Product: the prototype link, the states covered, the `DESIGN.md` sections used, and the tasks for the usability test (for `interview-prep`).

## Rules

- Build only what the test needs: one path through, with the rest stubbed.
- Analytics are not needed in a prototype unless it is a fake door or landing page measuring sign-ups; then use the product's PostHog project (Vercel Analytics as the fallback).
- Avoid the generated-design reflexes in `docs/blueprint/brand-to-design.md`: centred hero over a card grid, nested cards, all-caps labels, decorative gradients and glows, fake data, hype words.
