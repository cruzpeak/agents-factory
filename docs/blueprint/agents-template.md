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

## Workflow

- Pull requests go into `<main, or the product's branch flow>`. <Merge method, and anything else the product does differently.>
- The "Writes" table of your charter in `docs/roles/` says which documents are yours and when. A handoff names them under Changed, or says "no documents".

## Definition of Ready

A card moves to Ready when it has: the problem and the user it serves, acceptance criteria including empty, loading and error states, the linked opportunity or spec, the `DESIGN.md` sections it uses for UI work, and what is out of scope.

## Definition of Done

Code and tests merged, checks green, QA verdict on staging with evidence, outcome events firing when the card has them, documents updated, the entry in the milestone's journal written, handoff written.

## Review checklist

- **Blocker:** wrong behaviour, missing test for a criterion, security or personal-data issue, breaks `DESIGN.md`, a document left out of date.
- **Nit:** naming, style, small refactors. Nits never block; say "nit:".
- Verdict lines: `<Role>: APPROVED at <sha>` or `<Role>: CHANGES NEEDED at <sha>`, then the signature line.
- Say what was deliberately deferred, and where it is tracked.

## Rules

<Product-specific rules: stack, data, design, anything an agent would otherwise get wrong.>
