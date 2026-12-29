/**
 * Pages for low-difficulty local searches that the city hubs don't answer on
 * their own (/agency/[slug]). Added 2026-12-29:
 * - "seo services in islamabad" 1,300/mo, KD 19
 * - "seo services in karachi" 590/mo, KD 11 (+ "seo expert in karachi" 590)
 * - "digital marketing agency riyadh" 390/mo, KD 11
 * - "software house in sahiwal" 320/mo, KD 13 (our own city, real software work)
 *
 * The Islamabad and Karachi hubs target "digital marketing agency in …" and
 * link here for SEO, so the two pages don't compete for the same search.
 * Search volumes in `demand` are Semrush averages read on 2026-12-29. Update
 * the date in `source` whenever the numbers are refreshed.
 */
import type { Landing } from "./landings";
import { SERVICES, STARTING_PRICE } from "./services";

const seo = SERVICES.find((s) => s.id === "seo")!;
const SEO_PKR = `PKR ${seo.pricePkr.toLocaleString("en-US")}`;
const SEO_USD = `$${seo.priceUsd.toLocaleString("en-US")}`;
const fromPkr = (id: string) => `PKR ${SERVICES.find((s) => s.id === id)!.pricePkr.toLocaleString("en-US")}`;
const WEB_PKR = fromPkr("web-development");
const SHOPIFY_PKR = fromPkr("shopify");
const DEMAND_COLUMNS = ["Searches a month", "Difficulty (0–100)", "What it takes to rank"];

