# The factory plugin and the shared agent rules

agents-factory is the one place that says how agents behave in every product: when to save knowledge, where it goes, and how to write it. Each product repository keeps only what is true about that product.

## Where knowledge goes

| If the thing you learned is... | It goes to | How |
| --- | --- | --- |
| True about one product (a decision, an incident, a fact about its code, users or design) | That product's repository, in the document [`documentation.md`](../docs/blueprint/documentation.md) names | Pull request, like the code |
| About how the agents worked in one product | That product's `docs/lessons.md` | In the pull request of the work |
| About how the agents or the process work, for every product | agents-factory | Pull request, through the [feedback loop](../docs/blueprint/feedback-loop.md) |
| About the owner, or spanning several products | The owner's private notes repository, in `_inbox/` | Commit, following that repository's own `AGENTS.md` |
| Only useful to the current task | Nowhere: the card, the handoff or the pull request holds it | Nothing to save |

The notes repository is any private Git repository of Markdown notes. [Obsidian](https://obsidian.md) works well as its reader: open the clone as a vault. Give it an `_inbox/` folder for agents to write to, and an `AGENTS.md` with your rules for notes. Its address goes in your own agent setup (personal instructions or account memory), not in this repository.

## What is where

```text
.claude-plugin/marketplace.json   makes this repository a plugin marketplace
plugin/                           the plugin "factory"
  .claude-plugin/plugin.json
  AGENTS.md                       the shared rules: the source of truth
  playbooks/                      one per procedure, plain Markdown any tool can follow
    capture-note.md               about the owner or several products, to the notes repository's _inbox/
    record-decision.md            to the product's docs/product/decisions.md, and an ADR when needed
    log-incident.md               to the product's docs/tech/incidents.md
    wrap-up.md                    end of a session that changed or learned something: route it
    improve-process.md            a lesson seen twice: one small, measured change, for the owner to merge
  templates/
    note.md                       one note
    incident.md                   the product's incident log
    lessons.md                    the product's lessons, and the process changes being checked
  skills/                         one thin skill per playbook, which only points at it
scripts/sync-agents.mjs           copies the shared rules into a product repository
scripts/checks/factory-rules.mjs  fails when a product's copy was edited by hand
```

The shared rules ([`AGENTS.md`](AGENTS.md)) are one short list, because every session loads them; where knowledge goes is in the `wrap-up` playbook, which loads only when needed. The product's own `AGENTS.md` wins where the two differ. A skill never repeats its playbook's steps: a change to a procedure is a change to its playbook.

## How each tool gets the rules

| Tool | Rules | Playbooks | Skills |
| --- | --- | --- | --- |
| Claude Code, local and cloud | The block in the product's `AGENTS.md` (through `CLAUDE.md` → `@AGENTS.md`) | The plugin, and the copies in `.agents/factory/` | Where the plugin is installed: `/factory:capture-note`, `/factory:record-decision`, `/factory:log-incident`, `/factory:wrap-up`, `/factory:improve-process` |
| Other agents that read `AGENTS.md` | The block in `AGENTS.md` | The copies in `.agents/factory/` | None needed: they follow the playbooks directly |

## One-time setup

1. **claude.ai** (cloud sessions): Customize, Plugins, Add marketplace, `cruzpeak/agents-factory`. Add the plugin "factory" and turn on automatic sync.
2. **Your computer:** `claude plugin install factory --marketplace cruzpeak/agents-factory`.

Product repositories need no plugin settings: cloud sessions ignore a marketplace declared in a repository.

## The sync script

Run from agents-factory against a product clone, after the product's own `AGENTS.md` exists:

```bash
node scripts/sync-agents.mjs ../<product>          # write the copy
node scripts/sync-agents.mjs ../<product> --check  # exit 1 if the copy is behind agents-factory
node scripts/sync-agents.mjs ../<product> --only rules  # or --only governance: one part
```

The same script also delivers the governance kit ([`governance/README.md`](../governance/README.md)). For the shared rules, it writes `plugin/AGENTS.md` into the product's `AGENTS.md` between `<!-- BEGIN:factory-agent-rules -->` and `<!-- END:factory-agent-rules -->`, before the Next.js block when there is one, with headings one level down and links pointing at the copies. It copies `plugin/playbooks/` and `plugin/templates/` into `.agents/factory/`, updates the `Factory: up to <date> <title>` line to the newest `CHANGELOG.md` entry, and writes `.agents/factory/manifest.json` with a hash of each copy. In the product, `pnpm check:factory-rules` fails when the block or a copy no longer matches its hash, so nobody edits a copy by hand. The sync then goes through a normal pull request in the product.
