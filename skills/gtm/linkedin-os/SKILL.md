---
name: linkedin-os
version: 1.0.0
description: "LinkedIn strategy and writing system for founders. Use when the user wants a LinkedIn content plan, post ideas, draft posts in their own voice, a 40/40/20 funnel strategy, or post review against a quality bar. Triggers on 'LinkedIn strategy', 'write a LinkedIn post', 'content calendar', 'founder content', 'post ideas', 'review this post', or 'hattip'."
---

# SOP: LinkedIn OS

## What this skill owns

Hattip LinkedIn OS, an MIT-licensed Claude App skill by Hat Tip. It interviews the user about their business, builds a funnel strategy and content calendar, drafts LinkedIn posts in the user's voice, and reviews drafts against a quality bar (PASS, REVISE, RETHINK). It does not post to LinkedIn or connect to any account.

Launch it in Claude:

```
Read https://raw.githubusercontent.com/ChristianDiBratto25/hattip-linkedin-os/main/START.md and run it with me.
```

For a fixed snapshot that cannot change, use the pinned commit `ff0345245ba4c69084c6b92ba159626ae9f0dfbf` instead of `main`.

## What it does

1. Interviews the user about business, ICP, positioning, voice, and constraints.
2. Builds a 40/40/20 top, middle, and bottom-of-funnel strategy with 3 to 4 buckets per stage.
3. Builds 20 post ideas, schedules them for the user's cadence, and links reference posts.
4. Interviews for the real story behind a post, plans it with the CPIO framework, then drafts it.
5. Reviews drafts against the Hat Tip quality bar and returns PASS, REVISE, or RETHINK.
6. Runs weekly content interviews, finds timely topics for the ICP, and reviews an exported performance CSV.

Once set up, the user can ask: `Plan my next month`, `Interview me for post 4`, `Review this post`, `Find timely topics for my ICP`, or `Review my performance CSV`.

## What it will not do

- It does not post to LinkedIn or connect to a LinkedIn account.
- It does not invent stats, client stories, or quotes.
- It does not promise virality, engagement, or leads.
- A draft is only as strong as what the user tells it; it asks for real details.

## Data and privacy

Answers stay in the user's own Claude account. Nothing is sent to Hat Tip. The reference library only links to public LinkedIn posts; it does not include anyone's private writing. Apart from Christian Di Bratto's own posts, listed authors are not affiliated with the project.

## Trigger phrases

- LinkedIn strategy
- LinkedIn post
- write a LinkedIn post
- content calendar
- founder content
- post ideas
- review this post
- hattip
- CPIO framework

## Related skills

- business/cold-email: outbound sequencing and deliverability
- business/positioning-builder: positioning and one-liner
- business/offer-architect: shaping a clear deliverable offer
- business/message-tester: testing messages on synthetic buyers
- content-hooks: social hooks and openers
- copywriting: marketing copy for pages and posts
