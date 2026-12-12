export interface Service {
  id: string;
  title: string;
  titleAr?: string;
  shortDesc: string;
  shortDescAr?: string;
  fullDesc: string;
  icon: string;
  category: string;
  features: string[];
  color: string;
  /** "monthly" retainer, or a "one-time" project fee. */
  billing: "monthly" | "one-time";
  /** Pakistan starting price in PKR (per month, or per project if one-time). */
  pricePkr: number;
  /** International starting price in USD (per month, or per project if one-time). */
  priceUsd: number;
  results?: string;
}

export const SERVICES: Service[] = [
  {
    id: "meta-ads",
    title: "Meta Ads",
    titleAr: "إعلانات ميتا",
    shortDesc: "Hyper-targeted Facebook & Instagram campaigns that turn ad spend into real leads and sales.",
    shortDescAr: "حملات دقيقة الاستهداف على فيسبوك وإنستغرام تحوّل إنفاقك الإعلاني إلى عملاء محتملين ومبيعات.",
    fullDesc: "Complete Meta Ads management: audience research, ad creative design, campaign setup, A/B testing, retargeting, and weekly ROAS optimization.",
    icon: "🎯",
    category: "Paid Ads",
    features: ["Audience Research","Ad Creative Design","Campaign Setup","A/B Testing","Retargeting","Pixel Setup","Catalog Ads","Weekly Reports"],
    color: "from-red-500 to-rose-700",
    billing: "monthly",
    pricePkr: 16500,
    priceUsd: 200,
    results: "ROI-focused campaigns",
  },
  {
    id: "google-ads",
    title: "Google Ads",
    titleAr: "إعلانات جوجل",
    shortDesc: "Capture high-intent buyers at the exact moment they search.",
    shortDescAr: "اجذب المشترين المهتمين في اللحظة المناسبة عند البحث.",
    fullDesc: "Strategic Google Search, Display, Shopping, and YouTube campaigns with precision targeting and smart bidding for maximum ROI.",
    icon: "📊",
    category: "Paid Ads",
    features: ["Search Campaigns","Display Ads","Shopping Ads","YouTube Ads","Smart Bidding","Conversion Tracking","Remarketing","Performance Max"],
    color: "from-orange-400 to-red-500",
    billing: "monthly",
    pricePkr: 27500,
    priceUsd: 250,
    results: "High-intent conversions",
  },
  {
    id: "seo",
    title: "SEO Services",
    titleAr: "خدمات تحسين محركات البحث",
    shortDesc: "Dominate search rankings and drive organic traffic that converts.",
    shortDescAr: "تصدّر نتائج البحث واجذب زيارات عضوية تتحول إلى عملاء.",
    fullDesc: "HaadinGlobal provides expert SEO services in Pakistan — combining technical SEO, keyword research, authoritative content and precision link-building to rank your business on Google and drive organic traffic that converts. As dedicated SEO experts, we focus on local and national rankings that bring real, long-term leads.",
    icon: "🔍",
    category: "Marketing",
    features: ["Keyword Research","On-Page SEO","Technical Audit","Link Building","Local SEO","Schema Markup","Core Web Vitals","Monthly Reports"],
    color: "from-red-400 to-red-700",
    billing: "monthly",
    pricePkr: 35000,
    priceUsd: 500,
    results: "Sustainable organic growth",
  },
  {
    id: "social-media",
    title: "Social Media Management",
    titleAr: "إدارة وسائل التواصل الاجتماعي",
    shortDesc: "Build an engaged community and amplify your brand voice.",
    shortDescAr: "ابنِ مجتمعًا متفاعلاً وعزّز صوت علامتك التجارية.",
    fullDesc: "Strategic content creation, scheduling, community management, and growth across Facebook, Instagram, TikTok, LinkedIn.",
    icon: "📱",
    category: "Marketing",
    features: ["Content Calendar","Custom Graphics","Reels & Stories","Community Management","Growth Strategy","Analytics","Hashtag Research","Competitor Analysis"],
    color: "from-pink-400 to-rose-600",
    billing: "monthly",
    pricePkr: 30000,
    priceUsd: 500,
    results: "Higher engagement & reach",
  },
  {
    id: "youtube-channel-management",
    title: "YouTube Channel Management",
    titleAr: "إدارة قناة يوتيوب",
    shortDesc: "Grow your business's YouTube channel with consistent, search-optimised videos.",
    shortDescAr: "نمِّ قناة يوتيوب لعملك بمقاطع فيديو منتظمة ومحسّنة للبحث.",
    fullDesc: "Complete YouTube channel management for businesses — content strategy, scripting, video editing, thumbnails, YouTube SEO and monthly analytics.",
    icon: "▶️",
    category: "Marketing",
    features: ["Channel Setup & Branding","Content Strategy","Script Writing","Video Editing","Thumbnail Design","YouTube SEO","Upload Scheduling","Monthly Analytics"],
    color: "from-red-500 to-rose-600",
    billing: "monthly",
    pricePkr: 40000,
    priceUsd: 300,
    results: "Built to grow your channel",
  },
  {
    id: "web-development",
    title: "Web Development",
    titleAr: "تطوير المواقع",
    shortDesc: "Blazing-fast, conversion-optimized websites built to impress.",
    shortDescAr: "مواقع سريعة وحديثة محسّنة لتحويل الزوار إلى عملاء.",
    fullDesc: "Custom websites using Next.js, React — from corporate sites to complex web applications, fully SEO optimized and mobile-first.",
    icon: "💻",
    category: "Technology",
    features: ["Custom Design","Next.js / React","Mobile-First","SEO Optimized","CMS Integration","Performance Optimization","Contact Forms","Analytics Setup"],
    color: "from-cyan-400 to-blue-600",
    billing: "one-time",
    pricePkr: 80000,
    priceUsd: 500,
    results: "100% mobile-optimized",
  },
  {
    id: "shopify",
    title: "Shopify Store",
    titleAr: "متجر شوبيفاي",
    shortDesc: "Premium eCommerce stores engineered to sell 24/7.",
    shortDescAr: "متجر إلكتروني احترافي جاهز للبيع مع تكامل كامل.",
    fullDesc: "Full Shopify store build — product setup, theme customization, payment gateway, apps integration, and conversion optimization.",
    icon: "🛍️",
    category: "Technology",
    features: ["Custom Theme","Product Setup","Payment Gateway","Inventory System","App Integration","Funnel Optimization","Mobile Optimization","Analytics"],
    color: "from-green-400 to-emerald-700",
    billing: "one-time",
    pricePkr: 25000,
    priceUsd: 400,
    results: "Built to grow online sales",
  },
  {
    id: "branding",
    title: "Branding & Design",
    titleAr: "الهوية والتصميم",
    shortDesc: "Craft a brand identity that commands attention and builds trust.",
    shortDescAr: "هوية بصرية متكاملة تُميز علامتك التجارية وتلهم الثقة.",
    fullDesc: "Complete brand strategy and visual identity — logo, color palette, typography, brand guidelines, and all brand touchpoints.",
    icon: "✨",
    category: "Design",
    features: ["Logo Design","Brand Strategy","Color System","Typography","Brand Guidelines","Stationery Design","Social Kit","Brand Assets"],
    color: "from-amber-400 to-orange-500",
    billing: "one-time",
    pricePkr: 50000,
    priceUsd: 500,
    results: "Professional brand identity",
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    titleAr: "أتمتة الذكاء الاصطناعي",
    shortDesc: "Automate business workflows and scale with intelligent AI.",
    shortDescAr: "روبوتات وأنظمة ذكية توفر الوقت وتزيد التحويلات.",
    fullDesc: "Custom AI-powered automation — chatbots, CRM integration, lead nurturing, email sequences, and workflow automation.",
    icon: "🤖",
    category: "Technology",
    features: ["Chatbot Development","Workflow Automation","CRM Integration","Lead Nurturing","Email Sequences","WhatsApp Bot","Data Pipelines","AI Tools"],
    color: "from-violet-500 to-purple-700",
    billing: "one-time",
    pricePkr: 80000,
    priceUsd: 500,
    results: "Less repetitive manual work",
  },
  {
    id: "content-writing",
    title: "Content Writing",
    titleAr: "كتابة المحتوى",
    shortDesc: "SEO-optimized words that rank, resonate, and drive action.",
    shortDescAr: "محتوى يجذب الجمهور ويعزز ترتيبك في محركات البحث.",
    fullDesc: "Strategic content for authority building and SEO — blog articles, website copy, ad copy, email sequences, social media copy.",
    icon: "✍️",
    category: "Content",
    features: ["SEO Blog Writing","Website Copy","Email Sequences","Ad Copywriting","Social Media Copy","Content Strategy","Product Descriptions","Press Releases"],
    color: "from-teal-400 to-cyan-600",
    billing: "monthly",
    pricePkr: 30000,
    priceUsd: 500,
    results: "Content built to rank",
  },
  {
    id: "tiktok-ads",
    title: "TikTok Ads",
    titleAr: "إعلانات تيك توك",
    shortDesc: "Viral-ready TikTok campaigns that explode brand awareness.",
    shortDescAr: "حملات تيك توك إبداعية تصل إلى جمهورك المستهدف بميزانية مدروسة.",
    fullDesc: "Creative TikTok video ads, influencer-style content, and precise audience targeting for viral reach and measurable results.",
    icon: "🎬",
    category: "Paid Ads",
    features: ["Video Ad Creation","In-Feed Ads","Brand Takeover","TikTok Pixel","Audience Targeting","Creator Marketplace","Hashtag Challenges","Analytics"],
    color: "from-pink-500 to-fuchsia-700",
    billing: "monthly",
    pricePkr: 16500,
    priceUsd: 250,
    results: "Built for viral reach",
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    titleAr: "التصميم الجرافيكي",
    shortDesc: "Visually stunning designs that communicate and convert.",
    shortDescAr: "تصاميم احترافية للسوشيال ميديا والمطبوعات تجذب الانتباه.",
    fullDesc: "Social media graphics, marketing collateral, infographics, and print — eye-catching designs that make your brand unforgettable.",
    icon: "🎨",
    category: "Design",
    features: ["Social Media Graphics","Marketing Materials","Infographics","Presentation Design","Print Design","Ad Creatives","Digital Assets","Packaging"],
    color: "from-amber-400 to-orange-500",
    billing: "monthly",
    pricePkr: 10000,
    priceUsd: 300,
    results: "Premium quality designs",
  },
];

