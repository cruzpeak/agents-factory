---
name: opportunity
description: Drafts an opportunity assessment from a product idea (phase 1, Frame) - the 10 answers, the assumptions to test and who to interview - in docs/opportunities/<slug>.md. Use when an idea comes in, or when the owner or a client asks whether something is worth building.
---

# Opportunity assessment

Run by the Product agent in phase 1 (`docs/blueprint/README.md`, "1. Frame the opportunity"). **Goal:** one honest page the owner can approve or send back at the Frame gate.

**Inputs:** the idea and where it came from; `docs/product/vision.md` if it exists; earlier opportunities; for a client, their brief and their answers to `docs/blueprint/questionnaire.md`.

## Output

`docs/opportunities/<slug>.md`, copied from `docs/blueprint/opportunity-template.md`, which says what each section holds. One problem per file. The slug names the problem, not the solution (`repeat-questions.md`, not `chatbot.md`).

- **The 10 answers:** one line each, from the inputs only. Where you do not know, write "unknown, to test" and add the guess to the assumptions. Never invent a number: give its source, or say it is a guess. Question 10 is a recommendation; the owner decides.
- **Assumptions:** riskiest first, each tagged value, usability, feasibility or viability.
- **Who to interview:** the segment, 5 to 8 people, and where to find them (recruiting table in `docs/blueprint/interviews.md`).
- **Client brief:** with a client, set `client: true` and write their goals and what they sign; otherwise delete the section.
- **Evidence, Prototype, Story map, Decision:** leave until phase 4.
- No personal data: "Past client A", not a name.

## Gates

- `stage: draft` while writing, then `stage: gate-1`. Fix every finding of `pnpm check:opportunities`.
- Open a pull request and send the Frame handoff (`handoff` skill) from Product to the owner, with the 10 answers, the assumptions and who to interview.
