---
name: outcome-report
description: Reads the outcome metric before and after a launch from the product's analytics (PostHog, or Vercel Analytics as the fallback) and drafts the launch's entry in docs/product/outcomes.md with a keep, iterate or stop recommendation (phase 6). Use weekly for 4 weeks after a launch.
---

# Outcome report

Run by the Product agent in phase 6, woken weekly for 4 weeks after a launch (the Outcome loop in `docs/blueprint/loops-and-tools.md`). The owner decides keep, iterate or stop; this report gives them what they need to decide.

## Inputs

- The opportunity file: the outcome metric and its target (Assessment, question 4), and the launch date.
- The analytics: PostHog is the standard, Vercel Analytics the fallback. Read with a read-only key from the environment, never printed or committed; if there is none, ask the owner for an export of the numbers. Never guess a number.
- Session files from the early-user interviews in `docs/research/interviews/`.
- Errors since the launch (the error tracker or the deployment logs, if the product has them).

## Steps

1. **Define the metric** exactly as the opportunity does: the event, who counts, the window. If the event is not being sent, stop and say so: the launch cannot be judged without it.
2. **Before**: the metric over the 4 weeks before the launch (or "no baseline", and why).
3. **After**: the metric for each week since the launch, with how many people it covers. Small numbers are reported as counts, not percentages.
4. **What users said**: 3 to 5 quotes from the early-user sessions, linked, with labels only.
5. **Errors and surprises** since the launch.
6. **Recommendation**: keep (the need is validated), iterate (back to phase 4, saying what to change) or stop (back to phase 2, or end), with the reason in two lines. Say how sure you are and what would change your mind; a moving number is not proof by itself when the sample is small or something else changed at the same time.

Add the entry to `docs/product/outcomes.md`, newest first, under its "Measures" table (every event the product sends: name, what it counts, baseline, dashboard link; started in onboarding step 5 and kept current here):

```markdown
## <opportunity slug>, launched <date>

**Metric:** <definition> · **Target:** <target>
**Before:** <value> · **After:** week 1 <value>, week 2 <value>, ...
**Users said:** <quotes with links>
**Errors and surprises:** <...>
**Recommendation:** <keep | iterate | stop>: <reason>
**Decision:** <left for the owner>
```

## Hand it over

Open a pull request and write the Launch handoff (`handoff` skill): from Product to the owner, carrying the entry. In week 4 the handoff is a Decision for the owner with keep, iterate and stop as the options and your recommendation marked. His decision goes in the entry and in `docs/product/decisions.md`.
