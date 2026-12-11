# SEO / AEO / GEO roadmap: KSA, UAE, UK, US (from 2026-12-11)

Evidence: GSC-ANALYSIS-2026-12-11.md.

Goal set by the owner: appear on Google page 1, and in AI answers, for buyers in Saudi Arabia, the UAE, the UK and the USA.

Ground rules (unchanged from earlier batches):
- No invented results, reviews, addresses or dates.
- Pakistan traffic is protected: it produces 87% of clicks today.
- Owner facts and decisions go to BLOCKERS.md before anything that depends on them is published.

## Realistic expectations (judgement, not a promise)
| Market | Cluster to win first | Page-1 domain strength today | Earliest page 1 (only if Phase 3 happens) |
|---|---|---|---|
| US | White-label SEO and web development for agencies (white label seo services 3,600/mo, seo reseller 1,900) | DR 5–74; a DR 5 site is #1 | Long-tail in 4–6 months; head terms 9+ months |
| UK | Shopify SEO for small stores (shopify seo agency 2,400, KD 9) | DR 10–70; a DR 10 site is #5 | 4–9 months |
| KSA | Arabic web and online-store design and SEO (تصميم متجر الكتروني 590, شركة تصميم مواقع 480) | DR 26–39 | 6–12 months |
| UAE | Niche long-tail first (home-service companies); head terms later ("seo agency dubai" 5,400, KD 51) | DR 37–51 | Head terms 12+ months; lists and AI answers sooner |

Local map results (the "map pack") need a real address in that city. The site will not claim offices it does not have. All targets are normal organic results.

## Phase 0: Decisions and measurement (week 0–1)
| # | Task | Owner | Done when |
|---|---|---|---|
| 0.1 | Answer the open questions B9–B16 in BLOCKERS.md | Owner | Answered |
| 0.2 | Verify the site in **Bing Webmaster Tools**, submit sitemap.xml (or import from GSC) | Owner | BWT shows the sitemap processed. Bing's index feeds ChatGPT search and Copilot, and IndexNow already pings it. |
| 0.3 | GA4: a channel group for AI referrers (chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai); `generate_lead` reported by country | Owner (Claude can write the steps) | Report saved |
| 0.4 | Semrush Position Tracking: one project per market, about 15 keywords each (from GSC-ANALYSIS §7) | Claude + Owner | Baseline ranks recorded in BASELINE.md |
| 0.5 | AI prompt set: about 20 buyer prompts per market, checked in ChatGPT, Perplexity, Gemini and Google AI Overviews; record mention / citation / not present | Claude drafts, Owner or Claude runs monthly | Baseline in BASELINE.md |

## Phase 1: Fewer, stronger pages; fix the index (weeks 1–4)
Why: Google declines to crawl about 18 URLs, and the near-duplicate pages are losing visibility. Every templated page dilutes the site's quality score.

| # | Task | Owner | Depends on |
|---|---|---|---|
| 1.1 | Consolidate the 9 thin service pages, for example into a single Paid Ads page (Meta + Google + TikTok) and Branding & Design (branding + graphic design). Keep SEO, Web Development, Shopify, AI Automation, YouTube. 301 the merged URLs, update nav, footer, sitemap and llms.txt. Alternative: noindex the off-focus pages. | Claude | B11 |
| 1.2 | City pages: keep the pages that earn clicks (Sahiwal, the big cities). For the faded tier-2 pages (Pakpattan, Okara, Jhang, Sargodha), either add real local proof or merge them into the Punjab/Sahiwal page with 301s. No new city pages. | Claude | B12, B10 |
| 1.3 | Blog: re-point or merge global informational posts that rank 60–100 with 0 clicks. Refresh /blog/tiktok-ads-vs-meta-ads-2026 or fold it into the paid-ads page. | Claude | B14 |
| 1.4 | Arabic pages: `<html lang="ar" dir="rtl">` on /ar routes | Claude | none (ready) |
| 1.5 | Entity markup: add Clutch and the Google Business Profile to Organization `sameAs`; add the founder's LinkedIn to his Person page | Claude | Founder LinkedIn URL (B13) |
| 1.6 | Team pages: static or ISR rendering (now uncached at 1.5–2.4 s) | Claude | none (ready) |
| 1.7 | Shorten 12 blog titles to 60 characters or fewer; lengthen 5 short descriptions | Claude | none (ready) |
| 1.8 | After deploy: request indexing for the priority URLs (a few per day) and resubmit the sitemap in GSC and BWT | Owner | 1.1–1.3 |

Exit criteria: "Discovered – not indexed" is under 5, and every priority money page is indexed.

