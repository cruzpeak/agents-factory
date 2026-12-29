---
name: build-ui
description: The default way to build a product's interface - phone first, four breakpoints, token-only styling, native elements, few client components. Use before creating or changing any screen, component, style or layout, and when reviewing one (phases 3 to 5).
---

# Build UI

The default for every product. It says how screens are built, not how they look: colours, fonts, shapes and voice are each product's own, in its `DESIGN.md`.

**Order of authority:** what the owner or client asked for, then `DESIGN.md`, then this file. Do not leave the default on your own initiative. When someone asks for something different, write the new value in the `DESIGN.md` section it belongs to (a stack change goes in `docs/tech/architecture.md`), and add a row to `docs/product/decisions.md` with who asked and why.

## Layout

- **Phone first.** Styles with no media query are the phone layout, designed at 390 px. Larger screens add to it with `min-width`.
- **Four breakpoints, Tailwind's own:** `sm` 640, `md` 768, `lg` 1024, `xl` 1280. No others. A `max-width` fix is allowed only below 400 px, to stop something overflowing on a narrow phone, with the reason next to it.
- **Add columns when the content has room**, not because a breakpoint exists. Typical: one column on phones, two or three from `md`, photo beside text and the full navigation from `lg`.
- **One centred column** with a maximum width (start at 1120 px), 16 px side gutters and the device's safe areas. Bands may run full width; their content stays in the column. Running text stops at about 62 characters a line.
- **No sideways scroll from 320 px up.** A row meant to scroll, such as filters, scrolls inside itself and shows that there is more.
- **Too much for a phone?** Let the page scroll, or fold it. Never shrink text or targets to fit.
- **The main action stays in reach on a phone**, for example in a bar at the bottom that covers nothing at the end of the page.

## Hierarchy

- What the visitor came for comes first, right after a short opening. One primary action per view.
- Two font families at most: one with character for headlines, one very legible for the rest. Headlines grow between a phone size and a desktop size with `clamp()`.
- Body text is 16 px. Nothing a visitor must act on is below 15 px, and nothing is below 13 px.
- Depth comes from borders and tinted bands before shadows. Motion answers an action, takes 250 ms or less, and stops under `prefers-reduced-motion`.
- Real content and photos only. With no photo, show nothing: no stock image, no placeholder.

## Code

- **Stack:** Next.js (App Router), React, strict TypeScript and Tailwind CSS on Vercel. A product with an app already keeps its own stack.
- **Tokens:** the `DESIGN.md` values are CSS variables in the app's `globals.css`, exposed to Tailwind with `@theme`. Components use only those, so light and dark both work.
- **Server first.** The server loads the data and drops what the visitor must not see. Only the parts that react to the visitor are client components.
- **Native elements first:** `<button>`, `<a>`, `<details>`, `<dialog>`, `<form>`. For a widget the browser lacks, follow its WAI-ARIA pattern. A component library is a decision, not a default.
- **Reuse** a component or class before making a new one. A new one is added to `DESIGN.md` in the same pull request.
- **Fonts and images** are served from the product's own site, with their size set so nothing jumps while loading.

## Before you hand over

Look at the running page, not only the code:

- Screenshots at 390, 768 and 1280 px in each theme `DESIGN.md` defines. When the layout changed, look at 640 and 1024 px too.
- At 320 px: no sideways scroll, no cut text.
- Every target is at least 44 by 44 px, keyboard focus is visible, and the page works with the keyboard alone.
- An automated accessibility check (axe) shows no serious problem. Once the product has browser tests, the check and the layout at each breakpoint used are among them.
- Empty, loading, error and long-text states are covered, as the change has them.

When neither `DESIGN.md` nor this file covers a case, choose what the product's main user would read and tap most easily on a phone, and say so in the pull request.
