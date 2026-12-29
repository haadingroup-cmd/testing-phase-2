/**
 * City landing content for Pakistan and Qatar (/agency/[slug]).
 *
 * Each city has its own local section, industries, areas and FAQs so the pages
 * are genuinely different (Google had flagged them as near-duplicates).
 * Keyword targets come from Semrush (PK and QA databases, 2026-12-13), e.g.
 * "seo services in lahore" 3,600/mo, "seo company in qatar" 1,900/mo.
 * Only Sahiwal has an office; every other city is served online.
 */
import type { Landing } from "./landings";
import { SERVICES, STARTING_PRICE } from "./services";

const svc = (id: string) => SERVICES.find((s) => s.id === id)!;
const pkr = (id: string) => `PKR ${svc(id).pricePkr.toLocaleString("en-US")}`;
const usd = (id: string) => `$${svc(id).priceUsd.toLocaleString("en-US")}`;

const PK_PRICE_NOTE = `Plans from PKR ${STARTING_PRICE.pkr.toLocaleString("en-US")}/month + ad budget`;

const priceFaq = (city: string) => ({
  q: `How much do digital marketing and SEO services cost in ${city}?`,
  a: `Our monthly plans start at ${pkr("meta-ads")} for Meta Ads management, ${pkr("google-ads")} for Google Ads and ${pkr("seo")} for SEO. A business website starts at ${pkr("web-development")} (one-time). Ad budgets are paid directly to Facebook or Google. Plans run month to month with 30 days' notice to cancel.`,
});

