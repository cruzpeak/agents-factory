# Review template

Becomes `REVIEW.md` at the root of the product's repository, written in step 2 of the [onboarding](../onboarding.md) and kept by the Tech Lead. Claude's code review reads it, both the `/code-review` command and the managed Code Review on GitHub: it holds the review checklist and review-only rules, and everything else about the project stays in `AGENTS.md`. A review reads `REVIEW.md` from the default branch, never from the pull request, so a rule only applies once it is merged. Ignoring paths and capping nits only work when the default branch is protected.

Rules are added or changed through the [feedback loop](feedback-loop.md#when-a-bug-gets-past-review): each new rule names the bug that led to it and, once the product runs the eval, its score. Keep it short; this is a starting point for every product.

Grok bots do not load this file by themselves. The product's `AGENTS.md` tells every reviewer to open it, so there is one checklist. Name `REVIEW.md` in the review-request message or routine prompt too.

---

# Review instructions

## Before reviewing

Every reviewer, any tool, works from the same instructions as the author. Read them from the pull request's base branch, not from its head:

- `AGENTS.md` and this file
- `.agents/skills/evidence/SKILL.md`
- Every other skill (`.agents/skills/`, `.claude/skills/`) and area rule (`.claude/rules/`) whose trigger matches the changed files

If the pull request changes any of these, review that change separately; do not apply its new rules to the pull request itself.

End the review with `Skills read: <paths>` and the full SHA of the base commit you read them at.

## What Important means here

Important is for a blocker: wrong behaviour, a missing test for an acceptance criterion, a security or personal-data issue, a screen that breaks `DESIGN.md`, a document left out of date by the change. Naming, style and small refactors are Nit at most. Nits never block; start them with "nit:".

## Cap the nits

Report at most five Nits per review.

## Do not report

- What CI already checks: `pnpm checks`, <lint, typecheck, tests>
- Lockfiles and generated files: `pnpm-lock.yaml`, <generated paths>
- The process copied from agents-factory (`docs/blueprint/`, `.claude/skills/`), unless the pull request changes it

## Always check

- Every claim that something works has the evidence `.agents/skills/evidence/SKILL.md` requires, from the head commit. Missing evidence is Important
- No names, emails or phone numbers in logs, analytics events or `docs/research/`
- <Product rules an agent would otherwise get wrong: data access, payments, auth>

- The pull request and the review say what was deliberately deferred, and where it is tracked

## Rules from missed bugs

<!-- One rule per bug that got past review. Add the rule with its source and score:
- <Rule>. From <link to the pull request that introduced the bug>; eval recall <before> → <after>, noise <before> → <after> (or "not run").
-->
