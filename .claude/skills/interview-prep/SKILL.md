---
name: interview-prep
description: Prepares a round of user interviews or tests (phases 2, 4 and 6) - screener, script, consent line and the debrief form the owner fills in - from docs/blueprint/interviews.md. Use before the owner meets users.
---

# Interview preparation

Run by the Product agent (screener) and the Designer agent (script). The owner runs the sessions; this skill gives them everything they need on one page. Based on `docs/blueprint/interviews.md`, which wins where this skill is shorter.

## Inputs

- The opportunity file (`docs/opportunities/<slug>.md`): who to interview and the assumptions to test.
- The kind of round: **discovery interview** (phase 2), **usability test** (phase 4), **value test** (phases 4 and 6). A round can combine a usability and a value test.
- For phase 4: the prototype link.

## Output

`docs/research/interviews/plans/<date>-<slug>.md`, with these sections, in this order:

1. **Goal.** The assumptions this round tests, copied from the opportunity, and what answer would change our plan.
2. **Who and how many.** The segment, 5 to 8 people, where to find them.
3. **Screener.** 3 to 5 questions that check the person is in the target group and had the problem recently ("When did you last...?"). Say which answers let them in.
4. **Consent line.** One sentence the owner reads first: what we note or record, that names stay out of our files, and that they can stop at any time. In the language of the users.
5. **Script.**
   - Discovery: the six steps of the playbook (context, the job, today's solution, the pain, value, close), with the job filled in for this product. Questions about the past only; no "would you use...?".
   - Usability: one task per risky step of the prototype, written as a goal ("You need to... Go ahead."), never as instructions. Remind the owner to stay quiet and answer questions with "What would you expect?".
   - Value: the commitment to ask for at the end (an email for early access, a follow-up, a pre-payment), and the rule that a yes without a commitment counts as a no.
6. **Debrief form.** What the owner sends back the same day, with names removed: label and segment (for example "Host B, Madrid"), date, kind of session, quotes in their words, what they did (for usability: where they hesitated, misread or gave up), surprises, commitment given or not.

## Rules

- No names or contact details in the plan or anywhere in git. Recruiting lists stay outside the repo.
- Keep the script to what fits the time: 30 to 45 minutes for discovery, 20 for usability.
- Run `pnpm check:personal-data` before the pull request.
- Hand the plan to the owner with the `handoff` skill; "Next" says when the round should be done.
