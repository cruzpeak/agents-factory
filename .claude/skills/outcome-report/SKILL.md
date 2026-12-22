---
name: outcome-report
description: Reads the outcome metric before and after a launch from the product's analytics (PostHog, or Vercel Analytics as the fallback) and drafts the launch's entry in docs/product/outcomes.md with a keep, iterate or stop recommendation (phase 6). Use weekly for 4 weeks after a launch.
---

# Outcome report

Run by the Product agent in phase 6, weekly for 4 weeks after a launch. **Goal:** the owner can decide keep, iterate or stop on real numbers.

## Sources

- **Metric and target:** exactly as the opportunity file defines them (Assessment, question 4): the event, who counts, the window. If the event is not being sent, stop and say so; the launch cannot be judged.
- **Analytics:** PostHog, or Vercel Analytics as the fallback, with a read-only key from the environment, never printed or committed. No key: ask the owner for an export. Never guess a number.
- **Users:** early-user session files in `docs/research/interviews/`.
- **Errors since launch:** the error tracker or deployment logs, if the product has them.

## Output

An entry in `docs/product/outcomes.md`, newest first, under the "Measures" table. Keep that table current: every event sent, what it counts, baseline, dashboard link.

```markdown
## <opportunity slug>, launched <date>

**Metric:** <definition> · **Target:** <target>
**Before:** <value> · **After:** week 1 <value>, week 2 <value>, ...
**Users said:** <quotes with links>
**Errors and surprises:** <...>
**Recommendation:** <keep | iterate | stop>: <reason>
**Decision:** <left for the owner>
```

- **Before** covers the 4 weeks before launch, or says "no baseline" and why.
- **After** gives each week with how many people it covers. Report small numbers as counts, not percentages.
- **Users said** has 3 to 5 linked quotes, with labels only.
- **Recommendation** is keep (need validated), iterate (back to phase 4, saying what to change) or stop (back to phase 2, or end), with the reason in two lines, how sure you are and what would change your mind. A moving number is not proof when the sample is small or something else changed at the same time.

## Hand over

Open a pull request and send the Launch handoff (`handoff` skill) from Product to the owner, with the entry. In week 4 it is a Decision with keep, iterate and stop as options and your recommendation marked. The owner's decision goes in the entry and in `docs/product/decisions.md`.
