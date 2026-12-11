# SEO backlog

IDs H01–H18 follow the 2026-10-10 audit; N01+ come from GSC-ANALYSIS-2026-12-11 and ROADMAP-2026-12. Statuses updated 2026-12-11.

| ID | URL / template | Evidence (reproduced 2026-10-10) | Action | Priority | Status |
|---|---|---|---|---|---|
| H02 | `/agency/[slug]` UK, USA | H1 read "…for UK Businessesthe UK"; copy said "your the UK business" | Headline rendering fixed for any city not in the headline; adjective form drops "the" | P1 | deployed |
| H03 | `/agency/digital-marketing-agency-saudi-arabia`, `…-qatar` | H1 "in Riyadh" / "in Doha" on country URLs | Country H1 (Saudi Arabia, Qatar); Riyadh/Jeddah/Doha kept in body copy | P1 | deployed |
| — | `/agency/[slug]` | 5 decorative stars with no rating source; empty "Nearby Cities" heading on Dubai/Saudi/Qatar | Stars removed; nearby block only when it has links | P1 | deployed |
| H14 | `/agency/[slug]` schema | Extra unlinked ProfessionalService entity per market | `Service` with `provider` → `#org` and `areaServed` | P2 | deployed |
| H04 | Homepage hero | "ROI Guaranteed" vs Terms ("cannot be guaranteed") | Changed to "ROI-Focused Reporting" | P1 | deployed |
| H05 | Pricing, trust badges, service cards | "Cancel anytime" vs Terms "30 days written notice" | Visible copy aligned to Terms. **14-day money-back: owner decision (B1)** | P1 | partly deployed / blocked |
| H07 | `/services/[slug]` (all 12) | Quick answer repeated hero text ("means haadinGlobal provides…") | Quick answer now gives price, included items and billing terms | P1 | deployed |
| H08 | 2 blog posts (AI search, SEO trends) | Training vs search bots conflated; "schema dramatically increases…"; unsourced "60% zero-click" | Rewritten against Google/OpenAI docs, sources linked, `dateModified` set | P1 | deployed |
| H13 | `/blog/[slug]` schema | "HaadinGlobal Team" marked up as Person | Team → Organization `#org`; named authors link to team profile | P2 | deployed |
| H18 | Consultation, contact, landing, lead magnet, popup forms | Controls had no associated label | `htmlFor`/`id` pairs or `aria-label`; autocomplete hints | P2 | deployed |
| H12 | Entry popup | Modal covered content 3.5 s after first load | Desktop/tablet only, after 50% scroll; phones keep sticky bar | P2 | deployed |
| M01 | GA4 | WhatsApp clicks fired `generate_lead` (the key event) | WhatsApp clicks → `contact_click`; `generate_lead` only after a successful form submit | P1 | deployed |
| — | Arabic service blurbs | Meta "6x+ ROI", TikTok "millions of views" (unsupported) | Neutral Arabic descriptions | P1 | deployed |
| H01 | Arabic | Toggle on the same URL, partial translation, no hreflang | Stable `/ar/...` pages after a fluent reviewer is available (B3) | P1 | partly deployed (2 /ar hubs with hreflang, 2026-10-11); more Arabic pages wait on B3 |
| H06 | Portfolio | Cards only, no case-study URLs | 3 case studies (Royal Painter Dubai, Kaashan, + 1) need permission and facts (B2) | P1 | blocked |
| H09 | GSC / GA4 | No baseline | Exports (B5) | P1 | GSC received (2026-10-10, 2026-12-11); GA4 leads by country still missing |
| H10 | UK / USA / Dubai hubs | Broad, price-led | Choose one niche per market (B4) | P2 | deployed (batch 3); next step is ROADMAP Phase 2 |
| H11 | Consultation | Requires name + WhatsApp + email; PKR budget only | One preferred contact channel + country/currency | P2 | pending |
| H15 | Contact page | Street address only in schema | Owner decides the public address (B7) | P2 | deployed (batch 2) |
| H16 | Footer LinkedIn | `/in/haadinglobal` personal path | Real company page URL (B7) | P2 | deployed (batch 2) |
| H17 | Service / blog bodies | Few contextual links | Add links to cases and market hubs once case studies exist | P2 | pending |
| K01 | Blog batch 1 | — | Seeds: how-to-rank-in-ai-search-2026, digital-marketing-cost-dubai-uae, digital-marketing-cost-pakistan, shopify-vs-wordpress-pakistan-ecommerce, local-seo-guide-small-business-pakistan | P2 | superseded by ROADMAP Phase 5 (market-specific content) |

