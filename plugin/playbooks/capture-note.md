# Capture a note

**Use it when** you learn something about the owner (a preference, a habit) or that spans several products. A fact about one product goes in that product's document instead.

**Destination:** `_inbox/` in the owner's private notes repository, straight on its default branch. The address is in the owner's setup (personal agent instructions or account memory). If you cannot find it, ask once; never guess.

1. Read that repository's `AGENTS.md`, if any; it wins over this playbook.
2. Run `git pull --ff-only`. If it fails, stop and tell the owner.
3. Search for a note on the topic and add to it. Otherwise copy [`note.md`](../templates/note.md) to `_inbox/<topic>.md`, lowercase with hyphens.
4. Fill the header and write three to ten lines, with the source and the products touched.
5. Commit only that file with a general message (`Add inbox note`), push, and confirm it worked.

**Refuse:** secrets, passwords, card or ID numbers; guesses (write only what the owner said or you saw, and say which); copying anything from the repository's personal areas elsewhere.