export const PK_LANDINGS: Landing[] = [
  /* ─────────────── SAHIWAL (office) ─────────────── */
  {
    slug: "digital-marketing-agency-sahiwal",
    city: "Sahiwal",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "Digital Marketing Agency & SEO Services in Sahiwal",
    subhead:
      "HaadinGlobal is headquartered in Sahiwal, near Pakpattan Chowk Flyover. We help Sahiwal shops, schools, clinics, dairy and agri businesses and online sellers get customers from Google, Facebook, Instagram and WhatsApp, with a team you can meet in person.",
    metaTitle: "Digital Marketing & SEO Agency in Sahiwal",
    metaDescription:
      "Local Sahiwal team near Pakpattan Chowk Flyover: SEO, Google Maps ranking, Meta & Google Ads and websites for shops, clinics and academies. Free plan.",
    heroPoints: ["Office in Sahiwal, meet in person", "Google Maps & local SEO", "Meta & Google Ads that bring calls", "Reply on WhatsApp within 24 hours"],
    painPoints: [
      { problem: "Customers in Sahiwal can't find you on Google Maps", solution: "We set up and optimise your Google Business Profile, categories, photos and reviews so you appear when people search 'near me' in Sahiwal." },
      { problem: "Boosted posts get likes but no buyers", solution: "We replace boosts with campaigns targeted at Sahiwal, Okara, Pakpattan and Chichawatni, built to bring calls and WhatsApp messages." },
      { problem: "Your Facebook page is your only website", solution: "A fast, mobile-friendly website in English and Urdu gives you a home you own and a place Google can rank." },
    ],
    services: [
      { name: "Local SEO & Google Maps", desc: "Rank for searches like 'school in Sahiwal' or 'clinic near me' on Google Search and Maps." },
      { name: "Meta Ads (Facebook & Instagram)", desc: "Ads aimed at Sahiwal division with Urdu creatives and WhatsApp buttons, so enquiries come straight to your phone." },
      { name: "Google Ads", desc: "Show up first when someone in Sahiwal searches for exactly what you sell." },
      { name: "Website Development", desc: "A business website or online store you own, built to turn visitors into calls and orders." },
      { name: "Social Media Management", desc: "Regular posts, Reels and replies in Urdu and English, so your page always looks active." },
      { name: "Branding & Design", desc: "Logo, signboard-ready artwork and ad creatives that make a local business look established." },
    ],
    faqs: [
      { q: "Where is HaadinGlobal's office in Sahiwal?", a: "Our office is at Pakpattan Chowk Flyover, near New Bulbul Hotel, Canal View Town, Sahiwal 57000 (Google plus code M439+5P4). We are open Monday to Saturday, 9 AM to 5 PM. You can visit us or talk on WhatsApp at +92 305 4782677." },
      { q: "Which is the best digital marketing agency in Sahiwal?", a: "Choose an agency that shows real client work, tells you prices upfront, gives you ownership of your ad accounts and website, and reports results monthly. HaadinGlobal is based in Sahiwal and does all four; you can see our projects on the portfolio page before you decide." },
      priceFaq("Sahiwal"),
      { q: "Can you help a small shop or academy in Sahiwal?", a: "Yes. Most local businesses start with a Google Business Profile, a simple website and a small Meta Ads budget. We size the plan to your budget and grow it as the results come in." },
      { q: "How long does local SEO take in Sahiwal?", a: "Google Maps improvements often show within 4 to 8 weeks because local competition is lower than in Lahore or Karachi. Website SEO usually takes 3 to 6 months to bring steady traffic." },
    ],
    priceNote: PK_PRICE_NOTE,
    local: {
      heading: "Digital marketing in Sahiwal: what works",
      paragraphs: [
        "Sahiwal is a division headquarters with a strong dairy and farming economy, a growing number of private schools, colleges and clinics, and busy markets around the city centre and Farid Town. Most buyers here search on their phone and contact a business on WhatsApp, so the winning setup is simple: be on Google Maps, look active on Facebook and Instagram, and answer quickly.",
        "Because few Sahiwal businesses invest in SEO yet, the competition for searches such as 'digital marketing agency in Sahiwal', 'school in Sahiwal' or 'clinic in Sahiwal' is still low. A business that sets up its Google Business Profile properly, collects reviews and publishes a clear website can reach the top of local results much faster than in a big city.",
        "Ads work best when they are targeted at Sahiwal division as a whole, including Chichawatni, Okara and Pakpattan, with Urdu creatives and a WhatsApp button rather than a long form.",
      ],
    },
    industries: [
      { name: "Schools, academies & colleges", detail: "Admission campaigns timed to the academic calendar, with Google Maps listings parents can find." },
      { name: "Clinics & labs", detail: "Local SEO for 'doctor near me' searches and appointment enquiries on WhatsApp." },
      { name: "Dairy, livestock & agri inputs", detail: "Facebook and WhatsApp marketing to farmers and dealers across the division." },
      { name: "Shops, boutiques & online sellers", detail: "Product Reels, offers and Meta Ads that bring orders, plus a simple online store." },
    ],
    areas: ["Canal View Town", "Farid Town", "Civil Lines", "Chichawatni", "Harappa", "Kamir", "Noor Shah"],
    related: [
      { href: "/agency/software-house-sahiwal", label: "Software house in Sahiwal", text: "Websites, school and ISP management systems, and WhatsApp automation." },
      { href: "/blog/local-seo-guide-small-business-pakistan", label: "Local SEO guide", text: "How a small business can get on Google Maps, step by step." },
      { href: "/portfolio", label: "Our projects", text: "Work for Sahiwal, Multan, Sialkot and clients abroad." },
    ],
  },

  /* ─────────────── LAHORE ─────────────── */
  {
    slug: "digital-marketing-agency-lahore",
    city: "Lahore",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "SEO Services & Digital Marketing Agency in Lahore",
    subhead:
      "HaadinGlobal provides SEO services, Meta and Google Ads, websites and social media management for Lahore businesses: fashion and lifestyle brands, restaurants, real estate, clinics, schools and e-commerce stores. One team, monthly plans and reports you can understand.",
    metaTitle: "SEO Services & Digital Marketing in Lahore",
    metaDescription:
      "SEO services, Meta & Google Ads, websites and social media for Lahore brands, restaurants, clinics and real estate. Clear monthly prices. Free strategy call.",
    heroPoints: ["SEO for competitive Lahore searches", "Meta & Google Ads for brands", "Websites & Shopify stores", "Monthly plans, clear reports"],
    painPoints: [
      { problem: "Your competitors outrank you in a crowded city", solution: "We find the searches you can realistically win in Lahore (by area, service and product), then build pages and links to rank for them." },
      { problem: "Ad costs keep rising on Instagram", solution: "Better creatives, tighter audiences and retargeting lower your cost per order, and we pause what doesn't sell." },
      { problem: "Lots of DMs, few confirmed orders", solution: "Faster replies, clear prices and a website checkout or WhatsApp flow that turns chats into confirmed orders." },
    ],
    services: [
      { name: "SEO Services in Lahore", desc: "Technical SEO, area pages (DHA, Gulberg, Johar Town), content and links to rank for high-intent Lahore searches." },
      { name: "Meta Ads for Lahore Brands", desc: "Instagram and Facebook campaigns with catalogue ads and retargeting for fashion, food and lifestyle brands." },
      { name: "Google Ads", desc: "Search and Performance Max campaigns for services people book, such as clinics, property and education." },
      { name: "Website & Shopify Development", desc: "Fast stores and business websites built for mobile shoppers and Google." },
      { name: "Social Media Management", desc: "Content calendars, Reels, influencer-style content and comment and DM replies." },
      { name: "AEO & GEO", desc: "Structured answers and brand mentions so your business appears in Google AI Overviews and ChatGPT." },
    ],
    faqs: [
      { q: "What do SEO services in Lahore include?", a: "A technical audit and fixes, keyword research for Lahore searches, optimised service and area pages, Google Business Profile optimisation, content, and link building, with a monthly report on rankings, traffic and enquiries." },
      priceFaq("Lahore"),
      { q: "How long does SEO take to work in Lahore?", a: "Lahore is one of Pakistan's most competitive search markets. Expect early movement in 2 to 3 months and meaningful traffic in 4 to 6 months for local service searches; broad terms such as 'clothing brand' take longer." },
      { q: "Which is the best digital marketing agency in Lahore?", a: "The right agency for you shows real client work, quotes prices upfront, keeps your ad accounts and website in your name and reports monthly. Compare a few on those points. HaadinGlobal does all of them and offers a free strategy call so you can judge for yourself." },
      { q: "Do you have an office in Lahore?", a: "Our office is in Sahiwal. We work with Lahore businesses online, on WhatsApp and video calls, which keeps our prices lower than agencies paying Gulberg rents." },
      { q: "Do you teach digital marketing courses in Lahore?", a: "No. We are an agency that runs marketing for businesses. If you want to learn, our blog shares practical guides on SEO, ads and websites for free." },
    ],
    priceNote: PK_PRICE_NOTE,
    local: {
      heading: "Digital marketing in Lahore: what works",
      paragraphs: [
        "Lahore is Pakistan's fashion, food and education capital, which makes it one of the toughest markets online. Searches such as 'SEO services in Lahore' (about 3,600 a month) and 'digital marketing agency in Lahore' are contested by hundreds of agencies, and Instagram feeds are full of local brands competing for the same shoppers.",
        "What works here is focus. Instead of chasing one broad keyword, we build pages for the services and areas customers actually search, such as DHA, Gulberg, Johar Town, Bahria Town and Model Town, and support them with Google Business Profile reviews and local links. On social media, brands win with consistent Reels, honest product videos, quick replies and retargeting of people who already engaged.",
        "For restaurants and retail, Google Maps and Instagram drive most visits. For clinics, schools and real estate, Google Search and lead forms work better. We choose the channel by what your Lahore customer does before buying.",
      ],
    },
    industries: [
      { name: "Fashion & lifestyle brands", detail: "Instagram and Meta catalogue ads, Shopify stores and influencer-style Reels." },
      { name: "Restaurants & cafés", detail: "Google Maps ranking, food Reels and offers for MM Alam Road and DHA diners." },
      { name: "Real estate", detail: "Google lead campaigns and project landing pages for DHA, Bahria Town and new societies." },
      { name: "Clinics & education", detail: "Local SEO and search ads for appointments and admissions." },
    ],
    areas: ["DHA", "Gulberg", "Johar Town", "Model Town", "Bahria Town", "Wapda Town", "Cantt", "Valencia"],
  },

  /* ─────────────── KARACHI ─────────────── */
  {
    slug: "digital-marketing-agency-karachi",
    city: "Karachi",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "Digital Marketing Agency in Karachi",
    subhead:
      "HaadinGlobal helps Karachi e-commerce brands, retailers, wholesalers, real estate and service businesses grow with SEO, Meta and Google Ads, Shopify stores and social media management, run as one plan with monthly reporting.",
    metaTitle: "Digital Marketing Agency in Karachi",
    metaDescription:
      "Digital marketing agency for Karachi e-commerce, retail and real estate: Meta & Google Ads, Shopify stores and social media. Clear monthly prices. Free call.",
    heroPoints: ["Built for e-commerce & retail", "Social media run by one team", "Meta & Google Ads with ROAS tracking", "Shopify & websites"],
    painPoints: [
      { problem: "High ad spend, thin margins", solution: "We track every order back to the ad, cut losing campaigns quickly and scale only what is profitable." },
      { problem: "Too many cash-on-delivery returns", solution: "Clear product pages, order confirmation on WhatsApp and better-targeted audiences reduce fake and returned COD orders." },
      { problem: "Your store gets no free traffic from Google", solution: "Shopify SEO, collection pages and product content that rank for what Karachi and Pakistan shoppers search." },
    ],
    services: [
      { name: "E-commerce & Shopify Growth", desc: "Store setup, speed, product pages and checkout improvements that raise conversion." },
      { name: "Meta Ads", desc: "Catalogue, retargeting and creative-testing campaigns tracked with Pixel and Conversions API." },
      { name: "SEO Services in Karachi", desc: "Technical, on-page and local SEO for stores and service businesses across the city." },
      { name: "Google Ads", desc: "Search, Shopping and Performance Max for buyers ready to order." },
      { name: "Social Media Management", desc: "Daily content, Reels and fast replies to comments and DMs." },
      { name: "WhatsApp & AI Automation", desc: "Order confirmation, FAQs and lead follow-up on WhatsApp, so no customer waits." },
    ],
    faqs: [
      { q: "Do you work with e-commerce brands in Karachi?", a: "Yes. E-commerce is one of our main specialities: Shopify stores, Meta catalogue ads, Google Shopping and SEO for product and collection pages, with reporting on orders, cost per purchase and ROAS." },
      priceFaq("Karachi"),
      { q: "How can I reduce cash-on-delivery returns?", a: "Confirm every order on WhatsApp before dispatch, show clear sizes, prices and delivery times, avoid audiences that order impulsively, and offer a small discount for advance payment. We set these up as part of e-commerce management." },
      { q: "How long does SEO take in Karachi?", a: "For local service searches, expect early results in 2 to 3 months and solid traffic in 4 to 6 months. Store SEO for product searches builds steadily as pages, reviews and links grow." },
      { q: "Do you have an office in Karachi?", a: "No. Our office is in Sahiwal and we work with Karachi clients online. Calls are on WhatsApp or video, and you get a monthly report and a review meeting." },
    ],
    priceNote: PK_PRICE_NOTE,
    local: {
      heading: "Digital marketing in Karachi: what works",
      paragraphs: [
        "Karachi is Pakistan's largest city, its main port and the centre of its e-commerce, wholesale and corporate business. 'Digital marketing agency in Karachi' is searched about 1,300 times a month, and buyers here compare quickly, so speed, price clarity and trust decide who gets the order.",
        "For online stores, the biggest wins are usually not more traffic but better conversion: faster mobile pages, honest product photos, WhatsApp order confirmation and retargeting of visitors who did not buy. For service businesses in Clifton, DHA, Gulshan-e-Iqbal or North Nazimabad, local SEO and Google Search ads bring enquiries from people who are ready to act.",
        "Because the market is large, we start with one profitable channel, prove it with numbers, then add the next, instead of spreading a small budget thin across every platform.",
      ],
    },
    industries: [
      { name: "E-commerce & D2C brands", detail: "Shopify, Meta catalogue ads, Google Shopping and COD return reduction." },
      { name: "Wholesale & B2B", detail: "Google Search ads, catalogue websites and WhatsApp lead handling for trade buyers." },
      { name: "Real estate & builders", detail: "Project pages and lead campaigns with call and WhatsApp tracking." },
      { name: "Food & services", detail: "Google Maps, delivery-focused offers and Instagram content." },
    ],
    areas: ["Clifton", "DHA", "Gulshan-e-Iqbal", "North Nazimabad", "PECHS", "Saddar", "Gulistan-e-Jauhar", "Korangi"],
  },

  /* ─────────────── ISLAMABAD ─────────────── */
  {
    slug: "digital-marketing-agency-islamabad",
    city: "Islamabad",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "Digital Marketing Agency in Islamabad",
    subhead:
      "HaadinGlobal is a digital marketing agency for Islamabad businesses, with Google and Meta Ads, websites, SEO and social media in one team: software and IT firms, clinics, consultants, real estate, restaurants, schools and organisations that need to look credible online.",
    metaTitle: "Digital Marketing Agency in Islamabad",
    metaDescription:
      "Digital marketing agency for Islamabad IT firms, clinics, consultants and real estate: Google & Meta Ads, websites, SEO and social media. Free strategy call.",
    heroPoints: ["Google Ads for high-value leads", "Serving Islamabad & Rawalpindi", "Professional websites", "B2B & corporate marketing"],
    painPoints: [
      { problem: "Your website doesn't match the quality of your work", solution: "A fast, professional website with clear services, case studies and contact paths that builds trust with corporate and international clients." },
      { problem: "Leads are expensive and inconsistent", solution: "Google Search campaigns on high-intent keywords plus SEO, so leads come from people already looking for your service." },
      { problem: "You serve international clients but rank nowhere abroad", solution: "English content, AEO and GEO so your firm shows up in Google and AI assistants for the markets you sell to." },
    ],
    services: [
      { name: "SEO Services in Islamabad", desc: "Technical SEO, service and sector pages, local SEO for sectors such as F-7, F-10 and E-11, and link building." },
      { name: "Google Ads", desc: "Search campaigns for consultancies, clinics, education and real estate, tracked to calls and forms." },
      { name: "B2B & LinkedIn Presence", desc: "Company page content and thought-leadership posts for IT and consulting firms." },
      { name: "Website Development", desc: "Corporate websites and landing pages that load fast and read well on any device." },
      { name: "Meta Ads & Social Media", desc: "Instagram and Facebook for restaurants, retail and consumer brands." },
      { name: "AEO & GEO", desc: "Answer-first content and entity signals so ChatGPT and Google AI Overviews mention you." },
    ],
    faqs: [
      priceFaq("Islamabad"),
      { q: "Do you work with IT and software companies in Islamabad?", a: "Yes. We build websites, SEO and LinkedIn presence for IT and consulting firms selling to clients in the UK, US and Gulf, including AEO and GEO so they appear in AI search." },
      { q: "Which channel should an Islamabad business start with?", a: "If people already search for your service, start with Google Search ads and a clear landing page, and build SEO alongside them. If you sell something visual, such as food, fashion or interiors, start with Instagram and Facebook. We recommend one channel first and add the next once the numbers are clear." },
      { q: "Do you also cover Rawalpindi?", a: "Yes. Most Islamabad campaigns also target Rawalpindi, Bahria Town and DHA, and we have a dedicated Rawalpindi page with local details." },
      { q: "Do you have an office in Islamabad?", a: "Our office is in Sahiwal. We work with Islamabad clients online with scheduled calls, monthly reports and review meetings." },
    ],
    priceNote: PK_PRICE_NOTE,
    local: {
      heading: "Digital marketing in Islamabad: what works",
      paragraphs: [
        "Islamabad is Pakistan's capital and home to IT and software houses, consultancies, NGOs and embassies, private hospitals, universities and a fast-growing restaurant and retail scene. 'Digital marketing agency in Islamabad' is searched about 720 times a month, and many of these buyers are companies, not just consumers.",
        "That changes the approach. B2B and professional clients judge you on your website, your reviews and whether you appear when they search, so SEO, Google Search ads and a credible site come first. For restaurants, cafés and retail in sectors such as F-6, F-7 and Blue Area, Google Maps and Instagram matter more.",
        "Many Islamabad firms also sell abroad. We help them rank and appear in AI answers for UK, US and Gulf searches, not only for local ones.",
      ],
    },
    industries: [
      { name: "IT, software & consulting", detail: "Websites, SEO, LinkedIn and AI-search visibility for international clients." },
      { name: "Clinics & hospitals", detail: "Local SEO and Google Ads for appointments and specialist searches." },
      { name: "Real estate", detail: "Lead campaigns and project pages for DHA, Bahria Town and new projects." },
      { name: "Restaurants & retail", detail: "Google Maps, Instagram content and offers for F-6, F-7 and E-11 customers." },
    ],
    areas: ["Blue Area", "F-6", "F-7", "F-10", "E-11", "G-11", "DHA Islamabad", "Bahria Town", "Gulberg Greens"],
  },

  /* ─────────────── RAWALPINDI ─────────────── */
  {
    slug: "digital-marketing-agency-rawalpindi",
    city: "Rawalpindi",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "Digital Marketing Agency & SEO Services in Rawalpindi",
    subhead:
      "HaadinGlobal helps Rawalpindi retailers, wholesalers, clinics, academies, restaurants and property businesses get customers from Google, Facebook, Instagram and WhatsApp, with local SEO, ads and websites on clear monthly plans.",
    metaTitle: "Digital Marketing & SEO Agency in Rawalpindi",
    metaDescription:
      "Digital marketing and SEO services in Rawalpindi for shops, clinics, academies and property dealers: Google Maps, Meta Ads and websites. Free strategy call.",
    heroPoints: ["Local SEO & Google Maps", "Meta Ads in Urdu & English", "Websites for retail & services", "Twin-city targeting"],
    painPoints: [
      { problem: "Shoppers walk past you to the next market", solution: "Google Maps optimisation, reviews and photos so you are the shop they find first when they search nearby." },
      { problem: "Admissions or bookings rely on word of mouth", solution: "Seasonal Meta and Google campaigns that bring a steady flow of enquiries to WhatsApp." },
      { problem: "You compete with Islamabad businesses online", solution: "Twin-city targeting and Rawalpindi-specific pages so local customers see you, not a competitor across the city." },
    ],
    services: [
      { name: "Local SEO & Google Maps", desc: "Rank in Saddar, Satellite Town, Bahria Town and the rest of Rawalpindi for 'near me' searches." },
      { name: "Meta Ads", desc: "Facebook and Instagram campaigns with Urdu creatives and WhatsApp click-to-chat." },
      { name: "SEO Services", desc: "Website SEO for the services Rawalpindi customers search, from tuition to dental care." },
      { name: "Google Ads", desc: "Search ads for urgent and high-value services that people book online." },
      { name: "Website Development", desc: "Mobile-first websites that load quickly on 4G and turn visits into calls." },
      { name: "Social Media Management", desc: "Regular posts, Reels and replies that keep your page active and trusted." },
    ],
    faqs: [
      { q: "What do SEO services in Rawalpindi include?", a: "Google Business Profile optimisation, local keyword research, optimised website pages, reviews strategy, local citations and a monthly report on rankings, calls and messages." },
      priceFaq("Rawalpindi"),
      { q: "Can you target both Rawalpindi and Islamabad?", a: "Yes. We can target the twin cities together or separately, depending on where your customers come from and how far they will travel." },
      { q: "How fast can a Rawalpindi shop get more customers?", a: "Meta and Google Ads can bring enquiries within the first 1 to 2 weeks of launch. Google Maps improvements usually show within 1 to 2 months." },
      { q: "Do you have an office in Rawalpindi?", a: "Our office is in Sahiwal. We work with Rawalpindi businesses online, on WhatsApp and video calls." },
    ],
    priceNote: PK_PRICE_NOTE,
    local: {
      heading: "Digital marketing in Rawalpindi: what works",
      paragraphs: [
        "Rawalpindi is a trading city: Raja Bazaar, Saddar and Commercial Market draw shoppers from across the region, and academies, clinics and property dealers serve a large population that searches on mobile before it visits. 'Digital marketing agency in Rawalpindi' is searched about 390 times a month, with little real competition from local agencies.",
        "For most Rawalpindi businesses the fastest return comes from Google Maps and a few well-targeted Meta campaigns with a WhatsApp button. Academies and schools do best with seasonal admission campaigns, and property dealers with lead forms and project pages for Bahria Town and DHA.",
        "Because Islamabad is next door, we set clear targeting so your ads reach customers who will actually come to you, instead of paying for clicks from across the twin cities.",
      ],
    },
    industries: [
      { name: "Retail & wholesale", detail: "Google Maps, product Reels and offers for Saddar, Raja Bazaar and Commercial Market shops." },
      { name: "Academies & schools", detail: "Admission campaigns and Google listings parents and students can find." },
      { name: "Clinics & labs", detail: "Local SEO and search ads for appointments." },
      { name: "Property dealers", detail: "Lead campaigns and listing pages for Bahria Town and DHA." },
    ],
    areas: ["Saddar", "Satellite Town", "Commercial Market", "Bahria Town", "DHA", "Chaklala", "Westridge", "Gulraiz"],
  },

  /* ─────────────── FAISALABAD ─────────────── */
  {
    slug: "digital-marketing-agency-faisalabad",
    city: "Faisalabad",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "Digital Marketing Agency & SEO Services in Faisalabad",
    subhead:
      "HaadinGlobal helps Faisalabad textile manufacturers, exporters, home-textile brands, retailers and local services win buyers online, with export-ready websites, SEO, Google and Meta Ads and social media.",
    metaTitle: "Digital Marketing & SEO Agency in Faisalabad",
    metaDescription:
      "Websites, SEO and Google Ads for Faisalabad textile exporters, home-textile brands and local shops. Reach buyers in Pakistan and abroad. Free strategy call.",
    heroPoints: ["Export-ready B2B websites", "SEO for international buyers", "Meta Ads for textile brands", "Local SEO for Faisalabad shops"],
    painPoints: [
      { problem: "Buyers abroad can't find your mill or factory", solution: "An English B2B website with product catalogues, certifications and enquiry forms, optimised for buyer searches in the UK, US, Europe and the Gulf." },
      { problem: "Your retail brand sells only in the bazaar", solution: "A Shopify store and Meta catalogue ads to sell lawn, bedding and home textiles across Pakistan." },
      { problem: "Enquiries come from brokers, not end buyers", solution: "Google Ads and SEO aimed at the exact products and quantities direct buyers search for." },
    ],
    services: [
      { name: "B2B & Export Websites", desc: "Catalogue websites with product specs, MOQ and enquiry forms, built for international buyers." },
      { name: "SEO for Manufacturers", desc: "Rank for product searches such as 'towel manufacturer Pakistan' in the markets you export to." },
      { name: "Google Ads", desc: "Search campaigns for B2B buyers and high-value local services." },
      { name: "Shopify & E-commerce", desc: "Online stores for lawn, bedding and home-textile brands selling across Pakistan." },
      { name: "Meta Ads", desc: "Catalogue and seasonal campaigns for fashion and home-textile retail." },
      { name: "LinkedIn & Social Media", desc: "Company content that builds trust with buyers and distributors." },
    ],
    faqs: [
      { q: "Can you help a Faisalabad textile company get export buyers?", a: "Yes. We build an English B2B website with your products, capacity and certifications, then use SEO and Google Ads to reach importers searching in your target countries, with enquiries tracked to the source." },
      priceFaq("Faisalabad"),
      { q: "Do you build Shopify stores for Faisalabad brands?", a: `Yes. Shopify store setup is a one-time project from ${pkr("shopify")}, and we can run Meta catalogue ads and SEO after launch so the store gets traffic.` },
      { q: "How long does SEO take for an export website?", a: "International B2B keywords usually take 4 to 9 months to rank, depending on competition. Google Ads can bring buyer enquiries while SEO builds." },
      { q: "Do you have an office in Faisalabad?", a: "Our office is in Sahiwal. We work with Faisalabad clients online and on video calls, with monthly reports." },
    ],
    priceNote: PK_PRICE_NOTE,
    local: {
      heading: "Digital marketing in Faisalabad: what works",
      paragraphs: [
        "Faisalabad is Pakistan's textile capital, often called the Manchester of Pakistan, with spinning and weaving mills, home-textile exporters, garment units and a large wholesale cloth trade around the Clock Tower bazaars. Much of the business here is B2B and export, which needs a very different kind of marketing from a local shop.",
        "For exporters, the website is the sales office. Buyers abroad search for products, check certifications and capacity, and email the suppliers that look credible. A clear English website, product pages that rank in the buyer's country and Google Ads on specific product terms bring direct enquiries instead of broker leads.",
        "For retail and home-textile brands selling inside Pakistan, a Shopify store with Meta catalogue ads and seasonal campaigns around lawn launches and Eid works best. Local services in Madina Town, D Ground and Peoples Colony grow with Google Maps and reviews.",
      ],
    },
    industries: [
      { name: "Textile exporters & mills", detail: "B2B websites, export SEO and Google Ads for international buyers." },
      { name: "Home-textile & lawn brands", detail: "Shopify stores, catalogue ads and seasonal campaigns." },
      { name: "Wholesale cloth trade", detail: "WhatsApp catalogues and Facebook marketing to retailers nationwide." },
      { name: "Local services", detail: "Google Maps and search ads for clinics, schools and showrooms." },
    ],
    areas: ["D Ground", "Madina Town", "Peoples Colony", "Susan Road", "Gulberg", "Kohinoor City", "Clock Tower bazaars", "Canal Road"],
  },

  /* ─────────────── MULTAN ─────────────── */
  {
    slug: "digital-marketing-agency-multan",
    city: "Multan",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "Digital Marketing Agency in Multan",
    subhead:
      "HaadinGlobal is a digital marketing agency for Multan and South Punjab. We run Google and Meta Ads, SEO, Google Maps, websites and social media for schools, clinics, mango traders, handicraft sellers and property dealers, and we built the school management system for Royal International School System in Multan.",
    metaTitle: "Digital Marketing Agency in Multan",
    metaDescription:
      "Digital marketing agency for Multan schools, clinics and shops: Meta & Google Ads, SEO, Google Maps and websites. Monthly prices in PKR. Free strategy call.",
    heroPoints: ["Multan client: Royal International School System", "Local SEO for South Punjab", "Meta Ads in Urdu & Saraiki markets", "Websites & school software"],
    painPoints: [
      { problem: "Admissions depend on banners and word of mouth", solution: "Admission campaigns on Facebook and Google, a website parents trust, and enquiries delivered to WhatsApp." },
      { problem: "Your mangoes or handicrafts sell only locally", solution: "An online store and Meta Ads to sell Multani products to customers across Pakistan and abroad." },
      { problem: "You don't show up on Google Maps in Multan", solution: "Google Business Profile optimisation and reviews for Cantt, Gulgasht, Bosan Road and the rest of the city." },
    ],
    services: [
      { name: "Websites & Custom Software", desc: "School management systems, business websites and portals, like the system we built for Royal International School System." },
      { name: "Local SEO & Google Maps", desc: "Rank for 'near me' and service searches across Multan and South Punjab." },
      { name: "Meta Ads", desc: "Facebook and Instagram campaigns in Urdu with WhatsApp buttons, targeted at Multan division." },
      { name: "Google Ads", desc: "Search ads for clinics, education and high-value services." },
      { name: "E-commerce", desc: "Online stores for mangoes, Multani handicrafts and local brands, with nationwide delivery campaigns." },
      { name: "Social Media Management", desc: "Regular content and replies that keep your page active and trusted." },
    ],
    faqs: [
      { q: "Have you worked with businesses in Multan?", a: "Yes. We built a custom school management system for Royal International School System in Multan, covering admissions, classes, students and dashboards. A live demo is available on request." },
      priceFaq("Multan"),
      { q: "Can you build school or business software in Multan?", a: "Yes. Besides marketing, we build custom web applications such as school management, ISP and business portals, which you own." },
      { q: "How can I sell mangoes online from Multan?", a: "Set up a simple online store or WhatsApp catalogue, take pre-orders before the season, show packing and delivery clearly, and run Meta Ads to cities such as Lahore, Karachi and Islamabad. We can set up the whole flow." },
      { q: "Which is the best digital marketing agency in Multan?", a: "Compare three things before you decide: real projects you can open or see in a demo, prices in writing, and whether the ad accounts and website stay in your name. Ask each agency who will do the work and what the monthly report looks like. We're happy to answer all of these on a free call, and our Multan project can be shown in a live demo." },
      { q: "Do you have an office in Multan?", a: "No. Our office is in Sahiwal. We work with Multan clients on video call and WhatsApp, and you are welcome to visit us in Sahiwal." },
      { q: "How long does local SEO take in Multan?", a: "Google Maps results usually improve within 1 to 2 months, and website SEO brings steady traffic in 3 to 6 months." },
    ],
    priceNote: PK_PRICE_NOTE,
    local: {
      heading: "Digital marketing in Multan: what works",
      paragraphs: [
        "Multan, the City of Saints, is the commercial centre of South Punjab: a hub for cotton and agriculture, famous mangoes, blue pottery and handicrafts, large teaching hospitals and a fast-growing private education sector. Many local businesses still depend on banners, referrals and a Facebook page, so a clear website and a complete Google Business Profile already set you apart.",
        "Schools and colleges win with admission campaigns timed to the academic year and a website that answers parents' questions. Clinics and labs benefit most from Google Maps and search ads. Mango sellers and handicraft makers can reach the whole country with a simple store, WhatsApp ordering and Meta Ads.",
        "We already work in Multan: we built the custom management system for Royal International School System, so we understand how local institutions run, not just how they advertise.",
      ],
    },
    industries: [
      { name: "Schools & colleges", detail: "Admission campaigns, websites and school management software." },
      { name: "Mangoes & agri trade", detail: "Seasonal pre-order campaigns and nationwide delivery stores." },
      { name: "Handicrafts & blue pottery", detail: "Online stores and Instagram content for buyers in Pakistan and abroad." },
      { name: "Clinics & hospitals", detail: "Local SEO and Google Ads for appointments." },
    ],
    areas: ["Cantt", "Gulgasht Colony", "Bosan Road", "Shah Rukn-e-Alam Colony", "DHA Multan", "Wapda Town", "Hussain Agahi", "Mumtazabad"],
    plan: {
      heading: "Your first 90 days in Multan",
      intro: "A typical start for a school, clinic or shop. We adjust it to your season, for example admissions or the mango harvest.",
      steps: [
        { when: "Month 1", title: "Get found", items: ["Google Business Profile completed with photos and services", "Website or landing page with a WhatsApp button", "Tracking for calls, forms and messages"] },
        { when: "Month 2", title: "Get enquiries", items: ["Meta Ads in Urdu for the areas you serve", "Google Ads for people already searching", "Replies prepared for price, timing and location questions"] },
        { when: "Month 3", title: "Lower the cost", items: ["Budget moved to the ads that bring real customers", "Service pages for the searches that convert", "Review requests to every happy customer and a clear report"] },
      ],
    },
    related: [
      { href: "/portfolio", label: "See the Multan school project", text: "Royal International School System and our other work." },
      { href: "/agency/software-house-sahiwal", label: "Software and web development", text: "School systems, portals and websites from our Sahiwal team." },
      { href: "/blog/digital-marketing-cost-pakistan", label: "What does digital marketing cost?", text: "Typical monthly prices in Pakistan." },
    ],
  },

  /* ─────────────── SARGODHA ─────────────── */
  {
    slug: "digital-marketing-agency-sargodha",
    city: "Sargodha",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "Digital Marketing Agency & SEO Services in Sargodha",
    subhead:
      "HaadinGlobal helps Sargodha citrus and kinnow traders, schools, clinics, retailers and service businesses get customers online with Google Maps, Meta Ads, websites and simple export marketing.",
    metaTitle: "Digital Marketing & SEO Agency in Sargodha",
    metaDescription:
      "Websites, Google Maps, Meta Ads and export marketing for Sargodha kinnow traders, schools, clinics and shops. Monthly reports, WhatsApp support. Free plan.",
    heroPoints: ["Kinnow & citrus export marketing", "Google Maps for local shops", "Admission campaigns for schools", "Reply on WhatsApp within 24 hours"],
    painPoints: [
      { problem: "Your kinnow reaches buyers only through middlemen", solution: "A simple export website and B2B campaigns that put you in front of importers in the Gulf and beyond." },
      { problem: "Customers in Sargodha can't find you online", solution: "Google Business Profile, reviews and local pages so you appear in nearby searches." },
      { problem: "Seasonal business, uneven income", solution: "Campaigns planned around the citrus season, admissions and Eid, so marketing spend matches demand." },
    ],
    services: [
      { name: "Export & B2B Websites", desc: "English websites with products, packing, certifications and enquiry forms for citrus exporters." },
      { name: "Local SEO & Google Maps", desc: "Be found by customers searching for your service in Sargodha." },
      { name: "Meta Ads", desc: "Facebook and Instagram campaigns in Urdu with WhatsApp click-to-chat." },
      { name: "Google Ads", desc: "Search ads for buyers and customers ready to act." },
      { name: "Website Development", desc: "Mobile-first websites for schools, clinics and shops." },
      { name: "Social Media Management", desc: "Posts and replies that keep your business visible all year." },
    ],
    faqs: [
      { q: "Can you help a Sargodha kinnow exporter find buyers?", a: "Yes. We build an English export website with your varieties, packing and certifications, list you on relevant B2B platforms, and run search campaigns aimed at importers in your target countries." },
      priceFaq("Sargodha"),
      { q: "Do you work with schools in Sargodha?", a: "Yes. We run admission campaigns, build school websites and can develop school management software." },
      { q: "How quickly can a Sargodha business get more customers?", a: "Ads can bring enquiries within 1 to 2 weeks. Google Maps rankings usually improve within 1 to 2 months because local competition is low." },
      { q: "Do you have an office in Sargodha?", a: "Our office is in Sahiwal. We work with Sargodha businesses online and on WhatsApp, with monthly reports." },
    ],
    priceNote: PK_PRICE_NOTE,
    local: {
      heading: "Digital marketing in Sargodha: what works",
      paragraphs: [
        "Sargodha is the heart of Pakistan's citrus belt, best known for kinnow, which is packed and exported to the Gulf and other markets every winter. It is also home to the University of Sargodha, many schools and colleges, and a busy retail centre serving the surrounding district.",
        "For exporters, being findable online by importers is a real advantage: most competitors rely only on agents. For local businesses, the opportunity is simpler. Very few Sargodha shops, clinics and academies have optimised Google listings or websites, so a business that does it properly can lead local results quickly.",
        "We plan campaigns around Sargodha's calendar: the citrus season from late autumn, admissions in spring and summer, and Ramadan and Eid for retail.",
      ],
    },
    industries: [
      { name: "Citrus & kinnow exporters", detail: "Export websites, B2B listings and buyer search campaigns." },
      { name: "Schools & academies", detail: "Admission campaigns, websites and Google listings." },
      { name: "Clinics", detail: "Local SEO and WhatsApp appointment flows." },
      { name: "Retail & showrooms", detail: "Google Maps, offers and Meta Ads for district customers." },
    ],
    areas: ["Satellite Town", "University Road", "Club Road", "Faisal Colony", "Bhalwal", "Kot Momin", "Sillanwali"],
  },

  /* ─────────────── OKARA ─────────────── */
  {
    slug: "digital-marketing-agency-okara",
    city: "Okara",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "Digital Marketing Agency & SEO Services in Okara",
    subhead:
      "HaadinGlobal is based in nearby Sahiwal and helps Okara, Renala Khurd and Depalpur businesses (agri dealers, dairy, schools, clinics and shops) get customers from Google, Facebook and WhatsApp.",
    metaTitle: "Digital Marketing & SEO Agency in Okara",
    metaDescription:
      "Google Maps, Meta Ads and websites for Okara, Renala Khurd and Depalpur shops, schools, clinics and agri dealers. Team in nearby Sahiwal. Free strategy call.",
    heroPoints: ["Team in nearby Sahiwal", "Google Maps & local SEO", "Facebook ads with WhatsApp", "Agri & dairy marketing"],
    painPoints: [
      { problem: "Farmers and dealers don't know your products", solution: "Facebook and WhatsApp campaigns in Urdu that reach growers and dealers across Okara district." },
      { problem: "Your business doesn't appear on Google", solution: "Google Business Profile setup, photos and reviews so customers in Okara find you first." },
      { problem: "No time to post on social media", solution: "We plan, design and publish your content and reply to messages for you." },
    ],
    services: [
      { name: "Local SEO & Google Maps", desc: "Visibility in Okara city, Renala Khurd and Depalpur searches." },
      { name: "Meta Ads", desc: "Urdu campaigns with WhatsApp buttons for shops, schools and agri businesses." },
      { name: "Website Development", desc: "Simple, fast websites that show your products and services clearly." },
      { name: "Social Media Management", desc: "Regular posts, offers and replies handled by our team." },
      { name: "Google Ads", desc: "Search ads for services people need urgently." },
      { name: "Branding & Design", desc: "Logos, flyers and ad creatives that look professional." },
    ],
    faqs: [
      { q: "Is HaadinGlobal close to Okara?", a: "Yes. Our office is in Sahiwal, about an hour from Okara, so we can meet in person when needed and handle the rest on WhatsApp." },
      priceFaq("Okara"),
      { q: "Can digital marketing help an agri dealer in Okara?", a: "Yes. Farmers increasingly use Facebook and WhatsApp. Seasonal campaigns before sowing and harvest, product videos in Urdu and a WhatsApp number for orders work well." },
      { q: "How long before I see results?", a: "Ads can bring calls and messages in the first 1 to 2 weeks. Google Maps results usually improve within 1 to 2 months." },
      { q: "Do you serve Renala Khurd and Depalpur?", a: "Yes. We target the whole Okara district, including Renala Khurd and Depalpur, depending on where your customers are." },
    ],
    priceNote: PK_PRICE_NOTE,
    local: {
      heading: "Digital marketing in Okara: what works",
      paragraphs: [
        "Okara district is one of Punjab's major farming areas, known for potatoes, maize, livestock and dairy, with Renala Khurd and Depalpur as busy towns. Business here runs on trust and word of mouth, but buyers now check Facebook and Google before they call.",
        "That makes a few simple steps very effective: a complete Google Business Profile, an active Facebook page with real photos and videos, and ads that send people straight to WhatsApp. Agri dealers do best with seasonal campaigns before sowing and harvest; schools with admission campaigns; shops with offers around Eid.",
        "Because our team is in Sahiwal, Okara businesses get a nearby agency that understands the area and can meet in person.",
      ],
    },
    industries: [
      { name: "Agri dealers & seed companies", detail: "Seasonal Facebook and WhatsApp campaigns for farmers." },
      { name: "Dairy & livestock", detail: "Product pages and campaigns for milk, feed and livestock businesses." },
      { name: "Schools & academies", detail: "Admission campaigns and Google listings." },
      { name: "Shops & clinics", detail: "Google Maps, offers and WhatsApp booking." },
    ],
    areas: ["Okara City", "Renala Khurd", "Depalpur", "Haveli Lakha", "Hujra Shah Muqeem", "Basirpur"],
  },

  /* ─────────────── JHANG ─────────────── */
  {
    slug: "digital-marketing-agency-jhang",
    city: "Jhang",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "Digital Marketing Agency & SEO Services in Jhang",
    subhead:
      "HaadinGlobal helps Jhang, Shorkot and Jhang Sadar businesses (schools, clinics, agri traders, retailers and service providers) build a professional online presence and win customers from Google, Facebook and WhatsApp.",
    metaTitle: "Digital Marketing & SEO Agency in Jhang",
    metaDescription:
      "Affordable local SEO, Meta Ads and websites for Jhang shops, schools and clinics, run by our team in nearby Sahiwal. Monthly reports, fast WhatsApp replies.",
    heroPoints: ["Affordable plans for local business", "Google Maps & local SEO", "Facebook & Instagram ads", "Websites you own"],
    painPoints: [
      { problem: "Customers go to bigger cities for what you offer", solution: "Local SEO and ads that show Jhang customers they can buy from you nearby." },
      { problem: "Your business has no website", solution: "A simple, affordable website with your services, location and WhatsApp button." },
      { problem: "Posts get no response", solution: "Better content, local targeting and small ad budgets that bring real messages." },
    ],
    services: [
      { name: "Local SEO & Google Maps", desc: "Show up for searches in Jhang Sadar, Shorkot and nearby towns." },
      { name: "Meta Ads", desc: "Urdu Facebook and Instagram ads with WhatsApp click-to-chat." },
      { name: "Website Development", desc: "Affordable, mobile-friendly websites for local businesses." },
      { name: "Social Media Management", desc: "Content and replies handled for you every month." },
      { name: "Google Ads", desc: "Search ads for high-value local services." },
      { name: "Branding & Design", desc: "Logos and creatives that make a local business look established." },
    ],
    faqs: [
      { q: "Do you work with businesses in Jhang?", a: "Yes. We work with Jhang businesses online and on WhatsApp from our office in Sahiwal, with monthly reports and review calls." },
      priceFaq("Jhang"),
      { q: "What is the cheapest way for a Jhang business to get online?", a: "Start with a free Google Business Profile, an active Facebook page and a small Meta Ads budget with a WhatsApp button. Add a website when you are ready; it gives you a home you own and helps you rank." },
      { q: "How long does it take to see results?", a: "Ads usually bring enquiries in the first 1 to 2 weeks. Local SEO results improve over 1 to 3 months." },
      { q: "Do you cover Shorkot and nearby towns?", a: "Yes. We can target Jhang Sadar, Shorkot, Athara Hazari and other towns depending on your customers." },
    ],
    priceNote: PK_PRICE_NOTE,
    local: {
      heading: "Digital marketing in Jhang: what works",
      paragraphs: [
        "Jhang is a historic district on the Chenab, with an economy built on agriculture, livestock and trade, and a growing number of private schools, clinics and shops in Jhang Sadar and Shorkot. Online competition is still very low, which is an advantage for any business that starts now.",
        "Most customers in Jhang use Facebook and WhatsApp daily, and search Google when they need a doctor, a school or a shop. A clear Google listing, a page with real photos and regular posts, and small, well-targeted ads usually bring more enquiries than any banner or pamphlet.",
        "We keep plans affordable for Jhang businesses and scale them only when the results justify it.",
      ],
    },
    industries: [
      { name: "Schools & academies", detail: "Admission campaigns and Google listings." },
      { name: "Clinics & labs", detail: "Local SEO and WhatsApp appointments." },
      { name: "Agri & livestock trade", detail: "Facebook and WhatsApp marketing to farmers and buyers." },
      { name: "Retail & services", detail: "Offers, Google Maps and Meta Ads." },
    ],
    areas: ["Jhang Sadar", "Jhang City", "Shorkot", "Athara Hazari", "Ahmadpur Sial", "Satellite Town"],
  },

  /* ─────────────── PAKPATTAN ─────────────── */
  {
    slug: "digital-marketing-agency-pakpattan",
    city: "Pakpattan",
    country: "Pakistan",
    countryCode: "PK",
    currency: "PKR",
    headline: "Digital Marketing Agency & SEO Services in Pakpattan",
    subhead:
      "HaadinGlobal's office in Sahiwal is close to Pakpattan. We help Pakpattan and Arifwala shops, hotels and restaurants, schools, clinics and agri businesses get found on Google and win customers on Facebook and WhatsApp.",
    metaTitle: "Digital Marketing & SEO Agency in Pakpattan",
    metaDescription:
      "Google Maps, Meta Ads and websites for Pakpattan and Arifwala shops, hotels, schools and clinics. Team in nearby Sahiwal, WhatsApp support. Free plan.",
    heroPoints: ["Team in nearby Sahiwal", "Google Maps for visitors & locals", "Facebook ads with WhatsApp", "Affordable local plans"],
    painPoints: [
      { problem: "Visitors can't find your hotel or restaurant", solution: "Google Maps listings with photos, hours and reviews so visitors find and choose you." },
      { problem: "Local customers don't know your offers", solution: "Facebook and Instagram ads in Urdu targeted at Pakpattan and Arifwala." },
      { problem: "Your page looks inactive", solution: "Regular posts, Reels and replies handled by our team." },
    ],
    services: [
      { name: "Google Maps & Local SEO", desc: "Rank in Pakpattan, Arifwala and nearby searches." },
      { name: "Meta Ads", desc: "Urdu campaigns with WhatsApp buttons for shops, schools and services." },
      { name: "Website Development", desc: "Simple websites for hotels, schools, clinics and shops." },
      { name: "Social Media Management", desc: "Content and replies every month." },
      { name: "Google Ads", desc: "Search ads for customers ready to book or buy." },
      { name: "Branding & Design", desc: "Logos, menus, flyers and ad creatives." },
    ],
    faqs: [
      { q: "Is your team near Pakpattan?", a: "Yes. Our office is in Sahiwal, close to Pakpattan, so we can meet in person and support you on WhatsApp." },
      priceFaq("Pakpattan"),
      { q: "Can hotels and restaurants in Pakpattan get more visitors online?", a: "Yes. Visitors search Google Maps for places to eat and stay. A complete listing with photos, prices and reviews, plus a few ads around busy periods, brings more walk-ins and calls." },
      { q: "How quickly will I see results?", a: "Ads bring enquiries in the first 1 to 2 weeks. Google Maps improvements usually show within 1 to 2 months." },
      { q: "Do you also cover Arifwala?", a: "Yes. We target Pakpattan district including Arifwala, depending on where your customers are." },
    ],
    priceNote: PK_PRICE_NOTE,
    local: {
      heading: "Digital marketing in Pakpattan: what works",
      paragraphs: [
        "Pakpattan is a farming district and one of Punjab's best-known spiritual destinations, home to the shrine of Baba Farid Ganjshakar, which draws large numbers of visitors, especially during the annual Urs. Arifwala, in the same district, is a busy grain and cotton market.",
        "That gives local businesses two audiences: residents who search for schools, clinics and shops, and visitors who search Google Maps for food, stays and transport. A complete Google listing with photos, hours and reviews is the single most valuable step, followed by Facebook ads in Urdu with a WhatsApp button.",
        "With our office in nearby Sahiwal, we can visit, take photos and set everything up properly.",
      ],
    },
    industries: [
      { name: "Hotels, restaurants & transport", detail: "Google Maps, reviews and offers for visitors." },
      { name: "Schools & academies", detail: "Admission campaigns and Google listings." },
      { name: "Agri & grain trade", detail: "Facebook and WhatsApp marketing in Pakpattan and Arifwala." },
      { name: "Shops & clinics", detail: "Local SEO and WhatsApp enquiries." },
    ],
    areas: ["Pakpattan City", "Arifwala", "Qaboola", "Noorpur", "Kalyana"],
  },
];

