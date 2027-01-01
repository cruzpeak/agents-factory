---
name: ui-review
description: Reviews a pull request's interface in a scripted browser at 390, 768 and 1280 px in each theme DESIGN.md defines, against DESIGN.md and the Web Interface Guidelines, and posts a verdict comment with linked screenshots (phases 4 and 5). Run by the reviewing Grok bot.
---

# UI review

Run by the reviewing Designer, a Grok bot that reads this file as its instructions (Claude Code can follow it too), on every pull request that changes what users see and on phase 4 prototypes. **Goal:** a verdict the owner can trust, with a screenshot behind every claim.

**Inputs, from the Developer's handoff:** the pull request and its current commit (`<sha>`), the preview URL, what to test, and a test account if a login is needed. Never use a real person's account.

## What to check

Read `DESIGN.md` and the card's acceptance criteria. View each page at **390, 768 and 1280 px** in **each theme `DESIGN.md` defines**:

- **System**: colours, type, spacing and radii match `DESIGN.md`; nothing outside its tokens.
- **Layout**: no sideways scroll; nothing cut off or overlapping; long text wraps.
- **States**: empty, loading, error, disabled, focus, as the change has them.
- **Use**: touch targets at least 44 by 44 px; visible keyboard focus; colour is never the only signal; text readable in each theme.
- **Guidelines**: Vercel's [Web Interface Guidelines](https://vercel.com/design/guidelines).
- **Don'ts** listed in `DESIGN.md`.

Take a screenshot of each view and a close-up of each defect. Commit them to an `evidence/<card>` branch, never the pull request's own, and link each file: a bot's comment cannot hold images.

## The verdict

One comment on the pull request:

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

Keep the verdict line in exactly that form, and list the biggest defects first. Drop the links of a theme the product does not have.

When a defect matches a file in `.claude/skills/design-system/exemplars/`, read on the base branch, end that defect's line with `Exemplar: [<file name>](<link>)`. The exemplar gives the reason; the defect still names the rule it breaks. With no match, add nothing.

## Rules

- A verdict counts only for the current commit. After new commits, review again.
- "Changes needed" is a handoff back to the Developer (`handoff` skill), listing the defects. After 3 rounds between the same two roles, raise a Decision for the owner with both positions instead of a fourth.
- Only the owner merges. A review is a comment, never an approval that merges.
