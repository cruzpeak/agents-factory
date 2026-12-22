# Worked example: Crumb

One product followed through the whole method, from the first message to the first retro. **Crumb is made up**: the bakery, its owner, its users and every number below are invented to show what each step produces. Names follow the method's own rule: people are named by role or label.

Crumb is a pre-order page for a small neighbourhood bakery. The baker (the client) wants customers to reserve bread for the weekend so less goes to waste. The owner of the studio runs the method; the agents do the writing and the building; the app is a Next.js site on Vercel.

## 0. The idea comes in

The baker fills in the [intake questionnaire](blueprint/questionnaire.md). The answers that matter:

- "About a fifth of Saturday's bread is left at closing."
- "Regulars ask by WhatsApp if I can keep a loaf for them. I lose track."
- "I don't want online payments yet."

The owner has a 25-minute first call, using the [interview playbook](blueprint/interviews.md), and sends the notes, names removed, the same day.

## 1. Onboarding

The Product agent runs the [onboarding](onboarding.md). What each step leaves in the new repository, `crumb`, created from agents-factory:

| Step | What comes out in Crumb |
| --- | --- |
| 1. Product brief | `docs/product/vision.md`: "Regulars reserve weekend bread in under a minute, so the bakery bakes to order and wastes less." First opportunity: `docs/opportunities/weekend-preorders.md` |
| 2. Project setup | The `crumb` repository, the bot account invited with Write, a Crumb project on the board, a Vercel project linked to the repository |
| 3. Roles | `docs/roles/`: Product, Designer, Developer, Reviewer. No Security or DBA role: there are no accounts or payments yet |
| 4. Look | `DESIGN.md` from the baker's logo and shop photos: warm off-white canvas, flour-brown accent, large type for older customers; one sample screen |
| 5. Metrics | PostHog on its free plan. North star: milestones shipped and validated with real users per month. First outcome metric: share of Saturday bread reserved before Friday 18:00 (starting value: 0) |
| 6. First milestone | `docs/milestones/milestone-1.md`: "Ten regulars reserve one Saturday's bread through a page, with orders sent to the baker by email" |
| 7. Working agreement | `docs/product/working-agreement.md`, the default, with one change: the baker approves the menu wording |
| 8. Ready check | All ticked on the board |

The owner's time: about two and a half hours, most of it on the brief.

## 2. Through the phases

The [blueprint](blueprint/README.md)'s phases, as they happened for milestone 1:

1. **Frame.** The opportunity assessment answers its ten questions. The riskiest assumption: "regulars will use a link instead of WhatsApp". The owner approves the opportunity; the baker signs the brief.
2. **Understand users.** The owner talks to five regulars ([`interview-prep`](../.claude/skills/interview-prep/SKILL.md) gives the script). The Product agent writes `docs/research/interviews/regular-a.md` to `regular-e.md` and updates `docs/product/users.md`. Finding: four of five would use a link the baker sends in the existing WhatsApp group.
3. **Design system.** Done in onboarding step 4; the owner approved the sample screen.
4. **Discover.** The Designer builds a clickable prototype on a preview branch. Three regulars try it. One could not find the pickup time, so it moves to the top of the page.
5. **Build the MVP.** Four cards on the board: product list, order form, email to the baker, confirmation screen. Each card is one pull request with a Vercel preview.
6. **Launch and validate.** The baker posts the link on a Wednesday. The outcome report runs weekly for four weeks.

## 3. One handoff, in full

The Developer finishes the order form card and hands it to the Reviewer. Every handoff has the same [fields](blueprint/handoffs.md#the-fields):

```markdown
From: Developer · To: Reviewer
Summary: Order form for Saturday pickup. Choose loaves and quantity, a name and a phone
number, a pickup slot. Sends nothing yet: the email card comes next.
Verified, and how: pnpm test passes (12 tests, 3 new). Checked the Vercel preview at 390,
768 and 1280 px in light and dark; screenshots linked below. The form refuses an empty
order and a slot after Saturday 13:00.
Not verified: screen reader announcement of the error message; no screen reader here.
Changed: app/order/page.tsx, components/order-form.tsx, tests/order-form.test.tsx
Links: pull request, preview URL, screenshots
Next: review the form against DESIGN.md and the acceptance criteria on the card.
Slowed by: the card did not say whether phone is required; asked the Product agent.
Missing from the handoff I got: the latest pickup time.
```

The Reviewer comments a verdict on the pull request. The owner merges it; Vercel deploys `main` to production.

## 4. One decision for the owner

The Product agent brings one decision, never a list:

> **Decision: limit orders per person?** A regular asked to reserve 12 loaves for a party.
> 1. No limit (Recommended): the baker sees every order by email and can call back.
> 2. Limit to 4 loaves per order.
> 3. Ask the baker case by case.
>
> If nobody decides by Friday: option 1.

The owner picks option 1. The Product agent records it in `docs/product/decisions.md`.

## 5. Launch and learn

After four weeks the [outcome report](../.claude/skills/outcome-report/SKILL.md) writes `docs/product/outcomes.md`:

| Week | Share of Saturday bread reserved before Friday 18:00 | Bread left at closing |
| --- | --- | --- |
| Before launch | 0% | about 20% |
| Week 4 | 35% | about 9% |

Recommendation: **keep**, and take the next problem (regulars asking to repeat last week's order). The owner agrees; the product goes back to phase 4 for that problem.

## 6. The first retro

At the end of milestone 1, the process coach runs the [retro](blueprint/retro-playbook.md) into `docs/milestones/milestone-1-retro.md`. From the friction notes, two of the four cards were slowed by acceptance criteria that left out a business rule (a required field, a pickup time). It proposes one change, as a pull request to the product repository:

> The Product agent's card template gets a line "Business rules: times, limits, required fields". Number to move: cards sent back in review, 2 of 4 this milestone. The next retro checks it.

The owner merges it. Because the problem would happen in any product, the coach also opens the same change as a pull request to agents-factory, through the [feedback loop](blueprint/feedback-loop.md#change-proposals).

## What Crumb's repository looks like after milestone 1

```text
crumb/
  AGENTS.md  DESIGN.md  REVIEW.md
  app/  components/  tests/                 the Next.js app
  docs/
    INDEX.md
    product/   vision.md  users.md  decisions.md  outcomes.md  working-agreement.md
    opportunities/   weekend-preorders.md
    research/interviews/   regular-a.md ... regular-e.md
    roles/   product.md  designer.md  developer.md  reviewer.md
    milestones/   milestone-1.md  milestone-1-journal.md  milestone-1-retro.md
  scripts/checks/  .github/workflows/      copied from agents-factory
```
