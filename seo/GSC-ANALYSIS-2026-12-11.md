# Search, index and authority analysis — 2026-12-11

Sources:
- GSC Performance export: Web, last 3 months (Sep 10 – Dec 9, 2026), with Chart, Countries, Devices and Pages tabs.
- GSC Page indexing screens, last updated Dec 7, 2026.
- A live crawl of all 72 sitemap URLs as Googlebot on 2026-12-11.
- Semrush keyword and SERP data for the AE, SA, UK and US databases (2026-12-11).
- Ahrefs public Domain Rating (2026-12-11).

Raw exports are not committed (see BASELINE.md).

The previous export covered Jul 30 – Oct 8, so the two windows overlap by four weeks. Treat page-level comparisons as directional.

## 1. Headline numbers
- **78 clicks, 2,469 impressions, CTR 3.2%.** In the previous export, a shorter and earlier window, the figures were 47 clicks and 1,457 impressions.
- **Visibility is growing, clicks are not:**

| Window | Clicks | Impressions | Avg position (impression-weighted) |
|---|---|---|---|
| Sep 10 – Oct 7 | 24 | 527 | 40.6 |
| Oct 15 – Nov 11 | 22 | 843 | 45.5 |
| **Nov 12 – Dec 9** | **24** | **951** | **26.5** |

  Impressions per day rose from 17.5 (Sep) to 22.1 (Oct), 32.2 (Nov) and 50.1 (Dec 1–9). The extra impressions come mostly from markets and pages that do not click, as section 2 shows.
- **Devices:**
  - Mobile: 34 clicks, 734 impressions, position 21.5, CTR 4.6%.
  - Desktop: 44 clicks, 1,725 impressions, position 44.1, CTR 2.6%.
  - Desktop impressions are mostly far-away blog and country-hub rankings.

## 2. Target markets (KSA, UAE, UK, US)
| Country | Clicks | Impressions | CTR | Position |
|---|---|---|---|---|
| Pakistan | 68 | 933 | 7.3% | 18.6 |
| United States | 1 | 519 | 0.2% | 35.1 |
| Qatar | 0 | 233 | 0% | 69.9 |
| United Kingdom | 1 | 112 | 0.9% | 57.2 |
| Saudi Arabia | 2 | 95 | 2.1% | 63.2 |
| UAE | 0 | 72 | 0% | 57.4 |

- **KSA + UAE + UK + US together: 4 clicks (5%) from 798 impressions (32%).** Average positions of 35–63 mean page 4–7. Pakistan produces 87% of all clicks.
- Market hubs:

| Page | Clicks | Impressions | Position |
|---|---|---|---|
| /agency/…-qatar | 1 | 259 | 69.8 |
| /agency/…-saudi-arabia | 1 | 154 | 49.2 |
| /agency/…-uk | 0 | 120 | 40.4 |
| /agency/…-usa | 0 | 111 | 16.9 |
| /ar/agency/…-saudi-arabia | 0 | 47 | 82.4 |
| /agency/…-dubai | 0 | **12** | 64.3 |
| /ar/agency/…-dubai | 0 | 6 | 64.8 |

  **The Dubai hub had 12 impressions in three months.** The UAE is a priority market and the site is effectively invisible there.

## 3. Where the clicks come from
- **Homepage: 58 of 81 page-level clicks (72%)**, CTR 18.9%, position 12.4. These are still mostly brand or navigational searches, as in October.
- **Sahiwal (HQ) grew sharply:** from 10 to 268 impressions, now at position 8.0 with 6 clicks. It is the second-best page.
- **Smaller Punjab city pages lost most of their impressions:**

| Page | Before (Jul 30 – Oct 8) | Now (Sep 10 – Dec 9) |
|---|---|---|
| Pakpattan | 120 | 13 |
| Okara | 66 | 32 |
| Jhang | 42 | 10 |
| Sargodha | 47 | 6 |

  GSC lists Pakpattan and Faisalabad as "Crawled – currently not indexed". These pages share 50–59% of their text with sibling city pages (section 5). *Judgement:* Google is folding local relevance into the HQ page, which has the Google Business Profile, and filtering the near-duplicate city pages. Confirm with URL Inspection (BLOCKERS B10).
