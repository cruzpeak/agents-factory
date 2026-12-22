# Client intake questionnaire

A written questionnaire we send before, or instead of, a first interview. It suits clients who come to us for a product (for the CruzPeak site: companies that want a website built, or people the owner approaches to show how we work). Their answers feed phases 1 to 3 of the [blueprint](README.md): the opportunity, the users, and the brand intake. A short call afterwards (20 to 30 minutes) follows up on whatever the answers leave open; [`interviews.md`](interviews.md) has the script.

For clients whose site we have already built, use the [past-client questionnaire](questionnaire-past-clients.md) instead: it asks the same things looking back.

How to use it: send it as a form or a document, ask for answers within a week, and tell the client that short answers are fine and "don't know" is a good answer. Answers stay outside the repo; the Product agent writes a summary without personal data to `docs/research/intake-<label>.md`.

## About you

1. Your company's name and what it does, in one or two sentences.
2. Your role, and who else will decide on this project.

## Why now

3. What made you look for a new website (or product) now?
4. What happens if you don't do it this year?

## The people it's for

5. Who should use the site? Describe your best customer: role, company size, where they are.
6. What do they need to find or do on the site? List their top three tasks.
7. How do they find you today (search, referrals, social, events)?
8. What questions do they ask most before they buy or contact you?

## Your current site and tools

9. Link to your current site, if any. What works on it, and what doesn't?
10. Which tools must it connect to (booking, CRM, newsletter, payments, analytics)?
11. Who will update the content after launch, and how often?

## How it should look and feel

12. Three words for how your brand should feel. Three words it must never feel like.
13. Three websites you like the look of (in any industry), and what you like about each.
14. Your competitors' sites, and how you want to look different.
15. Brand material you already have: logo, colours, fonts, guidelines, photos. Please attach what you can.
16. Should the site follow the visitor's light or dark setting, offer a switch, or keep one look?
17. Languages the site needs.

## Content

18. Which pages do you expect (for example home, services, work, about, contact)?
19. What content exists today (texts, case studies, photos, videos), and what still needs writing?

## Success

20. How will you know the site works, six months after launch? (For example: contact requests per month, bookings, sign-ups.)
21. What do you measure today, and what are the current numbers if you know them?

## Practical

22. Deadline, and why that date.
23. Budget range.
24. Legal requirements we should know about (privacy, accessibility, sector rules).
25. Anything else we should know?

## Where the answers go

| Questions | Feed | Phase |
| --- | --- | --- |
| 1 to 4, 20 to 23 | `docs/opportunities/<slug>.md`: the problem, why now, the success metric, constraints | 1. Frame |
| 5 to 8, 11 | `users.md`: who the users are and their top tasks; who to interview next | 2. Users |
| 9, 10, 18, 19 | The MVP slice of the story map; integrations for the Tech Lead | 4. Discover |
| 12 to 17, 24 | The brand intake in [`brand-to-design.md`](brand-to-design.md), then `DESIGN.md` | 3. Brand and design |
