---
name: interview-prep
description: Prepares a round of user interviews or tests (phases 2, 4 and 6) - screener, script, consent line and the debrief form the owner fills in - from docs/blueprint/interviews.md. Use before the owner meets users.
---

# Interview preparation

Run by the Product agent (screener) and the Designer agent (script). **Goal:** one page with all the owner needs to run the sessions. Read `docs/blueprint/interviews.md` first: it has the method for each kind of session and wins over this skill.

**Inputs:** the opportunity file; the kind of round (**discovery interview** in phase 2, **usability test** in phase 4, **value test** in phases 4 and 6; usability and value can combine); the prototype link in phase 4.

## Output

`docs/research/interviews/plans/<date>-<slug>.md`, with these sections in this order:

1. **Goal.** The assumptions tested, copied from the opportunity, and what answer would change our plan.
2. **Who and how many.** The segment, 5 to 8 people, where to find them.
3. **Screener.** 3 to 5 questions that check the person is in the target group and had the problem recently, and the answers that let them in.
4. **Consent line.** One sentence, in the users' language: what we note or record, that names stay out of our files, that they can stop at any time.
5. **Script.**
   - Discovery, 30 to 45 minutes: the playbook's six steps with this product's job filled in. The past only, never "would you use...?".
   - Usability, 20 minutes: one task per risky step, written as a goal, not instructions. Remind the owner to stay quiet and answer questions with "What would you expect?".
   - Value: the commitment to ask for. A yes without one counts as a no.
6. **Debrief form.** Sent back the same day, names removed: label and segment ("Host B, Madrid"), date, kind of session, quotes, what they did (usability: where they hesitated, misread or gave up), surprises, commitment given or not.

## Gates

- No names or contact details in the plan or anywhere in git; recruiting lists stay outside the repo. Run `pnpm check:personal-data` before the pull request.
- Hand the plan to the owner with the `handoff` skill. "Next" says when the round should be done.
