# Interview playbook

How we learn what users need from their own words. The owner runs the conversations; the Product and Designer agents prepare them and turn them into findings. Based on *Inspired*'s customer interviews and usability tests.

## Rules

- **Learn, don't sell.** We are there to understand their life, not to pitch the product.
- **Ask about the past, not the future.** "Tell me about the last time you..." beats "Would you use...?". People predict their own behaviour badly.
- **Five people answer most questions.** Five to eight interviews per round; stop when answers repeat.
- **Labels, not names.** Notes in the repo say "Nurse A, Madrid"; names, emails and recordings stay outside git.
- **Ask consent** to take notes or record, and say how the notes are kept.
- **Debrief the same day.** Notes lose detail within hours.

## Recruiting

| Source | Use for |
| --- | --- |
| The client's existing customers | Client products, phase 2 and 6 |
| People in the target group the owner knows, and who they refer | First rounds of any product |
| Communities where the users already are (groups, forums, associations) | Reaching people outside the owner's circle |
| Sign-ups from a landing page or fake door | Value tests in phase 4 |

The Product agent drafts the screener: 3 to 5 questions that check the person really is in the target group and has the problem recently.

## Three kinds of session

### 1. Discovery interview (phase 2): what is their life like

30 to 45 minutes. Script the agents prepare, adjusted per product:

1. Context: "Tell me about your role and a normal week."
2. The job: "Walk me through the last time you had to [the job]." Follow with "What happened next?" and "How did you feel about that?"
3. Today's solution: "What do you use for it now? What do you like and hate about it?"
4. The pain: "What is the hardest part? What have you tried to fix it?"
5. Value: "If that were solved, what would it change for you?" and "Have you paid for anything to fix it?"
6. Close: "Who else should I talk to?"

### 2. Usability test (phase 4): can they use the prototype

20 minutes, on their own phone when the product is mobile. Give a task ("You need to book a room near your hospital for next month. Go ahead."), then stay quiet and ask them to think aloud. Note where they hesitate, misread or give up. Never explain the screen; if they ask, answer "What would you expect?".

### 3. Value test (phase 4 and 6): do they want it

After the usability test, ask for a commitment that costs them something: leaving an email for early access, booking a follow-up, a letter of intent, a pre-payment. A "yes, I'd use it" with no commitment counts as a no.

## From notes to findings

The `interview-synthesis` skill (`.claude/skills/interview-synthesis/SKILL.md`) turns each session into `docs/research/interviews/<date>-<label>.md` and updates `docs/product/users.md`; its file format and steps are the rule. The findings go on the roadmap item's thread; decisions they drive go in `docs/product/decisions.md`.

## What the owner needs to do

- Run the sessions (the agents can't sit with a person).
- Send the agent the notes, or a transcript with names removed, the same day.
- Keep contact details out of the repo.
