# Governance kit

One set of guardrails for every product: how risky a pull request is, and what it needs before the owner merges it. It is written in [agents-factory](https://github.com/cruzpeak/agents-factory/tree/main/governance) and copied into each product by a script. In a product, do not edit the copy: change the kit in agents-factory and run the sync again.

## The gate

On every pull request, the "Governance gate" check shows the risk tier and the files that caused it. The highest tier of any changed file wins.

| Tier | Which files | What it needs |
| --- | --- | --- |
| **High** | CI, hooks, skills, agent rules, charters, scripts, lint, test and build configuration, dependencies, migrations, this kit, and the paths the product added | A `Loosens:` line in the description. The owner reads the whole diff and merges |
| **Medium** | Everything not listed, which includes app code | The owner merges |
| **Low** | Documents | The owner merges |

The exact paths are in [`risk-tiers.json`](risk-tiers.json). A rename counts both paths. When GitHub cannot list every changed file, the pull request is High.

A pull request marked `Undo: one-way` in its description gets a full read from the owner whatever its tier, and the owner still merges every pull request, two-way ones included: nothing merges by itself.

**The `Loosens:` line** says which rule, check or limit the change relaxes, in the author's words:

```text
Loosens: nothing
Loosens: the coverage limit, from 80% to 70%, because generated files are now counted
```

Dependabot's pull requests do not need it.

## The product's settings

`.github/governance.json` belongs to the product. The sync creates it once and never overwrites it.

```json
{
  "mode": "warn",
  "raise": {
    "high": ["src/auth/**", "src/payments/**"],
    "medium": ["content/**"]
  }
}
```

- **`mode`**: `warn` shows problems and passes; `block` fails the check. Start with `warn` for about five pull requests, then change it.
- **`raise`**: paths this product treats as riskier. A product can raise a path, never lower one. `*` stays inside a folder and `**` crosses folders.

A mistake in this file fails the gate in both modes, so a typo never turns a rule off unnoticed.

## Why a pull request cannot loosen its own judge

The workflow, the script, the path list and the settings are all read from the default branch, never from the pull request. A change to any of them is High, is judged by the version already merged, and applies only after the owner merges it. The gate also reports a copy that was edited by hand, and a settings change that relaxes something.

In a product whose pull requests go to another branch first, such as `preview`, a change to the gate applies once it reaches the default branch.

## Limits

- **It cannot stop a merge by itself.** For that, protect the branch on GitHub and make "Governance gate" a required check. In a private repository this needs a paid GitHub plan.
- **It cannot tell who approved.** If agents use the owner's GitHub account, their comments and merges look like the owner's. Give agents their own account first, then require the owner's review: GitHub does not let the author of a pull request approve it.
- **In a public repository** GitHub may block the event the gate uses (`pull_request_target`) until the repository's Actions settings allow it.
- **It judges paths, not content.** A dangerous change in a file nobody listed is Medium. Add that path to `raise`.

## Adding it to a product

From a clone of agents-factory, with the product on a new branch:

```bash
node scripts/sync-agents.mjs ../<product> --only governance
```

Add the product's own risky paths to `.github/governance.json` and open a pull request. The gate starts with the first pull request after that one is merged, because it runs from the default branch.
