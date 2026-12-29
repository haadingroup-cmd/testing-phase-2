/**
 * City and country landing pages (/agency/[slug]).
 * Pakistan cities and Qatar live in ./landings-pk.ts; city SEO pages and Riyadh
 * in ./landings-seo.ts; Gulf, UK and US hubs below.
 *
 * Each of these is a dedicated, conversion-focused page tuned for a specific
 * city/country so ad relevance (and therefore Quality Score) is high and the
 * message matches the searcher's intent. Prices shown in USD.
 *
 * Route: /agency/[slug]  (e.g. /agency/digital-marketing-agency-dubai)
 */
import { STARTING_PRICE } from "./services";
import { PK_LANDINGS, QATAR_LANDING } from "./landings-pk";
import { SEO_LANDINGS, RIYADH_LANDING } from "./landings-seo";

export interface Landing {
  slug: string;
  city: string;
  country: string;
  countryCode: string;
  currency: string;
  headline: string;
  subhead: string;
  metaTitle: string;
  metaDescription: string;
  heroPoints: string[];
  painPoints: { problem: string; solution: string }[];
  services: { name: string; desc: string }[];
  faqs: { q: string; a: string }[];
  priceNote: string;
  /** Unique local-market section (city pages), so each page says something its siblings don't. */
  local?: { heading: string; paragraphs: string[] };
  /** Local industries we market for in this city. */
  industries?: { name: string; detail: string }[];
  /** Neighbourhoods / towns covered, shown as chips. */
  areas?: string[];
  /** Heading for the industries card (default "Industries we market in …"). */
  industriesHeading?: string;
  /** A concrete first-90-days plan, shown instead of the generic 4-step process. */
  plan?: { heading: string; intro: string; steps: { when: string; title: string; items: string[] }[] };
  /** A neutral comparison of the buyer's options, rendered as a table. */
  compare?: LandingTable;
  /** Set on single-service pages, so headings and schema name that service, not all of digital marketing. */
  focus?: "seo" | "software";
  /** Local search demand by business type, with its source and date. */
  demand?: LandingTable & { source: string };
  /** Sibling pages, linked from the local section with their own names. */
  related?: { href: string; label: string; text: string }[];
}

export interface LandingTable {
  heading: string;
  intro: string;
  columns: string[];
  rows: { label: string; cells: string[] }[];
}

