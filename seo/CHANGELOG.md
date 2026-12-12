# SEO changelog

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