export const SEO_LANDINGS: Landing[] = [
  /* ─────────────── SEO · ISLAMABAD ─────────────── */
  {
    slug: "seo-services-islamabad",
    focus: "seo",
    city: "Islamabad",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "SEO Services in Islamabad",
    subhead: `HaadinGlobal provides SEO services in Islamabad from ${SEO_PKR} a month: technical fixes, pages for the searches your customers make, Google Maps visibility and a monthly report. It suits clinics, schools, software houses, consultants and local services, and every plan starts with a free review of your website.`,
    metaTitle: "SEO Services in Islamabad: Prices & Plan",
    metaDescription: `SEO services in Islamabad from ${SEO_PKR}/month: technical fixes, sector and service pages, Google Maps and clear monthly reports. Ask for a free review.`,
    heroPoints: ["Google Search and Google Maps", "Pages for each service and sector", "Reports on calls and enquiries", "No ranking guarantees, only a clear plan"],
    painPoints: [
      { problem: "You only appear when people type your company name", solution: "We build one strong page for each service you sell, so you can be found by people who don't know you yet." },
      { problem: "You show up in your own sector but not in the next one", solution: "Google Maps results depend partly on distance. A complete profile, steady reviews and useful area pages help you compete beyond your own street." },
      { problem: "Your last SEO report was a list of keywords", solution: "Our report shows what we changed, which pages gained clicks, and how many calls, forms and WhatsApp messages came from search." },
    ],
    services: [
      { name: "Technical SEO", desc: "Indexing, page speed, mobile layout, redirects, duplicate pages and structured data, fixed in order of impact." },
      { name: "Service and Sector Pages", desc: "A page for each service, plus pages for the areas you really cover, written for people and not copied with the sector name swapped." },
      { name: "Google Business Profile", desc: "Categories, services, photos, opening hours, posts and replies to reviews." },
      { name: "Content That Answers Questions", desc: "Guides on price, process and comparisons, which are the questions people ask before they call." },
      { name: "AEO & GEO", desc: "Clear answers and consistent business details, so AI Overviews, ChatGPT and Gemini can read and quote your pages." },
      { name: "Listings and Links", desc: "Relevant directories, partners, suppliers and local organisations. No paid link packages." },
    ],
    faqs: [
      { q: "How much do SEO services cost in Islamabad?", a: `Our SEO starts at ${SEO_PKR} per month for a local business. The price rises with the number of services, pages and areas, and with international targets. You get a written scope after a free review. Plans run month to month with 30 days' notice.` },
      { q: "How long does SEO take to work in Islamabad?", a: "Technical fixes and page improvements go live in the first month. Low-competition local searches often start moving within 2 to 4 months. Competitive searches, such as clinics and real estate, usually take 6 months or more." },
      { q: "Can you guarantee the first position on Google?", a: "No, and nobody can. Google decides the order. We agree a starting baseline with you and report progress against it every month." },
      { q: "Can one website rank in both Islamabad and Rawalpindi?", a: "Yes. Many Islamabad businesses serve both cities. We create a Rawalpindi page only if you really serve customers there, with its own details, because copied pages rarely rank." },
      { q: "Do you have an office in Islamabad?", a: "No. Our office is in Sahiwal, and we work with Islamabad clients by video call and WhatsApp, Monday to Saturday. We haven't published an Islamabad case study yet, so ask for a free review of your site to judge our work first." },
      { q: "What do you need from us to start?", a: "Access to your website, Google Search Console, Google Analytics and Google Business Profile. If you don't have these accounts, we set them up in your name so you always own them." },
    ],
    priceNote: `SEO from ${SEO_PKR}/month`,
    local: {
      heading: "How people in Islamabad search",
      paragraphs: [
        "Islamabad is a planned city, and people use that plan when they search. They add a sector (\"dentist F-7\", \"gym in G-11\"), a housing scheme (\"Bahria Town\", \"DHA\") or simply \"near me\". A website with one general Services page gives Google nothing to match with those searches. The first job is usually to split that page into clear service pages, then add the areas you really cover.",
        "The city also has two kinds of buyer. Families looking for a clinic, school or restaurant choose from Google Maps, photos and reviews. Companies, NGOs and overseas clients hiring a software house or consultant read the website itself: services, team, past work and how to get in touch. We plan the pages for the buyer you want, because the same page rarely convinces both.",
        "Rawalpindi matters too. Many customers live in one city and work in the other, so your profile and pages should say clearly which areas you serve and how far you travel.",
      ],
    },
    demand: {
      heading: "What Islamabad searches for every month",
      intro: "Demand differs a lot by business type. Some large searches are easier to rank for than small ones, which is why we check the numbers before writing a page.",
      columns: DEMAND_COLUMNS,
      rows: [
        { label: "restaurants in islamabad", cells: ["33,100", "44", "Mostly Google Maps and food guides. Reviews and photos matter more than your website."] },
        { label: "rent a car islamabad", cells: ["9,900", "17", "A clear page with cars, daily rates and areas has a real chance."] },
        { label: "skin specialist in islamabad", cells: ["2,900", "35", "Doctor profiles with qualifications, one page per treatment, and patient reviews."] },
        { label: "schools in islamabad", cells: ["2,400", "14", "A campus page with fees, classes, admission dates and location."] },
        { label: "gyms in islamabad", cells: ["2,400", "15", "Google Maps first, then a page with timings, fees and facilities."] },
        { label: "physiotherapist in islamabad", cells: ["1,000", "19", "One page per condition you treat, and home-visit areas if you offer them."] },
        { label: "software houses in islamabad", cells: ["880", "9", "A focused company page and good directory listings."] },
        { label: "event planner islamabad", cells: ["390", "7", "Low competition: real event photos and starting prices can be enough."] },
      ],
      source: "Average monthly searches in Pakistan and keyword difficulty, from Semrush, read on 29 December 2026. Estimates, not guarantees.",
    },
    plan: {
      heading: "Your first 90 days of SEO",
      intro: "What a typical local SEO plan in Islamabad looks like. The exact list depends on what the review finds.",
      steps: [
        { when: "Weeks 1–4", title: "Fix the foundations", items: ["Full site review: indexing, speed, mobile, duplicate pages", "Search Console, Analytics and call or WhatsApp click tracking", "Keyword plan: one page for each important search", "Google Business Profile corrected and completed"] },
        { when: "Weeks 5–8", title: "Build the pages that sell", items: ["Main service pages rewritten or created", "Area information for the sectors you really serve", "Prices, process, photos and FAQs added where buyers need them", "Structured data and internal links"] },
        { when: "Weeks 9–12", title: "Build trust and measure", items: ["Relevant directory listings with the same name, address and phone", "Review requests to every customer, without gifts or filtering", "First guides that answer real customer questions", "Report on clicks, calls and enquiries, and the next quarter's plan"] },
      ],
    },
    areas: ["Blue Area", "F-6", "F-7", "F-8", "F-10", "F-11", "G-9", "G-11", "I-8", "E-11", "DHA Islamabad", "Bahria Town", "Rawalpindi"],
    related: [
      { href: "/agency/digital-marketing-agency-islamabad", label: "Digital marketing agency in Islamabad", text: "Google Ads, Meta Ads, websites and social media for Islamabad businesses." },
      { href: "/agency/digital-marketing-agency-rawalpindi", label: "Digital marketing in Rawalpindi", text: "Local details for Rawalpindi customers." },
      { href: "/blog/how-long-does-seo-take-to-show-results", label: "How long does SEO take?", text: "A realistic timeline, with our own Search Console trend." },
    ],
  },

  /* ─────────────── SEO · KARACHI ─────────────── */
  {
    slug: "seo-services-karachi",
    focus: "seo",
    city: "Karachi",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "SEO Services in Karachi",
    subhead: `Our SEO services in Karachi start at ${SEO_PKR} a month and are built for online stores, clinics, traders and home-service companies. We fix the website, build pages for the products and areas you sell in, and report on orders and enquiries instead of keyword lists.`,
    metaTitle: "SEO Services in Karachi for Local Business",
    metaDescription: `SEO services in Karachi from ${SEO_PKR}/month for online stores, clinics, traders and home services. Technical SEO, local pages, Google Maps. Free review.`,
    heroPoints: ["SEO for stores and Shopify", "Local SEO by area", "Named SEO specialist on your account", "Month to month, 30 days' notice"],
    painPoints: [
      { problem: "Every sale depends on ads", solution: "Category and product pages that rank keep bringing orders on days when the ad budget is off." },
      { problem: "Karachi is too big to rank everywhere", solution: "We start with the areas you deliver to or visit fastest, win those searches, and then expand." },
      { problem: "Marketplaces rank for your own products", solution: "Original descriptions, sizes, prices, delivery times and return terms give Google a reason to show your store as well." },
    ],
    services: [
      { name: "Store and Shopify SEO", desc: "Collection pages, product titles, filters, duplicate URLs, speed and product data for Google's free listings." },
      { name: "Local SEO for Service Companies", desc: "Service and area pages plus a complete Google Business Profile for AC repair, movers, caterers, clinics and similar." },
      { name: "Content for Trade Buyers", desc: "Product range, minimum order, packaging and delivery details that wholesale customers look for before they call." },
      { name: "Technical Fixes", desc: "Crawling, indexing, redirects, mobile speed and structured data." },
      { name: "Urdu and Roman Urdu Research", desc: "Karachi customers mix English, Urdu and Roman Urdu. We check which wording has real demand before writing." },
      { name: "Mentions and Listings", desc: "Trade directories, suppliers, associations and local media that fit your business. No bought links." },
    ],
    faqs: [
      { q: "What do SEO services in Karachi cost?", a: `Our plans start at ${SEO_PKR} per month. A store with hundreds of products or a company covering many areas needs more work, so we quote after a free review. There is no long contract: 30 days' notice is enough.` },
      { q: "Should I hire an SEO expert, a freelancer or an agency?", a: "A good freelancer suits a small, clear task such as fixing titles. An agency makes sense when you need writing, development and SEO together. Ask either one to name the person doing the work, show a sample report and explain how links are built." },
      { q: "Is SEO or Google Ads better for a Karachi business?", a: "Ads bring enquiries this week and stop when the budget stops. SEO takes months and keeps working. If you need sales now, start with a small ads budget and build SEO alongside it." },
      { q: "How long before a Karachi store sees results?", a: "Expect fixes in the first month and early movement on specific, low-competition searches in 2 to 4 months. Broad product searches where marketplaces compete usually take 6 months or longer." },
      { q: "Who will do the SEO work?", a: "Kashif Latif, our web developer and SEO specialist, handles technical SEO and AI-search work, and founder Muhammad Haseeb oversees strategy. Both have public profiles on our team page." },
      { q: "Can we meet in Karachi?", a: "Our office is in Sahiwal, so we work with Karachi clients by video call and WhatsApp. We haven't published a Karachi case study yet. Our portfolio shows the stores and local SEO work we have done elsewhere." },
    ],
    priceNote: `SEO from ${SEO_PKR}/month`,
    local: {
      heading: "Why SEO in Karachi needs a different plan",
      paragraphs: [
        "Karachi behaves like several cities in one. Someone in Korangi will rarely call an AC technician in North Nazimabad, and a caterer in Clifton serves different customers from one in Gulshan-e-Iqbal. For services that travel, the area matters as much as the service, so we choose three or four areas first instead of claiming the whole city on day one.",
        "For online stores the problem is different. You compete with marketplaces that have thousands of similar pages. A small store wins on specific searches: a product with a size, material, model or use. We build collection pages around those and add the details marketplace listings often miss, such as real photos, delivery time inside and outside Karachi, and the return process.",
        "Karachi is also a wholesale city. Traders often have only a Facebook page, yet buyers in other cities search Google for suppliers. A simple site with the product range, minimum order, dispatch details and a WhatsApp button can bring enquiries from across Pakistan.",
      ],
    },
    demand: {
      heading: "Local demand in Karachi, by business type",
      intro: "Use this table to judge whether SEO is worth it for your business. A mid-size search with low difficulty is often a better start than the biggest one.",
      columns: DEMAND_COLUMNS,
      rows: [
        { label: "rent a car karachi", cells: ["6,600", "38", "Fleet and rate pages, plus strong Google Maps reviews."] },
        { label: "dermatologist in karachi", cells: ["3,600", "21", "One page per doctor and treatment, with qualifications and clinic timings."] },
        { label: "schools in karachi", cells: ["3,600", "25", "A page per campus with fees, classes and admission steps."] },
        { label: "packers and movers karachi", cells: ["1,300", "23", "Price examples, areas covered and photos of real moves."] },
        { label: "dentist in karachi", cells: ["1,300", "42", "Competitive: start with your own area and single treatments."] },
        { label: "caterers in karachi", cells: ["720", "21", "Menus with per-head prices and event photos."] },
        { label: "solar panel karachi", cells: ["480", "18", "System sizes, current prices and an honest savings example."] },
        { label: "ac repair karachi", cells: ["320", "21", "Area pages and call tracking. Demand is seasonal, so publish before summer."] },
      ],
      source: "Average monthly searches in Pakistan and keyword difficulty, from Semrush, read on 29 December 2026. Estimates, not guarantees.",
    },
    compare: {
      heading: "SEO or Google Ads: where should you start?",
      intro: "Most Karachi businesses end up using both. The right order depends on how soon you need customers.",
      columns: ["Google Ads", "Social media ads", "SEO"],
      rows: [
        { label: "First enquiries", cells: ["Days", "Days", "Usually months"] },
        { label: "When you stop paying", cells: ["Enquiries stop", "Enquiries stop", "Pages can keep ranking, but need upkeep"] },
        { label: "Best for", cells: ["Urgent services and ready buyers", "New products and visual brands", "Steady demand and high-value searches"] },
        { label: "Main cost", cells: ["Ad budget plus management", "Ad budget plus creative", `Monthly work, from ${SEO_PKR}`] },
      ],
    },
    areas: ["Clifton", "DHA", "Gulshan-e-Iqbal", "Gulistan-e-Jauhar", "North Nazimabad", "PECHS", "Bahadurabad", "Saddar", "Korangi", "Malir"],
    related: [
      { href: "/agency/digital-marketing-agency-karachi", label: "Digital marketing agency in Karachi", text: "Meta Ads, Google Ads, Shopify stores and social media for Karachi brands." },
      { href: "/blog/shopify-seo-rank-store-google-2026", label: "Shopify SEO guide", text: "How to get store collections and products ranking." },
      { href: "/blog/seo-vs-paid-ads-which-first-2026", label: "SEO or paid ads first?", text: "How to split a small budget between the two." },
    ],
  },
  /* ─────────────── SOFTWARE HOUSE · SAHIWAL ─────────────── */
  {
    slug: "software-house-sahiwal",
    focus: "software",
    city: "Sahiwal",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "Software House in Sahiwal",
    subhead:
      "HaadinGlobal is a software house and digital agency in Sahiwal, near Pakpattan Chowk Flyover. We build websites, online stores, school and ISP management systems and WhatsApp automation, and the same team can then bring you customers through SEO and ads.",
    metaTitle: "Software House in Sahiwal: Websites & Portals",
    metaDescription:
      "Software house in Sahiwal for websites, Shopify stores, school and ISP management systems and WhatsApp automation. Visit our office or ask for a free plan.",
    heroPoints: ["Office in Sahiwal, meet in person", "School and ISP systems already built", "You own the software and the data", "Websites, stores and marketing in one team"],
    painPoints: [
      { problem: "Your records live in registers and Excel files", solution: "We replace them with one system where staff can find a student, customer or bill in seconds and you can see the totals." },
      { problem: "The developer disappeared after payment", solution: "You get a written scope, a demo at each stage, and an office in Sahiwal you can walk into." },
      { problem: "Ready-made software doesn't fit how you work", solution: "We build around your own steps, forms and reports, and leave out the screens nobody will use." },
    ],
    services: [
      { name: "Custom Software & Portals", desc: "Management systems for schools, internet providers, offices and shops, with separate logins for staff and managers." },
      { name: "Website Development", desc: "Business websites and landing pages in Next.js and React, fast on mobile and ready for Google." },
      { name: "Shopify & Online Stores", desc: "Stores with cash on delivery, clear product pages and WhatsApp ordering." },
      { name: "WhatsApp & AI Automation", desc: "Automatic replies, lead follow-up and connections between your website, sheets and CRM." },
      { name: "SEO After Launch", desc: "A new website needs to be found. We set up Search Console, page titles and your Google Business Profile." },
      { name: "Branding & Interface Design", desc: "Logo, colours and clean screens your staff can learn quickly." },
    ],
    faqs: [
      { q: "Where is your software house in Sahiwal?", a: "Our office is at Pakpattan Chowk Flyover, near New Bulbul Hotel, Canal View Town, Sahiwal 57000. We are open Monday to Saturday, 9 AM to 5 PM. Message us on WhatsApp at +92 305 4782677 before you visit, so the right person is available." },
      { q: "What software have you built?", a: "A school management system for Royal International School System in Multan (admissions, classes, students and dashboards) and a management portal for an internet service provider in Sahiwal (customers, packages and billing). Both are private systems, and we can show a live demo on request." },
      { q: "How much does a website or software cost?", a: `Business websites start at ${WEB_PKR} and Shopify stores at ${SHOPIFY_PKR}, both one-time. Custom software depends on the number of screens, users and reports, so we quote it in writing after a free call.` },
      { q: "Who owns the code and the data?", a: "You do. The software, the data and the accounts are handed over in your name when the project is complete." },
      { q: "Do you offer jobs or internships in Sahiwal?", a: "Open roles, such as Next.js developer and graphic designer, are listed on our careers page with the way to apply. If your role isn't there, you can still send your CV and links to your work." },
      { q: "Do you work with clients outside Sahiwal?", a: "Yes. We have built a school system for a client in Multan, a digital catalogue for a Sialkot manufacturer, online stores for Saudi brands and a website for a Dubai company. We work by video call and WhatsApp, and take projects from Okara, Pakpattan and other nearby cities too." },
    ],
    priceNote: `Websites from ${WEB_PKR} one-time · software quoted after a free call`,
    local: {
      heading: "Software for Sahiwal's schools, shops and service companies",
      paragraphs: [
        "Most organisations in Sahiwal don't need a huge system. A school needs admissions, classes and student records in one place. An internet provider needs customers, packages and monthly bills. A distributor needs stock and outstanding payments. We start with the one task that wastes the most time, build that first, and add the rest after your staff are using it.",
        "Working with a local software house has a practical advantage: we can sit with the person who fills in the registers today and copy how the work is really done. Training is easier too, because it can happen at your office or ours.",
        "We are also a marketing agency. If your new website or store needs customers, the same team can handle Google, Facebook and WhatsApp, so you don't have to explain your business twice.",
      ],
    },
    industriesHeading: "Systems we build",
    industries: [
      { name: "Schools & academies", detail: "Admissions, classes, student records and dashboards. We built this for Royal International School System." },
      { name: "Internet service providers", detail: "Customers, packages and billing in one dashboard. We built this for a Sahiwal ISP." },
      { name: "Shops & distributors", detail: "Stock, orders and customer balances, built to match your process." },
      { name: "Clinics & offices", detail: "Appointments, customer records and simple reports for the owner." },
    ],
    plan: {
      heading: "How a software project runs",
      intro: "You see working screens early, so changes are cheap. We agree the dates with you once the scope is clear.",
      steps: [
        { when: "Step 1", title: "Understand and write the scope", items: ["Free meeting at our office or on a video call", "List of screens, users and reports", "Fixed scope and price in writing"] },
        { when: "Step 2", title: "Build and show", items: ["Main screen first, with your real examples", "Demo at each stage and your changes noted", "Testing on phones and office computers"] },
        { when: "Step 3", title: "Launch and hand over", items: ["Your existing records moved in", "Staff training", "Logins, code and data handed over in your name"] },
      ],
    },
    areas: ["Sahiwal city", "Farid Town", "Canal View Town", "Chichawatni", "Harappa", "Okara", "Pakpattan", "Arifwala"],
    related: [
      { href: "/portfolio", label: "Our projects", text: "The school system, ISP portal, stores and websites we have built." },
      { href: "/agency/digital-marketing-agency-sahiwal", label: "Digital marketing in Sahiwal", text: "Google Maps, SEO and ads for local businesses." },
      { href: "/careers", label: "Careers at HaadinGlobal", text: "Open developer, design and marketing roles." },
    ],
  },
];

