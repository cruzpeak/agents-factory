# Product blueprint

How we run a product for its whole life, from an idea to an MVP in production and on through every later release. It follows Marty Cagan's *Inspired*: a small product team does **discovery** (decide what is worth building, by testing ideas with real users cheaply) and **delivery** (build it well) at the same time, and judges itself by outcomes, not features shipped.

Status: draft, 2026-12-08. It is the framework's process for starting and running a product; agents-board, the tool, builds this know-how into its board. Where this blueprint and agents-board's `specs/SPEC.md` differ, the spec describes what agents-board does today and this file describes the process we want; changes reach the spec through its own decisions.

## Where this lives

Three parts, each with one job:

| Part | What it is | Holds |
| --- | --- | --- |
| **agents-factory** (this repo) | The framework and template a new product repo starts from | This blueprint, the templates a product copies, and later the product repo's skeleton: `docs/product/`, `DESIGN.md` from the template, agent skills and checks, CI |
| **agents-board** | The software tool the team works in: board, threads, handoffs, Decisions inbox | Its own code and spec; it builds the process in this blueprint into the board |
| **The product's repo** | One per product, created from agents-factory | The product's own vision, users, opportunities, outcomes, `DESIGN.md` and role charters, changed by pull request. Each repo keeps its own charters so it can switch roles or agents on its own |

The pilot for this framework is the **CruzPeak site**. It is the owner's personal brand website, with its own look built from their brand (not Vercel's look). Its users are companies looking to get a website built, and people the owner approaches to show how we work and what we have built. It starts from scratch (no code, nothing live as of 2026-12-08) and runs the whole process first; larger products follow once it works. Its first goal is to be a **showcase** the owner can point people to, more than a source of contact requests. The products already built are its first portfolio: their owners answer the [past-client questionnaire](questionnaire-past-clients.md).

The blueprint serves both our own products and client products. Where a client is involved, the gates marked "client" need their sign-off too. Each product is its own project on one agents-board board, so work stays separate, and only the owner gives each bot access to a project. The board is internal: clients never see it, and only see what the owner or the Product agent sends them.

The templates in this folder are what agents-factory copies into each product repo:

| Template here | Becomes, in the product's repo |
| --- | --- |
| [`design-template.md`](design-template.md) | `DESIGN.md` at the root, filled in phase 3 |
| [`opportunity-template.md`](opportunity-template.md) | `docs/opportunities/<slug>.md`, one per problem, from phase 1 |
| [`brand-to-design.md`](brand-to-design.md) | The brand intake, filled in phase 3 |
| [`questionnaire.md`](questionnaire.md) | The client intake questionnaire, sent before the first call in phases 1 to 3 |
| [`questionnaire-past-clients.md`](questionnaire-past-clients.md) | The same questionnaire looking back, for clients whose product we already built; for the CruzPeak site, answered by the owners of products already built. Belongs to the pilot: not copied into a new product |
| [`interviews.md`](interviews.md) | The interview playbook, used in phases 2, 4 and 6 |
| [`vision-template.md`](vision-template.md) | `docs/product/vision.md`, filled in step 1 of the [onboarding](../onboarding.md) |
| [`charter-template.md`](charter-template.md) | `docs/roles/<role>.md`, one per role, filled in step 3 of the onboarding |
| [`working-agreement-template.md`](working-agreement-template.md) | `docs/product/working-agreement.md`, filled in step 7 of the onboarding |
| [`review-template.md`](review-template.md) | `REVIEW.md` at the root: review-only rules for Claude's code review, written in step 2 of the onboarding and tuned through the [feedback loop](feedback-loop.md#when-a-bug-gets-past-review) |
| [`documentation.md`](documentation.md) | The product's documents: the map, who writes each and when, the header, names and links |
| [`index-template.md`](index-template.md), [`agents-template.md`](agents-template.md), [`decisions-template.md`](decisions-template.md), [`milestone-template.md`](milestone-template.md), [`journal-template.md`](journal-template.md), [`architecture-template.md`](architecture-template.md), [`release-template.md`](release-template.md), [`adr-template.md`](adr-template.md) | `docs/INDEX.md`, `AGENTS.md`, `docs/product/decisions.md`, `docs/milestones/milestone-<n>.md`, `docs/milestones/milestone-<n>-journal.md`, `docs/tech/architecture.md`, `docs/tech/release.md`, `docs/tech/adr/` (see [`documentation.md`](documentation.md)) |
| [`handoffs.md`](handoffs.md) | The handoff between every phase and every participant |
| [`loops-and-tools.md`](loops-and-tools.md) | The loops that keep the process running, and the skills, checks and tools each needs |
| [`feedback-loop.md`](feedback-loop.md) | How the team learns while it works and from each milestone: numbers per role, lessons, flow numbers, friction notes, the retro, change proposals and how they are checked |
| [`retro-playbook.md`](retro-playbook.md) | Grok Bot's steps for the retro |
| [`retro-template.md`](retro-template.md) | `docs/milestones/milestone-<n>-retro.md`, one per milestone |
| `.agents/skills/`, `.claude/skills/`, `scripts/checks/` and `.github/workflows/` at this repository's root | The same paths: the agent skills and the CI checks, which skip themselves until the product has the files they read |

