import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, XCircle, Clock, Shield, Globe, Mail } from "lucide-react";
import { pageMeta } from "@/lib/pageMeta";
import { SITE } from "@/data/siteConfig";
import { TEAM } from "@/data/team";
import LandingLeadForm from "@/components/landing/LandingLeadForm";
import WhatsAppCTA from "@/components/common/WhatsAppCTA";

/**
 * White-label SEO for agencies (US and UK first). The offer is the one the
 * USA hub already describes; prices are the published international SEO
 * starting price. No partner results are claimed: partner work is
 * confidential and none has been published.
 */

const PATH = "/white-label-seo";
const URL = `https://www.haadinglobal.com${PATH}`;
const SEO_FROM_USD = 500;

export const metadata: Metadata = pageMeta({
  title: "White-Label SEO Services for Agencies",
  description:
    "White-label SEO for US and UK agencies: technical audits, on-page SEO, content and unbranded reports delivered under your brand. Free sample audit.",
  path: PATH,
});

const INCLUDED = [
  { name: "Technical SEO audits", desc: "Crawl, indexing, speed, Core Web Vitals, redirects and duplicate pages, with a prioritised fix list your client's developer can follow, or we fix them." },
  { name: "On-page optimisation", desc: "Titles, descriptions, headings, internal links and page copy tuned to the searches each page should rank for." },
  { name: "Content", desc: "Service pages, location pages, blog posts and Shopify collection and product copy, written to rank and to be quoted by AI answers." },
  { name: "Local SEO", desc: "Google Business Profile optimisation, local pages and citations for clients that serve an area." },
  { name: "Structured data and AI search", desc: "Schema markup and answer-first content so pages can appear in Google's AI features and in assistants such as ChatGPT and Perplexity." },
  { name: "Link building", desc: "Relevant links earned through outreach and content worth linking to." },
  { name: "Unbranded reporting", desc: "A monthly report on the work done, rankings and organic traffic against the starting baseline, unbranded or in your template." },
  { name: "White-label web and Shopify work", desc: "Websites, landing pages and Shopify builds when an SEO client also needs a new site." },
];

const NOT_INCLUDED = [
  "We don't contact your clients unless you ask us to.",
  "We don't promise rankings: nobody can, and a guarantee is a warning sign.",
  "Ad management is a separate service, quoted on its own if you need it.",
];

const STEPS = [
  { title: "Send one client site", desc: "Share the site, the client's goals and your report template if you have one." },
  { title: "Free audit and scoped plan", desc: "We audit the site and send a plan with deliverables, deadlines and a monthly price for that site." },
  { title: "Monthly delivery", desc: "We do the agreed work and send notes you can forward as they are." },
  { title: "Unbranded report", desc: "You review the monthly report and send it to your client under your brand." },
];

const CHECKS: { q: string; why: string; ours: string }[] = [
  { q: "Will my client ever see your name?", why: "Your brand should be the only brand the client sees.", ours: "No. Reports and files are unbranded or in your template." },
  { q: "Who owns the accounts and the work?", why: "You must be able to change partners without losing anything.", ours: "You and your client. We work in your client's accounts with the access you grant." },
  { q: "How do you report progress?", why: "Vague reports hide weak work.", ours: "A monthly report of work done, rankings and organic traffic against the starting baseline." },
  { q: "Do you guarantee rankings?", why: "No one controls Google; guarantees are a red flag.", ours: "No. We agree goals and report against a baseline." },
  { q: "What is the minimum term?", why: "SEO needs a few months to show results.", ours: "We recommend 3 months for SEO, then month-to-month." },
  { q: "How fast do you reply?", why: "Slow partners make you look slow.", ours: "Within 24 hours on working days (Monday to Saturday)." },
];

const FAQS = [
  { q: "What is white-label SEO?", a: "White-label SEO is when an agency sells SEO under its own brand while a partner does the work. The partner's name doesn't appear on reports or deliverables, and the agency keeps the client relationship and sets its own price." },
  { q: "Is white-label SEO the same as an SEO reseller program?", a: "The terms are often used for the same thing. \"Reseller\" sometimes means a fixed package that the agency resells unchanged; white-label usually means the partner works to the agency's process and report format. We work the second way." },
  { q: "Will my clients know you are involved?", a: "Not from us. Everything we send is unbranded or in your template, and we don't contact your clients unless you ask us to." },
  { q: "What do you need from us to start?", a: "The client's website, their goals and target areas, access to Google Search Console and Google Analytics (or we set them up), and your report template if you have one." },
  { q: "How much does white-label SEO cost?", a: `It is priced per client site, after a free audit, depending on the site's size and the work needed. Our monthly SEO starts from $${SEO_FROM_USD}. You set your own price to your client.` },
  { q: "How long before a client sees results?", a: "Technical fixes and on-page improvements go live in the first month. Rankings for low-competition and local searches often start moving within 2–4 months; competitive terms usually take 6 months or more." },
  { q: "Do you also do white-label web development and Shopify?", a: "Yes. We build websites, landing pages and Shopify stores to your agency's specifications, and set them up for SEO and tracking from day one." },
  { q: "Where is your team, and how do we communicate?", a: "Our team is in Sahiwal, Pakistan, nine to ten hours ahead of US Eastern time and four to five hours ahead of the UK. Updates are written (email, your project tool or WhatsApp), and calls are arranged in your hours." },
];