- **Blog: 20 posts, 697 impressions, 4 clicks.** Most impressions are global informational queries at position 30–95 from the US and India. Examples: seo-trends-2025 (233 impressions, position 33) and how-long-does-seo-take (106 impressions, position 80).
- **Service pages:**
  - **Only 2 of 12 service URLs got any impressions:** web-development (74 impressions, position 8.9, 2 clicks) and youtube-channel-management (4 impressions).
  - Web development changed from 0 clicks at position 4.6 to 2 clicks at position 8.9 after the October snippet fix.

## 4. Indexing (GSC, Dec 7)
- **Discovered – currently not indexed: 18 URLs, last crawled "N/A".**
  - The visible examples are /services/seo, /services/shopify, /services/meta-ads, /services/google-ads, /services/ai-automation, /services/branding, /services/content-writing, /services/graphic-design, /careers and /free-seo-audit.
  - The other 8 rows were not shared (B10).
  - "Validation passed" does not mean these 18 were indexed: they still show no crawl.
- **/services/seo and /services/shopify were rewritten in depth on 2026-10-11 and have still not been crawled two months later.** So the depth of their content is not what stops Google. Google never fetched the new version. It discovered the URLs and chose not to spend crawl on them. That decision is driven by the site as a whole: its authority and the share of thin, templated URLs.
- **Crawled – currently not indexed: 8 URLs.**
  - Expected and harmless: favicon.ico, sitemap.xml and a font file.
  - The old London and New York URLs are now 301s and will drop out.
  - Needs action: /blog/tiktok-ads-vs-meta-ads-2026, /agency/…-pakpattan and /agency/…-faisalabad.

## 5. Live crawl (all 72 sitemap URLs, 2026-12-11)
- **Technical basics pass:**
  - All 72 URLs return 200.
  - All are self-canonical and `index, follow`, with one H1 each.
  - robots.txt and sitemap.xml are correct.
  - 64 URLs are served from the Vercel cache in 0.2–0.8 s.
- **Uncached and slow:** /team and the 6 team profiles (1.5–2.4 s, MISS), and /free-seo-audit (1.6 s, MISS).
- **Thin, templated service pages.** Body copy in words:

| Pages | Body copy | Text shared with a sibling page |
|---|---|---|
| The 3 rewritten pages (seo, web-development, shopify) | 407–540 words | 25–30% |
| The other 9 | **133–207 words** | **43–52%** |

  The highest pairwise overlaps are meta-ads/tiktok-ads at 32% and google-ads/tiktok-ads at 31%.
- **City pages:** 34–59% of each page's text also appears on a sibling page. The worst are Rawalpindi (59%), Sargodha (58%) and Pakpattan (55%).
- **Arabic pages are served with `<html lang="en">`.** The Arabic is inside a `<div lang="ar" dir="rtl">`. Google mostly detects language from the text itself, so this is a correctness and accessibility fix, not a ranking unlock.
- **Entity markup gaps:**
  - The Organization `sameAs` list does not include Clutch, even though Clutch is in siteConfig and the footer.
  - The Google Business Profile link is only on ProfessionalService.
  - The founder's Person page has no LinkedIn `sameAs`.
