# Search and AI policy alignment — 2026-12-25

What Google, AI assistants and social platforms changed in 2026, what that means for haadinglobal.com, what we changed (batch 12) and what the owner still needs to do.

Google facts come from Google's own pages, read on 2026-12-25. Social-platform points come from secondary reporting and are marked as such.

## 1. What changed in 2026

### Google ranking updates

From the Search Status Dashboard:
- Core updates: March, May, November and December 2026.
- Spam updates: March, June, August, September and December 2026.
- The **January 2027 core update** was announced on 16 Dec 2026, with no dates yet.

Core updates reward helpful, original content. There is no "fix" for them beyond quality.

### Google AI Overviews and AI Mode

From "Optimizing your website for generative AI features":
- They use the normal Search index and ranking. A page must be indexed and eligible for a snippet.
- The site must also be included in the **Search generative AI control** in Search Console.
- Google says these are not needed: llms.txt, special markup, "chunking" content, rewriting content for AI, chasing inauthentic mentions.
- Structured data isn't required for AI features.
- Google recommends:
  - non-commodity content;
  - crawlable pages with semantic HTML;
  - good page experience;
  - less duplication;
  - a complete Business Profile.

### Spam policies
- Since 15 May 2026 they also cover attempts to manipulate generative AI answers.
- New in 2026: back button hijacking (13 Apr).
- Still in force: scaled content abuse, doorway pages, fake reviews.

### Self-promotional "best X" lists

This is not a named Google policy. Industry studies report:
- sites publishing these lists lost organic visibility around 20 Jan 2026;
- by December 2026, AI Overviews almost stopped citing lists where a company ranks itself first.

### Structured data
- FAQ rich results stopped on 7 May 2026. FAQ markup is now ignored by Google, not penalised.
- Review snippets: guidance added on fake or undisclosed incentivised reviews (24 Jul 2026).

### "Read more" deep links (20 Apr 2026)
- Make content visible on load, not hidden behind expandable sections or tabs.
- Don't force the scroll position.
- Don't strip the URL hash.

### Favorites (formerly "preferred sources")
- Any domain-level site is eligible.
- Readers who add a site see it more in Top Stories, AI Overviews and AI Mode.
- No-script deeplink: `https://www.google.com/preferences/favorites?q=haadinglobal.com`.

### Search profiles (16 Sep 2026)
- Owners can claim a Google Search profile and link social accounts.
- A "Find us on Google Search" badge can link to `https://profile.google.com/@handle`.

### Measuring AI traffic
- Search Console has a **Generative AI performance report** (all sites since 31 Aug 2026).
- Google adds `googsrc=ai-uk` to organic AI links for UK users.
- Social accounts (TikTok, Instagram, YouTube, X) can be added to Search Console as platform properties.

### AI-written content (guidance updated 1 Oct 2026)
- Fact-check everything an AI drafts, including titles, descriptions, structured data and alt text.
- Explain how content was made where readers would expect it.

### Sitemaps
- `lastmod` must be the date of the last significant change. Google ignores priority and changefreq.
- Google's AI attribution page adds: don't change a page's date unless the content substantially changed.

### Business Profile
- Since April 2026, Google's review rules forbid:
  - review quotas for staff;
  - asking customers to name an employee;
  - kiosks or shared tablets;
  - incentives;
  - asking only happy customers (review gating).
- The description must have no links, prices, offers or calls to action.

### Other AI crawlers
- **OpenAI:**
  - OAI-SearchBot decides whether a site appears in ChatGPT search.
  - GPTBot is training only.
  - OAI-AdsBot checks ad landing pages.
- **Perplexity:** PerplexityBot powers search and is not used for training.

### Social platforms (secondary sources)
- **Originality is the main ranking change of 2026:**
  - Instagram stops recommending accounts that mostly repost;
  - Facebook deprioritises unoriginal Reels and posts (March 2026);
  - YouTube Shorts favours original uploads (October 2026).
- **LinkedIn** moved to one AI ranking model (March 2026). Comments and saves count more than likes.
- **TikTok** lets creators suggest keywords for each video.

## 2. Audit of haadinglobal.com against these rules

