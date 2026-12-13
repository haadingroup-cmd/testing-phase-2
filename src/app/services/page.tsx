import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { ArrowRight } from "lucide-react";
import ServicePriceTag from "@/components/services/ServicePriceTag";
import ServiceCardText from "@/components/services/ServiceCardText";
import { pageMeta } from "@/lib/pageMeta";

export const metadata: Metadata = pageMeta({
  title: "Digital Marketing Services & Starting Prices",
  description:
    "12 services with starting prices: SEO, Meta & Google Ads, websites, Shopify, social media management and AI automation. PKR in Pakistan, USD worldwide.",
  path: "/services",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "HaadinGlobal Digital Marketing Services",
      itemListElement: SERVICES.map((svc, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: svc.title,
        url: `https://www.haadinglobal.com/services/${svc.id}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.haadinglobal.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.haadinglobal.com/services" },
      ],
    },
  ],
};

const GOALS = [
  { goal: "I need enquiries or sales this month", why: "Paid ads reach people who are searching or scrolling right now. Search ads catch buyers with intent; Meta and TikTok create demand.", links: [{ label: "Google Ads", href: "/services/google-ads" }, { label: "Meta Ads", href: "/services/meta-ads" }, { label: "TikTok Ads", href: "/services/tiktok-ads" }] },
  { goal: "I want to rank on Google and appear in AI answers", why: "SEO builds traffic you don't pay for per click. AEO and GEO make your pages quotable by Google AI Overviews and ChatGPT.", links: [{ label: "SEO, AEO & GEO", href: "/services/seo" }, { label: "Content writing", href: "/services/content-writing" }] },
  { goal: "I sell products online", why: "A fast store that converts, plus catalogue ads and retargeting, usually beats spending more on traffic.", links: [{ label: "Shopify stores", href: "/services/shopify" }, { label: "Meta Ads", href: "/services/meta-ads" }] },
  { goal: "My website gets visitors but no leads", why: "Clear offers, speed, trust signals and tracking usually fix more than a redesign.", links: [{ label: "Web development", href: "/services/web-development" }] },
  { goal: "My social pages look inactive", why: "A monthly calendar, Reels and quick replies to comments, DMs and WhatsApp, run by one team.", links: [{ label: "Social media management", href: "/services/social-media" }, { label: "Graphic design", href: "/services/graphic-design" }] },
  { goal: "We answer the same WhatsApp questions all day", why: "Assistants answer common questions, capture leads and hand over to a person when needed.", links: [{ label: "AI automation", href: "/services/ai-automation" }] },
];

const MARKETS = [
  { label: "Saudi Arabia", href: "/agency/digital-marketing-agency-saudi-arabia" },
  { label: "Dubai, UAE", href: "/agency/digital-marketing-agency-dubai" },
  { label: "Qatar", href: "/agency/digital-marketing-agency-qatar" },
  { label: "United Kingdom", href: "/agency/digital-marketing-agency-uk" },
  { label: "United States", href: "/agency/digital-marketing-agency-usa" },
  { label: "Lahore", href: "/agency/digital-marketing-agency-lahore" },
  { label: "Karachi", href: "/agency/digital-marketing-agency-karachi" },
  { label: "Islamabad", href: "/agency/digital-marketing-agency-islamabad" },
  { label: "Sahiwal (HQ)", href: "/agency/digital-marketing-agency-sahiwal" },
];

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pt-36 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0215] to-[#020205]"/>
        <div className="container relative z-10 text-center">
          <div className="label mb-5">All Services</div>
          <h1 className="font-display font-black text-white mb-5">Digital Marketing <span className="gradient-text">Services</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto">HaadinGlobal offers 12 services: SEO (including AEO and GEO for AI search), Meta, Google and TikTok Ads, social media management, websites, Shopify stores, branding, graphic design, content writing, YouTube channel management and AI automation. Monthly services run month to month; websites, Shopify, branding and automation are one-time projects.</p>
        </div>
      </section>
      <section className="py-16 bg-[#030306]">
        <div className="container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {SERVICES.map(svc => (
              <Link key={svc.id} href={`/services/${svc.id}`}
                className="flex flex-col card-plain rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all"
              >
                <div className={`h-1.5 bg-gradient-to-r ${svc.color}`}/>
                <div className="p-5 flex flex-col flex-1">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.color} flex items-center justify-center text-2xl mb-4`}>{svc.icon}</div>
                  <ServiceCardText title={svc.title} titleAr={svc.titleAr} desc={svc.shortDesc} descAr={svc.shortDescAr} />
                  <div className="mt-auto flex items-end justify-between gap-3 pt-4 border-t border-white/8">
                    <ServicePriceTag pricePkr={svc.pricePkr} priceUsd={svc.priceUsd} billing={svc.billing} size="card" />
                    <ArrowRight size={16} className="text-red-400 group-hover:translate-x-1 transition-transform flex-shrink-0 mb-1"/>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* WHERE TO START — goal → service (helps visitors choose; answer-first for AI search) */}
      <section className="py-16">
        <div className="container max-w-5xl">
          <div className="text-center mb-10">
            <div className="label mb-4">Where to Start</div>
            <h2 className="font-display font-black text-white">Which Service Do <span className="gradient-text">You Need?</span></h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {GOALS.map((g) => (
              <div key={g.goal} className="card p-5">
                <p className="text-white font-semibold mb-1">{g.goal}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-3">{g.why}</p>
                <div className="flex flex-wrap gap-2">
                  {g.links.map((l) => (
                    <Link key={l.href} href={l.href} className="text-sm font-semibold text-red-400 hover:underline">{l.label} →</Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold mb-4">Services by market</p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {MARKETS.map((m) => (
                <Link key={m.href} href={m.href} className="text-sm text-slate-300 hover:text-white px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-red-500/30 transition-colors">{m.label}</Link>
              ))}
            </div>
            <p className="text-slate-400 text-sm mt-8">
              Not sure? <Link href="/consultation" className="text-red-400 font-semibold hover:underline">Book a free consultation</Link> or read the <Link href="/faq" className="text-red-400 font-semibold hover:underline">client FAQ</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
