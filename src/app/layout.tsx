import type { Metadata } from "next";
import { inter, playfair, notoArabic } from "./fonts";
import "../styles/globals.css";
import SiteChrome from "@/components/layout/SiteChrome";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ThemeProvider, themeInitScript } from "@/components/providers/ThemeProvider";
import Analytics from "@/components/analytics/Analytics";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE, GBP_MAPS_URL } from "@/data/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.haadinglobal.com"),
  title: {
    default: "Digital Marketing Agency in Pakistan | HaadinGlobal",
    template: "%s | HaadinGlobal",
  },
  description:
    "HaadinGlobal is a digital marketing agency in Sahiwal, Pakistan: SEO for Google and AI search, Meta, Google and TikTok Ads, websites and Shopify stores for brands in Pakistan, the Gulf, the UK and the USA.",
  keywords: [
    "digital marketing agency Pakistan","digital marketing agency Sahiwal",
    "Meta Ads agency Pakistan","Google Ads Pakistan","SEO services Pakistan",
    "social media marketing Pakistan","Shopify development Pakistan",
    "YouTube channel management","lead generation agency Pakistan","HaadinGlobal",
  ],
  authors: [{ name: "HaadinGlobal", url: "https://www.haadinglobal.com" }],
  creator: "HaadinGlobal",
  openGraph: {
    type: "website", locale: "en_PK",
    url: "https://www.haadinglobal.com",
    siteName: "HaadinGlobal",
    title: "HaadinGlobal — Results-Driven Digital Marketing Agency",
    description: "Meta Ads, Google Ads, SEO, Shopify, web development & AI automation. Serving businesses in Pakistan, UAE, UK & USA.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "HaadinGlobal — Digital Marketing Agency" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HaadinGlobal — Results-Driven Digital Marketing Agency",
    description: "Meta Ads, Google Ads, SEO, Shopify & more. Proven results.",
    creator: "@haadinglobal",
  },
  robots: { index: true, follow: true },
  verification: {
    google: "TsWZj-bZ3ii9Q_Rfk9AoI1eFzagPGWpyqPoFjMJ_M7A",
  },
  // No site-wide canonical here: child pages inherit it, so a root canonical
  // would point every page without its own at the homepage. Each page sets
  // its own `alternates.canonical` instead.
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.haadinglobal.com/#org",
      name: "HaadinGlobal",
      alternateName: "HaadinGlobal Digital Marketing Agency",
      url: "https://www.haadinglobal.com",
      logo: "https://www.haadinglobal.com/logo.png",
      image: "https://www.haadinglobal.com/logo.png",
      foundingDate: "2025",
      founder: {
        "@type": "Person",
        "@id": "https://www.haadinglobal.com/team/muhammad-haseeb#person",
        name: "Muhammad Haseeb",
        url: "https://www.haadinglobal.com/team/muhammad-haseeb",
        sameAs: ["https://www.linkedin.com/in/haadinglobal/"],
      },
      numberOfEmployees: { "@type": "QuantitativeValue", value: 10 },
      knowsLanguage: ["en", "ur", "ar"],
      slogan: "Results-driven digital marketing that turns ad spend into real revenue.",
      description: "Digital marketing and web development agency founded in 2025 in Sahiwal, Pakistan, offering SEO (including AEO and GEO), Meta, Google and TikTok Ads, social media management, websites, Shopify stores and AI automation for businesses in Pakistan, Saudi Arabia, the UAE, Qatar, the UK and the USA.",
      knowsAbout: [
        "Meta Ads", "Facebook Advertising", "Google Ads", "Search Engine Optimization",
        "Local SEO", "Social Media Marketing", "Shopify Development", "Web Development",
        "YouTube Channel Management", "Lead Generation", "Branding", "AI Automation", "eCommerce Marketing",
      ],
      foundingLocation: { "@type": "Place", name: "Sahiwal, Pakistan" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Pakpattan Chowk Flyover, near New Bulbul Hotel, Canal View Town",
        addressLocality: "Sahiwal",
        addressRegion: "Punjab",
        postalCode: "57000",
        addressCountry: "PK",
      },
      contactPoint: { "@type": "ContactPoint", telephone: "+92-305-4782677", contactType: "customer service", email: "haadinglobal@gmail.com" },
      areaServed: [
        { "@type": "Country", name: "Pakistan" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Qatar" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "United States" },
      ],
      sameAs: [
        "https://web.facebook.com/haadinglobal",
        "https://www.instagram.com/haadinglobal",
        "https://www.tiktok.com/@haadinglobal",
        "https://www.linkedin.com/company/135118415",
        "https://www.youtube.com/@haadinglobal",
        // Third-party profiles that confirm the same entity (Google and AI answers cross-check these).
        SITE.social.clutch,
        SITE.social.goodfirms,
        ...(SITE.gbp.profileUrl ? [SITE.gbp.profileUrl] : []),
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.haadinglobal.com/#website",
      url: "https://www.haadinglobal.com",
      name: "HaadinGlobal",
      publisher: { "@id": "https://www.haadinglobal.com/#org" },
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.haadinglobal.com/#localbusiness",
      name: "HaadinGlobal — Digital Marketing Agency",
      image: "https://www.haadinglobal.com/logo.png",
      url: "https://www.haadinglobal.com",
      telephone: "+92-305-4782677",
      email: "haadinglobal@gmail.com",
      priceRange: "$$",
      parentOrganization: { "@id": "https://www.haadinglobal.com/#org" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Pakpattan Chowk Flyover, near New Bulbul Hotel, Canal View Town",
        addressLocality: "Sahiwal",
        addressRegion: "Punjab",
        postalCode: "57000",
        addressCountry: "PK",
      },
      areaServed: [
        { "@type": "Country", name: "Pakistan" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Qatar" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "United States" },
      ],
      geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
      hasMap: GBP_MAPS_URL,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "17:00",
        },
      ],
      sameAs: [
        "https://web.facebook.com/haadinglobal",
        "https://www.instagram.com/haadinglobal",
        "https://www.tiktok.com/@haadinglobal",
        "https://www.linkedin.com/company/135118415",
        "https://www.youtube.com/@haadinglobal",
        SITE.social.clutch,
        SITE.social.goodfirms,
        // Only the real profile link identifies the listing; a Maps search does not.
        ...(SITE.gbp.profileUrl ? [SITE.gbp.profileUrl] : []),
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${notoArabic.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#dc2626" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Ahrefs Web Analytics — site verification */}
        <script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="H3/FgiLIdj1PE6krnya/kA"
          async
        />
      </head>
      <body>
        <Analytics />
        <ThemeProvider>
          <LanguageProvider>
            <SiteChrome>{children}</SiteChrome>
          </LanguageProvider>
        </ThemeProvider>
        {/* Vercel Web Analytics (traffic) + Speed Insights (real-user Core Web Vitals).
            Both beacon to same-origin /_vercel/* endpoints, so the existing CSP covers them. */}
        <VercelAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