## Phase 2: One strong money page per winnable cluster (weeks 2–8)
Each page must have:
- a one-line answer at the top (who it's for, price in local currency, timeline);
- what is included and excluded;
- a real 90-day plan;
- a case study or real proof;
- a comparison table;
- market FAQs;
- Service schema with `areaServed` for that market.

| # | Page | Market | Primary keyword cluster | Depends on |
|---|---|---|---|---|
| 2.1 | White-label SEO for agencies (could extend the USA hub or be a new /services page) | US (also UK) | white label seo (services), seo reseller, white label website design, white label shopify development | B9 (offer confirmed, USD pricing, real delivery process) |
| 2.2 | Shopify SEO for UK stores | UK | shopify seo agency, shopify seo services, shopify store design, small business seo uk | B9, GBP pricing (B15) |
| 2.3 | Arabic online-store design (تصميم متجر الكتروني) and website design company (شركة تصميم مواقع), under /ar/ | KSA | تصميم متجر الكتروني, شركة تصميم مواقع, تحسين محركات البحث, خدمات سيو | B3 (native review), SAR pricing (B15) |
| 2.4 | English KSA hub tuned for "digital marketing agency riyadh / saudi arabia" | KSA | digital marketing agency riyadh (390, KD 27) | Abdulla Events case study (B2) |
| 2.5 | UAE: long-tail pages for the home-service niche (web design and SEO for painting, cleaning and maintenance companies in Dubai), built on Royal Painter Dubai | UAE | Long-tail, low volume, high intent | B2 |

New pages are linked from the homepage body, the matching hub, the matching service page and 2–3 posts, not only from the footer.

## Phase 3: Proof and authority (starts week 1, never stops; the critical path)
Without this phase, Phases 1–2 will not reach page 1 in the target markets.

| # | Task | Owner | Notes |
|---|---|---|---|
| 3.1 | **Case studies with numbers** (B2): Royal Painter Dubai, Abdulla Events, Kaashan, plus any UK or US work. Each gets its own page, linked from hubs and services. | Owner facts, Claude writes | The biggest gap for E-E-A-T, conversions and AI citations |
| 3.2 | **Clutch reviews** from 3–5 real clients (the profile exists) | Owner | Clutch pages rank and are cited by AI |
| 3.3 | Directory profiles with identical name, description, services and markets: Semrush Agency Partners (it ranks #2 for "seo agency dubai"), Shopify Partner Directory (UK Shopify), GoodFirms, DesignRush, Sortlist, Crunchbase, Bing Places | Owner (Claude drafts copy) | Free tiers first |
| 3.4 | **Outreach to the list posts that already rank on page 1** for each cluster ("top white label seo providers", "best shopify seo agency", "seo company in dubai top 10"). Pitch with a case study. | Owner | Lists win page-1 slots and feed AI answers |
| 3.5 | Client credit links ("Website by HaadinGlobal"), only with client permission | Owner | Royal Painter Dubai, Abdulla Events, Kaashan, Core Sportswears |
| 3.6 | Expert quotes and guest articles on marketing and Shopify publications (Qwoted, Featured and similar), 2 a month | Owner | Founder byline, which builds Person authority |
| 3.7 | Honest Reddit and Quora participation where buyers ask (r/shopify, r/uaemarketing, r/SEO): disclose the affiliation, no link dropping | Owner | These threads rank on page 1 and are cited by AI |

Targets to measure, not promises: 30+ relevant referring domains and DR 15–20 by month 6.

## Phase 4: AEO / GEO, answer engines and entity (weeks 2–12)
| # | Task | Owner |
|---|---|---|
| 4.1 | Consistent entity facts everywhere: name, founding year, founder, HQ, markets, services, the same one-line description. Site, schema, llms.txt, LinkedIn, Clutch, GBP and directories must match. | Claude + Owner |
| 4.2 | Source or soften unverifiable stats (60+ projects, 20+ clients, 90% retention, 4x ROAS) on the site and in llms.txt. AI engines repeat them verbatim. | Owner decides (B16), Claude edits |
| 4.3 | Answer-first blocks on every market page: cost in local currency, timeline, what's included, who it is not for. Add a comparison table where buyers compare options. | Claude |
| 4.4 | Professional domain email (e.g. hello@haadinglobal.com) on the site, schema and profiles | Owner (B13) |
| 4.5 | Monthly AI prompt-set check (0.5); log changes in BASELINE.md | Claude/Owner |
| 4.6 | Keep llms.txt in sync with the consolidated services, new market pages and case studies | Claude |

## Phase 5: Market content and Arabic expansion (weeks 8–24)
- About 2 articles a month per active market, written only for the market's buyer questions. Examples:
  - KSA: Arabic cost guides for an online store in Saudi Arabia.
  - UK: Shopify SEO checklists for UK stores.
  - US: how a white-label SEO partnership works, with pricing.
- Each article links to its market money page.
- Arabic: add Arabic versions of the KSA money pages first, then Dubai, after a native review (B3).
- Stop publishing global informational posts with no market or buyer fit.

## Phase 6: Measure and iterate (monthly)
- GSC, filtered by country (SA, AE, GB, US):
  - clicks, impressions and average position per market;
  - priority URLs indexed;
  - compared 28 days vs the previous 28 days.
- Semrush Position Tracking: keywords in the top 20 and top 10 per market.
- Referring domains and DR (Ahrefs free check).
- AI prompt set: mentions and citations per market.
- GA4: leads by country and AI-referral sessions.
- Write each month's results into BASELINE.md and the decisions into CHANGELOG.md.
