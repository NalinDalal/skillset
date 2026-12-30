---
name: ai-search-checklist
version: 1.0.0
description: "AI search citation-readiness checklist: audit any page across checks for citation readiness in LLMs, AI Overviews, and answer engines. Covers crawler access, quotable facts, entity definition, off-site mentions, query-set measurement, llms.txt, robots policy for AI bots, and structured data. Use when the user asks about 'AI search checklist', 'citation readiness', 'getting cited by AI', 'AI Overviews', 'answer engine optimization', 'AEO', 'GEO', 'llms.txt', or wants to know whether an AI answer cites their site."
---

# SOP: AI Search Citation Readiness

## What this skill owns

Forty checks. Audit any page or site for how well it earns citations across LLMs, AI Overviews, and answer engines. Each check names the owner skill when one exists, and gives the minimum viable implementation when none does. Source: Contact AI Search Checklist.

## Owner map

| # | Item | Owner |
|---|---|---|
| 1 | Search crawler access | this skill plus business/seo |
| 2 | Training crawler policy | this skill |
| 3 | CDN/WAF bot rules | this skill plus devops/deployments |
| 4 | Published IP ranges | this skill |
| 5 | llms.txt | business/ai-readable-site |
| 6 | Entity definition page | business/about-sop |
| 7 | Organization schema | business/about-sop |
| 8 | Quotable facts | this skill plus business/research-page |
| 9 | One claim per sentence | this skill |
| 10 | Tables and definition lists | this skill |
| 11 | No claims in images only | this skill |
| 12 | Measurable numbers | this skill |
| 13 | Off-site profiles | this skill |
| 14 | Name/category consistency | this skill |
| 15 | Recency of profiles | this skill |
| 16 | Public Q&A presence | this skill |
| 17 | Review requests | this skill |
| 18 | No fabricated mentions | this skill |
| 19 | Query set | business/seo |
| 20 | Mention rate | business/seo |
| 21 | Citation rate | business/seo |
| 22 | Accuracy rate | business/seo |
| 23 | Share of voice | business/seo |
| 24 | Quarterly re-run | business/seo |
| 25 | Server-rendered content | this skill |
| 26 | Core content not JS-only | this skill |
| 27 | curl test | this skill |
| 28 | Unique titles | engineering/site-launch-readiness |
| 29 | Meta descriptions | engineering/site-launch-readiness |
| 30 | One H1 per page | engineering/site-launch-readiness |
| 31 | Canonical tags | business/ai-readable-site |
| 32 | Alt text | engineering/site-launch-readiness |
| 33 | Internal links | business/internal-linking |
| 34 | No orphan pages | business/internal-linking |
| 35 | Breadcrumbs | business/internal-linking |
| 36 | Open Graph images | engineering/site-launch-readiness |
| 37 | Custom 404 | ui/product-site |
| 38 | Privacy policy | ui/product-site |
| 39 | Terms page | ui/product-site |
| 40 | Working contact form | ui/product-site |

## The checklist

### 1. Crawler access

Search bots must reach your pages or nothing else matters.

Minimum viable:

- Read `/robots.txt` as served, not as committed. Some CDNs prepend a managed AI block.
- Confirm `OAI-SearchBot`, `Claude-SearchBot`, and `PerplexityBot` return 200 on a real page.
- Choose the training crawler policy on purpose, not inherited. Allow search, refuse training if desired.
- Review CDN and WAF bot rules. An allowed crawler can still get a 403 from the edge.
- Check published IP ranges (OpenAI `openai.com/searchbot.json`, Perplexity `perplexity.com/perplexitybot.json`) against recent log entries. Anyone can claim to be a search bot.
- Allow up to 24 hours for changes to take effect. Re-test the next day.
- Count log lines per bot per week. A search crawler that stopped coming is the first signal.

Owner: this skill plus business/seo. business/seo owns the measurement loop.

### 2. Training crawler policy

Blocking `GPTBot` does not remove you from ChatGPT answers. ChatGPT search runs on `OAI-SearchBot`. The two settings are independent.

Minimum viable:

- Write robots.txt that allows `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot` and disallows training bots (`GPTBot`, `ClaudeBot`, `CCBot`, `Bytespider`, `meta-externalagent`, `Amazonbot`, `cohere-ai`) if the client wants that.
- Treat `Google-Extended` and `Applebot-Extended` as consent tokens; note `Google-Extended` has no effect on Google Search, AI Overviews, or rankings.

