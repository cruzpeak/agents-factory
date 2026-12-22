# Capture a note

**Use it when** you learn something about the owner (a preference, a habit, how they want things done) or something that spans several products. Not for a fact about one product: that goes in the product's repository.

**Template:** [`../templates/note.md`](../templates/note.md). **Destination:** the owner's private notes repository, folder `_inbox/`, committed straight to its default branch.

The notes repository's address is not written here: it is in the owner's own setup (their personal agent instructions or account memory). If you cannot find it, ask the owner once and do not guess.

## Steps

1. Check it is not about one product. If it is, update that product's document by pull request instead.
2. Get the notes repository: use the local clone the owner's setup names, or clone it in a cloud session. Read its `AGENTS.md` if it has one and follow it: its rules on headers, names, links and privacy win over this playbook.
3. Run `git pull --ff-only`. If it fails, stop and tell the owner.
4. Look for an existing note on the topic first (search the repository). If one exists, add to it instead of starting a new one.
5. Copy the template to `_inbox/<slug>.md`, lowercase with hyphens, named for the topic (`prefers-one-question-at-a-time.md`).
6. Fill the header and write three to ten lines: what you learned, where it came from (the conversation, the pull request), and which products it touches.
7. Commit only that file, with a general message (`Add inbox note`), and push. Confirm the push worked.

## Refuse

- Secrets, passwords, card or ID numbers.
- Guesses: write only what the owner said or what you saw, and say which.
- Anything copied from the notes repository's personal areas into another place.
