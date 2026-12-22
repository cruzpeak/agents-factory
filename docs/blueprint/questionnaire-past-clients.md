# Past-client questionnaire

The questionnaire for clients whose site we have already built, looking back. It is the companion of the [intake questionnaire](questionnaire.md), which looks forward and goes to new clients.

**Why we send it.** The CruzPeak site's users are companies that want a website built. The owners of sites we built were exactly that, not long ago, so they are the closest stand-in for those users we can reach today. Their answers tell us three things:

- **The opportunity** (phase 1 of the [blueprint](README.md)): why a company looks for someone to build its site, how it chooses, and what worries it before it decides. This frames the CruzPeak site's problem in real words instead of our guesses.
- **The showcase**: what changed for them after launch, in their words and, where they know them, in numbers. That is the material for the case studies the CruzPeak site shows first.
- **The process**: what worked and what didn't while we built their site, so the framework fixes it.

**Who answers.** The owners of two past clients' sites (Past client A and Past client B). For a product of the owner's own, the owner answers too: they skip the section "Working with us" (they were the team) and answer the rest from the product owner's side.

**How to use it.** The owner sends it themselves, as a form or a document, and asks for answers within a week. Tell them short answers are fine, "don't know" and "don't remember" are good answers, and nothing they write will be published without asking them first (question 22). A 20-minute call afterwards follows up on whatever is open, with the rules in [`interviews.md`](interviews.md): ask about what happened, not what they would do. Answers stay outside the repo; the Product agent writes a summary without personal data to `docs/research/intake-<label>.md` in the CruzPeak site's repo, with the label "Past client A", "Past client B" and so on.

It asks about the past on purpose. People remember what they did better than they predict what they would do, so every question is about something that already happened.

## The questionnaire

Thank you for helping. We are building a site that shows how we work, and you are one of the people who know best what it is like to have a site built by us. Please answer as briefly as you like.

### Before the site

1. What does your business do, and who are its customers, in one or two sentences?
2. Think back to when you decided to get a new site. What was happening in the business that made it the moment?
3. Before the new site, how did customers find you and get in touch? What went wrong with that?
4. What did you try before coming to us (doing it yourself, a template, another agency or freelancer, nothing)? What happened?

### Choosing who builds it

5. How did you find us?
6. Did you look at anyone else? What made you decide, and what almost stopped you?
7. Before you started, what worried you most about the project (cost, time, the result, your own time, something else)?
8. What did you look at to judge whether we could do it (earlier work, a conversation, a recommendation, a price)?

### Working with us

The owner skips this section for their own product.

9. Which moment of the project do you remember best, good or bad?
10. Where did you have to wait for us, or chase us? Where did we wait for you?
11. How much of your own time did the project take? Was that more or less than you expected?
12. What did you have to provide (texts, photos, logo, access, decisions), and which of those was hard?
13. Was anything we asked or showed you hard to understand?
14. If you could change one thing about how the project ran, what would it be?

### After launch

15. What changed for the business after the site went live? Give an example if you can (a customer who found you through it, a question you stopped getting, time you saved).
16. Do you know any numbers from before and after (visits, contact requests, bookings, sales)? Rough is fine, and so is "no".
17. What do customers or friends say about the site, if anything?
18. Who updates the site now, how often, and how easy is it?
19. What does the site still not do that you wish it did?

### Recommending us

20. Have you recommended us to anyone? What did you say, or what would you say, in one sentence?
21. Who else do you know who needs a site or has just had one built? (Optional; we will only contact them if you agree.)
22. May we show your site on our own site? Tick what you agree to: the site's name and a screenshot; a short quote from your answers, which we will send you to approve first; your name and role next to the quote; your logo. Or: please keep it private.
23. Anything else we should know?

## Where the answers go

| Questions | Feed | Where |
| --- | --- | --- |
| 1 to 8 | The CruzPeak site's opportunity: why companies look for a builder, how they choose, what worries them | `docs/opportunities/<slug>.md` and `users.md` in the CruzPeak site's repo (phases 1 and 2) |
| 9 to 14 | What to fix in the process: waits, handoffs, what clients found hard | Change proposals to agents-factory through the [feedback loop](feedback-loop.md); board gaps become cards on agents-board |
| 15 to 19, 22 | Case studies for the showcase, only within what question 22 allows | The CruzPeak site's content, phase 4 |
| 20, 21 | How word of mouth works, and who to interview next | `users.md`, recruiting in [`interviews.md`](interviews.md) |

Quotes and names reach the repo or the site only as far as question 22 allows, and a quote goes back to the client for approval before it is published.
