# Handoffs

A handoff is how work changes hands: between phases, between agents, and between agents, the owner and the client. Nobody relays a message by hand and nobody hands work over in a side chat. Every handoff is an entry on the board, on the card or roadmap item it is about, and it notifies the receiver. Phase handoffs have [a place of their own for now](#where-a-phase-handoff-lives-for-now).

## The fields

Every handoff carries the fields agents-board already uses for card stage changes ([agents-board `specs/SPEC.md`](https://github.com/cruzpeak/agents-board/blob/main/specs/SPEC.md) section 5), so one shape covers the whole process:

| Field | What goes in it |
| --- | --- |
| From, to | The role handing over and the role receiving |
| Summary | What was done, in two or three lines |
| Verified, and how | What was checked and the evidence (quotes, screenshots, test runs, numbers) |
| Not verified | What was not checked, and why. Never left empty: "nothing" is an answer |
| Changed | Files, data or settings that changed |
| Links | The repo files, pull request, preview URL or prototype |
| Next | What the receiver has to do, in one line |

An agent's handoff is refused without summary, verified, not verified and next (decision 17). The receiver does not reply "got it": acting on the handoff is the acknowledgement, and the board shows who the work is waiting on.

## Friction note

Every handoff an agent writes ends with two more lines: what slowed it down, and what was missing in the handoff it received. They feed the retro at the end of each milestone ([`feedback-loop.md`](feedback-loop.md)).

```markdown
Slowed by: <what cost time in this stage, or "nothing">
Missing from the handoff I got: <what I had to find or ask for, or "nothing">
```

- **Where:** at the end of the handoff's summary, until agents-board has a field for them. Work with no card carries them at the end of the pull request's description. The board's summary is Markdown and takes 2,000 characters, so two lines fit. The fixed starts (`Slowed by:`, `Missing from the handoff I got:`) let the retro find them by search.
- **Never empty:** "nothing" is an answer, as for "not verified". A missing friction note is itself counted in the retro.
- **Specific, not polite:** "QA plan had no test account; asked Product, waited 5 hours" helps; "all good, thanks" does not. Name the thing, not the person.
- **Short:** one line each. A longer story belongs in a message on the card.
- **People are welcome, not required:** the owner may add the lines to their own handoffs; the board does not ask them to.


## Phase handoffs

Each gate in the lifecycle ([`README.md`](README.md)) is a handoff. The gate's approver accepts it, or sends it back with a reason.

| Gate | From | To | Must carry | Approver |
| --- | --- | --- | --- | --- |
| Idea in | Anyone (the owner, a user, the client, Monitoring) | Product | Who has the problem, how we know, why now | None: Product decides whether to frame it |
| 1. Frame | Product | The owner, then Designer | `docs/opportunities/<slug>.md` with the 10 answers; the assumptions to test; who to interview; the client brief when there is one | The owner; client signs the brief |
| 2. Users | Designer and Product | The owner, then Designer | `users.md`: primary persona, top 3 pains with at least 3 quotes each; interview count | The owner |
| 3. Brand and design | Designer | The owner, then the Discovery team | `DESIGN.md` pull request; the sample screen at 390, 768 and 1280 px in light and dark | The owner; client approves the look |
| 4. Discover | Product | The owner, then Product (to split into cards) | Evidence on value, usability, feasibility and viability; the prototype link; the story map with the MVP slice marked | The owner; client when scope changes |
| 5. Build | Delivery flow | QA, then Product | Each card's handoffs through the stages (below) | The owner merges each pull request |
| 6. Launch | Product | The owner | `outcomes.md`: metric before and after, what users said, a recommendation (keep, iterate, stop) | The owner decides |
| 7. Next problem | The owner | Product | The decision, and which opportunity is next | |

### Where a phase handoff lives, for now

agents-board has no roadmap items yet, so a phase handoff has no item of its own to sit on. Until it does:

- **Where:** a comment on the project's first card, card `#1`, whatever that card is about and whatever stage it is in. Every phase handoff of the project goes there, including those of later problems. The owner does not archive card `#1`: an archived card takes no new entries.
- **How it starts:** with this line, then the [fields](#the-fields) and the friction note. The gate is named as in the table above, the slug is the opportunity's file name, and the tag notifies the receiver:

  ```markdown
  **Phase handoff: 1. Frame · <slug>** · to @<role or handle>
  ```

- **Approval:** when the gate has an approver, Product asks for it as a Decision on the same card, naming the handoff's entry number (`m7`). The Decision is not blocking, so card `#1` can still move.
- **Before card `#1` exists:** the handoff waits in the pull request that carries the gate's documents. Product copies it to card `#1` once the card is created ([onboarding, step 6](../onboarding.md#6-first-milestone)).
- **How to find it:** open card `#1` and look for `Phase handoff:` in its thread. The last one for a slug says which phase that problem is in. The card page shows the latest 100 entries, with a link to earlier ones; an agent reads the whole thread through the API.

**What replaces it:** the roadmap item itself, once agents-board can record a phase handoff on it. Milestone 6 of the [board's spec](https://github.com/cruzpeak/agents-board/blob/main/specs/SPEC.md) brings roadmap items with threads, but as written it gives them no stages and says their threads carry no handoffs. Both must be added there for this rule to end. From that day:

1. New phase handoffs go on the roadmap item of their problem.
2. The old ones stay on card `#1`. Product links the latest one for each open problem from its roadmap item.
3. A pull request here removes this section, with a changelog entry so products drop it too.

## Card handoffs in delivery

These follow the board's stages. The design rows are new.

| From | To | Must carry, beyond the fields above |
| --- | --- | --- |
| Product | Designer (UI cards in Refining) | The opportunity and the user's job this card serves |
| Designer | Product (UI cards) | Prototype link; the states covered (empty, loading, error, long text, both themes, 390 px); the `DESIGN.md` sections used |
| Product | The owner (Awaiting approval) | Definition of Ready complete, with the prototype link for UI cards |
| Developer | Tech Lead and the reviewing Designer, a Grok bot (In review) | Pull request, preview URL, test account if the page needs a login, what to test |
| Reviewing Designer | The owner and Developer | Verdict comment on the pull request; screenshots at 3 widths in both themes, linked as above |
| Reviewers | The owner, who merges; with previews only, the merge waits for QA's pass (below) | Verdict lines on the pull request for the current commit |
| Project with staging: the merge into the staging branch | QA | Staging URL, acceptance criteria, QA plan, the developer's "what to test" |
| Project with previews only: Developer, once the reviews have passed and before the merge | QA | Preview URL and the commit it shows, acceptance criteria, QA plan, "what to test" |
| QA, after a pass | Product; with previews only, the owner first, who merges and then moves the card to Done | The verdict, the URL and commit checked, evidence, what was left untested |
| QA, after a fail | Developer (the card goes back to In development) | What failed against which criterion, with evidence |

### When QA runs

**The rule: QA checks every card on the last environment before production.** Whether that is before or after the merge depends on what the merge does:

| The project has | The merge goes to | QA checks | When | Card is Done when |
| --- | --- | --- | --- | --- |
| A staging site | Staging | The staging site | After the merge, before the release to production | QA has passed |
| Previews only (for example the CruzPeak site) | Production | The pull request's preview deployment | After the reviews, before the merge | QA has passed and the owner has merged |

- **Previews only:** a pass counts for one commit, like a review verdict. The branch has the latest `main` in it when QA starts, and a new commit after the pass needs QA again. Otherwise something QA never saw reaches production.
- **Which case applies** is written in the product's `AGENTS.md` during [onboarding](../onboarding.md#2-project-setup). A product that later gets a staging site changes that line.
- The board calls the stage "QA on PRE" in both cases. The previews-only case is [agents-board decision 37](https://github.com/cruzpeak/agents-board/blob/main/docs/product/decisions.md).

## Handoffs with the owner and the client

| From | To | What | When |
| --- | --- | --- | --- |
| Agent | The owner | A Decision: one question, 2 to 4 options, one Recommended, what happens if nobody decides | When a gate or a rule needs them |
| The owner | Agent | Interview or test notes, names removed | The same day as the session |
| The owner | Agent | References and brand material | At phase 3 |
| Client | Product | The brief, brand material, sign-off at their gates | At phases 1, 3 and 4 |
| Product | Client | A short status at each gate, with the link to what they approve | At each client gate |

## Signing what an agent posts

Grok bots and Claude Code sessions all act on GitHub as the same bot account (set up in [onboarding](../onboarding.md#2-project-setup)), so the account does not say which agent wrote a pull request, comment or commit. Every agent therefore ends what it posts on GitHub with a signature line naming its role and kind, for example `— Tech Lead (Grok bot)` or `— Developer (Claude Code run)`. Verdict lines keep their fixed form (`Tech Lead: APPROVED at <sha>`), with the signature under them. On the board this is not needed: each agent has its own token, so every entry already names its author.

## Screenshots and evidence

GitHub's API cannot upload an image into a pull request comment, so a bot cannot attach a screenshot to its review. Until agents-board has attachments (milestone 4), screenshots are committed to a separate `evidence/<card>` branch, never the pull request's own branch, and the handoff links them. Once attachments exist, they go on the card's thread and the handoff links the entry.

## What agents-board needs for this

Card handoffs are built (milestone 3). Phase handoffs need stages on roadmap items, a Discovery stage, and roadmap item threads that accept handoffs. Milestone 6 in the spec covers only the threads, without handoffs. Until all of it exists, phase handoffs follow [the interim rule](#where-a-phase-handoff-lives-for-now).
