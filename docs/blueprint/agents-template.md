# Agents template

Becomes `AGENTS.md` at the root of the product's repository, written in step 2 of the [onboarding](../onboarding.md) and kept by the Tech Lead. It is the first file every agent reads before a card, with its charter and `docs/INDEX.md` (see [`documentation.md`](documentation.md)). Keep it to one or two screens.

It holds only what is true about this product. The rules every agent follows everywhere (branching, pull requests, evidence, saving knowledge, writing style) are added at the end by `scripts/sync-agents.mjs` from agents-factory, between the `factory-agent-rules` markers ([`plugin/README.md`](../../plugin/README.md)); do not repeat them above the block.

---

# <Product name>

<One line: what the product is.> Start with [`docs/INDEX.md`](docs/INDEX.md). Factory: up to <date> <title>.

## Commands

- `pnpm install`, `pnpm dev` (port <n>)
- `pnpm checks`, `pnpm test`, <lint, typecheck, build>
- Test accounts and environment variables: <where they are described; values never in git>
- The owner's notes repository, where `capture-note` writes: <address, unless the owner's own agent setup names it; leave it out of a public repository>

## Workflow

- Pull requests go into `<main, or the product's branch flow>`. <Merge method, and anything else the product does differently.>
- QA checks <"the staging site, after the merge", or "the pull request's preview, before the merge" when the product has no staging site> ([when QA runs](docs/blueprint/handoffs.md#when-qa-runs)).
- The "Writes" table of your charter in `docs/roles/` says which documents are yours and when. A handoff names them under Changed, or says "no documents".

## Definition of Ready

A card moves to Ready when it has: the problem and the user it serves, acceptance criteria including empty, loading and error states, the linked opportunity or spec, the `DESIGN.md` sections it uses for UI work, and what is out of scope.

## Definition of Done

An agent's part is done when the pull request is ready for review, checks are green, documents are updated and the handoff is written. The owner merges.

The card is Done when it is merged, with a QA pass and its evidence from the environment named under Workflow, outcome events firing when the card has them, and its entry in the milestone's journal.

## Reviewing

Every reviewer, Claude or Grok, follows [`REVIEW.md`](REVIEW.md): blockers, nits and what to report.

- Verdict lines: `<Role>: APPROVED at <sha>` or `<Role>: CHANGES NEEDED at <sha>`, then the signature line.

## Rules

- Before creating, changing or reviewing a screen, read `DESIGN.md` and `.claude/skills/build-ui/SKILL.md`, the default way we build interfaces. `DESIGN.md` wins where they differ.

<Product-specific rules: stack, data, design, anything an agent would otherwise get wrong.>
