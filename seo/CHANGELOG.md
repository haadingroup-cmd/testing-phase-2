# SEO changelog

## 2027-01-02 — January check-in
**Fixed (live bug since 1 January)**
- The footer year came from the visitor's clock, but static pages were built in 2026. React found "2026" in the HTML and "2027" in the browser, threw hydration errors #418/#423/#425 and rebuilt every page that uses the site footer. The light theme was lost (pages turned dark) and live homepage Lighthouse performance fell from 87 (29 Dec) to 57–65. The year no longer breaks hydration, and the fallback theme is now light.

**Blog, 6 posts updated with new facts** (`updated` set to 2 Jan 2027, sources linked in each post): AI search, SEO and AEO trends, Meta Ads ROAS, YouTube automation, TikTok vs Meta Ads, Shopify vs WordPress.
**Blog, 12 evergreen posts**: the year was removed from titles, descriptions or text. Their dates did not change, because the advice did not. URLs are unchanged everywhere.
**Also:** 9 cover images redrawn to match the new titles; the year removed from the free checklist (PDF and homepage).
**Layout:** blog cover images keep their 1200×630 shape, so the title on them is no longer cut off on phones.
**Price guides (second PR, same day):** the owner confirmed that the published rates stay the same for 2027. The three price guides (Pakistan, UAE, website cost) now say 2027 and show our own starting prices, read from `src/data/services.ts` so they always match `/pricing`. Market ranges are labelled as our estimates, and the store range now starts at PKR 25,000, because the old PKR 80,000 contradicted our own Shopify price. Two covers redrawn.

**Semrush Position Tracking** (campaign 32494085_6044095), position now and at the start of the period: haadinglobal 1 (1), digital marketing agency in sahiwal 17 (20), seo services in sahiwal 17 (32), digital marketing agency in multan 27 (22). Not in the top 100: digital marketing agency in pakistan, seo services in lahore, seo services in islamabad, digital marketing agency qatar, meta ads agency pakistan, how long does seo take.
**IndexNow note:** Bing still answers 403 to direct submissions with the new key; submitting through yandex.com/indexnow works, and Bing Webmaster Tools listed all 83 URLs on 29 Dec.
**Rollback:** revert the merge commit.

## 2026-12-29 — Batch 15 (from the 29 Dec Search Console and Bing data)
**What the data says** (Google, 28 days to 27 Dec compared with 28 days to 20 Dec from the previous export):
- Clicks 40 (was 31), impressions 1,257 (was 1,117), about 45 impressions a day. 29 of the 40 clicks go to the homepage.
- 56 pages indexed, 28 not. "Discovered – currently not indexed" went from 15 to 17. On 22 Dec that list held 10 of the 12 service pages, never crawled. They have links from every page, so the site is not blocking them.
- Multan is the closest to page one: 144 impressions, average position 13.6, no clicks.
- Bing, 90 days: 64 impressions, 1 click. Single pages were submitted there as sitemaps, and `sitemap.xml` was not in the list.

**Added**
- `/agency/software-house-sahiwal` for "software house in sahiwal" (320 searches a month, difficulty 13): our own city, with the school and ISP systems as real examples.

**Changed**
- Multan page: title and H1 match the main search, new 90-day plan, two new FAQs.
- City pages link to all twelve services and to every other Pakistan city page (they linked to six of each).

**Owner action:** request indexing for the new pages and the uncrawled service pages; submit `sitemap.xml` in Bing.
**Rollback:** revert the merge commit.

## 2026-12-29 — New IndexNow key
**Why:** a direct check on 2026-12-29 showed Bing rejecting our submissions with HTTP 403 `UserForbiddedToAccessSite`, although the key file loads correctly. Submissions after production builds may have been failing too, because the script only logs the result.
**Changed:** new key in `scripts/indexnow.mjs` and its key file in `public/`.
**Check after deploy:** submit one URL by hand. If Bing still answers 403, add the site in Bing Webmaster Tools (import from Search Console).
**Rollback:** revert the merge commit.

## 2026-12-29 — Batch 14 (three pages for low-difficulty searches)
**Why:** the 2026-12-29 check found almost no rankings outside the brand name. These searches have real demand and little competition (Semrush):

| Search | Searches a month | Difficulty | Page |
|---|---|---|---|
| seo services in islamabad | 1,300 | 19 | `/agency/seo-services-islamabad` |
| seo services in karachi | 590 | 11 | `/agency/seo-services-karachi` |
| digital marketing agency riyadh | 390 | 11 | `/agency/digital-marketing-agency-riyadh` |
| digital marketing agency in pakistan | 320 | 8 | Homepage title |