Owner: this skill.

### 3. CDN and WAF bot rules

robots.txt is a request, not a lock.

Minimum viable:

- Check CDN bot management (Cloudflare AI-bot block and similar).
- Review WAF rules inherited from security teams.
- Check geo or rate rules catching datacenter IP ranges.
- Compare `curl` output against the repo file; some CDNs serve a different robots.txt.

Owner: this skill plus devops/deployments for server config.

### 4. Published IP ranges

User agents are easy to fake. Verify the IP.

Minimum viable:

- Fetch the operator's published IP ranges.
- Match log entries against those lists.
- Do not trust the user-agent header alone.

Owner: this skill.

### 5. llms.txt

Publish an llms.txt so LLMs can discover your site structure.

Minimum viable:

- Serve `/llms.txt` with a summary of the site and links to key pages.
- Keep it machine-readable and up to date.
- Link it from robots.txt or the homepage if helpful.

Owner: business/ai-readable-site. It covers canonical headers, markdown routes, and llms.txt.

### 6. Entity definition page

Models need one page that defines who you are.

Minimum viable:

- Publish an About or entity page that states what the company does, who it serves, and key facts.
- Server-render it so crawlers read it without JavaScript.
- Keep the name, category, and one-line description consistent everywhere.

Owner: business/about-sop owns entity definition.

### 7. Organization schema

Structured data earns rich results and helps models identify the entity.

Minimum viable:

- Add `Organization` JSON-LD to the homepage.
- Include name, url, logo, and sameAs links to social profiles.
- Validate with the Rich Results Test before launch.
- Do not invent certifications or awards.

Owner: business/about-sop.

### 8. Quotable facts

Models lift sentences, not paragraphs. Publish standalone, citable claims.

Minimum viable:

- One claim, one standalone sentence.
- Prefer tables and definition lists over prose for lookups.
- Never publish a claim that exists only inside an image.
- Never publish a number without a method you can show.

Owner: this skill plus business/research-page for numbered findings.

### 9. One claim per sentence

A model cites a sentence, never a paragraph.

Minimum viable:

- Keep each factual claim in its own sentence.
- Avoid burying the claim inside long prose.

Owner: this skill.

### 10. Tables and definition lists

Structured formats beat prose for anything a model must look up.

Minimum viable:

- Use tables for comparisons and specs.
- Use definition lists for terms and values.
- Keep headers and labels explicit.

Owner: this skill.

### 11. No claims in images only

Text inside images is invisible to most fetchers.

Minimum viable:

- Put every claim in HTML text, not baked into an image.
- Use alt text for decorative or redundant images only.

Owner: this skill.

### 12. Measurable numbers

A number without a method ends the citation the first time someone asks.

Minimum viable:

- Publish the sample, date, and method beside every number.
- Keep the method auditable.

Owner: this skill. business/research-page publishes the finding.

### 13. Off-site profiles

Models prefer sources that already exist outside your site.

Minimum viable:

- Claim profiles on review sites (G2, Capterra, Trustpilot, app stores).
- Appear on comparison and "best X for Y" list pages.
- Participate in community threads (Reddit, Hacker News, niche forums, Discord).
- Maintain documentation and community sites for developer tools.

Owner: this skill.

### 14. Name and category consistency

Models reconcile conflicts by dropping the brand or guessing at it.

Minimum viable:

- Use the same name, category, and one-line description on every profile.
- Audit LinkedIn, site, and directory descriptions against each other.

Owner: this skill.

### 15. Recency of profiles

Fresh profiles beat a large stale set.

Minimum viable:

- Update profiles each quarter.
- Prefer five profiles updated this quarter over forty stale ones.

Owner: this skill.

### 16. Public Q&A presence

A useful answer attached to a real name gets cited; a link dump gets removed.

Minimum viable:

- Answer real questions in public with your name in the reply and no link.
- Avoid link-only responses.

Owner: this skill.

### 17. Review requests

Specific prompts produce quotable sentences.

Minimum viable:

- Ask "What was hard about the setup?" rather than "Leave us a review."
- Use the answers as public, citable content.

Owner: this skill.

### 18. No fabricated mentions

Fabricated profiles cost the domain, not the page.

Minimum viable:

- No purchased profiles, no invented reviews, no made-up statistics.
- Verify every claim before publishing.

Owner: this skill.

### 19. Query set

The paste test is one query. It does not scale and shows no trend. Keep a sheet.

Minimum viable:

- Write 20 to 40 questions in the words a buyer types.
- Cover category, problem, alternative, brand, and statistic queries.
- Keep the list; it becomes the editorial calendar and the scoreboard.

Owner: business/seo.

### 20. Mention rate

Queries that name you, over total queries.

Minimum viable:

- Score every query set run across ChatGPT search, Perplexity, Gemini, and Google AI Overviews.
- Use the same columns every run or the trend is a guess.

Owner: business/seo.

### 21. Citation rate

Queries that link you, over total queries. A mention with no link is weak.

Minimum viable:

- Track citations separately from mentions.
- Treat a mention without a link as a gap.

Owner: business/seo.

### 22. Accuracy rate

Correct facts over answers that mention you. Low accuracy is worse than silence.

Minimum viable:

- Verify facts about you in each answer.
- Correct inaccurations at the source.

Owner: business/seo.

### 23. Share of voice

Competitor mentions across the same set, divided by your own.

Minimum viable:

- Track competitor mentions in the same query set.
- Use the ratio as a competitive signal.

Owner: business/seo.

### 24. Quarterly re-run

Baseline scores recorded for every engine, re-run quarterly.

Minimum viable:

- Schedule the re-run.
- Compare against the baseline each quarter.

Owner: business/seo.

### 25. Server-rendered content

Ship HTML a crawler can read without running JavaScript.

Minimum viable:

- Render the first paint on the server (SSR, SSG, or ISR).
- Test with `curl https://site/` and confirm page text appears in the response body.
- Keep client JavaScript for interactivity only, not core content.

Owner: this skill.

### 26. Core content not JavaScript-only

Client-only rendering hides content from search engines and AI fetchers.

Minimum viable:

- Confirm core content is in the initial HTML.
- Move interactive enhancements behind hydration.

Owner: this skill.

### 27. curl test

Verify what a crawler actually receives.

Minimum viable:

- `curl -s https://site/` returns full HTML for the homepage.
- `curl -s -o /dev/null -w "%{http_code}" -A "<bot>"` returns 200 for each search bot.

Owner: this skill.

## Verification

Run this before launch. Every box must be checked.

- [ ] `/robots.txt` read as served, not as committed.
- [ ] `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot` return 200 on a real page.
- [ ] Training crawler policy chosen on purpose.
- [ ] CDN and WAF bot rules reviewed.
- [ ] Published IP ranges matched against log entries.
- [ ] `llms.txt` served and current.
- [ ] Entity definition page live and server-rendered.
- [ ] Organization schema validates.
- [ ] Quotable facts present; one claim per sentence.
- [ ] Tables and definition lists used for lookups.
- [ ] No claims trapped in images only.
- [ ] Every number carries its method.
- [ ] Off-site profiles claimed and consistent.
- [ ] Name and category identical across every profile.
- [ ] Profiles refreshed this quarter.
- [ ] Public Q&A answers carry a real name and no link dump.
- [ ] Review requests ask for specifics.
- [ ] No fabricated mentions, reviews, or statistics.
- [ ] Query set written, 20 to 40 rows.
- [ ] Mention, citation, accuracy, and share-of-voice scores recorded per engine.
- [ ] Quarterly re-run scheduled.
- [ ] `curl` returns full HTML for the homepage.
- [ ] Core content not JavaScript-only.
- [ ] Unique titles, meta descriptions, one H1 per page.
- [ ] Canonical tags correct.
- [ ] Alt text on content images.
- [ ] No orphan pages; breadcrumbs on nested pages.
- [ ] Open Graph images load.
- [ ] Custom 404 returns 404 status.
- [ ] Privacy policy, terms, and contact form present and working.

## Related skills

- business/seo: query set, mention/citation/accuracy scores, share of voice, quarterly re-run
- business/ai-readable-site: llms.txt, canonical headers, markdown routes
- business/about-sop: entity definition, Organization schema
- business/internal-linking: internal links, orphan pages, breadcrumbs
- engineering/site-launch-readiness: titles, meta descriptions, H1, alt text, OG images, 404
- ui/product-site: privacy policy, terms, contact form
- devops/deployments: CDN/WAF rules, server config