const SPECIALISTS = ["kashif-latif", "muhammad-haseeb"]
  .map((slug) => TEAM.find((m) => m.slug === slug && m.is_public))
  .filter((m): m is (typeof TEAM)[number] => Boolean(m));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "White-label SEO services for agencies",
      serviceType: "White-label SEO",
      url: URL,
      description: "SEO delivered under the agency's brand: technical audits, on-page optimisation, content, local SEO, link building and unbranded monthly reports.",
      provider: { "@id": "https://www.haadinglobal.com/#org" },
      audience: { "@type": "BusinessAudience", audienceType: "Marketing and web design agencies" },
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
      ],
      offers: {
        "@type": "Offer",
        url: URL,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: SEO_FROM_USD,
          priceCurrency: "USD",
          unitText: "MONTH",
          description: "Starting price per client site per month",
        },
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.haadinglobal.com" },
        { "@type": "ListItem", position: 2, name: "White-Label SEO", item: URL },
      ],
    },
  ],
};

export default function WhiteLabelSeoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: the answer first, then the form */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 hero-radial" />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/8 border border-white/15 text-white text-xs font-semibold mb-6">
                <Globe size={12} className="text-red-400" /> For agencies in the US, the UK and beyond
              </div>
              <h1 className="font-display font-black text-white text-4xl md:text-5xl leading-tight mb-5">
                White-Label <span className="gradient-text">SEO Services</span> for Agencies
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-5">
                HaadinGlobal does the SEO work for agencies (technical audits, on-page optimisation, content, local SEO
                and link building) and delivers it unbranded or in your template, so you can sell it as your own. You
                keep the client, and we never contact them unless you ask.
              </p>
              <p className="text-slate-400 leading-relaxed mb-7">
                Pricing is per client site after a free audit; our monthly SEO starts from ${SEO_FROM_USD}. We also build
                websites and Shopify stores under your brand.
              </p>
              <div className="flex flex-wrap items-center gap-5 text-slate-400 text-sm">
                <span className="flex items-center gap-1.5"><Shield size={14} className="text-red-400" /> Month-to-month after 3 months</span>
                <span className="flex items-center gap-1.5"><Clock size={14} className="text-red-400" /> Reply within 24 hours</span>
              </div>
            </div>
            <div className="card p-6 md:p-8">
              <h2 className="font-bold text-white text-xl mb-1">Get a Free Sample Audit</h2>
              <p className="text-slate-400 text-sm mb-5">Send one client site. We&apos;ll audit it and reply within 24 hours with a scoped plan and price.</p>
              <LandingLeadForm source="white-label-seo" city="" priceNote={`SEO from $${SEO_FROM_USD}/month per site`} leadSource="website" />
            </div>
          </div>
        </div>
      </section>

      {/* Definition: the question most searchers ask first */}
      <section className="section-pad bg-[#030306]">
        <div className="container max-w-3xl">
          <div className="label mb-4">The Basics</div>
          <h2 className="font-display font-black text-white text-3xl mb-5">What is white-label SEO?</h2>
          <p className="text-slate-300 leading-relaxed mb-4">
            White-label SEO is when an agency sells SEO under its own brand while a partner does the work. The
            partner&apos;s name never appears on reports or files, the agency keeps the client relationship, and the
            agency sets its own price.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Agencies use it to say yes to more SEO work without hiring, to cover skills their team doesn&apos;t have,
            such as technical SEO or Shopify SEO, or to handle busy months. It works when the partner follows your
            process, reports in your format and is easy to reach. The questions below help you check that.
          </p>
        </div>
      </section>

      {/* Included / not included */}
      <section className="section-pad">
        <div className="container">
          <div className="text-center mb-12">
            <div className="label mb-4">What You Get</div>
            <h2 className="font-display font-black text-white text-3xl">What&apos;s included</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INCLUDED.map((s) => (
              <div key={s.name} className="card p-6">
                <h3 className="font-bold text-white mb-2">{s.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="card p-6 mt-8 max-w-3xl mx-auto">
            <h3 className="font-bold text-white mb-3">What&apos;s not included</h3>
            <ul className="space-y-2">
              {NOT_INCLUDED.map((n) => (
                <li key={n} className="flex gap-2 text-slate-300 text-sm leading-relaxed">
                  <XCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" /> {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-[#030306]">
        <div className="container">
          <div className="text-center mb-12">
            <div className="label mb-4">How It Works</div>
            <h2 className="font-display font-black text-white text-3xl">From first site to monthly delivery</h2>
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="card p-6">
                <div className="w-9 h-9 rounded-lg bg-red-600/15 border border-red-500/25 flex items-center justify-center text-red-300 font-black text-sm mb-4">
                  {i + 1}
                </div>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Partner checklist: questions to ask any white-label provider */}
      <section className="section-pad">
        <div className="container max-w-5xl">
          <div className="text-center mb-8">
            <div className="label mb-4">Choosing a Partner</div>
            <h2 className="font-display font-black text-white text-3xl mb-4">Questions to ask any white-label SEO provider</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Ask every provider you consider these questions, including us. Our answers are in the last column.</p>
          </div>
          <p className="md:hidden text-slate-500 text-xs text-center mb-3">Swipe the table sideways to see every column.</p>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[640px] text-sm text-left">
              <caption className="sr-only">Questions to ask a white-label SEO provider, why they matter and HaadinGlobal&apos;s answers</caption>
              <thead className="bg-white/5">
                <tr>
                  <th scope="col" className="p-4 text-white font-bold">Question</th>
                  <th scope="col" className="p-4 text-white font-bold">Why it matters</th>
                  <th scope="col" className="p-4 text-red-300 font-bold">Our answer</th>
                </tr>
              </thead>
              <tbody>
                {CHECKS.map((c) => (
                  <tr key={c.q} className="border-t border-white/8 align-top">
                    <th scope="row" className="p-4 text-white font-semibold">{c.q}</th>
                    <td className="p-4 text-slate-400 leading-relaxed">{c.why}</td>
                    <td className="p-4 text-slate-300 leading-relaxed">{c.ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Who does the work + honest note on proof */}
      <section className="section-pad bg-[#030306]">
        <div className="container max-w-5xl">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <div className="label mb-4">Who Does the Work</div>
              <h2 className="font-display font-black text-white text-3xl mb-5">A named team, not an anonymous outsourcer</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Your sites are handled by HaadinGlobal&apos;s team in Sahiwal, Pakistan, led by the specialists named
                here. Work moves forward while US teams are offline, and calls are arranged in your hours.
              </p>
              <p className="text-slate-300 leading-relaxed">
                We are a young agency, founded in 2025, and we haven&apos;t published white-label results: partner
                work is confidential by nature. That is why we start with a free audit of one client site, so you can
                judge our work before you commit. You can also see our{" "}
                <Link href="/case-studies/marshan-store" className="text-red-400 hover:text-red-300 underline">Marshan Store</Link> and{" "}
                <Link href="/case-studies/celibery" className="text-red-400 hover:text-red-300 underline">Celibery</Link> case studies and our{" "}
                <Link href="/portfolio" className="text-red-400 hover:text-red-300 underline">portfolio</Link>.
              </p>
            </div>
            <div className="lg:col-span-2 space-y-4">
              {SPECIALISTS.map((m) => (
                <Link key={m.slug} href={`/team/${m.slug}`} className="card p-5 block hover:border-red-500/30 transition-colors">
                  <p className="text-white font-bold">{m.full_name}</p>
                  <p className="text-red-300 text-sm">{m.title}</p>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">{m.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad">
        <div className="container max-w-3xl">
          <h2 className="font-display font-black text-white text-3xl text-center mb-10">
            White-Label SEO <span className="gradient-text">FAQs</span>
          </h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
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

      {/* Related pages */}
      <section className="py-14 border-t border-white/8">
        <div className="container max-w-4xl mx-auto text-center">
          <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold mb-5">Related</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {[
              { href: "/agency/digital-marketing-agency-usa", name: "Working with US agencies" },
              { href: "/agency/digital-marketing-agency-uk", name: "UK Shopify SEO" },
              { href: "/services/seo", name: "SEO services" },
              { href: "/services/web-development", name: "Web development" },
              { href: "/services/shopify", name: "Shopify stores" },
              { href: "/free-seo-audit", name: "Free SEO analyzer" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className="text-sm text-slate-300 hover:text-white px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-red-500/30 transition-colors">
                {r.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0212] to-[#020205]" />
        <div className="container relative z-10 text-center max-w-2xl">
          <h2 className="font-display font-black text-white text-3xl md:text-4xl mb-5">Try us on one client site</h2>
          <p className="text-slate-300 text-lg mb-8">Free audit and scoped plan, no obligation.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppCTA source="white-label-seo" className="btn-primary text-base py-4 px-10 inline-flex justify-center">
              Chat on WhatsApp <ArrowRight size={17} />
            </WhatsAppCTA>
            <a href={`mailto:${SITE.email}`} className="btn-ghost text-base py-4 px-8 inline-flex justify-center">
              <Mail size={17} /> Email us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