/**
 * Single source for how a service price is phrased, so every page, the
 * structured data and llms.txt say exactly the same thing.
 */
/** Short terms shown under a price. Null when nothing extra applies. */
export function priceTerms(svc: Service): string | null {
  if (svc.category === "Paid Ads") return "Ad spend is separate and paid directly to the platform.";
  if (svc.billing === "one-time") return "Free revisions until delivery. Later changes and maintenance are quoted separately.";
  return null;
}

const MONTHLY = SERVICES.filter((s) => s.billing === "monthly");
/** Lowest monthly price in each market — the honest "starts from" figure. */
export const STARTING_PRICE = {
  pkr: Math.min(...MONTHLY.map((s) => s.pricePkr)),
  usd: Math.min(...MONTHLY.map((s) => s.priceUsd)),
};

type PriceCurrency = "PKR" | "USD";

/** Visitor-facing price wording in ONE currency — never both markets at once. */
function pricePhrase(svc: Service, currency: PriceCurrency): string {
  const price = currency === "PKR" ? `PKR ${svc.pricePkr.toLocaleString("en-US")}` : `$${svc.priceUsd}`;
  return svc.billing === "monthly"
    ? `starts from ${price}/month`
    : `is a one-time project starting from ${price}`;
}

/**
 * A short, direct "quick answer" paragraph for AEO -- structured so AI
 * Overviews, ChatGPT and featured snippets can lift a clean, quotable
 * summary of the service straight from the page. Auto-generated from
 * existing service data (no separate content to keep in sync).
 */
