/**
 * Client case studies (/case-studies/[slug]).
 *
 * Facts come from the client's public website and social profiles and from how
 * the engagement is run. Client results are confidential under the agreement,
 * so no figures are published here; they are shown in a live call with the
 * client's permission. Never add prices, contract terms or personal details.
 */
export type CaseStudyChannel = { platform: string; url: string };

export type CaseStudy = {
  slug: string;
  client: string;
  projectSlug: string;          // matching PROJECTS entry in portfolio.ts
  seoTitle: string;             // <= 45 characters (brand suffix is added)
  metaDescription: string;      // 140–160 characters
  h1: string;
  summary: string;              // answer-first summary (AEO)
  market: string;
  industry: string;
  since: string;
  website: string;
  services: string[];
  about: string;
  challenge: string[];
  scope: { title: string; detail: string }[];
  process: { title: string; detail: string }[];
  channels: CaseStudyChannel[];
  results: string;
  faqs: { q: string; a: string }[];
};

const PROCESS: CaseStudy["process"] = [
  { title: "14-day calibration", detail: "In the first two weeks the client reviews and approves our tone of voice, visual style and approval flow, so everything after that sounds and looks like their brand." },
  { title: "Monthly roadmap", detail: "Within the first three working days of every month we share a written plan: goals, content themes, posting calendar, campaigns, Saudi occasions and the target for each service." },
  { title: "Tracking before spending", detail: "Meta Pixel and Conversions API, TikTok and Snapchat pixels, Google tags and GA4 are set up before any budget is scaled, so every riyal is measurable." },
  { title: "Test small, scale winners", detail: "New ideas run on controlled budgets first. Ads that work get more budget; ads that don't are paused. The client approves every campaign budget in advance." },
  { title: "Two reviews a month", detail: "Two formal health-check meetings each month, with written notes, plus a monthly report on reach, engagement, followers, website traffic, search visibility, sales, ad spend, cost per result and ROAS." },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "marshan-store",
    client: "Marshan Store",
    projectSlug: "marshan-store",
    seoTitle: "Saudi E-commerce Case Study: Marshan Store",
    metaDescription:
      "How HaadinGlobal runs Marshan Store's online presence in Saudi Arabia: social media from zero, Arabic and English content, ads, SEO and WhatsApp orders.",
    h1: "Marshan Store: Running a Saudi Appliance Store's Online Presence from Zero",
    summary:
      "Marshan Store sells original home, kitchen and personal-care appliances online across Saudi Arabia. HaadinGlobal started its social media accounts from zero in 2026 and now runs the brand's whole online presence: Arabic and English content, paid campaigns, SEO, and replies to comments, DMs and WhatsApp order chats.",
    market: "Saudi Arabia",
    industry: "E-commerce: home & kitchen appliances",
    since: "2026",
    website: "https://marshanstore.com/en",
    services: ["Social media management", "Content & video editing", "Meta, TikTok & Snapchat ads", "SEO, AEO & GEO", "WhatsApp & order chats", "Website support"],
    about:
      "Marshan Store is a Saudi online store for original appliances from brands such as Philips, Braun, Panasonic, Tefal and Al Saif. It offers free delivery across the Kingdom, Tabby and Tamara instalments, VAT invoices and a 7-day return policy, and also sells wholesale.",
    challenge: [
      "The brand's social media accounts started from zero: no audience, no content history and no ad data to learn from.",
      "Appliance buyers compare prices and check authenticity before they order, so every post and ad has to build trust, not just show a product.",
      "Customers in Saudi Arabia expect fast answers in Arabic on WhatsApp and in DMs. A slow reply is a lost order.",
      "The store needed one team to connect content, ads, the website and customer chats instead of separate freelancers.",
    ],
    scope: [
      { title: "Social media from zero", detail: "Profile setup and optimisation, then a steady calendar of posts, Reels and Stories on Facebook, Instagram, TikTok and Snapchat." },
      { title: "Arabic & English content", detail: "Captions, product posts, offers and Saudi occasions such as Ramadan, White Friday, Founding Day and National Day, written for Saudi shoppers." },
      { title: "Video & design", detail: "Product Reels, offer creatives and short videos edited in-house from the store's product shots." },
      { title: "Paid campaigns", detail: "Full-funnel campaigns with retargeting, built only after tracking is in place, with every budget approved by the client." },
      { title: "Customer chats & orders", detail: "Replies to comments, DMs and WhatsApp messages using approved answers on prices, delivery and stock, with orders passed to the store team." },
      { title: "Search visibility", detail: "SEO, AEO and GEO for the store website, so products and the brand show up in Google and AI answers." },
    ],
    process: PROCESS,
    channels: [
      { platform: "Website", url: "https://marshanstore.com/en" },
      { platform: "Instagram", url: "https://www.instagram.com/marshanstore" },
      { platform: "Facebook", url: "https://www.facebook.com/marshanstore" },
      { platform: "TikTok", url: "https://www.tiktok.com/@marshanstore" },
      { platform: "Snapchat", url: "https://www.snapchat.com/add/marshanstore" },
    ],
    results:
      "The engagement started in 2026 and is ongoing. Sales, ad and growth figures are reported to Marshan Store every month and are confidential under our agreement. With the client's permission we show them live on a call, straight from the ad and analytics dashboards.",
    faqs: [
      { q: "What does HaadinGlobal do for Marshan Store?", a: "We run the store's online presence: social media on Facebook, Instagram, TikTok and Snapchat, Arabic and English content and video, paid campaigns, SEO for the website, and replies to comments, DMs and WhatsApp order chats." },
      { q: "Can a Pakistan-based agency manage a Saudi store?", a: "Yes. We work remotely in Saudi time, write in Arabic and English, follow Saudi occasions, and the client approves prices, offers and every ad budget. Product photos and videos are shot locally by the store, and we handle the concepts, editing and publishing." },
      { q: "Can I see Marshan Store's results?", a: "Results are confidential, but with the client's permission we show the dashboards live on a free strategy call." },
    ],
  },
  {
    slug: "celibery",
    client: "Celibery International",
    projectSlug: "celibery",
    seoTitle: "Saudi Tech Brand Case Study: Celibery",
    metaDescription:
      "How HaadinGlobal grows Celibery, a tech-accessories brand in Saudi Arabia: social media from zero on six platforms, Arabic and English content, ads and SEO.",
    h1: "Celibery: Building a Tech-Accessories Brand on Social Media in Saudi Arabia",
    summary:
      "Celibery International sells power banks, headphones, chargers, cables and car accessories online in Saudi Arabia. HaadinGlobal started the brand's social media from zero in 2026 and runs its content, ads, SEO and customer conversations across Instagram, Facebook, TikTok, Snapchat, LinkedIn and a WhatsApp channel.",
    market: "Saudi Arabia",
    industry: "E-commerce: mobile & tech accessories",
    since: "2026",
    website: "https://celibery.international/",
    services: ["Social media management", "Content & video editing", "Performance marketing", "SEO, AEO & GEO", "WhatsApp & order chats", "Website support"],
    about:
      "Celibery International is a tech-accessories brand selling power banks, headphones, chargers, cables and car essentials to customers in Saudi Arabia, with free delivery across the Kingdom, a two-year warranty and a 7-day return policy. Its online store is custom-built, in Arabic and English.",
    challenge: [
      "A new brand in a crowded category: shoppers can buy chargers and power banks from hundreds of sellers, so Celibery needed a clear reason to be chosen.",
      "Every social account started from zero, across six channels.",
      "Tech accessories sell on specifications and trust (capacity, fast charging, safety, warranty), which have to be explained simply in Arabic and English.",
      "Customer questions arrive on comments, DMs and WhatsApp and need quick, accurate answers.",
    ],
    scope: [
      { title: "Six channels from zero", detail: "Instagram, Facebook, TikTok, Snapchat, LinkedIn and a WhatsApp channel, each set up, optimised and posted to on a monthly calendar." },
      { title: "Product content that explains", detail: "Posts, carousels and Reels that turn specifications such as mAh capacity and fast-charging standards into clear, everyday benefits, in Arabic and English." },
      { title: "Video & motion", detail: "Short-form product videos and motion graphics edited in-house for Reels, TikTok and Snapchat." },
      { title: "Performance marketing", detail: "Campaigns with retargeting and creative testing, launched after pixels and GA4 are tracking correctly, with budgets approved by the client." },
      { title: "Customer conversations", detail: "Monitoring and replying to comments, DMs and WhatsApp with approved answers, and passing orders and complex questions to the Celibery team." },
      { title: "Search visibility", detail: "SEO, AEO and GEO so the brand and its products are found on Google and in AI assistants." },
    ],
    process: PROCESS,
    channels: [
      { platform: "Website", url: "https://celibery.international/" },
      { platform: "Instagram", url: "https://www.instagram.com/celibery_international/" },
      { platform: "Facebook", url: "https://www.facebook.com/profile.php?id=61564289942503" },
      { platform: "TikTok", url: "https://www.tiktok.com/@celibery.tm" },
      { platform: "Snapchat", url: "https://www.snapchat.com/add/celibery-int" },
      { platform: "LinkedIn", url: "https://www.linkedin.com/company/celibery-international/" },
      { platform: "WhatsApp channel", url: "https://whatsapp.com/channel/0029Vb9aKuSC1FuGnr0zks3x" },
    ],
    results:
      "The engagement started in 2026 and is ongoing. Growth, ad and sales figures are reported to Celibery every month and are confidential under our agreement. With the client's permission we show them live on a call, straight from the dashboards.",
    faqs: [
      { q: "What does HaadinGlobal do for Celibery?", a: "We manage Celibery's social media on six channels, create Arabic and English content and videos, run paid campaigns, work on SEO, AEO and GEO, and handle replies to comments, DMs and WhatsApp." },
      { q: "How do you market tech accessories in Saudi Arabia?", a: "By making specifications easy to understand, showing the product in real use, timing offers around Saudi occasions, and answering questions quickly in Arabic. Ads are tested on small budgets first and only winners are scaled." },
      { q: "Can I see Celibery's results?", a: "Results are confidential, but with the client's permission we show the dashboards live on a free strategy call." },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
