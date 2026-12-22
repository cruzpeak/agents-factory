# Governance kit: plan

What the [governance kit](../governance/README.md) will hold, in which order it is built, and what was decided. Approved by the owner on 2026-12-22. The kit is built and tested here and enforced in the products; this file is updated as each step lands and removed when the last one does.

## The steps

| Step | What it adds | Status |
| --- | --- | --- |
| 1. Risk gate | The path list, the gate, the workflow, and delivery through `scripts/sync-agents.mjs` | Built |
| 2. Trial in one product | A sync pull request in warning mode, then a test pull request that tries to weaken the gate | Next |
| 3. Approval package | A pull request template and a check that reads it: commit, base, spec or card version, checks run, acceptance criteria with evidence, not verified, caveats. `needs_revalidation` when the commit or the spec changes afterwards | Not started |
| 4. End states and attempts | A contract format for roles and skills; one result line per run (`Result`, `Attempts`, `Reason`) that the retro counts; a failure report | Not started |
| 5. Verifier | An agent, never the author, that checks each criterion on a clean checkout of the exact commit. High pull requests need its verdict | Not started |
| 6. The other products | One sync pull request each, simplest first. A product that already has its own gates compares them before replacing anything | Not started |

## End states (step 4)

| State | Meaning | What happens |
| --- | --- | --- |
| `accepted` | Every criterion was verified by someone other than the author | Ready for the owner |
| `blocked` | Needs something the agent cannot get | Stops at once; a Decision for the owner |
| `exhausted` | The attempt limit was reached. Never a success | A draft pull request with what was tried, the last error and a suggested next step, plus a Decision for the owner. If no files changed, only the Decision |

## Decisions

| Question | Decision | Why |
| --- | --- | --- |
| How does the kit reach products? | Copied by the sync script | Each product reviews its own update. One central workflow would change every product at once |
| Can a product loosen a kit rule? | No, only make it stricter | Otherwise each product drifts |
| Do Low pull requests merge by themselves? | No, the owner merges everything | Of 76 recent pull requests in five products, about one would have been Low |
| Does the gate block from day one? | It warns for a product's first five pull requests, then blocks | Shows false alarms before they stop work |
| How many attempts? | 3, and a product may set fewer | Matches the existing limits in [`loops-and-tools.md`](blueprint/loops-and-tools.md) |
| Is evidence out of date when the base branch moves? | Only on a conflict or a spec change; CI re-runs on the updated branch | Otherwise every merge would invalidate every open pull request |
| Where does the run log live? | In the handoff's result line, counted at the retro | A log file in git would cause merge conflicts and miss runs that never commit |
| Does agents-factory run the kit on itself? | Not now | The kit is for the products. It can be turned on later the same way |

The stall watchdog is not part of the kit. agents-board starts the runs, so it is the one that can see a silent one.
