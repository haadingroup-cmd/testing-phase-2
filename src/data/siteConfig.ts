export const SITE = {
  name: "HaadinGlobal",
  tagline: "Global Digital Excellence",
  url: "https://www.haadinglobal.com",
  phone: "+92 305 4782677",
  phoneClean: "+923054782677",
  whatsapp: "923054782677",
  email: "haadinglobal@gmail.com",
  emailInfo: "haadinglobal@gmail.com",
  formspree: "mbdwvpyp",
    social: {
    facebook:  "https://web.facebook.com/haadinglobal",
    tiktok:    "https://www.tiktok.com/@haadinglobal",
    whatsapp:  "https://wa.me/923054782677",
    linkedin:  "https://www.linkedin.com/company/135118415/",
    instagram: "https://www.instagram.com/haadinglobal/",
    youtube:   "https://www.youtube.com/@haadinglobal",
    clutch:    "https://clutch.co/profile/haadinglobal",
    goodfirms: "https://www.goodfirms.co/company/haadinglobal",
  },
  // Same wording and order as the Google Business Profile, so the NAP matches
  // everywhere (footer, contact page, schema, Clutch, GoodFirms).
  address: "Pakpattan Chowk Flyover, near New Bulbul Hotel, Canal View Town, Sahiwal 57000, Punjab, Pakistan",
  // Google plus code of the Business Profile pin (M439+5P4 = 30.65289, 73.11933).
  addressDirections: "Plus code M439+5P4, Sahiwal",
  hours: "Mon–Sat, 9:00 AM – 5:00 PM (PKT)",
  // Business Profile pin (plus code M439+5P4), used by the schema and the office map.
  geo: { lat: 30.65289, lng: 73.11933, plusCode: "M439+5P4" },
  markets: ["Pakistan 🇵🇰","UAE 🇦🇪","Qatar 🇶🇦","Saudi Arabia 🇸🇦","United Kingdom 🇬🇧","United States 🇺🇸"],
  // Google Business Profile. Paste the profile's Share link (maps.app.goo.gl/…
  // or g.page/…) into profileUrl and the "Ask for reviews" link
  // (g.page/r/…/review) into reviewUrl. While empty, the site falls back to a
  // Google Maps search, and the profile is left out of the schema sameAs.
  gbp: {
    profileUrl: "https://share.google/xeY8hoAQEDetiuZVy",
    reviewUrl: "https://g.page/r/CWDkGFJr1tQ0EBM/review",
  },
};

const GBP_SEARCH_URL = "https://www.google.com/maps/search/?api=1&query=HaadinGlobal%20Sahiwal";
export const GBP_MAPS_URL = SITE.gbp.profileUrl || GBP_SEARCH_URL;
export const GBP_REVIEW_URL = SITE.gbp.reviewUrl || GBP_MAPS_URL;

export const NAV_SERVICES = [
  { label: "Meta Ads",           href: "/services/meta-ads",           icon: "🎯" },
  { label: "Google Ads",         href: "/services/google-ads",         icon: "📊" },
  { label: "TikTok Ads",         href: "/services/tiktok-ads",         icon: "🎬" },
  { label: "SEO Services",       href: "/services/seo",                icon: "🔍" },
  { label: "Social Media Mgmt",  href: "/services/social-media",       icon: "📱" },
  { label: "YouTube Channel Mgmt", href: "/services/youtube-channel-management", icon: "▶️" },
  { label: "Web Development",    href: "/services/web-development",    icon: "💻" },
  { label: "Shopify Store",      href: "/services/shopify",            icon: "🛍️" },
  { label: "Branding & Design",  href: "/services/branding",           icon: "✨" },
  { label: "AI Automation",      href: "/services/ai-automation",      icon: "🤖" },
  { label: "Content Writing",    href: "/services/content-writing",    icon: "✍️" },
  { label: "Graphic Design",     href: "/services/graphic-design",     icon: "🎨" },
];

export const FOOTER_COMPANY = [
  { label: "About Us",       href: "/about" },
  { label: "Our Team",       href: "/team" },
  { label: "Portfolio",      href: "/portfolio" },
  { label: "Pricing",        href: "/pricing" },
  { label: "Client FAQ",     href: "/faq" },
  { label: "Blog",           href: "/blog" },
  { label: "Careers",        href: "/careers" },
  { label: "Free SEO Audit", href: "/free-seo-audit" },
  { label: "Contact",        href: "/contact" },
];

export const FOOTER_SERVICES = [
  { label: "Meta Ads",           href: "/services/meta-ads" },
  { label: "Google Ads",         href: "/services/google-ads" },
  { label: "SEO Services",       href: "/services/seo" },
  { label: "White-Label SEO",    href: "/white-label-seo" },
  { label: "Social Media",       href: "/services/social-media" },
  { label: "YouTube Channel Mgmt", href: "/services/youtube-channel-management" },
  { label: "Web Development",    href: "/services/web-development" },
  { label: "Shopify Stores",     href: "/services/shopify" },
  { label: "TikTok Ads",         href: "/services/tiktok-ads" },
  { label: "Branding & Design",  href: "/services/branding" },
  { label: "AI Automation",      href: "/services/ai-automation" },
  { label: "Content Writing",    href: "/services/content-writing" },
  { label: "Graphic Design",     href: "/services/graphic-design" },
];

// City/country landing pages linked site-wide from the footer. Without these
// links the /agency pages are orphans (sitemap-only) and Google leaves them
// "Discovered – currently not indexed". Kept as a small label+href list rather
// than importing LANDINGS, because the footer ships in the client bundle.
// Add a row here whenever a new landing is added to src/data/landings.ts.
export const FOOTER_AREAS = {
  international: [
    { label: "Saudi Arabia", href: "/agency/digital-marketing-agency-saudi-arabia" },
    { label: "Riyadh", href: "/agency/digital-marketing-agency-riyadh" },
    { label: "Dubai, UAE", href: "/agency/digital-marketing-agency-dubai" },
    { label: "Qatar", href: "/agency/digital-marketing-agency-qatar" },
    { label: "United Kingdom", href: "/agency/digital-marketing-agency-uk" },
    { label: "United States", href: "/agency/digital-marketing-agency-usa" },
    { label: "السعودية", href: "/ar/agency/digital-marketing-agency-saudi-arabia", lang: "ar" },
    { label: "دبي", href: "/ar/agency/digital-marketing-agency-dubai", lang: "ar" },
  ],
  pakistan: [
    { label: "Lahore", href: "/agency/digital-marketing-agency-lahore" },
    { label: "Karachi", href: "/agency/digital-marketing-agency-karachi" },
    { label: "Islamabad", href: "/agency/digital-marketing-agency-islamabad" },
    { label: "Rawalpindi", href: "/agency/digital-marketing-agency-rawalpindi" },
    { label: "Faisalabad", href: "/agency/digital-marketing-agency-faisalabad" },
    { label: "Multan", href: "/agency/digital-marketing-agency-multan" },
    { label: "Sahiwal", href: "/agency/digital-marketing-agency-sahiwal" },
    { label: "Sargodha", href: "/agency/digital-marketing-agency-sargodha" },
    { label: "Okara", href: "/agency/digital-marketing-agency-okara" },
    { label: "Jhang", href: "/agency/digital-marketing-agency-jhang" },
    { label: "Pakpattan", href: "/agency/digital-marketing-agency-pakpattan" },
    { label: "Software House Sahiwal", href: "/agency/software-house-sahiwal" },
    { label: "SEO Islamabad", href: "/agency/seo-services-islamabad" },
    { label: "SEO Karachi", href: "/agency/seo-services-karachi" },
  ],
} as const;