## Principles

1. **Solve a problem, not become one.** Every step must leave the person who uses the product, and the owner, with less to think about. A step that only adds paperwork is removed.
2. **Outcomes over output.** Each roadmap item names the problem, who has it, and the number that will show it is solved. "Shipped" is not "done"; "the number moved" is.
3. **Four risks before code.** Before engineering commits, we have evidence on value (will they want it), usability (can they use it), feasibility (can we build it) and viability (does it work for the business, or the client).
4. **Prototypes are cheaper than products.** Test an idea with the cheapest thing that answers the question: a conversation, a clickable prototype, a fake door, a person doing the job by hand.
5. **Talk to users every week.** Discovery never stops after the MVP.
6. **The repo is the source of truth.** Every artifact in this blueprint is a file in the product's repo, changed by pull request. Chat is for working; decisions land in the repo.
7. **No personal data in the repo.** Interview notes use labels (User A, Host B); names and contact details stay outside git.

## Who does what

*Inspired* asks for a product manager, a product designer and engineers working as one team, with the people who use the product close by. In our factory most of the team is agents, and the owner is the one person who can meet users and make the final calls.

| Role | Who | Owns | Main risk |
| --- | --- | --- | --- |
| Product manager | Product agent, with the owner; also the owner's single point of contact for decisions | The problem, the outcome metric, priorities, the evidence behind every decision | Value, viability |
| Product designer | Designer pair: Claude Code builds (Design run), a Grok bot reviews in the browser | Users' needs turned into flows, the product's `DESIGN.md`, prototypes, usability tests | Usability |
| Tech lead | Tech Lead agent | Feasibility, approach, independent code review | Feasibility |
| Engineers | Developer agent (Claude Code, Develop run) | Building with tests first | Delivery quality |
| QA | QA agent | QA plan, verdict with evidence on staging, or on the pull request's preview when there is no staging ([when QA runs](handoffs.md#when-qa-runs)) | Delivery quality |
| Approver and voice of the user | The owner | Interviews in person, approvals at each gate, merges | All four, as the final judge |
| Client (when there is one) | The client's contact | Brand, business goals, sign-off at the gates marked "client" | Viability |
| Process coach | Grok Bot | A retro at the end of each milestone of how the team worked, from the flow numbers and the agents' friction notes ([`feedback-loop.md`](feedback-loop.md)) | The process |

### What a product manager is here