/* ─────────────── QATAR (international hub) ─────────────── */
export const QATAR_LANDING: Landing = {
  slug: "digital-marketing-agency-qatar",
  city: "Qatar",
  country: "Qatar",
  countryCode: "QA",
  currency: "$",
  headline: "SEO Company & Digital Marketing Agency in Qatar",
  subhead:
    "HaadinGlobal is an SEO company and social media agency for businesses in Doha and across Qatar: restaurants and cafés, clinics, real estate, retail and e-commerce, and professional services. Arabic and English, clear monthly plans, and work scheduled in Qatar time.",
  metaTitle: "SEO Company & Digital Marketing in Qatar",
  metaDescription:
    "SEO company and social media agency for Doha and Qatar businesses: SEO, Meta & Google Ads, websites, Arabic & English content. Clear monthly plans. Free call.",
  heroPoints: ["SEO for Doha & Qatar searches", "Social media in Arabic & English", "Meta, Google & Snapchat Ads", "Clear prices, monthly plans"],
  painPoints: [
    { problem: "You rank nowhere for Doha searches", solution: "Arabic and English SEO, Google Business Profile optimisation and area pages for West Bay, Lusail, The Pearl and Al Wakrah." },
    { problem: "Agency fees in Doha are too high for your size", solution: "A remote team with Gulf experience and transparent monthly plans, without paying for a West Bay office." },
    { problem: "Social media looks inconsistent", solution: "A monthly calendar, on-brand designs and Reels in Arabic and English, with replies to comments and DMs." },
  ],
  services: [
    { name: "SEO Company in Qatar", desc: "Technical SEO, Arabic and English keyword research, content and local SEO for Doha searches." },
    { name: "Social Media Agency", desc: "Instagram, TikTok, Snapchat and Facebook management with Arabic and English content." },
    { name: "Meta, Snapchat & TikTok Ads", desc: "Campaigns tracked with pixels and Conversions API, built for Qatar audiences." },
    { name: "Google Ads", desc: "Search and Performance Max for buyers ready to book or buy." },
    { name: "Website & E-commerce", desc: "Bilingual, right-to-left ready websites and online stores." },
    { name: "AEO & GEO", desc: "Visibility in Google AI Overviews, ChatGPT and other AI assistants." },
  ],
  faqs: [
    { q: "How much does an SEO company in Qatar cost?", a: `Our SEO plans start from ${usd("seo")} per month, social media management from ${usd("social-media")} and ads management from ${usd("meta-ads")}, plus your ad budget. Many Doha agencies charge several times more because of office costs.` },
    { q: "Do you create content in Arabic?", a: "Yes. We write and design in Arabic and English, and plan content around Ramadan, Eid and Qatar National Day on 18 December." },
    { q: "Which platforms work best in Qatar?", a: "Instagram, Snapchat and TikTok reach consumers; Google Search captures people ready to buy; LinkedIn suits B2B. We choose based on your customers, not on what is trending." },
    { q: "How long does SEO take in Qatar?", a: "Local service searches in Doha typically move within 2 to 3 months and bring steady leads in 4 to 6 months. Qatar's search market is smaller and less competitive than the UAE's." },
    { q: "Do you have an office in Qatar?", a: "No. Our team is in Pakistan and works remotely with Gulf clients in your time zone, with regular calls, monthly reports and review meetings. We currently run the full online presence for two online stores in Saudi Arabia." },
  ],
  priceNote: `Plans from $${STARTING_PRICE.usd}/month + ad budget`,
  local: {
    heading: "Digital marketing in Qatar: what works",
    paragraphs: [
      "Qatar is a small, wealthy and highly connected market: almost everyone is on Instagram, Snapchat and Google, and most customers in Doha, Lusail and Al Wakrah search on their phone before they call or visit. Searches for an 'SEO company in Qatar' run at about 1,900 a month and for a 'social media agency in Qatar' at about 1,000, yet relatively few agencies compete seriously for them.",
      "That makes Qatar one of the best Gulf markets for SEO. A bilingual website, a complete Google Business Profile and area pages for neighbourhoods such as West Bay, The Pearl and Al Sadd can reach page one much faster than in Dubai.",
      "On social media, Qatar audiences expect polished, Arabic-first content and quick replies. Restaurants, clinics, salons and real estate do best with Instagram and Snapchat, plus Google Search for people ready to book.",
    ],
  },
  industries: [
    { name: "Restaurants & cafés", detail: "Instagram, Snapchat and Google Maps for Doha diners." },
    { name: "Clinics & beauty", detail: "Local SEO, booking campaigns and Arabic content." },
    { name: "Real estate", detail: "Lead campaigns and bilingual landing pages for Lusail and The Pearl projects." },
    { name: "Retail & e-commerce", detail: "Online stores, catalogue ads and seasonal campaigns." },
  ],
  areas: ["Doha", "West Bay", "Lusail", "The Pearl", "Al Sadd", "Al Rayyan", "Al Wakrah", "Al Khor"],
};
