# Onboard a new product

One guided run that turns the first questionnaire and interviews into a product the team can start working on the same day: a brief, a repository, a team with charters, a look, a way to measure, a first milestone on the board, and a clear split of who decides what. It ends with one ready check. Nothing gets built before the ready check passes.

It is the same run for the owner's own products and for client products. The CruzPeak site is the first product to go through it.

This guide ties together documents that already exist; it does not repeat them. Each step says which document it uses and which file it leaves in the product's repository.

## The run at a glance

| Step | What comes out | The owner's part | Time for the owner |
| --- | --- | --- | --- |
| 1. [Product brief](#1-product-brief) | `docs/product/vision.md` and the first opportunity | **Decides**: approves the brief (the client signs it too) | 30 to 45 min, plus the first call |
| 2. [Project setup](#2-project-setup) | Product repository, board project, bot access | Clicks only they can do (create the repository, invite the bot, create the board project) | 15 min |
| 3. [Roles](#3-roles) | `docs/roles/*.md`, one charter per role | **Decides**: confirms the team | 10 min |
| 4. [Look](#4-look) | `DESIGN.md` draft and one sample screen | Sends references; says if anything in the default way of building screens should differ; approves the sample screen when it is ready | 30 min |
| 5. [Metrics](#5-metrics) | Analytics account, north star and first outcome metric written down | Creates the analytics account (agents cannot sign up) | 10 min |
| 6. [First milestone](#6-first-milestone) | `docs/milestones/milestone-1.md` and the first cards on the board | **Decides**: picks and approves the first milestone | 20 min |
| 7. [Working agreement](#7-working-agreement) | `docs/product/working-agreement.md` | Reads and approves; usually the default | 10 min |
| 8. [Ready check](#8-ready-check) | The checklist, all ticked, on the board | None, unless something fails | |

Steps 1, 3 and 6 need the owner's judgement each time. The rest the agents do alone, except a few clicks that only the account owner can make. In total the run asks about two to three hours of the owner's time, most of it in step 1.

The **Product agent** runs the onboarding. It is the owner's single point of contact: it does the writing, opens the pull requests, and brings them one decision at a time, each with a recommended option. Every step ends with a [handoff](blueprint/handoffs.md) like any other, so the next step's owner knows what was done and what was not.

## Before you start

- A first contact with whoever the product is for: a client who wants something built, or the owner with an idea of their own.
- For a client, the [intake questionnaire](blueprint/questionnaire.md) sent and answered. For a client whose product we already built, the [past-client questionnaire](blueprint/questionnaire-past-clients.md) instead. For the owner's own product, the owner answers the intake questionnaire themselves (short answers are fine).
- A first call of 20 to 30 minutes on what the answers leave open, run with the rules in the [interview playbook](blueprint/interviews.md). The owner sends the notes, names removed, the same day.

Answers and notes stay outside git. The Product agent writes a summary without personal data to `docs/research/intake-<label>.md`, as the questionnaires already say.

## 1. Product brief

**Goal:** agree in writing who the product is for, the problem it solves, the first goal, and how we will know it worked.

**Who:** the Product agent drafts; the owner decides; the client signs the brief when there is one.

**Uses:** the intake summary, the first call's notes, and phase 1 of the [blueprint](blueprint/README.md#1-frame-the-opportunity).

**Steps:**

1. Fill `docs/product/vision.md` from the [vision template](blueprint/vision-template.md): who it is for, the problem, the first goal, the measure of success, what we will not do.
2. Write the first opportunity assessment, `docs/opportunities/<slug>.md`, with the 10 one-line answers from the blueprint, the assumptions it rests on, and who to interview next.
3. Mark every line that comes from a guess rather than from what someone said. Those guesses become the first things to test.
4. Bring the owner one Decision: approve the brief, or say what to change.

**Done when:** the owner has approved the brief and, for a client, the client has signed it. That is the blueprint's phase 1 gate, so a product that finishes onboarding has passed phase 1.

## 2. Project setup

**Goal:** a product repository the agents can work in, and a project on the board.

**Who:** the owner makes the clicks only the account owner can make; the Product agent does the rest and checks access.

**Steps:**

1. **The owner creates the repository** from this template: **Use this template** on agents-factory's page (shown once agents-factory is marked as a template in Settings, General, "Template repository"), or an empty repository with the files copied in. Keep it private unless the product is meant to be public: its documents name clients and plans.
2. **The owner gives the bots access.** Permissions are never copied with a template, so this is needed for every product. Agents work on GitHub as one bot account, a separate GitHub user that is never the owner's own, used by Grok Bot and by Claude cloud sessions.
   - Invite the bot with Write: the repository's Settings, Collaborators, Add people, the bot account, role Write; accept from the bot account. Without it the bot cannot see the repository.
   - Add the repository to the Claude GitHub App on the account that owns it (your user or organisation): Settings, Applications (or the organisation's GitHub Apps), Claude, Configure, "Repository access". Without it cloud sessions cannot clone it or open pull requests.
   - Add the repository to the claude.ai project that works on the product: Project settings, Resources.
3. **GitHub Actions** must be allowed to run on the owning account (Settings, Actions, and a working payment method or spending limit for private repositories). The workflows in `.github/workflows/` run the checks and the pull request title check on every pull request.
4. **The Product agent prepares the repository,** in one pull request:
   - removes the files that belong to the framework only (the "Copied into a new product?" column of agents-factory's `README.md`): `docs/blueprint/questionnaire-past-clients.md`, `docs/governance-plan.md`, `plugin/`, `governance/` and `.claude-plugin/`;
   - rewrites `README.md`, writes `AGENTS.md` from [`agents-template.md`](blueprint/agents-template.md) and `REVIEW.md` from [`review-template.md`](blueprint/review-template.md);
   - states in `AGENTS.md` whether the product has a staging site or previews only, which decides if QA comes after or before the merge ([when QA runs](blueprint/handoffs.md#when-qa-runs));
   - adds the shared agent rules and the governance kit with `node scripts/sync-agents.mjs <product-dir>`, run from agents-factory ([`plugin/README.md`](../plugin/README.md)), then lists the product's own risky paths in `.github/governance.json` ([`governance/README.md`](../governance/README.md));
   - creates `docs/INDEX.md` from [`index-template.md`](blueprint/index-template.md) and the folders of the [documentation map](blueprint/documentation.md) that the product needs now;
   - moves the brief from step 1 into the repository.
5. **Checks run.** `pnpm install`, then `pnpm checks`: every check passes or says "skipped". When the product gets its app, merge the app's scripts and dependencies into the existing `package.json` rather than replacing it, so `pnpm checks` keeps working.
6. **The owner protects `main`**, once agents open pull requests as the bot account: require a pull request, the owner's review, and the `Checks`, `Conventional Commits` and `Governance gate` checks, with no bypass. A private repository needs a paid GitHub plan for this. Without it the checks only warn.
7. **The owner creates the product's project** on the agents-board board. Each product is its own project, so work stays separate; members are added in step 3 below, once the team is known. Only the owner gives a bot access to a project, and clients never see the board.
8. The Product agent confirms it can clone, push a branch and open a pull request, and says so in the handoff.

**Done when:** the brief and `docs/INDEX.md` are merged in the product's repository, and an agent has opened a pull request there.

## 3. Roles

**Goal:** the smallest team that fits the brief, with a charter for each role in the product's own repository.

**Who:** the Product agent proposes; the owner decides.

**Uses:** "Who does what" in the [blueprint](blueprint/README.md#who-does-what) and the [charter template](blueprint/charter-template.md).

**The default is the lean team:**

| Role | Who plays it | Why it is in the default |
| --- | --- | --- |
| Product | One Grok bot or Claude agent, product manager and product owner merged; the owner's single point of contact | Every product needs one owner of the problem and the priorities |
| Designer | Claude Code builds (Design run); a Grok bot reviews in the browser | Every product has a look and screens |
| Developer | Claude Code (Develop run) | Builds with tests first |
| Tech Lead | A reviewer agent, never the one who wrote the code | Independent review of approach and code |
| QA | A Grok bot | Checks each card with evidence: on staging after the merge, or on the pull request's preview before it when there is no staging ([when QA runs](blueprint/handoffs.md#when-qa-runs)) |
| Approver | The owner | Approvals at the gates, Decisions, merges |

There is no Supervisor: the board does the relaying. Roles such as DBA, Security, Monitoring or Release watcher are added only when the brief gives a reason (a database with real users' data, payments, a live product with traffic), and the proposal names that reason.

**Steps:**

1. Propose the team from the brief, as the lean team plus or minus any role, each change with one line of reason.
2. Bring the owner one Decision: this team, or a change.
3. Write one charter per role in `docs/roles/<role>.md` from the charter template, in one pull request. Each charter's "Writes" table takes that role's rows from [`documentation.md`](blueprint/documentation.md), so every agent knows which documents it keeps and when.
4. The owner adds the agents to the board project with their roles. Only the owner gives a bot access to a project.

**Done when:** the charters are merged and each agent is a member of the board project with its role.

## 4. Look

**Goal:** the product's own design system, so every screen and every agent follows the same rules from the first card.

**Who:** the Designer; the owner or the client supplies references and approves.

**Uses:** [`brand-to-design.md`](blueprint/brand-to-design.md), the [`DESIGN.md` template](blueprint/design-template.md) and the [`build-ui`](../.claude/skills/build-ui/SKILL.md) skill, the default way we build screens. Most brand answers already came in with the intake questionnaire (questions 12 to 17), so the brand intake only asks what is missing.

**Steps:**

1. Fill the brand intake from the questionnaire; ask the owner or the client only the open questions, in one message.
2. The owner or the client sends three reference products and any brand material (logo, colours, fonts).
3. Tell the owner the default in two lines, in the same message as step 1's questions: phone first, one centred column, Tailwind's four breakpoints, light and dark, Next.js with Tailwind and no component library. Ask only whether anything should differ. No answer means the default. A difference goes in `DESIGN.md` (or `docs/tech/architecture.md` for the stack) and in `docs/product/decisions.md`.
4. Write `DESIGN.md` from the template and build one sample screen in light and dark at 390, 768 and 1280 px, following `brand-to-design.md` and `build-ui`.
5. Open the pull request with the screenshots and hand it to the owner for approval.

**Done when:** the `DESIGN.md` pull request is open with the sample screen. Its approval is the blueprint's phase 3 gate. Work that has no screens can start before it; cards that build screens wait for it.

## 5. Metrics

**Goal:** a way to measure the first outcome before anything ships.

**Who:** the owner creates the account; the Product agent writes the measures down and the events to send.

**Steps:**

1. The owner creates the product's analytics: PostHog on its free plan is the standard (one free organisation per product, or a shared project), Vercel Analytics the fallback. Keys go into the hosting's environment settings, never into git.
2. The Product agent writes into `vision.md` the product's outcome metric for the first goal and its starting value (often "none yet").
3. It lists, in the first opportunity, the events the product must send so that metric can be read, and starts the "Measures" table of `docs/product/outcomes.md` with them (event name, what it counts, baseline). Building those events is part of the first build card, not a later task.
4. It notes how this product counts toward the factory's north star: milestones shipped and validated with real users per month.

**Done when:** the analytics account exists, and the outcome metric and its events are written down.

## 6. First milestone

**Goal:** the first piece of work on the board, so the team can start the same day.

**Who:** the Product agent proposes; the owner decides.

**Uses:** the brief, the opportunity's open guesses, and the blueprint's phases 2 and 4.

The first milestone answers the riskiest open question from the brief, as cheaply as possible. It is often discovery, not building: a round of interviews, a landing page or a clickable prototype, before any real product. For the CruzPeak site, whose first goal is a showcase, it could be the past-client questionnaires and a first page that shows one finished project.

**Steps:**

1. Propose the milestone in `docs/milestones/milestone-1.md`, from [`milestone-template.md`](blueprint/milestone-template.md), with an empty journal from [`journal-template.md`](blueprint/journal-template.md) next to it: the question it answers, what "validated" means for it, and three to eight cards, each small enough to finish in a few days.
2. Each card has what the board's Definition of Ready asks: the problem, the acceptance criteria, and for screens, the `DESIGN.md` sections it uses.
3. Bring the owner one Decision: this milestone, or a change.
4. Put the cards on the board in Backlog. Until agents-board has its agent interface (milestone 4), agents cannot write to the board, so the owner creates the cards from `milestone-1.md`; after that, the Product agent does.
5. Copy the phase handoffs written so far (Frame, and any other gate already reached) to card `#1`, oldest first. That card holds every phase handoff until the board has a better place ([`handoffs.md`](blueprint/handoffs.md#where-a-phase-handoff-lives-for-now)).

**Done when:** the owner has approved the milestone, its cards are on the board, and card `#1` has the phase handoffs written so far.

## 7. Working agreement

**Goal:** write down, once per product, who decides what and how work changes hands, so nobody has to ask.

**Who:** the Product agent fills it in from the default; the owner approves.

**Uses:** the [working agreement template](blueprint/working-agreement-template.md), [`handoffs.md`](blueprint/handoffs.md).

**Steps:**

1. Fill `docs/product/working-agreement.md` from the template. Most products keep the defaults; change only what the brief or the client requires (for example, which gates the client signs).
2. The owner approves it in the same pull request as the charters or on its own.

**Done when:** the working agreement is merged.

## 8. Ready check

**Goal:** one look that confirms everything above, before any building starts.

**Who:** the Product agent runs it and posts the result on the board; it brings the owner only what fails.

Copy this list into the handoff that closes the onboarding and tick each line with its link:

- [ ] `docs/product/vision.md` is merged and the owner approved it (the client signed it, if there is one)
- [ ] The first `docs/opportunities/<slug>.md` is merged, with its guesses marked
- [ ] The product repository is private, the bot can push and open pull requests, and the framework-only files are gone
- [ ] The product is a project on the board, and each agent is a member with its role
- [ ] One charter per role is merged in `docs/roles/`
- [ ] The `DESIGN.md` pull request is open with the sample screen (approved, or screen cards wait for it), and anything that differs from the `build-ui` default has its row in `docs/product/decisions.md`
- [ ] The analytics account exists, and the outcome metric and its events are written down
- [ ] `docs/milestones/milestone-1.md` is approved and its cards are on the board
- [ ] `docs/product/working-agreement.md` is merged
- [ ] `docs/INDEX.md` lists every document above, and `AGENTS.md` has the product's commands, Definition of Ready and Done, and points to the review checklist in `REVIEW.md`
- [ ] No names, emails or phone numbers anywhere in the repository

**Done when:** every line is ticked. The product then runs on the [blueprint](blueprint/README.md) from its current phase, and the first card can move to Refining.

## After onboarding

At the end of the run, the Product agent adds to the closing handoff how long each step took and what got in the way. Those notes are how the onboarding itself gets better from one product to the next; the first retro reads them with the first milestone's cards, and anything that would help every product becomes a change proposal to agents-factory ([`feedback-loop.md`](blueprint/feedback-loop.md)). The working agreement also records which factory changelog entry the product starts from (`Factory: up to <date> <title>` in its `AGENTS.md`).
