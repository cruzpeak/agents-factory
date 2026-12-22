---
# draft: being written. gate-1: ready for the Frame gate. gate-4: ready for the Discover gate.
# decided: the gate-4 decision is taken. The opportunities check refuses a stage whose sections are empty.
type: opportunity
status: draft
owner: product
updated: <YYYY-MM-DD>
stage: draft
client: false
---

# Opportunity: <name>

One problem, from the idea to the decision. Becomes `docs/opportunities/<slug>.md` in the product's repo. Written by the Product agent (the `opportunity` skill), approved by the owner. One line per answer is enough; write "unknown, to test" rather than a guess, and add the guess to the assumptions.

## Assessment

### 1. Problem

<What problem does this solve?>

### 2. For whom

<Who has the problem? The segment, and how we know they have it.>

### 3. Size of the opportunity

<How many people or how much money, and where the number comes from.>

### 4. How we will measure success

<The outcome metric, its event in the analytics tool, and the target.>

### 5. Alternatives today

<What people do now instead.>

### 6. Why we are best placed

<What we have that others don't.>

### 7. Why now

<What changed that makes this the moment.>

### 8. How we will reach users

<The channel to the first users.>

### 9. Critical success factors

<What must be true for this to work.>

### 10. Go or no go

<Go or no go to discovery, given the above, and why.>

## Assumptions to test

<The assumptions behind the answers above, riskiest first, each tagged value, usability, feasibility or viability.>

## Who to interview

<The segment, how many people (5 to 8), where to find them.>

## Client brief

<Only when there is a client: their business goals, constraints and what they sign at each gate. Remove this section for our own products.>

## Evidence

Filled in phase 4, from interviews, prototype tests and reviews. Link each source.

### Value

<Will they want it, enough to change what they do today? What we tested and what we saw.>

### Usability

<Can they use it without help? Usability tests and what we saw.>

### Feasibility

<Can we build it with what we have? The Tech Lead's review or spike.>

### Viability

<Does it work for the business, the client, the law? The owner's and the client's review.>

## Prototype

<Link to the prototype's preview deployment.>

## Story map

<The user's journey as steps, with the MVP slice marked.>

## Decision

<The owner's decision at the gate, with the date and the reason. Also recorded in docs/product/decisions.md.>
