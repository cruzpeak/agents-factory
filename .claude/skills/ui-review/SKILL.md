---
name: ui-review
description: Reviews a pull request's interface in a scripted browser at 390, 768 and 1280 px in light and dark, against DESIGN.md and the Web Interface Guidelines, and posts a verdict comment with linked screenshots (phases 4 and 5). Run by the reviewing Grok bot.
---

# UI review

Run by the reviewing Designer, a Grok bot, on every pull request that changes what users see, and on prototypes in phase 4. Grok bots do not load Claude Code skills; the bot reads this file as its instructions. A Claude Code session can follow it too.

## Inputs, from the Developer's handoff

- The pull request and its current commit (`<sha>`).
- The preview URL.
- A test account, when the page needs a login. Never a real person's account.
- "What to test": the pages and flows the change touches.

## Steps

1. Read `DESIGN.md` and the card's acceptance criteria.
2. Open each page in the scripted browser at **390, 768 and 1280 px wide**, each in **light and dark**: six views per page.
3. At each view, check:
   - **System**: colours, type, spacing and radii match `DESIGN.md`; nothing outside its tokens.
   - **Layout**: no sideways scroll; nothing cut off or overlapping; long text wraps.
   - **States**: empty, loading, error, disabled, focus, as the change has them.
   - **Use**: touch targets at least 44 by 44 px; visible keyboard focus; colour is never the only signal; text readable in both themes.
   - **Guidelines**: Vercel's [Web Interface Guidelines](https://vercel.com/design/guidelines).
   - **Don'ts** listed in `DESIGN.md`.
4. Take a screenshot of each view, plus a close-up of each defect. GitHub cannot take an image in a bot's comment, so commit them to a branch named `evidence/<card>` (never the pull request's own branch) and link each file.
5. Post one comment on the pull request:

```markdown
Designer: APPROVED at <sha>
```

or

```markdown
Designer: CHANGES NEEDED at <sha>

1. <defect>, at <width> px, <theme>: <what is wrong and what DESIGN.md says>. [screenshot](<link>)
2. ...

Screenshots: [390 light](<link>) · [390 dark](<link>) · [768 light](<link>) · [768 dark](<link>) · [1280 light](<link>) · [1280 dark](<link>)

— Designer (Grok bot)
```

The verdict line keeps exactly that form, for the current commit; a verdict for an older commit does not count. Order the defects biggest first.

## Rules

- Review the current commit only. After new commits, review again.
- "Changes needed" is a handoff back to the Developer (`handoff` skill), listing the defects. After 3 rounds between the same two roles, raise a Decision for the owner with both positions instead of a fourth round.
- Only the owner merges. A review is a comment, never an approval that merges.
