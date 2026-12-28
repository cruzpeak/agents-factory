---
name: evidence
description: Defines what counts as verified. Use before claiming a change works, opening a pull request, writing a handoff, or reviewing another agent's work.
---

# Evidence

A claim is **verified** only when an observable result from the current commit shows it. Label every claim:

- **VERIFIED**: you observed it yourself; give the evidence.
- **REPORTED**: someone else or another tool stated it; name the source.
- **UNKNOWN**: not checked; say why.

## Required evidence

| Change | Evidence |
| --- | --- |
| Bug fix | Reproduction steps; a test that fails on the base for the expected reason and passes on the head |
| New behaviour | One row per acceptance criterion: test name, failing result before, passing result after |
| UI | Before and after screenshots at the product's required widths and themes, which you opened and inspected |
| Database or migration | Output from a local or test database, including compatibility with the previous release |
| Docs or process | The diff, a link check and any relevant checks; quote the changed rule if behaviour changed |
| Research or diagnosis | Primary source with `file:line` or URL, and the date |

Every result records the exact command, its exit status or key output, the environment and the full head SHA. Leave secrets and personal data out of it.

## Does not count

- "Should work", "looks good", or reading the code alone, for a claim about behaviour.
- Skipped, cancelled or unrun checks. A check that did not run is not a pass.
- Results from an earlier commit, unless the product's own rule says they carry over.
- Mocked tests as proof of real database, payment or third-party behaviour.
- A test that passes both before and after a fix, as proof of that fix.

## Before handing off

1. Map each acceptance criterion to evidence.
2. Rerun the product's required checks on the final head.
3. Read your own diff for unrelated changes and for weakened or deleted tests.
4. Write Verified and Not verified sections. If nothing is unverified, write "nothing".
5. Say "ready for review", never "ready to merge".

## For reviewers

Open the evidence and check that it matches the head SHA. Rerun the most important check when you can. If evidence is missing or does not prove the claim, request changes. Do not approve on a REPORTED claim alone.