export const LANDINGS: Landing[] = [
  ...PK_LANDINGS,
  ...SEO_LANDINGS,
  RIYADH_LANDING,
  {
    slug: "digital-marketing-agency-dubai",
    city: "Dubai",
    country: "the UAE",
    countryCode: "AE",
    currency: "$",
    headline: "Digital Marketing Agency in Dubai",
    subhead:
      "HaadinGlobal builds websites and runs SEO for Dubai home-service companies — painting, maintenance, cleaning and similar trades — so people searching for a service in their area find you and call or WhatsApp you. For Royal Painter Dubai we built a lead-focused website and logo, did on-page SEO and set up Google Ads.",
    metaTitle: "Digital Marketing Agency in Dubai, UAE",
    metaDescription:
      "Websites, SEO and Google Ads for Dubai businesses, especially home-service companies like painters and maintenance firms. Free website and SEO review.",
    heroPoints: [
      "Websites & SEO for home-service firms",
      "Built for calls & WhatsApp enquiries",
      "Serving Dubai & the wider UAE",
      "Free website & SEO review",
    ],
    painPoints: [
      { problem: "Customers search for a painter or technician and find your competitors", solution: "Service and area pages built around what Dubai customers actually search, plus Google Business Profile optimisation if you have a UAE location." },
      { problem: "A website that looks fine but doesn't bring calls", solution: "Clear service pages with call and WhatsApp buttons on every screen, fast on mobile, with every enquiry tracked in Google Analytics." },
      { problem: "Paying for ads without knowing which ones bring jobs", solution: "Google Ads with call and form tracking, so you see the cost per enquiry rather than just clicks." },
    ],
    services: [
      { name: "SEO & Local SEO", desc: "Service and area pages and local SEO for home-service searches across Dubai." },
      { name: "Website Development", desc: "Lead-focused websites with call and WhatsApp buttons, like the one we built for Royal Painter Dubai." },
      { name: "Google Ads (Search)", desc: "Ads for high-intent searches such as 'painting company Dubai', with enquiry tracking." },
      { name: "Meta Ads (Facebook & Instagram)", desc: "Campaigns that show your finished work to homeowners and property managers." },
      { name: "Social Media Management", desc: "Before-and-after content that builds trust with a Dubai audience." },
      { name: "Branding & Creative", desc: "Logos and creative for service businesses, as we did for Royal Painter Dubai." },
    ],
    faqs: [
      { q: "Have you worked with home-service companies in Dubai?", a: "Yes. For Royal Painter Dubai we built a lead-focused website and brand logo, did on-page SEO and set up Google Ads for the Dubai market. You can see the live site in our portfolio." },
      { q: "Do you work with businesses in Dubai?", a: "Yes. We work with clients across Dubai and the wider UAE, managing campaigns remotely with regular reporting and fast communication across your time zone." },
      { q: "Why choose an offshore agency over a local Dubai one?", a: "You get one team for your website, SEO and ads at lower fees than most local retainers. The trade-off is that we don't meet in person: we work over video calls and WhatsApp in UAE working hours. If you need someone on site for shoots or events, a Dubai agency is the better fit." },
      { q: "How quickly will I see results?", a: "Paid ads (Meta/Google) typically show measurable results within 2-4 weeks. SEO builds over 3-6 months. We share a clear timeline before starting." },
      { q: "What does it cost?", a: `Management packages start from $${STARTING_PRICE.usd}/month depending on scope, plus your ad budget. Book a free consultation for an exact quote.` },
      { q: "Do I need a long-term contract?", a: "No. We recommend a 3-month minimum for meaningful results but work month-to-month after that." },
    ],
    local: {
      heading: "Marketing a home-service business in Dubai: what works",
      paragraphs: [
        "Most Dubai homeowners and property managers find a painter, AC technician or cleaner on their phone. They search Google or Google Maps, compare a few reviews and photos, then send a WhatsApp message. The companies that win those jobs appear for the exact service and area people type (for example \"villa painting Dubai Marina\" or \"AC repair JVC\"), show real photos of finished work and reply within minutes.",
        "Broad terms such as \"digital marketing agency Dubai\" are fought over by agencies with years of links, and the same is true for \"painting company Dubai\". So for a service business we don't start with the broadest term. We build one page per service and per area you really cover, connect them to your Google Business Profile, and track every call and WhatsApp click, so you can see which pages and ads bring jobs.",
        "Google Ads in Dubai are paid per click, so we start with a daily budget you are comfortable with, keep the ads to your most profitable services and report the cost per enquiry, not just clicks. Our management fee is separate from the ad budget, which you pay to Google directly.",
        "We work from Pakistan, one hour ahead of the UAE (UTC+5 against UTC+4), so our 9 am to 5 pm working day is 8 am to 4 pm in Dubai. Pages are written in English, and we add Arabic pages where your customers search in Arabic.",
      ],
    },
    industriesHeading: "Who we're a good fit for in Dubai",
    industries: [
      { name: "Painting and decorating", detail: "Our first Dubai project: a lead-focused website, logo, on-page SEO and Google Ads for Royal Painter Dubai." },
      { name: "Maintenance and AC services", detail: "Service and area pages plus call tracking for emergency and scheduled jobs." },
      { name: "Cleaning, pest control and moving", detail: "Pages and ads for the services and communities you cover, with WhatsApp enquiries on every screen." },
      { name: "Other home and trade services", detail: "Any business whose customers search for a service near them and call or message to book." },
    ],
    plan: {
      heading: "Your first 90 days with us",
      intro: "What a typical website, SEO and Google Ads engagement for a Dubai service company looks like. The exact plan depends on your site, budget and services.",
      steps: [
        { when: "Days 1–14", title: "Audit and tracking", items: ["Review your website, Google Business Profile and the competitors that show up for your services", "List every service and area you cover, and the searches for each", "Set up tracking for calls, WhatsApp clicks and forms in Google Analytics"] },
        { when: "Days 15–45", title: "Build", items: ["Service and area pages, or a new lead-focused website if the current one can't be fixed", "Google Business Profile updates: categories, services, photos and posts", "A Google Ads search campaign for your one or two most profitable services, if the budget allows"] },
        { when: "Days 46–90", title: "Improve", items: ["Weekly clean-up of the searches that trigger your ads", "New pages for the areas and services that bring enquiries", "A monthly report showing enquiries and cost per enquiry"] },
      ],
    },
    compare: {
      heading: "Dubai agency, freelancer or remote team?",
      intro: "There is no single right choice. This is how the usual options compare for a small or mid-size Dubai service business.",
      columns: ["Dubai-based agency", "Freelancer", "Remote team (HaadinGlobal)"],
      rows: [
        { label: "Cost", cells: ["Usually the highest monthly retainers", "Usually the lowest", `Lower than most local retainers; our management starts from $${STARTING_PRICE.usd}/month`] },
        { label: "Meetings", cells: ["In person or video", "Mostly online", "Video calls and WhatsApp in UAE working hours; no in-person meetings"] },
        { label: "Skills", cells: ["A full team", "One person's skills", "One team for website, SEO, Google Ads, Meta Ads and content"] },
        { label: "Best for", cells: ["Large budgets and on-site shoots or events", "Small one-off tasks", "Service businesses that want one team at a lower cost"] },
      ],
    },
    priceNote: `Packages from $${STARTING_PRICE.usd}/month + ad budget`,
  },
  QATAR_LANDING,
  {
    slug: "digital-marketing-agency-saudi-arabia",
    city: "Saudi Arabia",
    country: "Saudi Arabia",
    countryCode: "SA",
    currency: "$",
    headline: "Digital Marketing Agency in Saudi Arabia",
    subhead:
      "HaadinGlobal builds Arabic and English websites and runs SEO for service and rental businesses across Saudi Arabia — Riyadh, Jeddah and the wider Kingdom — with a page for each service and city your customers really search for. Our current Saudi project is the website and SEO foundation for Abdulla Events, an event-rental company.",
    metaTitle: "Digital Marketing Agency in Saudi Arabia",
    metaDescription:
      "Websites, online stores, SEO and Meta & Google Ads for Saudi brands in Arabic and English, plus full social media and WhatsApp management. Free review.",
    heroPoints: [
      "Arabic & English websites and SEO",
      "For service & rental businesses",
      "Serving Riyadh, Jeddah & the Kingdom",
      "Free website & SEO review",
    ],
    painPoints: [
      { problem: "Your website isn't found for Arabic searches", solution: "Separate Arabic and English pages, researched for each language and tagged correctly, so Google shows Saudi customers the right version." },
      { problem: "Service pages that don't match what customers search for", solution: "One clear page per service and city you actually cover, with photos of real work and an easy WhatsApp enquiry." },
      { problem: "Ad budget spent without a clear return", solution: "Google and Meta Ads with enquiry tracking, so you see what every riyal returns." },
    ],
    services: [
      { name: "SEO in Arabic & English", desc: "Keyword research per language and pages built for how customers in the Kingdom search." },
      { name: "Website Development", desc: "Fast, mobile-first Arabic and English websites with right-to-left layouts." },
      { name: "Online Store Design", desc: "Shopify stores in Arabic and English with clear product pages, payment and shipping set up for Saudi customers." },
      { name: "Google Ads (Search)", desc: "Capture high-intent searches across Riyadh, Jeddah and the Kingdom." },
      { name: "Meta Ads (Facebook & Instagram)", desc: "Campaigns in Arabic and English for Saudi audiences." },
      { name: "Full Social Media & WhatsApp Management", desc: "Content, posting, ads and replies to comments and WhatsApp messages, run by one team, as we do for Marshan Store and Celibery, two Saudi online stores." },
      { name: "Branding & Creative", desc: "Identity and creative built for the Saudi market." },
    ],
    faqs: [
      { q: "Have you worked with businesses in Saudi Arabia?", a: "Yes. We are building the website and SEO foundation for Abdulla Events, an event-rental business in Saudi Arabia (tables, chairs, tents, qahwa service and full event setups). The project is in progress, so we don't publish results for it yet." },
      { q: "Do you manage social media and ads for Saudi online stores?", a: "Yes. Since 2026 we have run the full online presence of two Saudi online stores, Marshan Store (home and kitchen appliances) and Celibery (tech accessories): social platforms built from zero, content and video, paid social ads, WhatsApp chats and order follow-up, managed remotely with reviews twice a month. Read the Marshan Store and Celibery case studies on our site." },
      { q: "Do you run campaigns in Arabic?", a: "Yes. We create and run campaigns in both Arabic and English to reach your full Saudi audience." },
      { q: "How quickly will I see results?", a: "Paid ads (Meta/Google) typically show measurable results within 2-4 weeks. SEO builds over 3-6 months for lasting organic traffic." },
      { q: "What does it cost?", a: `Management packages start from $${STARTING_PRICE.usd}/month depending on scope, plus your ad budget. Book a free consultation for an exact quote.` },
      { q: "Do I need a long-term contract?", a: "No. We recommend a 3-month minimum for meaningful results, then work month-to-month." },
    ],
    local: {
      heading: "Digital marketing in Saudi Arabia: what works",
      paragraphs: [
        "Saudi buyers search in both Arabic and English, often for the same service, and they expect to reach a business on WhatsApp. A site that exists only in English, or an Arabic version made by machine translation, misses many of those searches. We research keywords separately for each language and build proper right-to-left Arabic pages, linked to their English versions with hreflang so Google shows each visitor the right one.",
        "For service and rental businesses, the strongest pages are one per service and per city you actually cover, such as Riyadh, Jeddah or Dammam, with real photos and a clear way to ask for a price. For online stores, product and collection pages need Arabic titles and descriptions, and delivery, returns and payment options (cash on delivery, cards or instalments) shown before checkout.",
        "Since 2026 we have run the full online presence of two Saudi online stores, Marshan Store and Celibery: social accounts built from zero, content and video, paid social ads, and WhatsApp chats and order follow-up. That daily work shows us the questions Saudi shoppers ask before they buy, and we put the answers on product pages and in FAQs.",
        "Pakistan is two hours ahead of Saudi Arabia (UTC+5 against UTC+3), so our 9 am to 5 pm working day is 7 am to 3 pm in Riyadh. Messages that arrive later are answered the next working day.",
      ],
    },
    industriesHeading: "Who we're a good fit for in Saudi Arabia",
    industries: [
      { name: "Online stores", detail: "Social media, content, paid social and WhatsApp order handling, as we do for Marshan Store and Celibery." },
      { name: "Event and equipment rental", detail: "Service and city pages built around rental searches, as in our Abdulla Events project (in progress)." },
      { name: "Service businesses", detail: "Arabic and English websites and SEO for clinics, maintenance, cleaning and similar services." },
    ],
    plan: {
      heading: "Your first 90 days with us",
      intro: "What a typical website, SEO and ads engagement for a Saudi business looks like. Online stores that hand us their social media follow a similar plan, with content and replies from week two.",
      steps: [
        { when: "Days 1–14", title: "Audit and research", items: ["Review your website or store, Google Business Profile and social accounts", "Keyword research in Arabic and in English, per service or product category", "Tracking for WhatsApp clicks, calls, forms and orders"] },
        { when: "Days 15–45", title: "Build or fix", items: ["Arabic and English service, city or collection pages with correct hreflang", "Google Business Profile in Arabic and English", "A first Meta or Google Ads campaign aimed at enquiries or sales"] },
        { when: "Days 46–90", title: "Grow", items: ["A posting plan and replies to comments and messages, if you hand us social media", "New pages where enquiries come from, and review requests to every customer", "A monthly report in plain language"] },
      ],
    },
    compare: {
      heading: "Local agency, freelancer or remote bilingual team?",
      intro: "A fair comparison of the usual options for a Saudi business that needs a website, SEO and ads.",
      columns: ["Agency in Saudi Arabia", "Freelancer", "Remote team (HaadinGlobal)"],
      rows: [
        { label: "Cost", cells: ["Usually the highest retainers", "Usually the lowest", `Lower than most local retainers; our management starts from $${STARTING_PRICE.usd}/month`] },
        { label: "Arabic", cells: ["Native Arabic team", "Depends on the person", "Arabic and English pages; we recommend a native check of your key pages"] },
        { label: "Meetings", cells: ["In person or video", "Mostly online", "Video calls and WhatsApp, 7 am to 3 pm Riyadh time"] },
        { label: "Best for", cells: ["Large brands and on-site production", "Small one-off tasks", "Growing businesses and online stores that want one team for site, SEO, ads and replies"] },
      ],
    },
    priceNote: `Packages from $${STARTING_PRICE.usd}/month + ad budget`,
  },
  {
    slug: "digital-marketing-agency-uk",
    city: "the UK",
    country: "the United Kingdom",
    countryCode: "GB",
    currency: "$",
    headline: "Digital Marketing Agency for UK Businesses",
    subhead:
      "HaadinGlobal builds and optimises Shopify stores for small UK online brands — store setup, product and collection pages, speed and Shopify SEO — and builds lead-focused websites for UK service businesses. We're a remote team in Pakistan and arrange calls in UK hours.",
    metaTitle: "Digital Marketing Agency for UK Businesses",
    metaDescription:
      "Shopify store builds and Shopify SEO for small UK online brands, plus websites and Google Ads for UK service businesses. Clear scope, free store review.",
    heroPoints: [
      "Shopify builds & Shopify SEO",
      "For small UK online brands",
      "Calls arranged in UK hours",
      "Free store review",
    ],
    painPoints: [
      { problem: "Your store gets visitors but few sales", solution: "We review product pages, navigation, speed and checkout, then fix what stops people from buying." },
      { problem: "Collections and products don't rank on Google", solution: "Collection and product copy written around real searches, plus structured data, image alt text and redirects for changed URLs." },
      { problem: "UK agency retainers are too expensive for a small store", solution: "Fixed-scope projects and monthly SEO at offshore-competitive rates, with written deliverables." },
    ],
    services: [
      { name: "Shopify Store Development", desc: "New stores and redesigns built to sell, with product pages your customers trust." },
      { name: "Shopify SEO", desc: "Collection, product and technical SEO for small UK stores." },
      { name: "Website Development", desc: "Fast, lead-focused websites for UK service businesses." },
      { name: "Google Ads (Search & Shopping)", desc: "Shopping and search campaigns with sales tracking." },
      { name: "Meta Ads (Facebook & Instagram)", desc: "Product campaigns tuned to your UK audience." },
      { name: "Lead Generation Systems", desc: "Funnels that turn traffic into enquiries and booked calls." },
    ],
    faqs: [
      { q: "Do you work with small UK Shopify stores?", a: "Yes. That is our main focus in the UK: building new Shopify stores, improving stores that get traffic but few sales, and Shopify SEO for collections and products. We arrange calls in UK hours." },
      { q: "Do you work with businesses in the UK?", a: "Yes. We work with clients across England, Scotland, Wales and Northern Ireland, managing everything remotely with regular reporting and fast communication in your time zone." },
      { q: "Why choose an offshore agency over a UK one?", a: "Lower fees than most UK retainers, and one team for your store, SEO and ads. The trade-offs: no in-person meetings, a time difference of four to five hours, and no published UK case study yet. Ask for a free store review to judge our work first." },
      { q: "How quickly will I see results?", a: "Paid ads (Google/Meta) typically show measurable results within 2-4 weeks. SEO builds over 3-6 months. We share a clear timeline before we start." },
      { q: "What does it cost?", a: `Management packages start from $${STARTING_PRICE.usd}/month depending on scope, plus your ad budget. Book a free consultation for an exact quote.` },
      { q: "Do I need a long-term contract?", a: "No. We recommend a 3-month minimum for meaningful results, then work month-to-month." },
    ],
    local: {
      heading: "Shopify SEO for small UK stores: what works",
      paragraphs: [
        "Small UK stores compete with marketplaces and big retailers for broad searches, so the visits that turn into sales usually come from specific ones: a product type plus a feature, size or use. Collection pages are where most of those searches land, so we write useful collection introductions, stop filters from creating duplicate pages and make sure product pages carry the details shoppers compare, such as sizes, materials, delivery times and returns.",
        "Shopify handles much of the technical SEO for you, but common problems remain: product links that go through collection URLs, thin or copied manufacturer descriptions, images without alt text, slow apps and themes, and broken links after products are removed. We check each of these and fix them in the theme or with redirects.",
        "For many stores, Google's free product listings and Shopping ads matter as much as organic rankings. We check that your product feed has correct GBP prices, stock, shipping and returns information, so products can show across Google.",
        "We're five hours ahead of the UK in winter and four in summer, so we arrange calls in your morning and keep most updates in writing. We haven't published a UK case study yet; our closest work is Shopify stores for brands in Pakistan, such as Kaashan, so ask us for a free review of your store before you decide.",
      ],
    },
    industriesHeading: "Who we're a good fit for in the UK",
    industries: [
      { name: "Small Shopify brands", detail: "Stores with a few dozen to a few hundred products that need better collection and product pages." },
      { name: "New stores", detail: "Brands launching on Shopify that want search, tracking and product data set up from day one." },
      { name: "Local service businesses", detail: "Lead-focused websites and Google Ads for trades and services." },
    ],
    plan: {
      heading: "Your first 12 weeks of Shopify SEO",
      intro: "What a typical Shopify SEO engagement for a small UK store looks like. A new store build adds the build itself before week one.",
      steps: [
        { when: "Weeks 1–2", title: "Store audit", items: ["Crawl the store: duplicate URLs, broken links, missing titles and alt text", "Theme and app speed check on mobile", "Keyword research for your collections and top products"] },
        { when: "Weeks 3–6", title: "Fixes and content", items: ["Collection introductions and product page improvements", "Structured data, redirects and image alt text", "Product feed check for Google free listings"] },
        { when: "Weeks 7–12", title: "Grow", items: ["New collections for searches you can realistically win", "Internal links from blog posts and guides to collections", "A monthly report on organic visits, rankings and sales from search"] },
      ],
    },
    compare: {
      heading: "UK agency, freelancer or remote Shopify team?",
      intro: "A fair comparison of the usual options for a small UK Shopify store.",
      columns: ["UK Shopify agency", "Freelancer", "Remote team (HaadinGlobal)"],
      rows: [
        { label: "Cost", cells: ["Usually the highest retainers", "Usually the lowest", `Lower than most UK retainers; our management starts from $${STARTING_PRICE.usd}/month`] },
        { label: "Meetings", cells: ["In person or video", "Mostly online", "Video calls in UK mornings, written updates"] },
        { label: "UK track record", cells: ["Usually many UK case studies", "Varies", "No published UK case study yet; Shopify stores built for Pakistani brands"] },
        { label: "Best for", cells: ["Large stores and complex builds", "Small one-off fixes", "Small stores that want a store build, SEO and ads from one team"] },
      ],
    },
    priceNote: `Packages from $${STARTING_PRICE.usd}/month + ad budget`,
  },
  {
    slug: "digital-marketing-agency-usa",
    city: "the USA",
    country: "the United States",
    countryCode: "US",
    currency: "$",
    headline: "Digital Marketing Agency for US Businesses",
    subhead:
      "HaadinGlobal is a white-label SEO and web development partner for US agencies — technical SEO, on-page optimisation, websites and Shopify builds delivered under your brand. We also work directly with small US online stores. We're a remote team in Pakistan and arrange calls across US time zones.",
    metaTitle: "Digital Marketing Agency for US Businesses",
    metaDescription:
      "White-label SEO and web development for US agencies, plus Shopify builds and SEO for small US online stores. Clear scope and written deliverables.",
    heroPoints: [
      "White-label SEO & web development",
      "For US agencies & small online stores",
      "Clear scope, written deliverables",
      "Calls across US time zones",
    ],
    painPoints: [
      { problem: "Your agency has more SEO and web work than your team can deliver", solution: "We take on technical SEO, on-page work, websites and Shopify builds under your brand, with deliverables you can pass straight to clients." },
      { problem: "Freelancers and new hires are expensive for overflow work", solution: "Offshore-competitive rates with a fixed scope per project or month, so your margins stay healthy." },
      { problem: "Worried about quality and communication with an offshore team", solution: "Written plans, agreed deadlines, regular updates and calls arranged in your time zone." },
    ],
    services: [
      { name: "White-label SEO", desc: "Technical audits, on-page optimisation and reporting under your agency's brand." },
      { name: "White-label Web Development", desc: "Fast websites and landing pages built to your agency's specs." },
      { name: "Shopify Store Development", desc: "Store builds and Shopify SEO for small US online brands." },
      { name: "SEO & Local SEO", desc: "Search visibility for service businesses across US cities." },
      { name: "Google Ads (Search & Shopping)", desc: "High-intent campaigns with conversion tracking." },
      { name: "Meta Ads (Facebook & Instagram)", desc: "Campaigns tuned to your US market and offers." },
    ],
    faqs: [
      { q: "Do you offer white-label services for US agencies?", a: "Yes. We deliver SEO, website and Shopify work under your agency's brand. You keep the client relationship; we follow your process and reporting format." },
      { q: "Do you work with businesses in the US?", a: "Yes. We work with clients across all US states, managing everything remotely with regular reporting and communication across US time zones." },
      { q: "Why choose an offshore agency over a US one?", a: "Lower costs than most US agencies or hires, and a team across SEO, content, web and Shopify. The trade-offs: a nine to thirteen hour time difference and no published US case study yet. Ask for a free review of one site to judge our work first." },
      { q: "How quickly will I see results?", a: "Paid ads (Google/Meta) typically show measurable results within 2-4 weeks. SEO builds over 3-6 months. We share a clear timeline before starting." },
      { q: "What does it cost?", a: `Management packages start from $${STARTING_PRICE.usd}/month depending on scope, plus your ad budget. Book a free consultation for an exact quote.` },
      { q: "Do I need a long-term contract?", a: "No. We recommend a 3-month minimum for meaningful results, then work month-to-month." },
    ],
    local: {
      heading: "Working with US agencies and stores",
      paragraphs: [
        "US agencies use us for overflow: technical SEO audits, on-page optimisation, content, websites and Shopify builds that their in-house team doesn't have time for. Work is delivered unbranded or in your template, so you can send it to your client as your own. You keep the client relationship, and we don't contact your clients unless you ask us to.",
        "Pakistan is nine to ten hours ahead of US Eastern time and twelve to thirteen hours ahead of Pacific time, so work usually moves forward while your team is offline and is ready at the start of your day. We arrange calls early in your morning or late in your afternoon, and keep most updates in writing.",
        "We also work directly with small US online stores: Shopify builds, Shopify SEO and Google Shopping campaigns, with clear scope and written deliverables.",
        "We haven't published a US case study yet. Before you commit, ask us for a free SEO review of one of your sites or client sites, so you can judge the quality of our work first.",
      ],
    },
    industriesHeading: "Who we're a good fit for in the USA",
    industries: [
      { name: "Marketing agencies", detail: "Overflow SEO, content, website and Shopify work delivered under your brand." },
      { name: "Web design studios", detail: "SEO for the sites you build, so your clients get traffic, not just a launch." },
      { name: "Small online stores", detail: "Shopify builds, Shopify SEO and Google Shopping for US brands." },
    ],
    plan: {
      heading: "How a white-label engagement starts",
      intro: "The usual first three months with an agency partner. Direct store clients follow the same audit, fix and grow steps.",
      steps: [
        { when: "Week 1", title: "Scope", items: ["You send the client site, goals and your report template", "We audit the site and send a plan with deliverables and deadlines", "We agree how you want updates: email, your project tool or WhatsApp"] },
        { when: "Weeks 2–4", title: "First delivery", items: ["Technical fixes, on-page updates and content for the agreed pages", "Notes you can forward to your client as they are", "Tracking checks in Google Analytics and Search Console"] },
        { when: "Months 2–3", title: "Monthly rhythm", items: ["Ongoing monthly work and an unbranded report", "Scope adjusted as you add or remove client sites", "Calls arranged in your time zone when needed"] },
      ],
    },
    compare: {
      heading: "In-house hire, freelancer or white-label partner?",
      intro: "A fair comparison of the usual ways a US agency handles extra SEO and web work.",
      columns: ["In-house hire", "Freelancer", "White-label partner (HaadinGlobal)"],
      rows: [
        { label: "Cost", cells: ["Salary, benefits and tools", "Hourly or per task", "Per client site or per project; SEO from $500/month"] },
        { label: "Capacity", cells: ["Fixed by the hire", "One person", "A team across SEO, content, web and Shopify"] },
        { label: "Management", cells: ["You train and manage", "You manage each task", "We manage delivery; you review and send"] },
        { label: "Best for", cells: ["A steady, large workload", "Small one-off tasks", "Overflow and specialist work without hiring"] },
      ],
    },
    priceNote: `Packages from $${STARTING_PRICE.usd}/month + ad budget`,
  },
];

export function getLanding(slug: string) {
  return LANDINGS.find((l) => l.slug === slug);
}
