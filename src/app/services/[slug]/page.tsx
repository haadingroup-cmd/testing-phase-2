import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle, ArrowRight, MessageCircle } from "lucide-react";
import { SERVICES, serviceFaqs, serviceQuickAnswer, priceTerms } from "@/data/services";
import LandingLeadForm from "@/components/landing/LandingLeadForm";
import ServicePriceTag from "@/components/services/ServicePriceTag";
import ServiceDetailHero from "@/components/services/ServiceDetailHero";
import WhatsAppCTA from "@/components/common/WhatsAppCTA";
import RegionalText from "@/components/common/RegionalText";
import { BLOG_POSTS } from "@/data/blog";
import { TEAM } from "@/data/team";
import Image from "next/image";

// Keyword-optimized SEO titles & meta descriptions per service (Phase 2).
const SEO_TITLES: Record<string, string> = {
  "meta-ads": "Meta Ads Agency in Pakistan & the Gulf",
  "google-ads": "Google Ads Management in Pakistan & Gulf",
  "seo": "SEO Services in Pakistan, UAE & Saudi Arabia",
  "social-media": "Social Media Management & Comment Replies",
  "youtube-channel-management": "YouTube Channel Management for Businesses",
  "web-development": "Website Development Company in Pakistan",
  "shopify": "Shopify Store Development: Pakistan, UK & USA",
  "branding": "Branding & Logo Design Agency",
  "ai-automation": "AI Automation: Chatbots, WhatsApp & CRM",
  "content-writing": "SEO Content Writing Services",
  "tiktok-ads": "TikTok Ads Agency in Pakistan & the Gulf",
  "graphic-design": "Graphic Design for Social Media & Ads",
};
const SEO_DESCS: Record<string, string> = {
  "meta-ads": "Facebook and Instagram ads run end to end: pixel and tracking, creatives, testing and weekly reports on leads and sales. Pakistan, UAE and KSA. Free review.",
  "google-ads": "Search, Shopping and Performance Max campaigns with conversion tracking set up first, so you see cost per lead, not just clicks. Free account review.",
  "seo": "SEO for businesses in Pakistan, the UAE and Saudi Arabia: technical fixes, a keyword-to-page plan, local SEO and monthly reports on real enquiries.",
  "social-media": "We run your social media end to end: content, posting, ads and replies to comments, DMs and WhatsApp, in English, Urdu or Arabic. Free profile review.",
  "youtube-channel-management": "YouTube channel management for businesses: content strategy, scripting, editing, thumbnails and YouTube SEO that grow your audience. Free consultation.",
  "web-development": "Fast, mobile-first business websites, landing pages and custom web apps built to bring enquiries. Fixed scope, free revisions until delivery.",
  "shopify": "Shopify stores designed and built to sell: theme setup, collections, product pages, COD and payments, plus Shopify SEO for new and existing stores.",
  "branding": "Logo, colours, fonts and a brand guide your team can actually use, plus social media templates. One-time project with free revisions until delivery.",
  "ai-automation": "WhatsApp bots, website chat assistants, CRM and lead follow-up automations that reply to customers fast and cut manual work. Tested on your real chats.",
  "content-writing": "SEO blog posts, service pages and website copy researched around what your buyers search, written to rank, be quoted by AI answers and convert.",
  "tiktok-ads": "TikTok ads built for the feed: native video creatives, pixel and events setup, and weekly testing aimed at sales and leads, not views. Free consultation.",
  "graphic-design": "Social posts, ad creatives, carousels and print designed on-brand every month, so your feed and ads look consistent. Ready-to-post files in every size.",
};

