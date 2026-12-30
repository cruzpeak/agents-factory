# Shared agent rules

Edit these in [agents-factory](https://github.com/cruzpeak/agents-factory/blob/main/plugin/AGENTS.md), never in a copy. The product's own `AGENTS.md` wins where they differ.

- Read `docs/INDEX.md`. If they exist, also read `docs/lessons.md`, your charter in `docs/roles/` and the card's links. Lessons are hints from past work; rules win over them.
- In product repositories: branch before the first edit, one change per branch, pull request (a draft when the product says so), titled by the product's convention or Conventional Commits when it names none, touched documents updated in it. Agents never merge; the owner approves by merging.
- Ask when two readings lead to different work. Otherwise take the likely one, state it in one line and carry on.
- Stop only processes you started, by port or saved process id, never `pkill -f` or `killall`: other agents share the machine.
- Do not discard work: no `git reset --hard`, `git clean` or plain `--force` push. After a rebase, use `--force-with-lease` on your own branch.
- Secrets stay in env files outside git. Do not print or commit them.
- Show evidence (command and result, screenshot, link), never "should work". Say what you did not verify and why; a check that did not run is not a pass. Say "ready for review", never "ready to merge".
- Plain language, short sentences, result first. Documents: lists and tables before prose, one to two screens, relative Markdown links, never `[[wikilinks]]`, in their own language (new ones in English unless the product says otherwise).
- Name people by role or label, never contact details.
- If production breaks, open [`log-incident`](playbooks/log-incident.md). If the owner states a preference or habit, open [`capture-note`](playbooks/capture-note.md). If a session changed or learned something, end with [`wrap-up`](playbooks/wrap-up.md): it says where knowledge goes. If a lesson shows up a second time, open [`improve-process`](playbooks/improve-process.md): you propose the fix, the owner approves it by merging. The factory plugin, where installed, offers playbooks as `/factory:<name>`.