export function serviceQuickAnswer(svc: Service, currency: PriceCurrency = "PKR"): string {
  // Adds what the hero paragraph doesn't say: price, what's included, and how billing works.
  const priceLine = `${svc.title} ${pricePhrase(svc, currency)}.`;
  const included = `It includes ${svc.features.slice(0, 5).join(", ")}.`;
  const terms =
    svc.billing === "monthly"
      ? `Billed monthly with 30 days’ notice to cancel${svc.category === "Paid Ads" ? "; your ad budget is paid to the platform separately" : ""}.`
      : "One-time project fee with free revisions until delivery; later changes and maintenance are quoted separately.";
  return `${priceLine} ${included} ${terms}`;
}

/**
 * AEO/GEO — generates snippet-ready FAQs per service.
 * -------------------------------------------------------------
 * 2026 answer-engine best practice: question-format headings + concise,
 * definitive 40–60 word answers that AI Overviews / People Also Ask can
 * extract directly. Built from each service's real data so every one of the
 * 12 service pages ships unique, factual Q&A (and FAQPage structured data).
 */
/**
 * `aUsd` is set only on answers that quote a price: `a` is then the PKR
 * wording and `aUsd` the USD one. Pages show one based on the visitor's
 * country and leave these out of FAQPage JSON-LD (the Offer schema and
 * llms.txt carry prices for both markets).
 */
