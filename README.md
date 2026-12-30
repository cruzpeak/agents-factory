# agents-factory

A method for one person and a team of AI agents to take a product from an idea to validated software in production. It is based on Marty Cagan's *Inspired*: discovery (finding what is worth building, with real users) runs alongside delivery (building it well). This repository holds the method only: process documents, templates, agent skills and CI checks. It holds no application code.

Use it as a template: every new product repository starts as a copy of it, then keeps its own roles, rules and documents.

## Who it is for

- A solo founder or a small studio building several products with AI coding agents (Claude Code, or any agent that reads `AGENTS.md`).
- Someone who wants agents to follow one process across products: clear roles, written handoffs, gates where a person decides, and checks that run in CI.

## How it works

1. **Start a product from the template.** Create the product's repository from agents-factory and run the [onboarding](docs/onboarding.md): a brief, the team's roles, the look, the metrics, a first milestone and a working agreement. It takes two to three hours of the owner's time.
2. **Agents work through the phases** in the [blueprint](docs/blueprint/README.md): frame, understand users, design system, discover, deliver, launch and learn. Every change of hands is a [handoff](docs/blueprint/handoffs.md) with the same fields, and every gate needs the owner's decision.
3. **Everything lands in the product's repository** by pull request: code, decisions, research and design, in the folders [`documentation.md`](docs/blueprint/documentation.md) names. The repository is the shared memory, because agents do not share theirs.
4. **The method improves itself.** Agents read and write lessons while they work, and each role proposes a fix to its own process when a problem repeats, with the number it should move. At the end of each milestone a retro checks those changes and proposes at most three changes, each a pull request to the product or to agents-factory ([feedback loop](docs/blueprint/feedback-loop.md)). Products pick up later changes from the [changelog](CHANGELOG.md).

To see the whole path once, read the [worked example](docs/example.md): a made-up bakery pre-order site taken from the first message to its first retro.

## agents-factory and agents-board

The two work together and do different jobs.

