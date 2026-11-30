---
name: aeo
version: 1.0.0
description: "Optimize content for Answer Engine Optimization (AEO). Use when the user asks about 'AEO', 'answer engine optimization', 'AI search visibility', 'getting cited by AI', 'why does ChatGPT recommend my competitor', 'being cited in AI answers', 'AI answer engine', 'LLM citations', 'llms.txt', or wants to know whether an AI answer mentions their brand. Covers quotable facts, entity definitions, citation patterns, and the structural changes needed for AI models to surface your content. Routes to about-sop, research-page, and internal-linking."
---
# SOP: Answer Engine Optimization (AEO)

## What this skill owns

| Question | Owner |
|---|---|
| Are your facts quotable? | this skill |
| Is your entity defined for AI models? | `engineering/about-sop` |
| Do you have original published data? | `business/research-page` |
| Can AI find your money pages? | `business/internal-linking` |
| Which pages should exist? | `ui/product-site` |

This skill optimizes your content so AI answer engines (ChatGPT search, Perplexity, Gemini AI Overviews) can find, understand, and cite your content.

## Step 1: Make facts quotable

AI models lift **one standalone sentence** at a time. Paragraphs get skipped. Tables and definition lists are lifted when a model needs to look up a value.

### Rules that hold across all content:

- **One claim, one sentence.** A model lifts a sentence, never a paragraph.
- **Tables and definition lists beat prose** for anything a model has to look up.
- **Never publish a claim that exists only inside an image.**
- **Never publish a number you cannot show the method for.** The first person to ask how you measured it ends the citation.

### Where to route facts:

- Entity definition, founding, team, key facts → `engineering/about-sop`
- A number with a sample and a date → `business/research-page`
- A path to those pages → `business/internal-linking`

## Step 2: Structure for AI readability

### Entity header

Every page that identifies **who** or **what** the page is about should include an entity block near the top, server-rendered (not hidden behind accordions or JavaScript).

```markdown
## Company

**Name:** Your Company Name
**Category:** e.g., SEO platform, AI tool, SaaS, e-commerce
**Founded:** YYYY (or "privately held")
**Headquarters:** City, State / Country
**Key team:** Founder/CEO name and any co-founders

**What we do:** One sentence describing the core problem you solve.

**Who we serve:** One sentence describing your target customer.
```

### quotable data tables

For any statistic, benchmark, or comparison, use a Markdown table or definition list — not buried in prose.

```markdown
| Metric | 2024 Value | Source |
|---|---|---|
| Email open rate (global) | 21.3% | Our Q4 2024 survey, n=3,421 |
| Email click-through rate | 2.9% | Same source |
| ... | ... | ... |
```

### Avoid:

- ❌ "Our users typically see a 3x improvement in open rates." ( buried in a paragraph)
- ✅ A table row where the value and source are explicitly surface-level.

## Step 3: Earn off-site citations

AI answers prefer sources that already exist off-site. The ceiling of on-site work is reached when models have external consensus about your entity.

### Where answers draw from:

- Review sites: G2, Capterra, Trustpilot, app stores
- Comparison and list pages, including "best X for Y" roundups
- Community threads: Reddit, Hacker News, niche forums, Discord
- Documentation and community sites, for developer tools
- Wikipedia and other reference works
- Editable directories

### Rules:

- **Consistency beats volume.** Your name, category, and one-line description must match on every profile. Models reconcile conflicts by dropping the brand or guessing at it.
- **Recency beats profile count.** Five profiles updated this quarter beat forty stale ones.
- **Answer real questions in public, with your name in the reply and no link.** A useful Reddit answer attached to a username gets cited. A link dump gets removed.
- **Ask for specifics in review requests.** "What was hard about the setup?" produces quotable sentences. "Leave us a review" produces three stars and no text.
- **Never fabricate.** Fabricated profiles cost you the domain, not the page.

## Step 4: Build the query set

Keep a sheet of 20–40 questions in the words a buyer types. Not "email marketing keywords." Real ones:

| Type | Example | Why it matters |
|---|---|---|
| Category | "best email marketing tools for Shopify" | The comparison query |
| Problem | "why do welcome emails go unread" | You own the answer if you wrote about it |
| Alternative | "Mailchimp alternatives for agencies" | Names you against an incumbent |
| Brand | "is [Company] any good" | The reputation query |
| Statistic | "email marketing open rate benchmark 2026" | Where your research page wins outright |

### Run it

Every quarter, for each query, across ChatGPT search, Perplexity, Gemini, and Google AI Overviews, score one row:

| Score | Meaning |
|---|---|
| Mentioned | The answer names you |
| Cited | The answer names you and links you |
| Accurate | The facts about you are correct |
| Top 3 | You outrank the incumbents in that answer |
| Number carried | Your figure appears, unmodified |

Same columns every run, or the trend is a guess.

### The four numbers

- **Mention rate.** Queries that name you, over total queries.
- **Citation rate.** Queries that link you, over total queries. A mention with no link is weak: the model knows the name and nothing else.
- **Accuracy rate.** Correct facts, over answers that mention you. Low accuracy is worse than silence, because a wrong answer about you gets repeated.
- **Share of voice.** Competitor mentions across the same set, divided by your own.

## Step 5: The diagnosis — "AI recommends my competitor"

For every query where a competitor wins, ask which gate they cleared and you did not.

| The competitor has | You have | Fix with |
|---|---|---|
| A page defining them | Nothing | `engineering/about-sop` |
| Original published data | Nothing | `business/research-page` |
| Reviews, comparisons, forum presence | Nothing | Step 3 of this skill |
| Crawler access confirmed | Untested | Step 1 of `business/seo` skill |
| Links from strong pages | Footer-only links | `business/internal-linking` |

Usually it is one of the last two rows, and it takes an afternoon rather than a quarter.

## Pre-flight checklist

- [ ] Entity definition page live and server-rendered (`engineering/about-sop`).
- [ ] At least one original finding published with its method (`business/research-page`).
- [ ] Published IP ranges checked against recent log entries (for crawler access).
- [ ] Name and category consistent across every off-site profile.
- [ ] Query set written down, 20 to 40 rows.
- [ ] Baseline scores recorded for every AI engine.
- [ ] Quarterly re-run scheduled.
- [ ] quotable facts on every money page (one standalone sentence + table if needed).
- [ ] Footer links are real text links, identical across templates.

## Failure modes

- **Blocked at the edge, blamed on the content.** Check crawler access first. Five minutes, and it rules out the most common cause.
- **Trusting the robots.txt file in your repo.** Some CDNs serve a different one served to bots.
- **Publishing a number with no method.** The first person to ask how you measured it ends the citation.
- **Buying mentions.** Fabricated profiles cost you the domain, not the page.
- **Measuring one query and declaring victory.** Ten data points from one afternoon is a sample, not a trend.
- **Optimizing a phrase nobody types.** Query sets start from the words buyers use. Volume on an unused phrase buys nothing.

## Related skills

- `engineering/about-sop` writes the entity page.
- `business/research-page` publishes the quotable finding.
- `business/internal-linking` builds the path to both.
- `ui/product-site` decides which pages exist.
- `business/seo` covers crawler access and the technical foundation.
- `devops/performance` covers speed, which sits alongside crawl, links, and on-page in the classic four.
- `business/customer-research` supplies the numbers when the data has to come from asking.