/* ─────────────── RIYADH ─────────────── */
export const RIYADH_LANDING: Landing = {
  slug: "digital-marketing-agency-riyadh",
  city: "Riyadh",
  country: "Saudi Arabia",
  countryCode: "SA",
  currency: "$",
  headline: "Digital Marketing Agency in Riyadh",
  subhead:
    "HaadinGlobal is a remote digital marketing agency for Riyadh businesses. We build Arabic and English websites, run SEO, Google and Meta Ads, and manage social media and WhatsApp for online stores and service companies, with calls in Riyadh working hours.",
  metaTitle: "Digital Marketing Agency in Riyadh, KSA",
  metaDescription:
    "Digital marketing agency for Riyadh businesses: Arabic and English SEO, Google and Meta Ads, websites, social media and WhatsApp replies. Free plan.",
  heroPoints: ["Arabic and English, planned separately", "Two Saudi online stores managed since 2026", "SEO, ads, website and WhatsApp in one team", `Management from $${STARTING_PRICE.usd}/month`],
  painPoints: [
    { problem: "Your site is in English, but your customers search in Arabic", solution: "We research Arabic searches on their own and build right-to-left pages for them, instead of translating the English page word for word." },
    { problem: "WhatsApp messages wait for hours", solution: "Quick answers to common questions, a clear handover to your team, and follow-up on people who asked for a price." },
    { problem: "You advertise to all of Saudi Arabia but serve only Riyadh", solution: "Ads limited to the districts you cover and pages that name them, so the budget goes to customers you can reach." },
  ],
  services: [
    { name: "SEO in Arabic & English", desc: "Separate keyword research for each language, with pages for the services and districts you cover." },
    { name: "Google Ads", desc: "Search campaigns for people in Riyadh who are ready to book, with calls and WhatsApp clicks tracked." },
    { name: "Meta Ads", desc: "Instagram and Facebook campaigns in Arabic and English for stores and services." },
    { name: "Website Development", desc: "Fast bilingual websites with proper right-to-left layouts and clear contact buttons." },
    { name: "Shopify & Online Stores", desc: "Store setup, Arabic product content, payment options and delivery information." },
    { name: "Social Media & WhatsApp", desc: "Content, posting and replies to comments and messages, as we do for two Saudi online stores." },
  ],
  faqs: [
    { q: "Do you have an office in Riyadh?", a: "No. We are based in Sahiwal, Pakistan, and serve Riyadh clients remotely by video call and WhatsApp. If you need a team on site for shoots, events or government tenders, a Riyadh agency is a better fit." },
    { q: "Which Saudi businesses have you worked with?", a: "We manage the online presence of Marshan Store (home appliances) and Celibery (tech accessories), two Saudi online stores, and are building the website and SEO for Abdulla Events, an event-rental company. The two store case studies are on our site." },
    { q: "How much does digital marketing cost in Riyadh with HaadinGlobal?", a: `Management starts from $${STARTING_PRICE.usd} per month and SEO from ${SEO_USD} per month. Ad budget is separate and paid directly to Google or Meta. You get a written quote after a free review.` },
    { q: "Should my website be in Arabic, English or both?", a: "For most consumer services in Riyadh, Arabic comes first because that is where most of the searches are. English is worth adding if you serve expatriates or companies. Each language needs its own pages, linked with hreflang tags." },
    { q: "What are your working hours in Riyadh time?", a: "Monday to Saturday, 7 am to 3 pm Riyadh time. Sunday is a working day in Saudi Arabia but our day off, so messages sent on Sunday are answered on Monday morning." },
    { q: "How soon will we see results?", a: "Ads usually give useful data within 2 to 4 weeks. SEO for specific, low-competition searches often moves in 2 to 4 months, and competitive ones take 6 months or more. Nobody can guarantee rankings." },
  ],
  priceNote: `Packages from $${STARTING_PRICE.usd}/month + ad budget`,
  local: {
    heading: "Marketing to customers in Riyadh",
    paragraphs: [
      "The biggest mistake we see is planning in English and translating later. In Riyadh, some everyday services are searched almost entirely in Arabic. The table below shows it: the Arabic search for a cleaning company has about 14,800 searches a month, while the English one has about 40. A business that only has English pages is invisible to most of that demand.",
      "Riyadh is also spread out, and customers want to know that you come to their side of the city. Pages and ads should name the districts you serve, such as Al Olaya, Al Malqa, Al Narjis or Al Yasmin, and give a realistic arrival or delivery time. That filters out calls you can't serve.",
      "Timing matters. The Saudi working week runs Sunday to Thursday, and shopping and browsing hours move late into the night during Ramadan. We schedule posts, ad budgets and reply cover around that calendar instead of a Monday-to-Friday one.",
      "If your business sells across the Kingdom and not only in the capital, our Saudi Arabia page is the better place to start.",
    ],
  },
  industriesHeading: "Who we're a good fit for in Riyadh",
  industries: [
    { name: "Home services", detail: "Cleaning, furniture moving and maintenance companies that need Arabic pages and tracked calls." },
    { name: "Online stores", detail: "Riyadh brands that want one team for store content, ads, social media and WhatsApp orders." },
    { name: "Clinics", detail: "Treatment and doctor pages in both languages, with simple booking by phone or WhatsApp." },
    { name: "Event and equipment rental", detail: "Item and district pages with real photos, similar to our Abdulla Events project." },
  ],
  demand: {
    heading: "Arabic or English? What Riyadh really searches",
    intro: "The same service, searched in two languages. This is why we plan Arabic and English separately.",
    columns: ["Arabic searches a month", "English searches a month", "What it means"],
    rows: [
      { label: "Cleaning company", cells: ["14,800 (شركة تنظيف بالرياض)", "40 (cleaning company riyadh)", "Arabic pages first. English adds very little."] },
      { label: "Restaurants", cells: ["22,200 (مطاعم الرياض)", "9,900 (restaurants in riyadh)", "Both languages are worth it, starting with Google Maps."] },
      { label: "Dentist", cells: ["1,000 (عيادة اسنان الرياض)", "390 (dentist riyadh)", "Arabic leads, and English still brings useful patients."] },
      { label: "Marketing agency", cells: ["320 (شركات التسويق في الرياض)", "590 (marketing agency riyadh)", "Business buyers often search in English."] },
    ],
    source: "Average monthly searches in Saudi Arabia, from Semrush, read on 29 December 2026. Estimates for these exact phrases only.",
  },
  plan: {
    heading: "Your first 90 days with us",
    intro: "A typical start for a Riyadh service company or online store. We adjust it after the free review.",
    steps: [
      { when: "Days 1–20", title: "Research in two languages", items: ["Website, Google Business Profile and social media review", "Arabic and English keyword lists, kept separate", "Tracking for calls, WhatsApp clicks and orders"] },
      { when: "Days 21–50", title: "Launch the essentials", items: ["Arabic and English pages for your best services", "One Google or Meta campaign for the districts you serve", "Saved WhatsApp replies for price, area and timing questions"] },
      { when: "Days 51–90", title: "Improve with real data", items: ["Budget moved to the ads and districts that bring customers", "New pages from the questions customers ask", "Review requests to every customer and a monthly report"] },
    ],
  },
  areas: ["Al Olaya", "Al Malqa", "Al Narjis", "Al Yasmin", "Al Sulimaniyah", "Al Malaz", "Hittin", "King Abdullah Financial District"],
  related: [
    { href: "/agency/digital-marketing-agency-saudi-arabia", label: "Digital marketing in Saudi Arabia", text: "For businesses that sell in Jeddah, Dammam and across the Kingdom." },
    { href: "/case-studies/marshan-store", label: "Marshan Store case study", text: "How we run a Saudi home-appliance store's online presence." },
    { href: "/case-studies/celibery", label: "Celibery case study", text: "Arabic and English content for a Saudi tech-accessories brand." },
  ],
};