// Unique long-form body per service — real ranking content (Google rewards
// substantial, unique on-page copy) that also helps the buyer understand the
// offer. Rendered as an "Overview" section below the hero.
const SERVICE_BODY: Record<string, string> = {
  "meta-ads": `<p>Facebook and Instagram are where your buyers scroll every day, but boosted posts rarely turn that attention into sales. Our Meta Ads management sets up tracking first, then runs and tests campaigns aimed at the number you actually care about: cost per lead, cost per WhatsApp conversation or cost per purchase.</p><h3>Who we run Meta Ads for</h3><ul><li><strong>Online stores</strong> in Pakistan and the Gulf selling clothing, accessories and other products, often with cash on delivery. This pairs with our <a href="/services/shopify">Shopify service</a> when the store itself needs work.</li><li><strong>Service businesses</strong> that want WhatsApp enquiries and calls: clinics, academies, property dealers, home-service companies in Dubai and event or rental businesses in Saudi Arabia.</li><li><strong>Brands that want one team for everything</strong>: we run complete accounts for current clients, from ads and content to replying to comments and WhatsApp messages. See <a href="/services/social-media">social media management</a>.</li></ul><h3>How a campaign is built</h3><p><strong>Week 1: tracking and offer.</strong> We install or check the Meta Pixel and Conversions API events (lead, add to cart, purchase or WhatsApp conversation), make sure the landing page or WhatsApp flow works on mobile, and agree one clear offer per campaign. Without this, Meta optimises for cheap clicks instead of customers.</p><p><strong>Weeks 2–4: testing.</strong> Separate campaigns for new audiences and for retargeting people who visited your site, watched your videos or messaged you. Each test runs several hooks and formats (static, carousel, short video), so the data picks the winner, not guesswork.</p><p><strong>Month 2 onward: scaling.</strong> Budget moves to the ads and audiences with the lowest cost per result, losing ads are switched off, and new creatives are added before the old ones fatigue. For stores we set up Advantage+ catalog ads (dynamic product ads) that show each visitor the products they viewed.</p><h3>What you get</h3><ul><li>A weekly update and a monthly report: spend, results, cost per result and what we changed.</li><li>Ad copy in English, Urdu or Arabic depending on your market, plus creative briefs or finished designs.</li><li>Full ownership: the ad account, page and pixel stay in your business name.</li></ul><h3>Budget and honest expectations</h3><p>Your ad budget is paid directly to Meta and is separate from our management fee. The first 2–4 weeks are a learning period, and results depend on your offer, price, creative and market, so nobody can honestly promise a fixed ROAS. What we do promise is a clear plan, tracking you can verify and decisions explained in plain language. If people already search for what you sell, combine Meta with <a href="/services/google-ads">Google Ads</a> to catch buyers who are looking right now.</p><p>Not included unless agreed: ad spend, product photography or video shoots, and a new website (see <a href="/services/web-development">web development</a>). <a href="/consultation">Book a free consultation</a> and we will review your current ads or plan your first campaign.</p>`,
  "google-ads": `<p>When someone searches "AC repair Dubai" or "Shopify developer UK", they are ready to act. Google Ads puts you in front of that search at the moment it happens. Run badly, it burns budget on irrelevant clicks; run properly, it is one of the most dependable sources of enquiries a business can have.</p><h3>Who Google Ads works best for</h3><ul><li><strong>Service businesses with clear search demand</strong>: home services, clinics, education, legal and B2B services in Pakistan, the UAE and Saudi Arabia.</li><li><strong>Online stores</strong> with a product feed, through Shopping and Performance Max campaigns connected to Google Merchant Center.</li><li><strong>New websites waiting for SEO</strong>: ads bring enquiries now while <a href="/services/seo">organic rankings</a> build. For <a href="/portfolio">Royal Painter Dubai</a> we built the site, did on-page SEO and set up Google Ads together.</li></ul><h3>How we set up and manage an account</h3><p><strong>Before any spend:</strong> conversion tracking in Google Ads and GA4 for forms, calls and WhatsApp clicks; keyword research by city or country; and a negative keyword list so you don't pay for searches like "free", "jobs" or "course".</p><p><strong>Campaign structure:</strong> tightly themed Search ad groups with responsive search ads, sitelinks and call assets; Shopping or Performance Max for stores; and remarketing only when there is enough traffic to make it worthwhile. Location and ad schedule settings match where and when you can actually serve customers.</p><p><strong>Weekly optimisation:</strong> we read the search terms report, add negatives, pause keywords and ads that spend without converting, and move to Smart Bidding once there is enough conversion data for it to work.</p><h3>What you get</h3><ul><li>Monthly reporting on cost per lead or sale, conversions and the search terms that produced them.</li><li>A written change log, so you can see every decision we make.</li><li>Ownership: the Google Ads account and billing stay in your name.</li></ul><h3>Budget and expectations</h3><p>Ad spend is paid directly to Google and is separate from our fee. In competitive Gulf and UK markets clicks cost more, so we start narrow, on the searches most likely to convert, and widen only when the numbers justify it. The first weeks are for collecting data, and we will tell you honestly if a budget is too small to test properly. Not sure whether search or social fits better? Read <a href="/blog/meta-ads-vs-google-ads-2026">Meta Ads vs Google Ads</a> or <a href="/consultation">book a free consultation</a>.</p>`,
  "seo": `<p>SEO is how customers find you when they search for exactly what you sell. Our SEO service makes your website easy for Google to crawl, understand and trust, then builds the pages and authority that turn searches into enquiries. We report on enquiries and sales, not on vanity keywords.</p><h3>Who we do SEO for</h3><ul><li><strong>Local businesses in Pakistan</strong>: shops, clinics, schools, academies and service companies in Punjab and the major cities that want to appear for "near me" and city searches. Example: Google Business Profile optimisation for <a href="/portfolio">Markhor College in Sahiwal</a>. See local plans for <a href="/agency/seo-services-islamabad">SEO services in Islamabad</a> and <a href="/agency/seo-services-karachi">SEO services in Karachi</a>.</li><li><strong>Home-service companies in the UAE</strong>: painting, maintenance and cleaning businesses in Dubai that need to show up when someone searches for a service in their area. Example: <a href="/portfolio">Royal Painter Dubai</a>, where we built the site, did on-page SEO and set up Google Ads.</li><li><strong>Service and rental businesses in Saudi Arabia</strong>: Arabic and English search, starting with pages built around real services and cities. Example: the <a href="/portfolio">Abdulla Events</a> event-rental website and SEO (in progress).</li><li><strong>Online stores in the UK and USA</strong>: Shopify and custom stores that need collection, product and technical SEO. See our <a href="/services/shopify">Shopify service</a>.</li><li><strong>Agencies in the UK and USA</strong>: white-label technical SEO and on-page work delivered under your brand. See <a href="/white-label-seo">white-label SEO for agencies</a>.</li></ul><h3>What happens in the first 90 days</h3><p><strong>Month 1: audit and foundations.</strong> We connect Google Search Console and GA4, crawl the whole site, and check indexing, page speed, canonicals, redirects and structured data. You get a written fix list ranked by business impact, and we implement the critical fixes (where we have access) or hand them to your developer. We also build a keyword-to-page map so each important search has exactly one page that answers it.</p><p><strong>Months 2–3: pages and local presence.</strong> We rewrite or expand your most important service and category pages around what buyers actually search for, improve titles and descriptions where Search Console shows impressions without clicks, add internal links, and optimise your Google Business Profile if you have a real customer-facing location.</p><p><strong>Ongoing: content and authority.</strong> Useful guides that answer your customers' questions, plus genuine mentions: business directories that fit your industry, partners, suppliers and local organisations. No paid link packages, private blog networks or keyword stuffing; these can get a site penalised.</p><h3>What you get every month</h3><ul><li>A report from Search Console and GA4: clicks, impressions and positions by page and country, and enquiries from organic search.</li><li>A list of what we changed, where, and why.</li><li>The next month's priorities, agreed with you.</li></ul><h3>What SEO can and can't do</h3><p>Technical fixes go live quickly, but rankings take time. Local and low-competition searches often move within a few months; competitive national or international terms take longer. Nobody can honestly guarantee a #1 position, and we won't. We agree a baseline at the start and show you progress against it. SEO pairs well with <a href="/services/google-ads">Google Ads</a>: ads bring enquiries now while organic rankings build.</p><p>Not included unless agreed in your scope: a full website rebuild (see <a href="/services/web-development">web development</a>), paid tools or subscriptions in your name, and ad spend.</p><p>Want to see where your site stands first? Run our <a href="/free-seo-audit">free SEO analyzer</a>, or <a href="/consultation">book a free consultation</a> for a review of your site and market.</p>`,
  "social-media": `<p>Most businesses don't need more posts; they need someone to run their whole social presence properly. Our social media management covers content, posting, ads support and community management, including replies to comments, DMs and WhatsApp messages, so no enquiry sits unanswered.</p><h3>What full management includes</h3><ul><li><strong>Strategy and calendar</strong>: a monthly content plan built around your offers, seasons and what your audience engages with.</li><li><strong>Content</strong>: on-brand posts, carousels, stories and short videos (Reels and TikToks), with captions in English, Urdu or Arabic.</li><li><strong>Community management</strong>: replies to comments and direct messages and, if you want, handling enquiries on WhatsApp Business using answers and prices you approve.</li><li><strong>Paid support</strong>: boosting the right posts or running full <a href="/services/meta-ads">Meta Ads</a> and <a href="/services/tiktok-ads">TikTok Ads</a> campaigns.</li><li><strong>Reporting</strong>: reach, engagement and follower growth and, more importantly, enquiries and orders that came from social.</li></ul><h3>Who this is for</h3><p>Brands that want one accountable team instead of a designer, a media buyer and a customer-service person working separately. This is how we work with our current long-term clients, including two Saudi online stores, <a href="/case-studies/marshan-store">Marshan Store</a> (home and kitchen appliances) and <a href="/case-studies/celibery">Celibery</a> (tech accessories): both platforms built from zero, with content, ads, WhatsApp chats and order follow-up handled by one team. Read the case studies for how these accounts are run. It suits online stores, personal brands, clinics, restaurants and service businesses in Pakistan and the Gulf.</p><h3>How we work</h3><p><strong>Week 1:</strong> access to your accounts, a review of what has worked so far, your brand tone, and an approved reply guide covering prices, delivery, common questions and when a chat must be handed to you. <strong>Every month:</strong> you approve the content calendar in advance; we publish, reply during agreed hours and flag anything sensitive to you straight away. <strong>Month end:</strong> a report on what worked, what didn't and the plan for next month.</p><h3>What it doesn't include</h3><p>Ad budgets (paid directly to the platform), professional photo or video shoots and influencer fees, unless agreed in your scope. Reply hours are agreed upfront; we are not a 24-hour call centre. Need visuals only? See <a href="/services/graphic-design">graphic design</a>. Want a channel that grows on YouTube? See <a href="/services/youtube-channel-management">YouTube channel management</a>.</p><p><a href="/consultation">Book a free consultation</a> and we will review your current profiles and tell you what to change first.</p>`,
  "youtube-channel-management": `<p>YouTube is where buyers go to see how something works before they trust it. A steady channel answers the questions your sales team answers every day, and good videos keep bringing viewers for years. Our YouTube channel management runs the channel for you, from ideas to upload, so it grows instead of stalling after a few videos.</p><h3>Who this is for</h3><ul><li><strong>Businesses and brands</strong> that want videos explaining their products, services, process and prices.</li><li><strong>Professionals and personal brands</strong> such as doctors, consultants, teachers and public figures who want a consistent channel without editing it themselves.</li><li><strong>Brands whose social media we already manage</strong> and that want their best content to live longer on YouTube, including Shorts.</li></ul><h3>What we handle</h3><ul><li><strong>Topic research</strong>: videos planned around what your audience searches on YouTube and Google, plus the questions customers ask you.</li><li><strong>Scripts and outlines</strong> that get to the point in the first 30 seconds.</li><li><strong>Editing</strong>: cuts, captions, b-roll and music, plus Shorts cut from long videos.</li><li><strong>Thumbnails and titles</strong> designed to earn clicks honestly.</li><li><strong>YouTube SEO</strong>: descriptions, chapters, tags, playlists and end screens that lead viewers to your next video or your website.</li><li><strong>Publishing and community</strong>: scheduled uploads and replies to comments.</li></ul><h3>The first 90 days</h3><p><strong>Month 1:</strong> a channel audit, channel branding (banner, profile and playlists), a content plan for the quarter and the first uploads. <strong>Months 2–3:</strong> a regular schedule, usually one long video a week plus Shorts, with each month's plan adjusted using watch time and click-through data from YouTube Studio.</p><h3>Honest expectations</h3><p>Channels grow through consistency and relevance; there are no safe shortcuts, and we never buy views or subscribers. Filming is done by you or your team with our shot lists and guidance, unless a shoot is agreed separately. Every month we report on views, watch time, subscribers and, where tracked, enquiries that came from YouTube.</p><p>Curious about faceless channels? Read <a href="/blog/youtube-automation-2025">how YouTube automation really works</a>. Ready to start? <a href="/consultation">Book a free consultation</a>.</p>`,
  "web-development": `<p>Your website should do one job well: turn visitors into enquiries or sales. We build fast, mobile-first business websites, landing pages and custom web apps, and set them up for search and tracking from day one, so you can see which pages bring leads.</p><h3>What we build</h3><ul><li><strong>Business websites and landing pages</strong> for service companies: a clear offer, call and WhatsApp buttons, enquiry forms that reach you, and pages structured around the services and areas you cover. Example: <a href="/portfolio">Royal Painter Dubai</a>, a lead-focused site for a Dubai painting company, built to capture local searches.</li><li><strong>Catalogue and product websites</strong>: browsable collections, downloadable catalogues and quick enquiry ordering. Example: the <a href="/portfolio">Core Sportswears</a> digital catalogue for a Sialkot manufacturer, with WhatsApp ordering.</li><li><strong>Custom web applications</strong>: dashboards and management systems built around how your business works. Examples: a <a href="/portfolio">school management system</a> for Royal International School System (admissions, classes and students) and a <a href="/portfolio">management portal for an Internet Service Provider</a> (customers, packages and billing). More on our <a href="/agency/software-house-sahiwal">software house in Sahiwal</a> page.</li><li><strong>Online stores</strong>: see our <a href="/services/shopify">Shopify development service</a>.</li></ul><h3>How a project runs</h3><ol><li><strong>Discovery:</strong> your services, customers, markets and competitors. We agree the pages, features and integrations in writing.</li><li><strong>Structure and design:</strong> sitemap, page layouts and a design matched to your brand. You approve before we build.</li><li><strong>Build:</strong> modern, fast code (Next.js for most business sites), responsive on every screen size, with clean URLs, titles, descriptions and structured data.</li><li><strong>Content and tracking:</strong> we load your content, connect Google Analytics 4 so form submissions are counted as leads, and set up Search Console and a sitemap.</li><li><strong>Testing and launch:</strong> forms, speed, mobile layouts and redirects from any old URLs are checked before launch, so you don't lose existing Google rankings.</li><li><strong>Handover:</strong> you own the site and its content. We show you how to request changes or update it yourself.</li></ol><h3>Timeline, revisions and maintenance</h3><p>Every project has a fixed scope and a timeline we confirm in your proposal; it depends on the number of pages, features and integrations. Revisions are free until delivery. Changes and maintenance after delivery are quoted separately, based on the work needed.</p><h3>What you need to provide</h3><p>Your logo (or we can design one with our <a href="/services/branding">branding service</a>), service details, photos of your real work if you have them, and access to your domain. Domain and hosting fees, paid themes, plugins and third-party subscriptions are paid separately in your name, so you always control them.</p><h3>Websites for clients outside Pakistan</h3><p>We build for businesses in the UAE, Saudi Arabia, the UK and the USA, and work in your time zone for calls and approvals. English and Arabic sites are both possible. For agencies, we also build websites white-label under your brand.</p><p>Not sure what your current site is missing? Read <a href="/blog/why-your-website-isnt-getting-leads">why websites don't generate leads</a>, or <a href="/consultation">book a free consultation</a> and we'll review it with you.</p>`,
  "shopify": `<p>A Shopify store has to do more than list products: it has to make browsing easy, build trust quickly and get people through checkout. We design, build and improve Shopify stores so they look professional, load fast on mobile and are set up for Google from the start.</p><h3>Who this is for</h3><ul><li><strong>New brands launching a first store</strong>: clothing, accessories and other consumer products. Example: <a href="/portfolio">Kaashan</a>, a clothing brand from Sahiwal, where we designed and set up a clean, mobile-first storefront with conversion-focused product pages.</li><li><strong>Existing stores with traffic but few sales</strong>: we review product pages, navigation, speed and checkout, then fix what stops people buying. See our <a href="/blog/shopify-cro-tactics">Shopify conversion guide</a>.</li><li><strong>Small online stores in the UK and USA</strong>: store builds and Shopify SEO (collections, product pages, structured data and speed) delivered remotely in your time zone.</li></ul><h3>What's included in a store build</h3><ul><li>Theme setup and customisation to match your brand, on mobile and desktop.</li><li>Collection and product structure that customers (and Google) can navigate: clear categories, filters and product variants.</li><li>Product page layout: images, sizes and variants, delivery and returns information, and trust details buyers look for.</li><li>Payments and checkout configured for your market. Pakistani stores usually rely on cash on delivery and local payment options, while UK, US and Gulf stores can use Shopify's own payments where available.</li><li>Shipping zones, taxes and order notification settings.</li><li>SEO foundations: product and collection titles, descriptions, clean URLs, image alt text and redirects for any old product URLs.</li><li>Google Analytics 4 and Search Console connected, so you can see where sales come from.</li></ul><h3>Shopify SEO for existing stores</h3><p>Most Shopify stores lose search traffic in the same places: thin collection pages, duplicate product descriptions copied from suppliers, missing alt text and slow, app-heavy themes. We fix these in order of impact and write collection and product copy around what buyers actually search for. Read <a href="/blog/shopify-seo-rank-store-google-2026">how to rank a Shopify store on Google</a> for the full approach.</p><h3>Costs to know about</h3><p>Our fee covers the design and build work. Shopify's plan, a paid theme (if you choose one), paid apps, and your domain are billed by Shopify or the provider directly to you, so the store stays fully in your name. Revisions are free until delivery; later changes are quoted separately.</p><p>Deciding between Shopify and a custom site? Read <a href="/blog/shopify-vs-wordpress-pakistan-ecommerce">Shopify vs WordPress</a>, see our <a href="/services/web-development">web development service</a>, or <a href="/consultation">book a free consultation</a>.</p>`,
  "branding": `<p>Customers judge your brand before they read a word. A clear, consistent identity makes a new business look established and makes every ad, post and website you pay for work harder. Our branding service builds that identity, plus the practical files your team needs to use it correctly.</p><h3>Who this is for</h3><ul><li><strong>New businesses</strong> launching a shop, online store, clinic, academy or service company.</li><li><strong>Growing businesses</strong> whose logo, colours and fonts look different on the website, social media and print.</li><li><strong>Brands entering a new market</strong>, for example a Pakistani brand selling in the Gulf that needs an identity that works in both English and Arabic.</li></ul><h3>The process</h3><p><strong>1. Discovery:</strong> a short questionnaire and call about your customers, competitors, price level and the impression you want to give. <strong>2. Concepts:</strong> logo directions with colour and typeface choices, shown on realistic mock-ups such as a shop sign, social post and packaging. <strong>3. Refinement:</strong> revisions on the chosen direction until it is right. <strong>4. Delivery:</strong> final files and a brand guide.</p><h3>What you receive</h3><ul><li>Your logo in every version you need (primary, secondary, icon, light and dark) as SVG, PNG and PDF files.</li><li>A colour palette with codes for screen and print, and font choices with clear usage rules.</li><li>A brand guide covering logo use, spacing, colours and tone of voice.</li><li>A social media kit: profile pictures, cover images and post templates.</li><li>Stationery such as business cards and letterheads, when included in your scope.</li></ul><p>Example: for <a href="/portfolio">Royal Painter Dubai</a> we designed the brand logo alongside a lead-focused website.</p><h3>Good to know</h3><p>Branding is a one-time project fee with free revisions until delivery; changes after delivery are quoted separately. You own the final files. Trademark registration is not included, and we recommend checking that your name is available in your country before you commit to it. After branding, most clients move on to <a href="/services/web-development">a website</a> or <a href="/services/graphic-design">monthly design support</a>. <a href="/consultation">Book a free consultation</a> to talk about your brand.</p>`,
  "ai-automation": `<p>Many businesses lose leads simply because nobody replies fast enough, and lose hours copying information between WhatsApp, spreadsheets and email. Our AI automation service builds practical systems that answer common questions, capture and follow up leads, and move data where it needs to go, tested on your real conversations before they go live.</p><h3>What we build</h3><ul><li><strong>WhatsApp and website chat assistants</strong> that answer common questions about prices, delivery, timings and services from information you approve, collect the customer's details and hand over to a person when needed.</li><li><strong>Lead capture and follow-up</strong>: leads from forms, ads and WhatsApp saved to a sheet or CRM automatically, with instant replies and reminder messages.</li><li><strong>Integrations</strong> between your website, Google Sheets, email, CRM and ad platforms.</li><li><strong>Reporting automations</strong> that compile daily or weekly numbers without manual copying.</li><li><strong>Custom web apps</strong> when off-the-shelf tools don't fit, such as the school management system for <a href="/portfolio">Royal International School, Multan</a> and an <a href="/portfolio">ISP management portal</a>.</li></ul><h3>How a project runs</h3><p><strong>1. Map the process:</strong> how the task happens today, who does it, how often and where it breaks. <strong>2. Design:</strong> a written flow showing what the automation does, what it never does and when a person takes over. <strong>3. Build and test:</strong> on real examples from your business, including the awkward questions. <strong>4. Launch and training:</strong> your team learns how to update answers and read the data.</p><h3>Who this is for</h3><p>Businesses with a repetitive task that costs real staff hours every week, such as answering the same WhatsApp questions or chasing leads, and enough volume to make automating it worthwhile. If a task happens twice a month, we will tell you it isn't worth automating yet.</p><h3>Good to know</h3><p>AI assistants can make mistakes, so we limit them to approved information and send anything unusual to a person. Assistants can reply in English, Urdu or Arabic; we test each language before launch. Subscriptions such as the WhatsApp Business Platform, AI model usage or CRM plans are paid by you, in your name. AI automation is a one-time project fee, and support or changes after delivery are quoted separately. Read <a href="/blog/ai-automation-for-small-business-2026">what AI automation means for a small business</a> or <a href="/consultation">book a free consultation</a>.</p>`,
  "content-writing": `<p>Content is what gives Google and AI assistants something to rank and quote. Our content writing service produces service pages, blog posts and website copy built around what your buyers actually search for and ask, written to be useful first, so it earns rankings, citations and enquiries.</p><h3>What we write</h3><ul><li><strong>Service and location pages</strong> that explain what you do, for whom, at what price and with what proof.</li><li><strong>Blog posts and guides</strong> that answer buyer questions: costs, comparisons, timelines and how-tos.</li><li><strong>Website copy</strong> for new sites and redesigns, including the homepage, about and contact pages.</li><li><strong>Product and category descriptions</strong> for online stores.</li><li><strong>Email and ad copy</strong> when it is part of a wider campaign.</li></ul><h3>How each piece is made</h3><p><strong>Research:</strong> keywords and real questions from Search Console, the search results and your sales conversations, plus a look at what already ranks. <strong>Brief:</strong> the search intent, outline, sources and internal links, agreed before writing starts. <strong>Writing:</strong> a direct answer near the top, clear headings, tables or steps where they help, and facts you can stand behind, with no keyword stuffing, invented statistics or copied text. <strong>Publishing:</strong> title, meta description, headings and links checked, and published for you if we have access.</p><h3>Written for search engines and AI answers</h3><p>Google's AI Overviews, ChatGPT and Perplexity quote pages that answer clearly and are trusted elsewhere. That is why our pieces lead with the answer, name their sources and connect to your service pages. Read our guide to <a href="/blog/how-to-rank-in-ai-search-2026">showing up in AI search</a>.</p><h3>Good to know</h3><p>Content works best on a regular schedule over several months, alongside technical and on-page <a href="/services/seo">SEO</a>. You review every piece before it goes live, and you own all of it. We write in English by default; other languages are agreed per project. <a href="/consultation">Book a free consultation</a> to plan your first month of content.</p>`,
  "tiktok-ads": `<p>TikTok can reach buyers cheaply, but only with creative that looks like it belongs in the feed; polished TV-style ads get skipped in a second. Our TikTok Ads service combines native-style video creative with proper tracking, so campaigns are judged on orders and leads, not views.</p><h3>Who TikTok Ads suit</h3><ul><li><strong>Product brands and online stores</strong> with visual, easy-to-demonstrate products: fashion, beauty, accessories, home and gadgets.</li><li><strong>Brands aiming at under-35 audiences</strong> in Pakistan, Saudi Arabia and the UAE, where TikTok is part of daily life.</li><li><strong>Businesses already advertising on Meta</strong> that want a second channel once their Meta campaigns are stable. Compare the two in <a href="/blog/tiktok-ads-vs-meta-ads-2026">TikTok Ads vs Meta Ads</a>.</li></ul><h3>How we run it</h3><p><strong>Setup:</strong> TikTok Pixel and Events API for add to cart, purchase or lead; a catalog connection for stores; and a landing page or store that loads fast on mobile, because almost all TikTok traffic is mobile.</p><p><strong>Creative first:</strong> we write hooks for the first two seconds, scripts and shot lists your team can film on a phone, or edit the footage you send. Each test uses several variations so the algorithm has options to learn from. Where it fits, we use Spark Ads to promote your own organic posts, or creators' posts with their permission.</p><p><strong>Testing and scaling:</strong> broad and interest audiences run side by side, creatives are refreshed often because TikTok ads tire faster than on other platforms, and budget shifts to the combinations with the lowest cost per purchase or lead.</p><h3>What you get</h3><ul><li>Weekly results and a monthly report: spend, cost per result, the best hooks and the next creative ideas.</li><li>Scripts and edited videos, as agreed in your scope.</li><li>An ad account in your business name.</li></ul><h3>Honest expectations</h3><p>Ad spend is paid directly to TikTok. The first weeks are for learning, and creative quality decides most of the outcome, so we will be direct with you about which videos work and which don't. We never buy followers or views, and "going viral" is not a plan; consistent testing is. Not included unless agreed: ad spend, creator or influencer fees and professional shoots. <a href="/consultation">Book a free consultation</a> to find out whether TikTok fits your product.</p>`,
  "graphic-design": `<p>Your feed, ads and printed material are often the first proof a customer sees that your business is real and professional. Our graphic design service gives you a steady supply of on-brand visuals every month, so everything you publish looks like it comes from the same company.</p><h3>What we design</h3><ul><li><strong>Social media posts and carousels</strong> for Instagram, Facebook and LinkedIn, plus TikTok and YouTube covers.</li><li><strong>Ad creatives</strong> in every size Meta, Google and TikTok need, with variations for testing.</li><li><strong>Stories and short-video graphics</strong>: text overlays, intros and simple motion edits.</li><li><strong>Marketing and print material</strong>: flyers, brochures, menus, banners, catalogues and packaging.</li><li><strong>Presentations and infographics</strong> for sales and pitches.</li></ul><p>Example: the digital catalogue and flipbook website for <a href="/portfolio">Core Sportswears, Sialkot</a>.</p><h3>How the monthly plan works</h3><p>At the start of each month we agree the list of designs: the posts, ad sets and print pieces you need. You send any photos, offers and text; we design, you review, we revise, and you get ready-to-post files in the right sizes. Everything follows your brand guide. If you don't have one yet, we start with a simple <a href="/services/branding">branding</a> setup so the look stays consistent.</p><h3>Why consistent design improves results</h3><p>Ads with clear, on-brand creative are easier to recognise when people see them again, and profiles that look consistent build trust before a customer sends a message. When design sits with the same team that runs your <a href="/services/meta-ads">ads</a> and <a href="/services/social-media">social media</a>, new creatives are based on what the data shows is working, not just on looks.</p><h3>Good to know</h3><p>Monthly plans cover an agreed number of designs, and extra pieces are quoted separately. We use free-to-use or licensed images and fonts, and you own the final files. Printing costs and photo shoots are not included. <a href="/consultation">Book a free consultation</a> to agree your monthly design list.</p>`,
};