*Inspired* describes the product manager as the person accountable for **value and viability**: making sure what the team builds is worth building. They bring four kinds of knowledge to the team: the users (what they need and how they behave), the data (how the product is really used), the business (money, sales, legal, the client's constraints) and the market (competitors, trends). They do not write specs for engineers to execute; they frame problems and decide, with the designer and tech lead, how to test solutions.

The Product agent holds the data, business and market parts and does the writing. The owner holds the users part, because only a person can sit with a user, and the final word on priorities. The product manager role is therefore a pair: the agent prepares, the owner meets people and decides. The Product agent is also the owner's single point of contact: other agents bring what needs their decision to Product, which puts one Decision at a time in their inbox, with a recommended option. A separate Product Manager and Product Owner merge into this one agent, and there is no Supervisor: the board does its relaying.

## The lifecycle

Seven phases. Phases 1 to 5 run once to reach the MVP; phases 4 to 7 then repeat for every new problem the product takes on. Each phase ends at a **gate**: what must exist, and who approves it. Passing a gate is a **handoff** with fixed fields, written on the board ([`handoffs.md`](handoffs.md)); handoffs are what keep agents, the owner and the client from relaying messages by hand.

```mermaid
flowchart LR
  P1["1. Frame"] --> P2["2. Understand users"] --> P3["3. Brand and design system"] --> P4["4. Discover the solution"] --> P5["5. Build the MVP"] --> P6["6. Launch and validate"] --> P7["7. Grow"]
  P7 -. "next problem" .-> P4
  P6 -. "need not validated" .-> P2
```

### 1. Frame the opportunity

**Goal:** agree what problem we are solving, for whom, and how we will know it worked, before anyone designs anything.

| | |
| --- | --- |
| Who | Product agent drafts; the owner (and the client) review |
| Activities | For a client, the intake [questionnaire](questionnaire.md) first; opportunity assessment (the 10 questions below); a one-page product vision; for a client, the brief and their business goals |
| Repo output | `docs/product/vision.md`, `docs/opportunities/<slug>.md` |
| Gate | The owner approves the opportunity; **client** signs the brief |

The opportunity assessment answers, in one line each: (1) what problem does this solve, (2) for whom, (3) how big is the opportunity, (4) how will we measure success, (5) what alternatives exist today, (6) why are we best placed, (7) why now, (8) how will we reach users, (9) what factors are critical to success, (10) given the above, go or no go.

### 2. Understand the users

**Goal:** know who the users are, what job they are trying to get done, and what gets in their way, from their own words.

| | |
| --- | --- |
| Who | The owner runs interviews; Product and Designer agents prepare and synthesize |
| Activities | Recruit 5 to 8 people from the target group; interviews (see [`interviews.md`](interviews.md)); synthesis into personas and jobs; a journey map of today's experience |
| Repo output | `docs/product/users.md` (personas, jobs, pains), `docs/research/interviews/<date>-<label>.md` (labelled notes) |
| Gate | The owner accepts the user picture: the team can name the primary user, their top 3 pains, and quote at least 3 interviews for each |

### 3. Understand the brand and set the design system

**Goal:** turn what the client or the users expect to see into a design system of our own, written in one format we control, so every screen and every agent applies it the same way.

| | |
| --- | --- |
| Who | Designer agent; the owner and the client supply references |
| Activities | Brand intake (see [`brand-to-design.md`](brand-to-design.md)); mood references from products the users already trust; a first `DESIGN.md` from our template, with light and dark themes and breakpoints; one sample screen in both themes at 390, 768 and 1280 px |
| Repo output | `DESIGN.md` at the repo root (from [`design-template.md`](design-template.md)), tokens in the app's CSS |
| Gate | The owner approves the sample screen; **client** approves the look |

### 4. Discover the solution

**Goal:** find a solution that clears the four risks, using prototypes, before it becomes cards.

| | |
| --- | --- |
| Who | Product, Designer and Tech Lead agents together; the owner tests with users |
| Activities | Story map of the user's journey; ideas for the riskiest step; the cheapest prototype that answers each risk (table below); usability tests with 5 users; feasibility check by the Tech Lead |
| Repo output | Prototype on a preview deployment, `docs/opportunities/<slug>.md` updated with the evidence and the decision |
| Gate | Evidence on each of the four risks; the owner approves; **client** approves when the scope changes |

| Risk | Question | Cheapest test |
| --- | --- | --- |
| Value | Will they want it, enough to change what they do today? | Interview reaction to a prototype; a fake door or landing page; a concierge test (do the job by hand) |
| Usability | Can they use it without help? | 5 users try the clickable prototype on their phone while thinking aloud |
| Feasibility | Can we build it with what we have? | Tech Lead review; a spike branch for the unknown part |
| Viability | Does it work for the business, the client, the law? | The owner and client review cost, revenue, legal and brand fit |

### 5. Build the MVP

**Goal:** build the smallest product that lets real users get the job done and lets us measure the outcome.

| | |
| --- | --- |
| Who | The delivery flow: Product splits the opportunity into cards; Developer builds; Tech Lead and Designer review; QA validates |
| Activities | Cards through Backlog, Refining, Awaiting approval, Ready, In development, In review, QA on PRE, Done ([agents-board `specs/SPEC.md`](https://github.com/cruzpeak/agents-board/blob/main/specs/SPEC.md) section 4); analytics events for the outcome metric built in from the first card |
| Repo output | Code, tests, `docs/` updated in each pull request |
| Gate | Every card Done with QA evidence; the outcome metric is being recorded; the owner merges each pull request |

The MVP is defined by the user's job, not by a feature list: the shortest path through the story map that gets a real user from start to finish.

### 6. Launch and validate

**Goal:** prove the need and the product with real use.

| | |
| --- | --- |
| Who | Product agent watches the numbers; the owner talks to the first users |
| Activities | Release to a small group first; watch the outcome metric and errors; interview 3 to 5 early users about what they did and why |
| Repo output | `docs/product/outcomes.md`: the metric before and after, what users said, the decision |
| Gate | The owner decides: **keep** (the need is validated), **iterate** (back to phase 4) or **stop** (back to phase 2, or end the product) |

### 7. Grow and run the product

**Goal:** keep improving what matters most, for the product's whole life.

- 1 to 3 objectives per quarter, each with a number tracked weekly ("Current objectives" in `docs/product/vision.md`).
- Every new problem goes through phases 4 to 6 again. Small fixes go straight to the delivery flow.
- The owner or the client talks to at least 2 users a month; the Product agent keeps the user picture current.
- `DESIGN.md` changes by pull request only, with before and after screenshots in both themes.
- Grok Bot runs a retro at the end of every milestone and proposes at most three changes by pull request, to the product repo or to agents-factory ([`feedback-loop.md`](feedback-loop.md)).

## What the owner does

The agents prepare and write; these are the parts only the owner can do.

| When | What | Time |
| --- | --- | --- |
| Phase 1 | Approve the opportunity; agree the brief with the client | 30 min per opportunity |
| Phase 2 | Recruit and run 5 to 8 interviews (scripts prepared) | 30 to 45 min each |
| Phase 3 | Send 3 reference products and the client's brand material; approve the sample screen | 1 hour |
| Phase 4 | Run 5 usability tests with the prototype; approve the evidence | 20 min each |
| Phase 5 | Approve cards to Ready; answer Decisions; merge pull requests | Daily, a few minutes per card |
| Phase 6 | Talk to the first users; decide keep, iterate or stop | 2 to 3 hours |
| Always | One inbox: Decisions and approvals only | |

## How the agents work together

From Grok Bot's description of itself (2026-12-08) and the spec:

- **Shared facts live in the repo and on the board.** Each bot keeps its own memory between runs, but no bot can read another's. A decision or rule that only one bot remembers does not exist for the others; it goes in a repo file or on the card.
- **The board is the shared task list.** A bot cannot put a task into another bot's own list. It files a handoff or a question on the board, which wakes the receiver; the receiver then tracks the work itself. "Waiting on" on the card shows who has it.
- **Each role owns its process.** It has a number to improve, reads and writes `docs/lessons.md`, and proposes a fix when a problem repeats; the owner approves by merging ([`feedback-loop.md`](feedback-loop.md#each-role-owns-its-process)).
- **What wakes an agent:** a handoff, question or tag on the board (a webhook for Grok bots, a fired run for Claude Code), a schedule (digest, retro), or, for Claude Code, a GitHub event. No polling on a timer: every check costs a run.
- **Reviews are comments.** Grok bots and Claude Code comment on pull requests as the bot account; only the owner merges.

## Where everything lives in a product's repo

The documents, their folders, who writes each and when are in [`documentation.md`](documentation.md). Every artifact named in the phases above is one of them.

## Sources

- Marty Cagan, *Inspired* (2nd edition, 2017); [summary by Evan Samek](https://evansamek.substack.com/p/summary-inspired); [SVPG: product vs feature teams](https://svpg.com/product-vs-feature-teams)
- [Vercel: design.md](https://vercel.com/design.md) and [Web Interface Guidelines](https://vercel.com/design/guidelines)
- [Google Labs: DESIGN.md spec](https://github.com/google-labs-code/design.md)