/** Questions only one service gets — keeps each page's FAQ distinct. */
const SERVICE_EXTRA_FAQS: Record<string, { q: string; a: string }[]> = {
  seo: [
    { q: "Do you do local SEO and Google Business Profile optimisation?", a: "Yes, for businesses with a real customer-facing location or service base. We optimise your categories, services, photos, reviews process and website links. We don't create profiles for cities or countries you only serve remotely; Google's rules don't allow it and it puts your listing at risk." },
    { q: "How do you build backlinks?", a: "Through genuine sources: industry and business directories that fit you, suppliers, partners, local organisations and useful content others want to reference. We don't sell paid link packages or use private blog networks, because they can get a site penalised." },
    { q: "Can you do SEO for an Arabic or bilingual website?", a: "Yes. For Saudi Arabia and the UAE we research Arabic and English searches separately and build pages for each language, with the correct language tags so Google shows the right version." },
    { q: "Do you offer white-label SEO for agencies?", a: "Yes. Agencies in the UK and USA can hand us technical SEO, on-page optimisation and reporting, delivered under their brand with clear monthly deliverables." },
  ],
  "web-development": [
    { q: "Will a new website lose my current Google rankings?", a: "Not if the move is planned. We list your existing URLs, keep the ones that rank, and set permanent redirects from old addresses to the matching new pages before launch, then check Search Console afterwards." },
    { q: "Do I own the website and its content?", a: "Yes. The domain, hosting account, content and finished site are yours. Paid themes, plugins and subscriptions are set up in your name so you stay in control." },
    { q: "Which technology do you use?", a: "Next.js for most business websites and custom web apps, because it is fast and search-friendly, and Shopify for online stores. We recommend the platform that fits your goals and budget, not the other way round." },
    { q: "Can you build an Arabic (right-to-left) website?", a: "Yes. We build Arabic and bilingual sites with right-to-left layouts, Arabic fonts and separate language URLs so each version can rank." },
  ],
  shopify: [
    { q: "Can you set up cash on delivery for a Pakistani store?", a: "Yes. Most Pakistani Shopify stores use cash on delivery alongside local payment options. We configure the payment methods, shipping zones and order notifications that suit your market." },
    { q: "Do you work on existing Shopify stores?", a: "Yes. We review product pages, navigation, speed, apps and checkout, then fix what is stopping visitors from buying, and improve collection and product SEO." },
    { q: "Who pays for the Shopify plan, theme and apps?", a: "You do, directly to Shopify or the app provider, so the store stays fully in your name. Our fee covers the design, setup and build work." },
  ],
  "meta-ads": [
    { q: "Is the ad budget included in your fee?", a: "No. Ad spend is paid directly to Meta from your own ad account, so you see every rupee or dollar spent. Our fee covers strategy, setup, creatives, testing and reporting." },
    { q: "Can you also reply to the WhatsApp messages our ads bring?", a: "Yes, as part of full account management. We reply to comments, DMs and WhatsApp enquiries using answers and prices you approve, and pass serious buyers to you." },
  ],
  "google-ads": [
    { q: "How much should I spend on Google Ads?", a: "It depends on click prices in your market and how many enquiries you need. Before you commit, we estimate costs from Google's own keyword data for your city or country and recommend a test budget." },
    { q: "Can you run Google Ads in Arabic for Saudi Arabia or the UAE?", a: "Yes. We run Arabic and English campaigns separately, each with its own keywords, ads and landing page, so every searcher sees ads in the language they searched in." },
  ],
  "social-media": [
    { q: "Do you reply to comments and WhatsApp messages for us?", a: "Yes, if it is part of your plan. We agree a reply guide with your prices, delivery details and common answers, reply during agreed hours, and hand any complaint or sensitive chat to you straight away." },
    { q: "Do we approve posts before they go live?", a: "Yes. You get the monthly content calendar in advance and approve it before anything is published. Urgent posts, such as offers or announcements, can be added at any time." },
  ],
  "tiktok-ads": [
    { q: "Do we have to make the videos ourselves?", a: "Not entirely. We write the hooks, scripts and shot lists, and edit the footage you or your team film on a phone. Professional shoots or creators can be arranged and are quoted separately." },
  ],
  "youtube-channel-management": [
    { q: "Do you film the videos?", a: "Filming is usually done by you or your team using our scripts and shot lists, because real faces and real work build the most trust. We handle editing, thumbnails, titles, SEO and publishing." },
  ],
  branding: [
    { q: "Do I own the logo and brand files?", a: "Yes. Once the project is paid, the final logo, brand guide and design files are yours to use anywhere. Trademark registration is a separate legal step and is not included." },
  ],
  "ai-automation": [
    { q: "Can the chatbot reply in Arabic or Urdu?", a: "Yes. Assistants can reply in English, Urdu or Arabic, using only the information you approve. We test every language on real customer questions before launch." },
  ],
  "content-writing": [
    { q: "Will you publish the content on our website?", a: "Yes, if you give us access. We add the title, meta description, headings, images and internal links, then publish and check that the page can be indexed by Google." },
  ],
  "graphic-design": [
    { q: "What do you need from us to start?", a: "Your logo, brand colours or guide if you have one, product photos and the offers you want to promote this month. If you have no brand guide yet, we can create one first." },
  ],
};

