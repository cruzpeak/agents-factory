# Contributing to agents-factory

Thanks for your interest. agents-factory is the method one person uses to build products with a team of AI agents, shared in the open. It holds process documents, templates, agent skills and CI checks, and no application code. Contributions are welcome. Replies may take a few days.

## What helps most

- **Questions and ideas.** Open an issue if something in the process is unclear, contradicts itself, or didn't work when you tried it on your own product. Say which file and which step.
- **Small fixes.** For a typo, a broken link or an unclear sentence, open a pull request directly.
- **Changes to the method** (a phase, gate, role, skill or check). Open an issue first. The method changes through retros on real products, so a proposal backed by what happened when you used it carries the most weight.

## Making a change

1. Fork the repository and create a branch from `main`.
2. Read [`AGENTS.md`](AGENTS.md). Its rules apply to people as well as agents, and the [README](README.md) says what each file is.
3. Never commit personal data. Interview and questionnaire answers stay outside git, and people and clients are named only by label ("Past client A").
4. If you touch `scripts/checks/`, a template the checks read, or a skill, run `pnpm install`, `pnpm checks` and `pnpm test:checks`.
5. Open a pull request into `main`, with one change per pull request. Its title follows Conventional Commits with a lowercase subject (`docs: ...`, `feat: ...`). In plain words, explain what changes for the person or agent following the process. A change a product repo should copy also gets an entry at the top of [`CHANGELOG.md`](CHANGELOG.md).

CI runs on every pull request. For a first-time contributor, a maintainer approves the run before it starts. Only the maintainer merges.

## License

By contributing, you agree that your work is released under the [MIT License](LICENSE).