| Rule | Status before batch 12 | Action |
|---|---|---|
| Crawlable, indexable, snippet-eligible | OK (robots, canonicals, sitemap) | None |
| AI crawlers allowed | OK (Googlebot, Google-Extended, OAI-SearchBot, GPTBot, PerplexityBot, Claude bots, Bingbot) | Added OAI-AdsBot |
| Content visible on load | **Homepage FAQ answers were not in the HTML until clicked**; other FAQs were collapsed | All FAQ answers now in the HTML and open on load |
| Self-promotional listicle | **"Best Digital Marketing Agencies in Pakistan 2026" listed only us** | Rewritten as an honest buyer's guide (same URL) |
| Fake or self-serving review markup | OK (no AggregateRating or Review schema) | None |
| Back button hijacking | OK (no history manipulation) | None |
| Scaled content or doorways | City pages rewritten with unique content in batch 7 | None; keep each city page unique |
| `lastmod` accurate | OK (only real edit dates) | Rewritten post carries its real update date |
| Superlative claims ("best", "#1") | OK; city FAQs answer "best agency" questions with criteria, not claims | None |
| Review requests | **Templates asked only happy clients ("if you were happy…")** | Neutral wording plus the April 2026 rules |
| Business Profile description | Kit version ended with "book a free consultation" | Call to action removed |
| AI-traffic measurement | GA4 deferred until interaction, so AI visitors who left without scrolling weren't counted | GA4 loads at once for `googsrc` links and AI-assistant referrers |
| Author transparency | Byline "HaadinGlobal Team" not linked | Byline links to /team (or the author's profile) |
| Favorites | Not offered | No-script "Add HaadinGlobal to your favorite sources on Google" link on every post |
| Outdated advice in our own posts | One post advised asking "every happy customer" for reviews | Corrected |

## 3. Changes in batch 12

**Content**
- `/blog/best-digital-marketing-agencies-pakistan-2026` rewritten as "How to Choose the Best Digital Marketing Agency in Pakistan (2026)", with:
  - a disclosure up front;
  - a table of agency types;
  - seven checks, red flags and first-call questions;
  - what the first 30 days look like;
  - a short factual note on where we fit;
  - five FAQs.
- The URL is unchanged.
- The UAE local SEO post now says to ask every customer for a review, not only happy ones.

**FAQs**
- All public FAQ answers are in the HTML and open on load, on:
  - homepage, /faq, services, city pages, Arabic pages, case studies, free SEO audit.
- The homepage FAQ no longer depends on JavaScript to show its answers.

**Analytics**
- `googsrc` was added to the parameters that load GA4 immediately.
- Visits referred by ChatGPT, Perplexity, Gemini, Copilot, Claude, You.com and Meta AI also load GA4 at once.

**Blog template**
- Byline links to the author.
- Google favorites deeplink.

**Other**
- robots.txt: OAI-AdsBot allowed.
- Owner docs:
  - review templates neutral, with the April 2026 rules;
  - Business Profile description without a call to action.

## 4. Owner checklist

1. **Search Console → Settings → Search generative AI:** confirm the site is *included*. If it is excluded, the site can't appear in AI Overviews or AI Mode.
2. **Search Console → Generative AI performance report:** check monthly which pages appear in AI answers.
3. **Claim the Google Search profile** (support.google.com/websearch/answer/16904498) and link Instagram, TikTok, YouTube, LinkedIn and Facebook. Send the `@handle`, and we'll add the "Find us on Google Search" badge to the site.
4. **Search Console:** add the TikTok, Instagram and YouTube accounts as platform properties.
5. **Bing Webmaster Tools:** open the AI Performance report to see Copilot citations.
6. **Business Profile:**
   - use the updated description;
   - ask every client for a review the same way (`seo/GSC-GBP-2026-12-22.md` §5);
   - no review targets for staff;
   - no asking clients to name a staff member.
7. **Social media:**
   - post original content only: no reposting other accounts' videos and no TikTok-watermarked Reels;
   - on Instagram, avoid repeated reposts (reports say 10 or more in 30 days removes an account from recommendations);
   - on TikTok, add the search keywords each video should rank for;
   - on LinkedIn, write posts that invite comments and saves.
8. **Authors:** tell us which team member writes or reviews each kind of post. Named bylines that link to team profiles show readers and Google who is behind the advice.
9. **January 2027 core update:** no special action. Keep content accurate, and change a post's "updated" date only when the content really changes.

## 5. Sources

- Google: https://developers.google.com/search/updates
- Google: https://developers.google.com/search/docs/appearance/ai-features
- Google: https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- Google: https://developers.google.com/search/docs/essentials/spam-policies
- Google: https://developers.google.com/search/docs/appearance/snippet
- Google: https://developers.google.com/search/docs/appearance/favorites
- Google: https://developers.google.com/search/docs/appearance/search-profiles
- Google: https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic
- Google: https://developers.google.com/search/docs/monitor-debug/analyze-social-video-content
- Google: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- Google: https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality
- Google: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google: https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history
- OpenAI: https://developers.openai.com/api/docs/bots
- Perplexity: https://docs.perplexity.ai/guides/bots
- Self-promotional listicles study: https://searchengineland.com/google-ai-overviews-cite-self-serving-listicles-recommend-competitors-480573
- Social media, secondary: https://www.socialpilot.co/blog/social-media-algorithm
- Social media, secondary: https://fluxary.app/blog/instagram-original-content-ranking-2026
