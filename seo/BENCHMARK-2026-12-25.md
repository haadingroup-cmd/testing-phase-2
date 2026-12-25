# Benchmark: agencies that rank, and what HaadinGlobal needs (2026-12-25)

Sources:
- Semrush SERP (top 10, organic) for each market's main query.
- Ahrefs Domain Rating (free checker).
- Page checks in Chromium: rendered words, images, video, schema.
- Live crawl of haadinglobal.com (79 sitemap URLs).
- Lighthouse, mobile and desktop.
- Layout tests at 320, 375, 412, 1366 and 1920 px.

## 1. Who ranks

| Query (database) | Top 10 (in order) |
|---|---|
| seo agency pakistan (pk) | seoagencypakistan.pk, clutch.co, seo.com.pk, jamalseoagency, seomyagency, imedia, convexinteractive, techbehemoths, encoders.studio, seoboost.pk |
| digital marketing agency dubai (ae) | astudio.agency, instagram, harisand.co, agencies.semrush.com, prism-me, themanifest, brandstory.ae, digitalnexa, digitalagencynetwork, redberries |
| digital marketing agency saudi arabia (sa) | rightclick.sa, digitect, sortlist, chainreaction.sa, teryaq, telenoc, pajill, clutch, element8.sa, bytesfuture |
| white label seo services (us) | whitelabelseofirm.com, reddit, semify, quora, vendasta, clicksgeek, youtube, mpiric, dashclicks, loopexdigital |
| shopify seo agency (uk) | blinkseo, sixsearch, charle, pixus, stackdigital, creativeideaz, ink-digital, found, fjsolutions, imaginaire |

## 2. Domain Rating (Ahrefs)

| Site | DR | Site | DR |
|---|---|---|---|
| **haadinglobal.com** | **0** | whitelabelseofirm.com (#1 US) | 7 |
| seoagencypakistan.pk (#1 PK) | 0.6 | stackdigital (UK top 5) | 11 |
| rightclick.sa (#1 KSA) | 12 | element8.sa | 18 |
| astudio.agency (#1 Dubai) | 29 | brandstory.ae | 30 |
| jamalseoagency | 31 | digitect | 34 |
| convexinteractive | 45 | seo.com.pk | 45 |
| harisand.co | 47 | sixsearch | 47 |
| blinkseo (#1 UK) | 50 | digitalnexa | 52 |
| semify | 69 | pixus | 70 |

**What it means:**
- Several #1 results have a DR below 15.
- Links help, but the leaders win mainly on relevance: a page that matches the query exactly, with enough useful content.
- Our DR of 0 is the biggest single gap. It is closed by mentions and listings (section 5), not by code.

## 3. What the leaders' pages have

| Signal | Leaders | HaadinGlobal before this batch | After batch 13 |
|---|---|---|---|
| Words on the ranking page (rendered) | 800–4,666 (digitalnexa 4,666; astudio 2,981; blinkseo 2,721; element8 2,172; semify 2,115) | Dubai 1,023, KSA 1,080, UK 960, USA 961 (including navigation and footer) | Dubai 1,519, KSA 1,511, UK 1,360, USA 1,303; `/white-label-seo` 1,483 (same measure) |
| Page that matches the query exactly | Yes (for example a white-label SEO page) | No white-label page | `/white-label-seo` |
| Visible FAQs | Yes | Yes | Yes, with honest trade-offs |
| Comparison or process detail | Often | Generic 4 steps | Market-specific 90-day plan and comparison table |
| Images | 23–144 | 2–7 | 2–7 (owner: real photos, section 5) |
| Video | Some | None | None (owner: section 5) |
| Directory and review-site listings on page 1 | Clutch, Sortlist, TheManifest, Semrush Agencies, TechBehemoths, DigitalAgencyNetwork | Clutch and GoodFirms profiles only | Same (owner: section 5) |
| Schema | Service, FAQPage, Breadcrumb | Richer than most (Organization, Service, FAQPage, Breadcrumb, Person) | Same, plus the new page |

## 4. Our rankings today (Semrush)
- Pakistan: "digital marketing agency in rawalpindi", position 83.
- US database: "arabic digital marketing agency", position 44 (the Arabic Saudi page).
- UAE: no data.

These are starting points. Re-check in Position Tracking (campaign `32494085_6044095`) four weeks after this batch is live.

## 5. Owner tasks (cannot be done in code)

In order of likely impact:

1. **Directory listings that rank on page 1.** Create or complete a profile on each. Use the same name, address, phone, services and website everywhere.
   - Clutch: complete the profile and ask clients for reviews, following Clutch's rules.
   - Sortlist (KSA and UAE).
   - Semrush Agencies (agencies.semrush.com).
   - TheManifest.
   - TechBehemoths.
   - DigitalAgencyNetwork.
   - GoodFirms: complete the profile.
2. **Client credit links.** With each client's written consent, add a small "Website by HaadinGlobal" footer link on the sites we built.
   - Candidates: Royal Painter Dubai, Kaashan, Core Sportswears, Royal International School, Markhor College.
   - Celibery and Marshan need written consent under the agreement.
3. **Reviews.** Ask every client, not only happy ones, for a Google review and a Clutch review. Follow Google's April 2026 rules: no gating, no incentives.
4. **Real photos and one short video.** Add photos of the team at work and the office, plus one 60–90 second video explaining the white-label offer or a case study. The leaders show far more images, and video is cited in AI answers.
5. **Case-study numbers.** When a client agrees, publish one before-and-after number (for example enquiries per month) on a case study.
6. **Confirm the white-label process** on `/white-label-seo`: the reply time, what's included, and whether to offer a written NDA. The page claims only what is already on the site.
7. **Search Console:** request indexing for `/white-label-seo` and the four updated hubs after the merge.

## 6. Technical results (this batch)

**Fixed:**
- Sideways scrolling on phones (homepage, case studies, navbar at 320 px).
- Pill gap on the Dubai hub.
- Pricing heading order.
- Footer tap targets.
- The OpenAI pixel's third-party cookie on first load.

**Checked:**
- The crawl found no redirects, no noindex pages, one H1 on every page, no duplicate titles or descriptions, an og:image on every page and no missing alt text.
- Lighthouse scores before this batch (mobile):

| Page | Performance |
|---|---|
| Home | 85 |
| SEO service | 93 |
| Dubai hub | 94 |
| USA hub | 91 |
| Pricing | 88 |

- Desktop performance was 99–100.
- Best Practices was 78–79 because of the pixel cookie; the deferral addresses it.