export async function generateStaticParams() {
  return SERVICES.map(s => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const svc = SERVICES.find(s => s.id === params.slug);
  if (!svc) return { title: "Service Not Found" };
  const url = `https://www.haadinglobal.com/services/${svc.id}`;
  return {
    // Keyword-rich title; the root layout template adds "| HaadinGlobal" once,
    // so we don't repeat the brand here (was producing "… — HaadinGlobal | HaadinGlobal").
    title: SEO_TITLES[svc.id] ?? `${svc.title} in Pakistan`,
    description: SEO_DESCS[svc.id] ?? svc.shortDesc,
    keywords: [svc.title, `${svc.title} Pakistan`, svc.category, "HaadinGlobal", "digital marketing agency"],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${svc.title} Services | HaadinGlobal`,
      description: svc.shortDesc,
      siteName: "HaadinGlobal",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `HaadinGlobal — ${svc.title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${svc.title} Services | HaadinGlobal`,
      description: svc.shortDesc,
    },
  };
}

// Hand-picked guides per service: gives each blog post links from the service it
// supports (not just from /blog) and gives buyers a next step to read.
// Who on the team works on each service (E-E-A-T: named, linked specialists).
const SERVICE_TEAM: Record<string, string[]> = {
  "meta-ads": ["salman-ahmad", "rohab-abdullah", "muhammad-haseeb"],
  "tiktok-ads": ["salman-ahmad", "rohab-abdullah"],
  "google-ads": ["muhammad-haseeb", "rohab-abdullah"],
  "seo": ["kashif-latif", "muhammad-haseeb"],
  "content-writing": ["kashif-latif", "kobsha-ashraf"],
  "social-media": ["kobsha-ashraf", "muhammad-umer-ayyan", "salman-ahmad"],
  "web-development": ["arooba-shafique", "nafia-aziz", "kashif-latif"],
  "shopify": ["rohab-abdullah", "mirza-shahzad-saleem", "kobsha-ashraf"],
  "ai-automation": ["arooba-shafique", "mirza-shahzad-saleem"],
  "youtube-channel-management": ["muhammad-umer-ayyan", "kobsha-ashraf"],
  "branding": ["muhammad-umer-ayyan"],
  "graphic-design": ["muhammad-umer-ayyan"],
};

const SERVICE_GUIDES: Record<string, string[]> = {
  "seo": ["how-long-does-seo-take-to-show-results", "how-to-choose-an-seo-agency-pakistan", "local-seo-guide-small-business-pakistan"],
  "web-development": ["website-development-cost-pakistan-2026", "why-your-website-isnt-getting-leads", "shopify-vs-wordpress-pakistan-ecommerce"],
  "shopify": ["shopify-seo-rank-store-google-2026", "shopify-cro-tactics", "shopify-vs-wordpress-pakistan-ecommerce"],
  "meta-ads": ["meta-ads-roas-case-study", "choosing-meta-ads-agency-pakistan", "meta-ads-vs-google-ads-2026"],
  "google-ads": ["meta-ads-vs-google-ads-2026", "seo-vs-paid-ads-which-first-2026", "digital-marketing-cost-dubai-uae"],
  "tiktok-ads": ["tiktok-ads-vs-meta-ads-2026", "meta-ads-vs-google-ads-2026"],
  "social-media": ["how-to-get-more-leads-2026-playbook", "digital-marketing-cost-pakistan"],
  "youtube-channel-management": ["youtube-automation-2025"],
  "ai-automation": ["ai-automation-for-small-business-2026", "how-to-get-more-leads-2026-playbook"],
  "content-writing": ["how-to-rank-in-ai-search-2026", "how-long-does-seo-take-to-show-results"],
  "branding": ["best-digital-marketing-agencies-pakistan-2026", "digital-marketing-uk-small-business-2026"],
  "graphic-design": ["digital-marketing-cost-pakistan", "local-seo-google-business-profile-uae-2026"],
};

export default function ServicePage({ params }: { params: { slug: string } }) {
  const svc = SERVICES.find(s => s.id === params.slug);
  if (!svc) notFound();

  const faqs = serviceFaqs(svc);
  const specialists = (SERVICE_TEAM[svc.id] ?? []).map((slug) => TEAM.find((m) => m.slug === slug && m.is_public)).filter((m): m is (typeof TEAM)[number] => Boolean(m));
  const guides = (SERVICE_GUIDES[svc.id] ?? []).map((slug) => BLOG_POSTS.find((p) => p.slug === slug)).filter((p): p is (typeof BLOG_POSTS)[number] => Boolean(p));
  const url = `https://www.haadinglobal.com/services/${svc.id}`;

  // Combined structured data (@graph): Service + FAQPage + Breadcrumb.
  // Google stopped showing FAQ rich results in May 2026 and needs no special
  // markup for AI features; FAQPage stays because it is harmless and other
  // engines read it. Breadcrumb gives the site hierarchy; Service describes the
  // offering and price.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: svc.title,
        description: svc.shortDesc,
        provider: { "@id": "https://www.haadinglobal.com/#org" },
        areaServed: ["PK", "AE", "GB", "US", "SA", "QA"],
        category: svc.category,
        // One offer per market: PKR for Pakistan, USD everywhere else. Both are
        // "starting from" prices; monthly services carry a per-month unit.
        offers: [
          { currency: "PKR", price: svc.pricePkr, region: ["PK"] },
          { currency: "USD", price: svc.priceUsd, region: ["AE", "GB", "US", "SA", "QA"] },
        ].map((o) => ({
          "@type": "Offer",
          url,
          priceCurrency: o.currency,
          eligibleRegion: o.region.map((c) => ({ "@type": "Country", name: c })),
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            minPrice: o.price,
            priceCurrency: o.currency,
            ...(svc.billing === "monthly" ? { unitCode: "MON", unitText: "month" } : {}),
          },
        })),
      },
      {
        "@type": "FAQPage",
        // Price answers vary by visitor country, so they stay out of JSON-LD
        // (the Offer above carries both markets' prices).
        mainEntity: faqs.filter((f) => !f.aUsd).map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.haadinglobal.com" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://www.haadinglobal.com/services" },
          { "@type": "ListItem", position: 3, name: svc.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      {/* Service + FAQ + Breadcrumb structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* HERO — 2-column on desktop: title + description on left, pricing card on right (instantly visible) */}
      <section className="pt-32 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0215] to-[#020205]"/>
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            {/* Left: hero text */}
            <div className="lg:col-span-3">
              <div className="label mb-4">{svc.category}</div>
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${svc.color} flex items-center justify-center text-3xl mb-5 shadow-xl`}>{svc.icon}</div>
              <ServiceDetailHero title={SEO_TITLES[svc.id] ?? svc.title} titleAr={svc.titleAr} fullDesc={svc.fullDesc} />
              <p className="text-slate-200 text-[15px] leading-relaxed bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
                <strong className="text-white">Quick answer:</strong>{" "}
                <RegionalText pkr={serviceQuickAnswer(svc, "PKR")} usd={serviceQuickAnswer(svc, "USD")} />
              </p>
              {svc.results && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/25 text-green-300 font-bold text-sm mb-6">
                  ✓ {svc.results}
                </div>
              )}
              <div className="flex flex-wrap gap-3">
                <Link href="/consultation" className="btn-primary">Get Started <ArrowRight size={16}/></Link>
                <WhatsAppCTA source={`service-${svc.id}`} className="btn-ghost">
                  <MessageCircle size={16}/> WhatsApp Us
                </WhatsAppCTA>
              </div>
            </div>

            {/* Right: pricing card — visible immediately, no scroll needed */}
            <div className="lg:col-span-2">
              <div className="card p-6 md:p-7 lg:sticky lg:top-24">
                <p className="font-bold text-white text-lg mb-2">Pricing Starts From</p>
                <ServicePriceTag pricePkr={svc.pricePkr} priceUsd={svc.priceUsd} billing={svc.billing} size="lg" terms={priceTerms(svc)} />
                <p className="text-slate-400 text-sm mb-5">Custom plans available</p>
                <ul className="space-y-2 mb-6">
                  {(svc.billing === "one-time"
                    ? ["Free initial consultation","Dedicated project manager","Free revisions until delivery","Post-launch changes quoted separately"]
                    : ["Free initial consultation","Dedicated account manager","Weekly/monthly reports","30 days’ notice to cancel"]).map(p => (
                    <li key={p} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle size={14} className="text-green-300 flex-shrink-0"/>{p}
                    </li>
                  ))}
                </ul>
                <Link href="/consultation" className="btn-primary w-full justify-center py-3 text-sm">
                  Book Free Consultation <ArrowRight size={15}/>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW — unique long-form body (SEO ranking content + buyer education) */}
      {SERVICE_BODY[svc.id] && (
        <section className="py-16 bg-[#020205]">
          <div className="container max-w-3xl mx-auto">
            <div className="mb-8">
              <div className="label mb-3">Overview</div>
              <h2 className="font-display font-black text-white">
                {svc.title} that <span className="gradient-text">drives growth</span>
              </h2>
            </div>
            <div
              className="prose prose-invert max-w-none text-slate-300 leading-relaxed blog-body [&_p]:mb-4"
              dangerouslySetInnerHTML={{ __html: SERVICE_BODY[svc.id] }}
            />
          </div>
        </section>
      )}

      {/* WHAT'S INCLUDED — full-width section below */}
      <section className="py-16 bg-[#030306]">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="font-display font-black text-white mb-3">What&apos;s <span className="gradient-text">Included</span></h2>
            <p className="text-slate-400">Everything you need for results — nothing missing.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
            {svc.features.map(f => (
              <div key={f} className="flex items-start gap-2 p-3 rounded-xl bg-white/4 border border-white/8">
                <CheckCircle size={15} className="text-red-400 flex-shrink-0 mt-0.5"/>
                <span className="text-slate-300 text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* FAQ: question headings and short answers, open on load so readers and
          crawlers see every answer (matches the FAQPage schema above). */}
      <section className="py-16 bg-[#020205]" id="faq">
        <div className="container max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="label mb-3">FAQ</div>
            <h2 className="font-display font-black text-white mb-3">
              {svc.title} — <span className="gradient-text">Common Questions</span>
            </h2>
            <p className="text-slate-400">Everything you need to know before getting started.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} open className="card rounded-2xl p-5 group">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h3 className="text-white font-bold text-[15px] pr-4">{f.q}</h3>
                  <ArrowRight size={16} className="text-red-400 flex-shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <p className="text-slate-400 text-sm leading-relaxed mt-3">{f.aUsd ? <RegionalText pkr={f.a} usd={f.aUsd} /> : f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {/* SPECIALISTS — the named people who do this work (E-E-A-T, links to profiles) */}
      {specialists.length > 0 && (
        <section className="py-14 border-t border-white/8">
          <div className="container max-w-5xl mx-auto">
            <h2 className="font-display font-black text-white text-2xl mb-2 text-center">
              Who Works on Your <span className="gradient-text">{svc.title}</span>
            </h2>
            <p className="text-slate-400 text-sm text-center mb-6">The specialists on our team who plan and run this service.</p>
            <div className="grid sm:grid-cols-3 gap-4">
              {specialists.map((m) => (
                <Link key={m.slug} href={`/team/${m.slug}`} className="card p-4 flex items-center gap-3 hover:border-red-500/30 transition-colors">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-white/5">
                    <Image src={m.photo_url} alt={`${m.full_name}, ${m.title} at HaadinGlobal`} fill sizes="48px" className="object-cover" style={{ objectPosition: m.photo_position ?? "top" }} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{m.full_name}</p>
                    <p className="text-slate-400 text-xs">{m.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RELATED GUIDES — contextual links to the blog posts that support this service */}
      {guides.length > 0 && (
        <section className="py-14 bg-[#030306] border-t border-white/8">
          <div className="container max-w-5xl mx-auto">
            <h2 className="font-display font-black text-white text-2xl mb-6 text-center">
              Guides on <span className="gradient-text">{svc.title}</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {guides.map((g) => (
                <Link key={g.slug} href={`/blog/${g.slug}`} className="card p-5 hover:-translate-y-1 transition-all block">
                  <p className="text-xs text-red-400 font-semibold mb-2">{g.category}</p>
                  <h3 className="text-white font-bold text-[15px] leading-snug mb-2">{g.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">{g.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FREE QUOTE / LEAD FORM — captures straight into the CRM */}
      <section className="py-16 bg-[#030306]">
        <div className="container max-w-xl mx-auto">
          <div className="text-center mb-8">
            <div className="label mb-3">Free Quote</div>
            <h2 className="font-display font-black text-white text-3xl mb-3">
              Get a Free {svc.title} Plan
            </h2>
            <p className="text-slate-400">
              Tell us about your business and we&apos;ll send a tailored plan within 24 hours — no cost, no obligation.
            </p>
          </div>
          <div className="card p-6 md:p-8">
            <LandingLeadForm source={`service-${svc.id}`} city="" priceNote="Free consultation" leadSource="website" />
          </div>
        </div>
      </section>
    </>
  );
}