/** Honest, service-type-specific timing answer (no guaranteed dates). */
function resultsTimeline(svc: Service, title: string): string {
  if (svc.category === "Paid Ads")
    return `Paid campaigns like ${title} start getting traffic as soon as ads are approved; the first 2–4 weeks are for testing audiences and creatives, and results improve as we optimise. We share a clear plan and regular reports from the start — results depend on your offer, budget and market.`;
  if (svc.billing === "one-time")
    return `${title} is a project with a defined scope. Delivery time depends on the number of pages, features and integrations, so we confirm the timeline in your proposal before work starts. Revisions are free until delivery.`;
  if (svc.id === "seo" || svc.id === "content-writing")
    return `Technical fixes and on-page improvements go live in the first month. Rankings for low-competition and local searches often start moving within 2–4 months; competitive national or international terms usually take 6 months or more. Nobody can guarantee rankings — we report progress against an agreed baseline.`;
  return `${title} builds over time: the first month sets up strategy, content and tracking, and consistent results usually take a few months of regular work. We set clear expectations and report progress every month.`;
}

export function serviceFaqs(svc: Service): { q: string; a: string; aUsd?: string }[] {
  const title = svc.title.replace(/ Services?$/i, "");
  const resultLine = svc.results ? ` Clients typically see results like ${svc.results.toLowerCase()}.` : "";
  return [
    {
      q: `How much does ${title} cost?`,
      ...(() => {
        const answer = (c: PriceCurrency) =>
          `${title} at HaadinGlobal ${pricePhrase(svc, c)}.${svc.category === "Paid Ads" ? " Ad spend is separate and paid directly to the platform." : ""} The exact price depends on your goals and scope — book a free consultation for a tailored quote.`;
        return { a: answer("PKR"), aUsd: answer("USD") };
      })(),
    },
    {
      q: `What does your ${title} service include?`,
      a: `Our ${title} service covers ${svc.features.slice(0, 5).join(", ")} and more. Everything is managed by specialists and reported regularly, so you always know exactly what's being done and what results it's driving.${resultLine}`,
    },
    {
      q: `How long until I see results from ${title}?`,
      a: resultsTimeline(svc, title),
    },
    {
      q: `Do you offer ${title} for international clients?`,
      a: `Yes. HaadinGlobal is based in Sahiwal, Pakistan and delivers ${title} to clients across Pakistan, the UAE, Qatar, Saudi Arabia, the UK and the USA. Everything is managed remotely with fast communication across time zones.`,
    },
    {
      q: `Why choose HaadinGlobal for ${title}?`,
      a: `We combine international-level expertise with ROI-focused execution — every ${title} campaign is data-backed and optimised for real business growth, not vanity metrics. We've served businesses and report on the KPIs that actually matter to you.`,
    },
    svc.billing === "one-time"
      ? {
          q: `Is ${title} a one-time cost?`,
          a: `Yes. ${title} is a one-time project fee, not a monthly contract. Revisions are free until the project is delivered; any changes or maintenance after delivery are quoted separately based on the work needed.`,
        }
      : {
          q: `Do I need a long-term contract for ${title}?`,
          a: `No. We recommend a 3-month minimum for ${title} so there's enough time to see meaningful results, but after that it's month-to-month — no long lock-in contracts. Most clients stay long-term because of results, not because they're locked in.`,
        },
    ...(SERVICE_EXTRA_FAQS[svc.id] ?? []),
    {
      q: `How do you measure success for ${title}?`,
      a: `We track the metrics that actually matter for ${title} — leads, sales, ROAS or rankings, depending on the service — not vanity numbers like impressions or likes. You get a dedicated dashboard and regular reports so you always know exactly how it's performing.`,
    },
  ];
}