**Added**
- The three pages. Each has its own local section, FAQs, 90-day plan or comparison, and a table of local search demand with source and date. The Riyadh table compares Arabic and English demand.
- New optional fields on city pages: `focus`, `demand` and `related`.

**Changed**
- The Islamabad and Karachi hubs now target "digital marketing agency in …" and link to the SEO pages, so two pages don't compete for one search.
- Homepage title: "Digital Marketing Agency in Pakistan & Gulf | HaadinGlobal".
- Links to the new pages from the hubs, `/services/seo`, two blog posts, the footer, the sitemap and llms.txt.

**Watch:** Search Console position for the Islamabad and Karachi hubs over four weeks. If the hubs lose more than the new pages gain, revert the hub titles.

**Owner action:** request indexing for the three new pages.
**Rollback:** revert the merge commit.

## 2026-12-25 — Batch 13 (deep audit, benchmark against ranking agencies)
Evidence and owner tasks: `seo/BENCHMARK-2026-12-25.md`.

**Added**
- `/white-label-seo`: a page for US and UK agencies.
  - Why: "white label seo services" (US, about 3,600 searches a month, KD 19) is led by a DR 7 site, so a young domain can compete for it.
  - Content: an answer first, what is and isn't included, the process, questions to ask any provider, the named SEO team and FAQs.
  - Schema: Service, FAQPage and BreadcrumbList.
  - Pricing: per client site after a free audit, from the published $500/month.
  - Links to it: the footer, the USA hub, /services/seo, the sitemap and llms.txt.
- Dubai, Saudi Arabia, UK and USA hubs:
  - market content in 4 paragraphs (how buyers there search and buy, time zones, what we do);
  - who we're a good fit for;
  - a first-90-days plan, which replaces the generic 4-step process;
  - a neutral comparison table of the buyer's options.
  - Main content grows from about 650–770 words to about 1,050–1,260.
- The "Why choose an offshore agency…" answers now state the trade-offs. These are no in-person meetings, the time difference, and no published UK or US case study yet. They no longer promise the "same quality".

**Fixed**
- Phones:
  - the homepage scrolled sideways (About section animation);
  - case-study pages and the navbar were wider than a 320px screen. "SEO Analyzer" is hidden below 360px; it is still in the menu.
  - Dubai hub: the "Serving the UAE" pill touched the Arabic link.
- Service page H1s now carry the market keywords (for example "SEO Services in Pakistan, UAE & Saudi Arabia").
- Best Practices: the OpenAI pixel's SDK set a third-party cookie on every page load. It now loads with the other trackers (first interaction or 3.5 s). It still loads at once for campaign links and AI-assistant visits.
- Accessibility:
  - /pricing heading order: "Monthly Plans" h2 added;
  - footer legal links have larger tap targets.
- Metadata:
  - the "best digital marketing agency" post title is 56 characters (was 63);
  - the TikTok vs Meta description is 136 characters;
  - team descriptions now add the bio after the tagline (were 109–112 characters).
- Internal links:
  - the leads playbook links to the AI-automation post;
  - the digital-marketing-cost post links to the website-cost post.

**Rollback:** revert the merge commit.

## 2026-12-25 — Celibery facts corrected
- The Celibery case study and portfolio card said the store runs on Shopify and has a 30-day return policy.
- The live store is custom-built and its policy page says 7-day returns, so both now match the client's site.
- Added the two-year warranty, which the store states.

## 2026-12-25 — Batch 12 (2026 search and AI policy alignment)
Full notes: `seo/POLICY-ALIGNMENT-2026-12-25.md`.

**Changed**
- All public FAQ answers are in the HTML and open on load. The homepage FAQ answers were not in the HTML until clicked.
- `/blog/best-digital-marketing-agencies-pakistan-2026` rewritten from a self-promotional list (it listed only us) into an honest buyer's guide with FAQs. Same URL.
- GA4 loads at once for `googsrc` links (Google AI features) and for visits from AI assistants (ChatGPT, Perplexity, Gemini, Copilot, Claude, You.com, Meta AI).
- Blog posts:
  - the byline links to the author or /team;
  - a Google "favorites" deeplink was added.
