import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle, ArrowRight, Shield, Clock, Globe, MapPin, Briefcase } from "lucide-react";
import { LANDINGS, getLanding, type LandingTable } from "@/data/landings";
import { getLandingAr } from "@/data/landings-ar";
import { SITE } from "@/data/siteConfig";
import { CASE_STUDIES } from "@/data/caseStudies";
import LandingLeadForm from "@/components/landing/LandingLeadForm";
import WhatsAppCTA from "@/components/common/WhatsAppCTA";
import OfficeMap from "@/components/common/OfficeMap";

export function generateStaticParams() {
  return LANDINGS.map((l) => ({ slug: l.slug }));
}

// Open Graph locale per market — without this every landing page (Dubai,
// London, New York...) inherits the root layout's "en_PK" default, which
// misrepresents the target market to Google/Facebook for international pages.
const OG_LOCALE: Record<string, string> = {
  PK: "en_PK", AE: "en_AE", QA: "en_QA", SA: "en_SA", GB: "en_GB", US: "en_US",
};

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const l = getLanding(params.slug);
  if (!l) return { title: "Not Found" };
  return {
    title: l.metaTitle,
    description: l.metaDescription,
    alternates: getLandingAr(l.slug)
      ? {
          canonical: `/agency/${l.slug}`,
          // Reciprocal hreflang with the Arabic version of this hub.
          languages: {
            en: `https://www.haadinglobal.com/agency/${l.slug}`,
            ar: `https://www.haadinglobal.com/ar/agency/${l.slug}`,
            "x-default": `https://www.haadinglobal.com/agency/${l.slug}`,
          },
        }
      : { canonical: `/agency/${l.slug}` },
    openGraph: {
      type: "website",
      siteName: "HaadinGlobal",
      title: l.metaTitle,
      description: l.metaDescription,
      url: `https://www.haadinglobal.com/agency/${l.slug}`,
      locale: OG_LOCALE[l.countryCode] ?? "en_PK",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "HaadinGlobal" }],
    },
  };
}

// Landing copy says "the UAE"/"the UK"; schema needs the plain country name.
const SCHEMA_COUNTRY: Record<string, string> = {
  "the UAE": "United Arab Emirates",
  "the UK": "United Kingdom",
  "the United Kingdom": "United Kingdom",
  "the USA": "United States",
  "the United States": "United States",
};

/**
 * The service page that a city page's service card is about, so each card
 * links to it with its own descriptive name (a body link from an indexed
 * city page helps Google find and rank the service page). First match wins;
 * a card that matches nothing (white-label, lead-generation) stays plain.
 */
const SERVICE_CARD_RULES: [RegExp, string][] = [
  [/^seo services in islamabad$/i, "/agency/seo-services-islamabad"],
  [/^seo services in karachi$/i, "/agency/seo-services-karachi"],
  [/youtube/i, "youtube-channel-management"],
  [/meta|facebook|instagram/i, "meta-ads"],
  [/tiktok/i, "tiktok-ads"],
  [/google ads/i, "google-ads"],
  [/shopify/i, "shopify"],
  [/white-label seo/i, "/white-label-seo"],
  [/white-label/i, ""],
  [/seo|aeo|geo|google maps/i, "seo"],
  [/social media|linkedin/i, "social-media"],
  [/whatsapp|automation/i, "ai-automation"],
  [/website|web development|software|b2b/i, "web-development"],
  [/e-?commerce|online store/i, "shopify"],
  [/brand|design|creative/i, "branding"],
];
function serviceCardHref(name: string): string | null {
  for (const [re, slug] of SERVICE_CARD_RULES) {
    if (!re.test(name)) continue;
    if (!slug) return null;
    return slug.startsWith("/") ? slug : `/services/${slug}`;
  }
  return null;
}

