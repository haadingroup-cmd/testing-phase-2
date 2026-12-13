/**
 * City and country landing pages (/agency/[slug]).
 * Pakistan cities and Qatar live in ./landings-pk.ts; Gulf, UK and US hubs below.
 *
 * Each of these is a dedicated, conversion-focused page tuned for a specific
 * city/country so ad relevance (and therefore Quality Score) is high and the
 * message matches the searcher's intent. Prices shown in USD.
 *
 * Route: /agency/[slug]  (e.g. /agency/digital-marketing-agency-dubai)
 */
import { STARTING_PRICE } from "./services";
import { PK_LANDINGS, QATAR_LANDING } from "./landings-pk";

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
}

export const LANDINGS: Landing[] = [
  ...PK_LANDINGS,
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
      { q: "Why choose an offshore agency over a local Dubai one?", a: "You get the same strategy and execution quality at offshore-competitive rates — often significantly less than local Dubai agency fees — without compromising results." },
      { q: "How quickly will I see results?", a: "Paid ads (Meta/Google) typically show measurable results within 2-4 weeks. SEO builds over 3-6 months. We share a clear timeline before starting." },
      { q: "What does it cost?", a: `Management packages start from $${STARTING_PRICE.usd}/month depending on scope, plus your ad budget. Book a free consultation for an exact quote.` },
      { q: "Do I need a long-term contract?", a: "No. We recommend a 3-month minimum for meaningful results but work month-to-month after that." },
    ],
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
      { q: "Why choose an offshore agency over a UK one?", a: "You get the same strategy and execution quality at offshore-competitive rates — often far less than a UK agency retainer — without compromising on results or reporting." },
      { q: "How quickly will I see results?", a: "Paid ads (Google/Meta) typically show measurable results within 2-4 weeks. SEO builds over 3-6 months. We share a clear timeline before we start." },
      { q: "What does it cost?", a: `Management packages start from $${STARTING_PRICE.usd}/month depending on scope, plus your ad budget. Book a free consultation for an exact quote.` },
      { q: "Do I need a long-term contract?", a: "No. We recommend a 3-month minimum for meaningful results, then work month-to-month." },
    ],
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
      { q: "Why choose an offshore agency over a US one?", a: "You get the same strategy and execution quality at offshore-competitive rates — often a fraction of US agency fees — without compromising on results or reporting." },
      { q: "How quickly will I see results?", a: "Paid ads (Google/Meta) typically show measurable results within 2-4 weeks. SEO builds over 3-6 months. We share a clear timeline before starting." },
      { q: "What does it cost?", a: `Management packages start from $${STARTING_PRICE.usd}/month depending on scope, plus your ad budget. Book a free consultation for an exact quote.` },
      { q: "Do I need a long-term contract?", a: "No. We recommend a 3-month minimum for meaningful results, then work month-to-month." },
    ],
    priceNote: `Packages from $${STARTING_PRICE.usd}/month + ad budget`,
  },
];

export function getLanding(slug: string) {
  return LANDINGS.find((l) => l.slug === slug);
}
