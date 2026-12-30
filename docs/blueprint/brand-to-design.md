# From brand to design system

The look is each product's own. How its screens are built is the same everywhere unless someone asks otherwise: that default is the [`build-ui`](../../.claude/skills/build-ui/SKILL.md) skill.

How we take what the client and the users expect to see, and turn it into a design system of our own, written in one format we control ([`design-template.md`](design-template.md)). Every screen, and every agent that builds one, then follows the same file. The Designer agent runs this in phase 3; the owner and the client supply the inputs.

## 1. Brand intake

Most answers already come from the client [intake questionnaire](questionnaire.md) (questions 12 to 17 and 24); ask only for what is missing, so nobody answers twice. The answers go in the "Look and feel" section of the intake summary, `docs/research/intake-<label>.md` (the owner answers for our own products). One line per answer is enough.

| Question | Why it matters |
| --- | --- |
| What does the product do, in one sentence, for whom? | The design serves this person first |
| Where and how do users use it (device, place, time pressure)? | Sets mobile-first, density and touch-target size |
| Three words for how it should feel. Three it must never feel like | Becomes the brand position in `DESIGN.md` |
| Existing brand assets: logo, colours, fonts, guidelines | Kept, or mapped to our tokens |
| Three products the users already trust and like the look of | References for the mood, not things to copy |
| Competitors, and how we should look different | Avoids blending in |
| Languages and markets | Copy rules, text length, formality |
| Legal or accessibility requirements | WCAG AA is our floor; some sectors need more |
| Light and dark: follow the system, or offer a switch? | Both themes are always designed; this decides the control |

## 2. Translate it into our system

The Designer agent maps the intake onto the sections of the template, in this order:

1. **Brand position** (one paragraph): who, where, how it should feel. Agents fall back to it when a rule is missing.
2. **Colours**: the brand colour becomes `accent`; the rest of the palette is built around it by role (surfaces, ink, lines, feedback), in light and dark, each pair checked for contrast (4.5:1 text, 3:1 controls). Brand colours that fail contrast are kept for the logo and large shapes only.
3. **Type**: the brand's font if it has one and a licence. Otherwise propose up to two options with an open licence, shown on the sample screen, and the owner picks one. An option is one family, or a pair: one with character for headlines and one very legible for the rest. If the owner does not pick, the product uses system fonts, so no work waits on the answer. One scale, sentence case.
4. **Space, radius, elevation**: a 4 px grid; radius and shadow chosen from the mood (sharp and flat for "precise", rounder for "friendly").
5. **Voice**: how we write buttons, errors and empty states, from the three words.
6. **Components and states**: buttons, fields, cards, every state (hover, focus, disabled, error, loading, empty).
7. **Responsive rules**: keep the template's Layout section, which holds the `build-ui` defaults, and fill in what changes at each breakpoint. Change a default only when the owner or the client asked.

## 3. Prove it on one screen

Before any product screen is built, the Designer builds one representative screen in both themes at the three widths and posts the screenshots on the roadmap item's thread. The owner approves it, and the client too when there is one. Then the file is merged and becomes the rule.

## 4. Keep it under control

- `DESIGN.md` wins over the code. When the code drifts, the fix is a card, not a silent change.
- Tokens only in components: no raw colours. The repo's contrast and design tests enforce the palette (in agents-board: `tests/contrast.test.ts`, `e2e/design.spec.ts`).
- Every UI pull request is reviewed against `DESIGN.md` and Vercel's [Web Interface Guidelines](https://vercel.com/design/guidelines) (`/web-interface-guidelines` in Claude Code), with screenshots in both themes.
- Changing the system is a pull request with before and after screenshots, approved by the owner.

## Process we follow

Adapted from Vercel's [design.md](https://vercel.com/design.md), "work in four passes": frame the audience's job, choose the composition (name the obvious layout and reject it unless the content earns it), apply the visual system, then inspect and revise in both themes at real sizes until the biggest defect is gone. Avoid the generated-design reflexes it lists: centred hero over a card grid, nested cards, all-caps labels, decorative gradients and glows, fake data, hype words.