- **agents-factory (this repository) is the method:** what to do, who does it and how to check it. It would still be true with a different board.
- **[agents-board](https://github.com/cruzpeak/agents-board) is the tool:** a running board app where each product is a project with cards, stages and handoffs between the agents and the owner. It holds its own code and its own documents.

The blueprint names the board's stages and handoff fields, so the two fit without glue. Another board works too: keep the stages and handoff fields, and let the cards link to the repository.

## Using it next to your projects on Vercel

agents-factory does not deploy anything. Each product is a normal repository with its own app, and in the examples here it is hosted on [Vercel](https://vercel.com):

- **One repository per product**, created from this template. The product's app code lives beside the copied process files; the product merges its app's scripts and dependencies into `package.json`.
- **Pull requests get Vercel preview deployments.** The design and interface reviews in the blueprint check the preview at 390, 768 and 1280 px, in light and dark, before a merge.
- **Production is what is merged to `main`.** The launch phase reads the outcome metric before and after (PostHog, or Vercel Analytics) and decides keep, iterate or stop.
- **Secrets stay in the hosting's environment settings**, never in git. The checks in this repository need none.

## Notes outside the products

Some knowledge belongs to no single product: the owner's preferences, or a lesson that spans several products. The shared agent rules send it to a private notes repository of the owner's choice, in an `_inbox/` folder. Any private Git repository of Markdown works; [Obsidian](https://obsidian.md) is a good way to read and organise it. See [`plugin/README.md`](plugin/README.md).

## What is here


| File | What it is | Copied into a new product? |
| --- | --- | --- |
| [`docs/blueprint/`](docs/blueprint/README.md) | The product process: phases, gates, roles, handoffs, loops, skills and checks | Yes, as the product's process |
| [`docs/blueprint/design-template.md`](docs/blueprint/design-template.md), [`opportunity-template.md`](docs/blueprint/opportunity-template.md), [`brand-to-design.md`](docs/blueprint/brand-to-design.md), [`questionnaire.md`](docs/blueprint/questionnaire.md), [`interviews.md`](docs/blueprint/interviews.md) | Templates a product fills in | Yes |
| [`docs/blueprint/questionnaire-past-clients.md`](docs/blueprint/questionnaire-past-clients.md) | The intake questionnaire looking back, for clients whose product was already built (used in the CruzPeak site pilot) | No, it belongs to the pilot |
| [`docs/blueprint/documentation.md`](docs/blueprint/documentation.md) | The product's documents: the map of folders, who writes each and when, the header, names and links | Yes |
| [`index-template.md`](docs/blueprint/index-template.md), [`agents-template.md`](docs/blueprint/agents-template.md), [`decisions-template.md`](docs/blueprint/decisions-template.md), [`milestone-template.md`](docs/blueprint/milestone-template.md), [`journal-template.md`](docs/blueprint/journal-template.md), [`architecture-template.md`](docs/blueprint/architecture-template.md), [`release-template.md`](docs/blueprint/release-template.md), [`adr-template.md`](docs/blueprint/adr-template.md) | Templates for the documents in that map | Yes |
| [`docs/blueprint/review-template.md`](docs/blueprint/review-template.md) | Template for the product's `REVIEW.md`: review-only rules for Claude's code review | Yes |
| [`docs/blueprint/feedback-loop.md`](docs/blueprint/feedback-loop.md), [`retro-playbook.md`](docs/blueprint/retro-playbook.md), [`retro-template.md`](docs/blueprint/retro-template.md) | The feedback loop: numbers per role, lessons while working, friction notes, a retro per milestone, change proposals and how they are checked | Yes |
| [`docs/example.md`](docs/example.md) | A worked example with a made-up product, from the first message to the first retro | No, it is for reading |
| [`CHANGELOG.md`](CHANGELOG.md) | Changes to the method a product repo may want to pick up later | No; products read it here and record the last entry they took |
| [`docs/onboarding.md`](docs/onboarding.md) | The guided run, including the repository and bot access setup, that turns the first questionnaire and interviews into a product ready to work on: brief, setup, roles, look, metrics, first milestone, working agreement, ready check | Used once, when starting; its result stays in the product |
| [`docs/blueprint/vision-template.md`](docs/blueprint/vision-template.md), [`charter-template.md`](docs/blueprint/charter-template.md), [`working-agreement-template.md`](docs/blueprint/working-agreement-template.md) | Templates the onboarding fills in: the product's vision, one charter per role, the working agreement | Yes |
| [`.claude/skills/`](.claude/skills/) | Agent skills, one folder each: `opportunity`, `interview-prep`, `interview-synthesis`, `design-system`, `prototype`, `ui-review`, `handoff`, `outcome-report`, `retro` | Yes |
| [`.agents/skills/evidence/`](.agents/skills/evidence/SKILL.md) | The skill that says what counts as verified, for authors and reviewers using any tool. `.claude/skills/evidence` is a link to it, so Claude Code finds it | Yes, with the link |
| [`.github/pull_request_template.md`](.github/pull_request_template.md) | The sections of a pull request: what changes, verified, not verified, deferred, friction | Yes |
| [`.claude/settings.json`](.claude/settings.json) | What Claude Code may not do here: merge, push to `main`, discard work, read `.env` files | Yes, adjusted to the product's branches and tools |
| [`scripts/checks/`](scripts/checks/), [`package.json`](package.json), `pnpm-lock.yaml` | The process checks and their tests (`pnpm checks`, `pnpm test:checks`), including `factory-rules`, which fails when a product's copy of the shared rules was edited by hand | Yes; the product merges its app's scripts and dependencies into `package.json` |
| [`.github/workflows/`](.github/workflows/) | CI: the checks, and the pull request title in Conventional Commits | Yes |
| [`plugin/`](plugin/), [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) | The Claude Code plugin "factory": the shared rules ([`plugin/AGENTS.md`](plugin/AGENTS.md)), five playbooks, their templates and one thin skill per playbook | No; products get the rules and playbooks through `scripts/sync-agents.mjs`, and the skills through the plugin ([`plugin/README.md`](plugin/README.md)) |
| [`scripts/sync-agents.mjs`](scripts/sync-agents.mjs) | Copies the shared rules into a product's `AGENTS.md`, and its playbooks and the governance kit into `.agents/factory/`, or checks the copy is current | Kept with the checks; run from agents-factory |
| [`governance/`](governance/README.md) | The governance kit: a risk tier for every pull request, from the files it touches, and what that tier needs. Its workflow, script and path list, with their tests | No; products get it through `scripts/sync-agents.mjs` |
| [`docs/governance-plan.md`](docs/governance-plan.md) | What the governance kit will hold, in which order, and what was decided | No |
| [`AGENTS.md`](AGENTS.md) | Rules for anyone, person or agent, changing this repository | Rewritten per product |
| [`LICENSE`](LICENSE) | The MIT license | A product picks its own |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to suggest a change to the method | No |
| [`.github/CODEOWNERS`](.github/CODEOWNERS) | The maintainer reviews every change | No; a product names its own owner |


The skills and CI checks listed in [`loops-and-tools.md`](docs/blueprint/loops-and-tools.md) say there which are built and which wait for a product with code.

## Status

Draft. The method is being refined on its first pilot, the CruzPeak site, a personal brand website built from scratch, before it is used for larger products.

## Credits

Built by Juan Cruz Plaza at [CruzPeak](https://github.com/cruzpeak), on the ideas in Marty Cagan's *Inspired*.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). One change per branch and per pull request into `main`; the maintainer merges.

## License

[MIT](LICENSE). The method is shared to read, copy and adapt. It is the working method of one person, so issues and pull requests are welcome but answered when time allows.