/** Wording for single-service pages (`focus` in the landing data). */
const FOCUS = {
  seo: {
    service: "SEO services",
    serviceType: "Search engine optimization",
    formTitle: "Get a Free SEO Review",
    formText: "Send your website address. We'll reply within 24 hours with what to fix first.",
    servicesTitle: "What Our SEO Work Covers",
  },
  software: {
    service: "Software and web development",
    serviceType: "Software development",
    formTitle: "Tell Us What You Want to Build",
    formText: "Describe the website or system you need. We'll reply within 24 hours.",
    servicesTitle: "What Our Software Team Builds",
  },
} as const;

/** Table with a swipe hint on phones; `highlightLast` marks our own column in comparisons. */
function DataTable({ table, highlightLast = false }: { table: LandingTable; highlightLast?: boolean }) {
  return (
    <>
      <p className="md:hidden text-slate-500 text-xs text-center mb-3">Swipe the table sideways to see every column.</p>
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[640px] text-sm text-left">
          <caption className="sr-only">{table.heading}</caption>
          <thead className="bg-white/5">
            <tr>
              <th scope="col" className="p-4 text-slate-400 font-semibold w-1/4"><span className="sr-only">Criteria</span></th>
              {table.columns.map((c, i) => (
                <th key={c} scope="col" className={`p-4 font-bold ${highlightLast && i === table.columns.length - 1 ? "text-red-300" : "text-white"}`}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r) => (
              <tr key={r.label} className="border-t border-white/8 align-top">
                <th scope="row" className="p-4 text-white font-semibold">{r.label}</th>
                {r.cells.map((c, i) => (
                  <td key={i} className="p-4 text-slate-300 leading-relaxed">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function LandingPage({ params }: { params: { slug: string } }) {
  const l = getLanding(params.slug);
  if (!l) notFound();

  // "the UK" reads well in prose ("Grow in the UK") but not as an adjective ("your UK business").
  const place = l.city.replace(/^the /, "");
  const headlineCut = l.headline.includes(l.city) ? l.headline.lastIndexOf(l.city) : -1;
  const focus = l.focus ? FOCUS[l.focus] : null;
  // Sibling cities only: the same city's other page is linked from `related`.
  const nearby = LANDINGS.filter((o) => o.countryCode === l.countryCode && o.city !== l.city && !o.focus).slice(0, 12);
  const countryName = SCHEMA_COUNTRY[l.country] ?? l.country;
  const isCity = l.city !== l.country && !l.city.startsWith("the ");
  // Gulf visitors care most about Gulf proof: link the Saudi case studies.
  const showCaseStudies = ["SA", "AE", "QA"].includes(l.countryCode);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        // A service HaadinGlobal provides to this market, not a separate office.
        "@type": "Service",
        name: focus ? `${focus.service} in ${place}` : `Digital marketing services in ${place}`,
        serviceType: focus?.serviceType ?? "Digital marketing",
        description: l.metaDescription,
        url: `https://www.haadinglobal.com/agency/${l.slug}`,
        provider: { "@id": "https://www.haadinglobal.com/#org" },
        areaServed: isCity
          ? { "@type": "City", name: l.city, containedInPlace: { "@type": "Country", name: countryName } }
          : { "@type": "Country", name: countryName },
      },
      {
        "@type": "FAQPage",
        mainEntity: l.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.haadinglobal.com" },
          { "@type": "ListItem", position: 2, name: focus ? l.headline : `Digital Marketing Agency in ${l.city}`, item: `https://www.haadinglobal.com/agency/${l.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 hero-radial" />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/8 border border-white/15 text-white text-xs font-semibold mb-6">
                <Globe size={12} className="text-red-400" /> Serving {l.country}
              </div>
              {getLandingAr(l.slug) && (
                <Link href={`/ar/agency/${l.slug}`} hrefLang="ar" lang="ar" dir="rtl" className="inline-block ml-3 mb-6 text-sm text-slate-300 hover:text-white underline">
                  اقرأ بالعربية
                </Link>
              )}
              <h1 className="font-display font-black text-white text-4xl md:text-5xl leading-tight mb-5">
                {headlineCut >= 0 ? (
                  <>{l.headline.slice(0, headlineCut)}<span className="gradient-text">{l.city}</span>{l.headline.slice(headlineCut + l.city.length)}</>
                ) : (
                  l.headline
                )}
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-7">{l.subhead}</p>
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {l.heroPoints.map((p) => (
                  <div key={p} className="flex items-center gap-2 text-slate-200 text-sm">
                    <CheckCircle size={15} className="text-green-300 flex-shrink-0" /> {p}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-5 text-slate-400 text-sm">
                <span className="flex items-center gap-1.5"><Shield size={14} className="text-red-400" /> {l.focus === "software" ? "Written scope and price" : "Month-to-month plans"}</span>
                <span className="flex items-center gap-1.5"><Clock size={14} className="text-red-400" /> Reply within 24 hours</span>
              </div>
            </div>

            {/* Lead form — the conversion point */}
            <div className="card p-6 md:p-8">
              <h2 className="font-bold text-white text-xl mb-1">{focus?.formTitle ?? "Get a Free Strategy Session"}</h2>
              <p className="text-slate-400 text-sm mb-5">{focus?.formText ?? "Tell us about your business — we'll reply within 24 hours with a plan."}</p>
              <LandingLeadForm source={l.slug} city={l.city} priceNote={l.priceNote} />
            </div>
          </div>
        </div>
      </section>

      {/* Pain / Solution */}
      <section className="section-pad bg-[#030306]">
        <div className="container">
          <h2 className="font-display font-black text-white text-3xl text-center mb-12">
            We Fix What&apos;s <span className="gradient-text">Holding You Back</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {l.painPoints.map((p) => (
              <div key={p.problem} className="card p-6">
                <p className="text-red-400 font-semibold text-sm mb-2">✕ {p.problem}</p>
                <p className="text-slate-300 text-sm leading-relaxed flex gap-2">
                  <CheckCircle size={16} className="text-green-300 flex-shrink-0 mt-0.5" /> {p.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local market — unique per city: what works here, industries, areas */}
      {l.local && (
        <section className="section-pad">
          <div className="container">
            <div className="grid lg:grid-cols-5 gap-10">
              <div className="lg:col-span-3">
                <div className="label mb-4">Local Market</div>
                <h2 className="font-display font-black text-white text-3xl mb-6">{l.local.heading}</h2>
                <div className="space-y-4">
                  {l.local.paragraphs.map((para) => (
                    <p key={para.slice(0, 40)} className="text-slate-300 leading-relaxed">{para}</p>
                  ))}
                </div>
                {l.areas && l.areas.length > 0 && (
                  <div className="mt-8">
                    <h3 className="flex items-center gap-2 text-white font-bold mb-3">
                      <MapPin size={16} className="text-red-400" /> Areas we cover in {place}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {l.areas.map((a) => (
                        <li key={a} className="text-sm text-slate-300 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">{a}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              {l.industries && l.industries.length > 0 && (
                <div className="lg:col-span-2">
                  <div className="card p-6">
                    <h3 className="flex items-center gap-2 text-white font-bold mb-4">
                      <Briefcase size={16} className="text-red-400" /> {l.industriesHeading ?? `Industries we market in ${place}`}
                    </h3>
                    <ul className="space-y-4">
                      {l.industries.map((ind) => (
                        <li key={ind.name}>
                          <p className="text-white font-semibold text-sm">{ind.name}</p>
                          <p className="text-slate-400 text-sm leading-relaxed">{ind.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Local search demand — first-hand keyword data for this city, with its source */}
      {l.demand && (
        <section className="section-pad bg-[#030306]">
          <div className="container max-w-5xl">
            <div className="text-center mb-8">
              <div className="label mb-4">Search Demand</div>
              <h2 className="font-display font-black text-white text-3xl mb-4">{l.demand.heading}</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">{l.demand.intro}</p>
            </div>
            <DataTable table={l.demand} />
            <p className="text-slate-500 text-xs text-center mt-4">{l.demand.source}</p>
          </div>
        </section>
      )}

      {/* Office map on the home-city page (the Business Profile's city) */}
      {l.slug === "digital-marketing-agency-sahiwal" && <OfficeMap heading="Our Office in Sahiwal" />}

      {/* Services */}
      <section className="section-pad">
        <div className="container">
          <div className="text-center mb-12">
            <div className="label mb-4">What We Do</div>
            <h2 className="font-display font-black text-white text-3xl">{focus?.servicesTitle ?? "Everything to Grow Your Business"}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {l.services.map((s) => {
              const href = serviceCardHref(s.name);
              return (
                <div key={s.name} className="card p-6">
                  <h3 className="font-bold text-white mb-2">
                    {href ? (
                      <Link href={href} className="hover:text-red-400 transition-colors">{s.name}</Link>
                    ) : s.name}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                  {href && (
                    <Link href={href} className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-red-400 hover:text-red-300">
                      Learn more<span className="sr-only"> about {s.name}</span> <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison — the buyer's realistic options, side by side */}
      {l.compare && (
        <section className="section-pad bg-[#030306]">
          <div className="container max-w-5xl">
            <div className="text-center mb-8">
              <div className="label mb-4">Compare Your Options</div>
              <h2 className="font-display font-black text-white text-3xl mb-4">{l.compare.heading}</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">{l.compare.intro}</p>
            </div>
            <DataTable table={l.compare} highlightLast />
          </div>
        </section>
      )}

      {/* First 90 days — a concrete plan for this market's main offer */}
      {l.plan ? (
        <section className="section-pad">
          <div className="container">
            <div className="text-center mb-12">
              <div className="label mb-4">How It Works</div>
              <h2 className="font-display font-black text-white text-3xl mb-4">{l.plan.heading}</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">{l.plan.intro}</p>
            </div>
            <ol className="grid md:grid-cols-3 gap-5">
              {l.plan.steps.map((st) => (
                <li key={st.when} className="card p-6">
                  <p className="text-red-300 text-xs font-bold uppercase tracking-wider mb-2">{st.when}</p>
                  <h3 className="font-bold text-white mb-3">{st.title}</h3>
                  <ul className="space-y-2">
                    {st.items.map((it) => (
                      <li key={it} className="flex gap-2 text-slate-400 text-sm leading-relaxed">
                        <CheckCircle size={15} className="text-green-300 flex-shrink-0 mt-0.5" /> {it}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : (
      /* Process — new, unique per-page content: how we work with this city's businesses */
      <section className="section-pad">
        <div className="container">
          <div className="text-center mb-12">
            <div className="label mb-4">How It Works</div>
            <h2 className="font-display font-black text-white text-3xl">
              Getting Started in <span className="gradient-text">{l.city}</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { step: "1", title: "Free Consultation", desc: `We learn about your ${place} business, your goals and your budget — no pressure, no obligation.` },
              { step: "2", title: "Custom Strategy", desc: `We build a plan around what actually works for your industry and market in ${l.country}.` },
              { step: "3", title: "Launch & Optimise", desc: "Campaigns, content or your website go live, then we test and refine based on real performance." },
              { step: "4", title: "Report & Scale", desc: "You get clear, regular reporting — then we scale what's working and cut what isn't." },
            ].map((s) => (
              <div key={s.step} className="card p-6">
                <div className="w-9 h-9 rounded-lg bg-red-600/15 border border-red-500/25 flex items-center justify-center text-red-300 font-black text-sm mb-4">
                  {s.step}
                </div>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* FAQ */}
      <section className="section-pad bg-[#030306]">
        <div className="container max-w-3xl">
          <h2 className="font-display font-black text-white text-3xl text-center mb-10">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <div className="space-y-3">
            {l.faqs.map((f) => (
              <details key={f.q} open className="card p-5 group">
                <summary className="font-semibold text-white cursor-pointer list-none flex items-center justify-between">
                  {f.q}
                  <ArrowRight size={16} className="text-red-400 group-open:rotate-90 transition-transform" />
                </summary>
                <p className="text-slate-400 text-sm leading-relaxed mt-3 pt-3 border-t border-white/8">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closely related pages: the other page for this city, guides and proof */}
      {l.related && l.related.length > 0 && (
        <section className="section-pad">
          <div className="container max-w-5xl">
            <h2 className="font-display font-black text-white text-2xl text-center mb-8">Related Pages</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {l.related.map((r) => (
                <Link key={r.href} href={r.href} className="card p-6 block hover:border-red-500/30 transition-colors">
                  <span className="block font-bold text-white mb-2">{r.label}</span>
                  <span className="block text-slate-400 text-sm leading-relaxed">{r.text}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Nearby cities — internal linking for topical/local SEO signal */}
      {nearby.length > 0 && (
      <section className="py-14 bg-[#030306] border-t border-white/8">
        <div className="container max-w-4xl mx-auto text-center">
          <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold mb-5">
            {l.countryCode === "PK" ? "Also Serving These Cities" : "Also Serving"}
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {nearby.map((o) => (
                <Link
                  key={o.slug}
                  href={`/agency/${o.slug}`}
                  className="text-sm text-slate-300 hover:text-white px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-red-500/30 transition-colors"
                >
                  {o.city}
                </Link>
              ))}
          </div>
        </div>
      </section>
      )}

      {/* Service links — internal linking to service pages for SEO */}
      <section className="py-14 border-t border-white/8">
        <div className="container max-w-4xl mx-auto text-center">
          <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold mb-5">
            Our Services in {l.city}
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {[
              { slug: "seo", name: "SEO" },
              { slug: "meta-ads", name: "Meta Ads" },
              { slug: "google-ads", name: "Google Ads" },
              { slug: "social-media", name: "Social Media" },
              { slug: "web-development", name: "Web Development" },
              { slug: "shopify", name: "Shopify" },
              { slug: "tiktok-ads", name: "TikTok Ads" },
              { slug: "ai-automation", name: "AI Automation" },
              { slug: "youtube-channel-management", name: "YouTube Management" },
              { slug: "content-writing", name: "Content Writing" },
              { slug: "branding", name: "Branding" },
              { slug: "graphic-design", name: "Graphic Design" },
            ].map((sv) => (
              <Link
                key={sv.slug}
                href={`/services/${sv.slug}`}
                className="text-sm text-slate-300 hover:text-white px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-red-500/30 transition-colors"
              >
                {sv.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Proof — real client work */}
      <section className="py-12 border-t border-white/8">
        <div className="container max-w-4xl mx-auto text-center">
          <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold mb-5">See Our Work</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {showCaseStudies &&
              CASE_STUDIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/case-studies/${c.slug}`}
                  className="text-sm text-slate-300 hover:text-white px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-red-500/30 transition-colors"
                >
                  {c.client} case study
                </Link>
              ))}
            <Link
              href="/portfolio"
              className="text-sm text-slate-300 hover:text-white px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-red-500/30 transition-colors"
            >
              Full portfolio
            </Link>
            <Link
              href="/faq"
              className="text-sm text-slate-300 hover:text-white px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-red-500/30 transition-colors"
            >
              Client FAQ: results, offers & pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0212] to-[#020205]" />
        <div className="container relative z-10 text-center max-w-2xl">
          <h2 className="font-display font-black text-white text-3xl md:text-4xl mb-5">
            Ready to Grow in {l.city}?
          </h2>
          <p className="text-slate-300 text-lg mb-8">{l.priceNote}. Free consultation, no obligation.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppCTA source={`agency-${l.slug}`} className="btn-primary text-base py-4 px-10 inline-flex justify-center">
              Chat on WhatsApp <ArrowRight size={17} />
            </WhatsAppCTA>
            <a href={`tel:${SITE.phoneClean}`} className="btn-ghost text-base py-4 px-8 inline-flex justify-center">
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