- **Minor:**
  - 12 blog titles are 61–69 characters long.
  - 5 descriptions are under 120 characters (1 blog post and 4 team profiles).
  - The apex domain still takes 2 hops (http://haadinglobal.com → https://haadinglobal.com → https://www.); this is harmless.
- **Core Web Vitals:** still unknown. The free PageSpeed API quota returned 429 again.

## 6. Authority (the main constraint)
- **haadinglobal.com: Ahrefs Domain Rating 0.**
- Domains on page 1 today for one representative query per market:

| Market / query (Semrush DB) | Page-1 domains and DR | Note |
|---|---|---|
| UAE: "seo agency dubai" (ae) | unitedseo.ae 44, digitalnexa.com 51, pentamedia.ae 37, chainreaction.ae 42 | agencies.semrush.com, a Brandstory "top 10" list and a Reddit thread also rank on page 1 |
| KSA: "شركة تصميم مواقع" (sa) | etharweb.com 37, almasader.sa 29, mnjz.sa 26, ejjadh.sa 39 | Arabic pages from local .sa agencies |
| UK: "shopify seo agency" (uk) | blinkseo.co.uk 50, sixsearch.co.uk 46, **stackdigital.co.uk 10**, pixus.uk 70, creativeideaz.co.uk 61 | A DR 10 site ranks #5 |
| US: "white label seo services" (us) | **whitelabelseofirm.com 5 (#1)**, semify.com 69, dashclicks.com 68, loopexdigital.com 74 | Reddit, Quora and list posts also rank; Loopex is a Lahore-based agency |

- **Implications:**
  - UAE head terms need authority the site does not have yet.
  - KSA Arabic, UK Shopify SEO and US white-label have page-1 results from weak or mid-strength domains. These are the winnable clusters.
  - In all four markets, **list posts, directories and Reddit threads take page-1 slots.** Getting listed on them is both an SEO tactic and the main GEO tactic, because AI answers cite these pages.

## 7. Keyword demand (Semrush, monthly volume / KD 0–100)
KD is Semrush's difficulty index. Treat it as directional.

**UAE (ae)**
- digital marketing agency dubai: 3,600 / 40
- seo agency dubai: 5,400 / 51
- seo company dubai: 5,400 / 50
- seo services dubai: 720 / 50
- seo services uae: 1,000 / 47
- web design company dubai: 1,900 / 53
- website development dubai: 1,600 / 43
- shopify developer dubai: 30 / 9
- Arabic Dubai terms have almost no tracked volume: تصميم مواقع دبي 10.

**KSA (sa)**
- شركة تسويق الكتروني: 590 / 42
- تصميم متجر الكتروني: 590 / 20
- شركة تصميم مواقع: 480 / 10
- digital marketing agency riyadh: 390 / 27
- تحسين محركات البحث: 260 / 8
- digital marketing agency saudi arabia: 170 / 21
- خدمات سيو: 70 / –
- web design company riyadh: 30
- seo agency saudi arabia: 20

**UK (uk)**
- digital marketing agency uk: 3,600 / 51
- **shopify seo agency: 2,400 / 9**
- shopify seo services: 1,900 / 30
- shopify agency uk: 1,000 / 50
- shopify expert uk: 480 / 28
- seo for shopify: 390 / 44
- small business seo uk: 390 / 14
- affordable seo uk: 390 / 39
- shopify developer uk: 320 / 33
- outsource seo: 320 / 15
- shopify store design: 140 / 7

**US (us)**
- affordable seo services: 8,100 / 42
- **white label seo: 6,600 / 23**
- **white label seo services: 3,600 / 19**
- shopify seo services: 3,600 / 30
- **seo reseller: 1,900 / 10**
- outsource seo: 1,900 / 29
- white label digital marketing agency: 1,600 / 23
- seo outsourcing: 1,600 / 26
- white label web development: 1,000 / 22
- outsource web development: 1,000 / 20
- white label website design: 480 / 10
- white label shopify development: 140 / 10

## 8. Conclusions
1. **The site is technically clean. Authority and proof are what hold it back.** With DR 0, Google crawls only what it considers most valuable. The site has 72 URLs, about 40 of them templated (16 city pages, 9 thin service pages, 6 team profiles), and Google has declined to crawl the rest. Adding more templated pages would make this worse.
2. **Clicks still come from Pakistan and branded searches.** The international hubs collect impressions only on page 4–7.
3. **Page 1 is realistic first in clusters where weak domains already rank:** US white-label SEO and web development, UK Shopify SEO, and KSA Arabic web and store design. UAE head terms ("seo agency dubai", DR 37–51 competitors) are a longer-term authority goal. Until then, the UAE route is niche long-tail pages, list and directory placements, and AI answers.
4. **AEO and GEO depend on the same missing inputs:**
   - third-party corroboration: directories, list posts, reviews, case studies with numbers;
   - consistent entity data;
   - answer-first pages per market.

   The on-site AI plumbing is already done: robots rules for AI bots, llms.txt, schema and IndexNow.

Plan: see ROADMAP-2026-12.md.
