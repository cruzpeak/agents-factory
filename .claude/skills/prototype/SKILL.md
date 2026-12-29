---
name: prototype
description: Builds a clickable prototype on a preview branch (phase 4) that follows DESIGN.md and Vercel's four passes, to test an opportunity's riskiest step with users. Use when a risk needs a prototype before any card is built.
---

# Prototype

Run by the Designer agent in phase 4. **Goal:** the cheapest clickable thing that answers one question with users. It is not the product.

**Inputs:** the opportunity file (the assumptions, and which risk this answers, usually value or usability), `DESIGN.md`, `docs/product/users.md`, and the story map if there is one.

## Limits

- Work on `prototype/<slug>`, never merged into `main`: delivery builds the idea properly from cards, unless the product decides to keep parts.
- Build one path, only the steps the test needs; stub the rest.
- Use real content from the interviews, never lorem ipsum or fake numbers that look real.
- No analytics, unless it is a fake door or landing page measuring sign-ups: then the product's PostHog project, or Vercel Analytics as the fallback.
- Avoid the generated-design reflexes listed at the end of `docs/blueprint/brand-to-design.md`.

## Four passes, in order

1. **Frame the job** in two lines: who uses this screen, on what device, what they must get done. Every element serves that.
2. **Choose the composition.** Name the obvious layout and reject it unless the content earns it. Mobile first, at 390 px, with the layout rules of `.claude/skills/build-ui/SKILL.md`.
3. **Apply the system.** Only `DESIGN.md`'s tokens (`pnpm check:raw-colours`), type scale, radii and voice.
4. **Inspect and revise** at 390, 768 and 1280 px in each theme `DESIGN.md` defines, with `/web-interface-guidelines`. Fix the biggest defect and repeat, at most 3 passes.

## Gates

- The states the test will hit are covered: empty, loading, error, long text, each theme, 390 px.
- The Vercel preview link works logged out, at phone width.
- Hand over with the `handoff` skill, from Designer to Product: the link, the states covered, the `DESIGN.md` sections used, and the usability tasks (for `interview-prep`).