- robots.txt allows OAI-AdsBot.
- Review-request templates no longer ask only happy clients. The April 2026 review rules were added.
- The Business Profile description in the kit has no call to action.
- One blog line that advised asking "every happy customer" for reviews was corrected.
- Code comments about FAQ schema updated (no Google rich results since May 2026).

**Verified:**
- typecheck, 48 SEO tests, build;
- local check: every FAQ answer is in the HTML, open on load, and can still be collapsed;
- no horizontal overflow on mobile;
- Lighthouse: accessibility and SEO 100; homepage performance 81–84 (unchanged).

**Rollback:** revert the merge commit.

## 2026-12-25 — Batch 11 (trust label, rank tracking, outreach kit)
**Changed**
- Homepage hero stats ("4x ROAS", "60+ projects", "20+ clients") are labelled "agency-reported", as on /about.
- New `seo/OUTREACH-KIT-2026-12-25.md`:
  - Business Profile description (739 characters), categories, services with prices and 2027 special hours;
  - footer-credit and review requests for clients;
  - directory profile facts and where to add them.
- Off-site setup (not in the repo):
  - Semrush project "HaadinGlobal" with a Position Tracking campaign (Google, Pakistan, weekly email);
  - 10 keywords tracked (the plan's limit): brand, Sahiwal, Multan, Lahore, Islamabad, Pakistan, Meta Ads, the SEO timeline guide and Qatar.

**Verified:** typecheck, 48 SEO tests, build.

**Rollback:** revert the merge commit; delete the Semrush project in Semrush.

## 2026-12-24 — Batch 10 (re-audit: speed, contrast, schema, freshness)
**Evidence:** `seo/AUDIT-2026-12-24.md`.
- Live crawl of 79 URLs: all 200, no duplicates; 3 descriptions over 160 characters; /contact, /blog and /team without page schema.
- Live Lighthouse mobile:
  - home performance 60, TBT 1,790 ms (gtag.js about 400 ms);
  - light-mode links 3.5:1 contrast;
  - "Learn more" link text on city pages.
- Ahrefs DR 0; Semrush PK finds 1 keyword; no client site links back.

**Changed**
- gtag.js deferred to the first interaction or 3.5 s after load; it loads at once on campaign visits.
  - The GA4 queue is set up at hydration, so events are kept.
  - The OpenAI pixel is unchanged.
- Light-mode body links #b91c1c and green badge #166534.
- City-page "Learn more" and homepage "Read more" links carry the target in screen-reader text.
- Service hero "Pricing Starts From" is no longer an h3.
- Homepage and /blog list posts by last update, with "Updated" dates.
- Schema: ContactPage, Blog and CollectionPage (team), each with BreadcrumbList.
- Meta descriptions for the SEO timeline and Pakistan cost guides; Marshan Store description trimmed.
- Contact hero response time aligned with the 24-hour promise.

**Verified:**
- typecheck, 48 SEO tests, build.
- Local Playwright: no gtag.js before interaction, gtag.js after scroll and at once with utm parameters, dataLayer queued; new schema present.
- Lighthouse mobile (local): home 81 (TBT 350 ms), service 89, city 90, blog 88; accessibility and SEO 100 on all four.

**Rollback:** revert the merge commit.

## 2026-12-22 — Batch 9 (Search Console + Business Profile fixes)
**Evidence:** `seo/GSC-GBP-2026-12-22.md`.
- Search Console, 3 months to 2026-12-20:
  - weekly average position about 50 → about 22, impressions about 120 → about 300;
  - 15 URLs "Discovered – currently not indexed", including 11 service pages never crawled;
  - 9 URLs "Crawled – currently not indexed", including the Lahore, Faisalabad and Pakpattan pages last crawled in August.
- Business Profile: pin at plus code M439+5P4, about 1.4 km from the schema geo.

**Changed**
- City pages: every service card links to its service page (94 cards on 16 city pages; white-label and lead-generation cards stay plain).
- NAP: address order and wording match the Business Profile.
  - `SITE.geo` holds the profile pin and plus code.
  - Schema geo uses it.
  - Sahiwal FAQ gives the full address and hours.
- New `OfficeMap` component (address, plus code, hours, directions, profile and review links, lazy Google Maps embed) on /contact and the Sahiwal page. CSP gains `frame-src` for google.com and maps.google.com.
- Blog "how-long-does-seo-take-to-show-results":
  - rewritten (about 1,000 words) with an answer-first summary;
  - two timeline tables;
  - the site's own Search Console trend as a first-hand example;
  - five FAQs.
- Blog template: optional per-post `faqs` rendered under the article with FAQPage schema; table and ordered-list styles.
- Default meta description and careers intro rewritten.
- Sitemap lastmod 2026-12-22 for all city pages, /contact and /careers.

**Verified:**
- typecheck, 48 SEO tests, build;
- local: service links present, FAQPage and geo in the HTML, map iframe loads with no CSP errors, no horizontal overflow at 390 px;
- Lighthouse mobile: /contact 86, Sahiwal 92, TBT 90 ms.

**Rollback:** revert the merge commit.

## 2026-12-13 — Batch 8 (full audit: speed, duplicates, internal links, entity)
**Evidence:** `seo/AUDIT-2026-12-13.md`. Lighthouse mobile (live) Performance 65–74, TBT 850–1,250 ms; real throttled LCP 1.2–1.8 s; 12 page types showed two closing CTAs; stats repeated 3–4 times on the homepage; team profiles and some services had 2 inbound links; /about, /services and /team were thin; Ahrefs DR 0.
**Changed**
- Speed: Meta Pixel and Clarity load on first interaction or 3.5 s after load; homepage lost the price calculator, duplicate CTA, stats section and an unused scroll hook; blog hero image is priority with sizes. Home Lighthouse 75 → 84, TBT 640 → 450 ms (local build).
- Removed `CTASection` site-wide (the footer already carries the same closing CTA); homepage gets a Client Work section (case studies + projects) after services.
- Internal links: specialists block on every service page (linked team profiles), matching-service CTA on every blog post, footer adds Content Writing and Graphic Design.
- Content: /about rewritten (facts list, honest story, principles, AboutPage schema); /services hub gets an answer-first intro, goal → service guide and market links; /team gets "how the team runs your account".
- Schema: Organization founder (Person @id), numberOfEmployees, knowsLanguage, factual description; Person @id + worksFor #org; Service provider #org.
- Accessibility: light-theme contrast fixes; aria-label mismatches fixed.
- Copy aligned with /terms: no "no contracts", 24-hour reply, no "real-time dashboards".
**Verified:** typecheck, 48 SEO tests, build, Lighthouse before/after, crawl of all sitemap URLs, mobile screenshots.
**Rollback:** revert the merge commit.

## 2026-12-13 — Batch 7 (case studies, unique city pages, client FAQ)
**Evidence:** GSC export to 2026-12-13: Qatar hub 260 impressions at position 69.6 with 0 clicks; Multan 147 at 16.8; Islamabad 92 at 49; "latest aeo trends 2025" 61 impressions at 48.7. Semrush (PK, QA): "seo services in lahore" 3,600/mo, "seo services in islamabad" 1,300, "digital marketing agency in karachi" 1,300, "seo company in qatar" 1,900 (KD 7), "social media agency qatar" 1,000 (KD 16).
**Changed**
- New `/case-studies/marshan-store` and `/case-studies/celibery`: client, market, start year, services, challenge, scope, the 5-step working process, live channel links, FAQ; Article + FAQPage + BreadcrumbList schema. No prices, contract terms or metrics (agreement §8 confidentiality); results described as shown live with permission. Linked from the portfolio, the Saudi hub FAQ, the social-media service page, city pages for SA/AE/QA, /faq and llms.txt.
- City pages: the 11 Pakistan cities and Qatar rewritten in `src/data/landings-pk.ts`, each with its own local-market section, industries, areas, pain points, services and FAQs targeting the Semrush keywords. Only Sahiwal claims an office. Template adds the local section, City areaServed schema, "Month-to-month plans" / "Reply within 24 hours" (matching /terms), and a proof strip.
- New `/faq` client FAQ hub (27 questions in 5 groups: results and timelines, improving performance, offers and creative, working together, pricing and contracts) with FAQPage schema; price answer follows the visitor's currency and is left out of schema. Removed the old `/faq` → `/#faq` redirect. Footer "Case Studies" link renamed "Portfolio"; "Client FAQ" added.
- Homepage FAQ aligned with /terms (30 days' notice, no fixed web-dev timeline, no "dashboard" claim).
- GoodFirms profile added to Organization sameAs and llms.txt; llms.txt lists case studies and the current FAQ.
- Blog "seo-trends-2025": retitled "Latest SEO & AEO Trends for 2026", answer-first "AEO trends at a glance" section, corrected the Search Console AI-reporting sentence; updated date.
- Sitemap: /faq added; lastmod set for pages actually edited in batches 4–7.
**Verified:** typecheck, 48 SEO tests, build; local server: new pages 200, schema parses, no horizontal overflow at 390 px; desktop and mobile screenshots.
**Rollback:** revert the merge commit.

## 2026-12-12 — Batch 6 (footer, mobile conversion)
**Changed**
- Footer rebuilt: closing CTA (strategy call + WhatsApp), international positioning, icon social links (Clutch included), "Work with us" terms already stated elsewhere on the site, and locations grouped as International (Saudi Arabia, Dubai, Qatar, UK, US, plus the two Arabic hubs) and Pakistan (11 cities). City links kept: they are the only site-wide internal links to those pages. Removed "Built with ❤️ in Pakistan" and the flag chips.
- Mobile: sticky bar now Call / WhatsApp / Free Quote with safe-area padding (email instead of quote on /consultation); mobile menu opens with Call and WhatsApp, then all services, then pages. GA4 `contact_click` now records phone and email.
- Homepage hero: market line (Pakistan · Saudi Arabia · UAE · UK · USA); "24hr Support" (contradicted "not a 24-hour call centre") → "Reply Within 24 Hours"; proof chips hidden on small screens so the CTAs sit higher.
**Verified:** typecheck, 48 SEO tests, build, mobile (iPhone 13) and desktop screenshots.
**Rollback:** revert the merge commit.

## 2026-12-12 — Batch 5 (named clients, team, local currency)
**Changed**
- Portfolio: Marshan Store and Celibery (KSA, full brand management, ongoing) added at the top; every project shows its start year (2026, owner-confirmed). Clients also named on the social-media service page and the EN/AR Saudi hubs; llms.txt lists them.
- Team: 4 new members with profile pages (in the sitemap): Kashif Latif, Salman Ahmad, Kobsha Ashraf, Muhammad Umer Ayyan. Logo placeholder until photos arrive. Founder profile links to his LinkedIn.
- Prices: shown in the visitor's currency from the `hg-country` cookie: PKR (Pakistan), SAR, AED, QAR (pegged, exact), GBP, EUR, INR (fixed approximate rates in `src/utils/pricing.ts`, labelled approximate), USD elsewhere. Price cards, calculator, budget options, quick answers and FAQs follow it.
**Verified:** typecheck, 48 SEO tests, build; Playwright check of /pricing and /services/seo for SA, AE, GB, IN, US, PK; new team pages return 200.
**Rollback:** revert the merge commit.

## 2026-12-11 — Batch 4 (thin pages, snippets, funnel, AI visibility)
**Evidence:** `seo/GSC-ANALYSIS-2026-12-11.md`: 18 URLs Discovered – not indexed (10 services, 5 team profiles), 9 thin service pages sharing 43–52% of text, KSA+UAE+UK+US 4 clicks from 798 impressions.
**Changed**
- 9 service pages (meta-ads, google-ads, social-media, tiktok-ads, youtube-channel-management, branding, ai-automation, content-writing, graphic-design): new unique 300–460-word bodies, extra service-specific FAQs, new titles and descriptions. Social media now states full management including comment and WhatsApp replies (owner-confirmed).
- New titles/descriptions: homepage, /services, /pricing, /portfolio, /about, /team, /contact, /blog, /consultation, 12 city/market pages, 10 long blog titles (`seoTitle`, H1 unchanged; brand suffix dropped when it would pass 60 characters).
- Saudi hubs (EN + AR): online store design and full social/WhatsApp management added; Arabic title/H1/description rewritten; Arabic reviewed by Claude (no native reviewer, B3).
- AI visibility: `llms.txt` gains a one-line summary, best fit, client projects, profiles; stats labelled agency-reported. Organization schema `sameAs` gains Clutch and the Google Business Profile.
- Funnel: consultation and city lead forms accept WhatsApp OR email (one required) and record the visitor country; country goes to the CRM note, Formspree and GA4 `generate_lead` (`lead_country`).
- /team and /team/[slug]: cached ISR (revalidate 600 s, cookieless Supabase client) instead of force-dynamic; dashboard edits revalidate them immediately.

**Deferred:** root `<html lang>` stays `en`; Arabic content is already in `<div lang="ar" dir="rtl">`. A per-route lang needs a root-layout split.
**Not done on purpose:** project dates were not invented; real months are needed (B18).
**Verified:** typecheck, 48 SEO tests, production build, rendered titles/descriptions/FAQ schema/llms.txt on a local server.
**Owner action:** after deploy, request indexing for the 10 service URLs and /team.
**Rollback:** revert the merge commit.

## 2026-10-11 — Batch 3 (money pages, niches, Arabic)
**Evidence:** GSC shows 10 of 12 service pages "Discovered – currently not indexed". They come from one template, have ~600 words each and near-identical FAQs (GSC-ANALYSIS §4).
**Changed**
- /services/seo, /services/web-development, /services/shopify: new in-depth overview (who it's for by market, 90-day plan, deliverables, exclusions, real portfolio projects linked), service-specific FAQs, new titles and descriptions. Web development was at position 4.6 with 0 clicks; its snippet now states the offer instead of a price.
- Market hubs repositioned on the chosen niches (titles and URLs unchanged): Dubai → home-service companies (Royal Painter Dubai proof); Saudi Arabia → service and rental businesses, Arabic and English (Abdulla Events, in progress); UK → small Shopify stores; USA → white-label SEO and web development for agencies, plus small stores.
- Arabic hubs: /ar/agency/digital-marketing-agency-saudi-arabia and /ar/agency/digital-marketing-agency-dubai, with reciprocal hreflang (en, ar, x-default), sitemap alternates and an Arabic/English switch link. Written by Claude; a native review is recommended (B3).
- Sitemap: real lastmod for the pages edited today (not build time).

**Owner action:** request indexing (see BLOCKERS B8).
**Rollback:** revert the merge commit.

## 2026-10-11 — Batch 2 (GSC + Ahrefs findings, business facts)
**Evidence:** `seo/GSC-ANALYSIS-2026-10-10.md`, Ahrefs Site Audit 2026-10-11.
**Changed**
- Share metadata: new `pageMeta()` helper. 11 static pages no longer inherit the homepage og:url, title and description. City pages get og:type; team pages get og:url, longer descriptions and titles that fit. Short and long descriptions rewritten to 139–156 characters.
- Internal links: related posts ranked by shared tags (posts at the end of the list were linked only from /blog); a "Guides on …" block on every service page links 1–3 matching posts.
- London → UK and New York → USA hubs (301). Google had crawled them but declined to index them, and they had 0 impressions.
- Service FAQ timing is now service-specific and honest (the old "1–3 months" contradicted "3–6 months"). Removed the fake "Limited slots available this month".
- Owner decisions: removed the 14-day money-back guarantee (B1); LinkedIn now points to the company page (B7); professional address on the Contact page, footer and schema, with directions shown separately (B7).
- robots.txt: removed the `Host:` line, which Google ignores and which caused the Search Console warning.

**Rollback:** revert the merge commit.

## 2026-10-10 — Audit batch 1 (defects, claims, measurement)
**Changed**
- `/agency/*`: fixed UK/USA H1 ("…UK Businessesthe UK") and "your the UK business"; Saudi Arabia and Qatar URLs now have a country H1; removed the unsourced 5-star decoration; hid the empty "Nearby Cities" block; market schema is now `Service` provided by `#org` (no implied extra offices).
- Homepage hero: "ROI Guaranteed" → "ROI-Focused Reporting". Pricing, trust badges and service cards: "Cancel anytime" → "30 days' notice to cancel" (matches Terms §6).
- `/services/*` (12): the Quick answer no longer repeats the hero; it states price, included items and billing terms.
- Blog: AI-search and SEO-trends posts corrected against Google/OpenAI documentation, with sources and `Updated Oct 10, 2026`; the "HaadinGlobal Team" author is now an Organization in schema; added `dateModified` and sitemap lastmod from `updated`.
- Forms: labels associated with controls; autocomplete hints. Popup no longer covers content on first view (desktop/tablet only, after 50% scroll).
- GA4: WhatsApp clicks now send `contact_click` instead of `generate_lead`.
- Arabic service blurbs: removed the unsupported "6x+ ROI" and "millions of views".

**Expected effect:** cleaner country-page relevance, no contradiction between promises and Terms, more accurate lead counts. Ranking effect unknown until GSC data is compared (28 days vs 28 days).

**Watch out:** GA4 `generate_lead` counts will drop because WhatsApp clicks no longer count. This is a correction, not a loss of leads. Compare WhatsApp interest using `contact_click`.

**Rollback:** revert the merge commit of this PR on `main`.