## From the 2026-12-11 analysis (see ROADMAP-2026-12.md)

| ID | URL / template | Evidence (2026-12-11) | Action | Priority | Status |
|---|---|---|---|---|---|
| N01 | 9 thin `/services/*` pages | 133–207 words of body copy; 43–52% of text shared with a sibling; 8 never crawled | Consolidate (Paid Ads, Branding & Design) with 301s, or noindex | P1 | blocked (B11) |
| N02 | Priority URLs | /services/seo and /services/shopify still "Last crawled: N/A" two months after the rewrite | Request indexing after Phase 1; resubmit sitemap in GSC and Bing | P1 | owner (B8) |
| N03 | /agency tier-2 Punjab pages | Pakpattan 120→13, Okara 66→32, Jhang 42→10, Sargodha 47→6 impressions; 50–59% shared text | Add unique proof, or merge into Sahiwal/Punjab | P2 | blocked (B10, B12) |
| N04 | `/ar/*` | Served with `<html lang="en">` | `lang="ar" dir="rtl"` on Arabic routes | P2 | ready |
| N05 | Root schema | Clutch not in Organization `sameAs`; GBP only on ProfessionalService; founder Person has no LinkedIn | Add them | P2 | partly ready (founder URL: B13) |
| N06 | /team, /team/* | Uncached, 1.5–2.4 s response | Static or ISR rendering | P3 | ready |
| N07 | 12 blog posts, 5 descriptions | Titles 61–69 characters; descriptions 109–119 characters | Shorten and lengthen | P3 | ready |
| N08 | New money page: US white-label SEO and web dev | white label seo services 3,600/mo KD 19; seo reseller 1,900 KD 10; DR 5 site at #1 | ROADMAP 2.1 | P1 | blocked (B9) |
| N09 | New money page: UK Shopify SEO | shopify seo agency 2,400 KD 9; DR 10 site at #5 | ROADMAP 2.2 | P1 | blocked (B9, B15) |
| N10 | New Arabic money pages: KSA store and website design, SEO | تصميم متجر الكتروني 590 KD 20; شركة تصميم مواقع 480 KD 10; page 1 DR 26–39 | ROADMAP 2.3 | P1 | blocked (B9, B3) |
| N11 | UAE | Dubai hub: 12 impressions in 3 months; head terms KD 40–53 against DR 37–51 | Niche long-tail pages plus list and directory placements | P2 | blocked (B2, B9) |
| N12 | Off-site | DR 0 | Clutch reviews, directories (Semrush Agency Partners, Shopify Partners, GoodFirms, DesignRush, Sortlist, Crunchbase, Bing Places), list-post outreach, client credit links | P1 | owner (B17) |
| N13 | Measurement | No AI-referral channel, no rank tracking, no AI prompt baseline | Bing Webmaster Tools, GA4 AI channel group, Semrush Position Tracking, monthly prompt set | P1 | owner + Claude |
| N14 | Site copy, llms.txt | 60+ projects / 20+ clients / 90% retention / 4x ROAS have no visible source | Source or soften | P2 | blocked (B16) |
| N15 | Contact data | Gmail in schema, llms.txt and footer | Domain email | P2 | blocked (B13) |
| N16 | /blog | 20 posts gave 4 clicks; global informational posts rank 30–95 | Merge or redirect off-market posts; market-specific content plan | P2 | blocked (B14) |
| N17 | Market pages | USD shown to UAE, KSA and UK visitors | Local currency (AED, SAR, GBP) starting prices | P2 | blocked (B15) |
