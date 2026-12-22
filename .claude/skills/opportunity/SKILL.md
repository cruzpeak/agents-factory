---
name: opportunity
description: Drafts an opportunity assessment from a product idea (phase 1, Frame) - the 10 answers, the assumptions to test and who to interview - in docs/opportunities/<slug>.md. Use when an idea comes in, or when the owner or a client asks whether something is worth building.
---

# Opportunity assessment

Phase 1 of the blueprint (`docs/blueprint/README.md`, "1. Frame the opportunity"). Run by the Product agent. The output is one file per problem, approved by the owner at the Frame gate.

## Inputs

- The idea, and where it came from (the owner, a user, the client, monitoring).
- `docs/product/vision.md`, if it exists, and earlier opportunities in `docs/product/`.
- For a client: their answers to the intake questionnaire (`docs/blueprint/questionnaire.md`) and their brief.

## Steps

1. Pick a short slug for the problem, not the solution (`repeat-questions.md`, not `chatbot.md`).
2. Copy `docs/blueprint/opportunity-template.md` to `docs/opportunities/<slug>.md`. Keep `stage: draft`. Set `client: true` when there is a client.
3. Answer the 10 questions of the Assessment, one line each. Use only what you know from the inputs. Where you do not know, write "unknown, to test" and add the guess to the assumptions. Never invent a number: give its source, or say it is a guess.
4. Under "Assumptions to test", list every assumption behind the answers, riskiest first, each tagged **value**, **usability**, **feasibility** or **viability** (the four risks in the blueprint).
5. Under "Who to interview", name the segment, 5 to 8 people, and where to find them (the recruiting table in `docs/blueprint/interviews.md`). The `interview-prep` skill writes the screener and script later.
6. For a client, fill "Client brief" with their goals and what they sign. For our own products, delete that section.
7. Leave Evidence, Prototype, Story map and Decision as they are. They are filled in phase 4.
8. Run `pnpm check:opportunities` with `stage: gate-1`. Fix every finding, then keep `stage: gate-1`.
9. Open a pull request with the file, and write the Frame handoff with the `handoff` skill: from Product to the owner, carrying the 10 answers, the assumptions and who to interview. The owner approves, or sends it back with a reason.

## Rules

- One problem per file. An idea that hides two problems becomes two files.
- Question 10 is a recommendation, not the decision: The owner decides at the gate.
- No personal data: say "Past client A", not a person's name.
