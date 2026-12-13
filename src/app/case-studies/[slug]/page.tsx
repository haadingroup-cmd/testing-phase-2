import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle, ExternalLink, Lock } from "lucide-react";
import { CASE_STUDIES, getCaseStudy } from "@/data/caseStudies";
import { CTASection } from "@/components/home/SiteSections";

const BASE = "https://www.haadinglobal.com";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCaseStudy(params.slug);
  if (!c) return { title: "Case Study Not Found" };
  const path = `/case-studies/${c.slug}`;
  return {
    title: c.seoTitle,
    description: c.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: `${BASE}${path}`,
      siteName: "HaadinGlobal",
      title: `${c.seoTitle} | HaadinGlobal`,
      description: c.metaDescription,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const c = getCaseStudy(params.slug);
  if (!c) notFound();
  const url = `${BASE}/case-studies/${c.slug}`;
  const others = CASE_STUDIES.filter((o) => o.slug !== c.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: c.h1,
        description: c.metaDescription,
        url,
        inLanguage: "en",
        author: { "@id": `${BASE}/#org` },
        publisher: { "@id": `${BASE}/#org` },
        about: { "@type": "Organization", name: c.client, url: c.website, areaServed: c.market },
        mainEntityOfPage: url,
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE },
          { "@type": "ListItem", position: 2, name: "Portfolio", item: `${BASE}/portfolio` },
          { "@type": "ListItem", position: 3, name: `${c.client} case study`, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="pt-32 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 hero-radial" />
        <div className="container relative z-10 max-w-5xl">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-5">
            <Link href="/" className="hover:text-white">Home</Link> /{" "}
            <Link href="/portfolio" className="hover:text-white">Portfolio</Link> / <span className="text-slate-300">{c.client}</span>
          </nav>
          <div className="label mb-4">Case Study · {c.market}</div>
          <h1 className="font-display font-black text-white text-3xl md:text-5xl leading-tight mb-6">{c.h1}</h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">{c.summary}</p>

          <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {[
              ["Client", c.client],
              ["Market", c.market],
              ["Industry", c.industry],
              ["Since", `${c.since} · ongoing`],
            ].map(([k, v]) => (
              <div key={k} className="card p-4">
                <dt className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">{k}</dt>
                <dd className="text-white text-sm font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2 mt-5">
            {c.services.map((s) => (
              <span key={s} className="text-xs text-slate-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container max-w-5xl grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="font-display font-black text-white text-2xl mb-4">About the client</h2>
              <p className="text-slate-300 leading-relaxed">{c.about}</p>
            </div>

            <div>
              <h2 className="font-display font-black text-white text-2xl mb-4">The challenge</h2>
              <ul className="space-y-3">
                {c.challenge.map((x) => (
                  <li key={x} className="flex gap-3 text-slate-300 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />{x}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display font-black text-white text-2xl mb-4">What we do</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {c.scope.map((s) => (
                  <div key={s.title} className="card p-5">
                    <h3 className="text-white font-bold mb-2 flex items-center gap-2"><CheckCircle size={16} className="text-red-400" />{s.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{s.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display font-black text-white text-2xl mb-4">How we run the account</h2>
              <ol className="space-y-4">
                {c.process.map((p, i) => (
                  <li key={p.title} className="flex gap-4">
                    <span className="w-8 h-8 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 font-black text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                    <div>
                      <h3 className="text-white font-bold">{p.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mt-1">{p.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="card p-6 border-red-500/20">
              <h2 className="font-display font-black text-white text-2xl mb-3 flex items-center gap-2"><Lock size={20} className="text-red-400" />Results</h2>
              <p className="text-slate-300 leading-relaxed">{c.results}</p>
              <Link href="/consultation" className="btn-primary mt-5 inline-flex text-sm">
                See the dashboards on a free call <ArrowRight size={15} />
              </Link>
            </div>

            <div>
              <h2 className="font-display font-black text-white text-2xl mb-4">Questions about this project</h2>
              <div className="space-y-3">
                {c.faqs.map((f) => (
                  <details key={f.q} className="card p-5 group">
                    <summary className="text-white font-semibold cursor-pointer list-none flex justify-between gap-4">
                      {f.q}<span className="text-red-400 group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <p className="text-slate-400 text-sm leading-relaxed mt-3">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 self-start">
            <div className="card p-5">
              <h2 className="text-white font-bold mb-3">See the work live</h2>
              <ul className="space-y-2">
                {c.channels.map((ch) => (
                  <li key={ch.url}>
                    <a href={ch.url} target="_blank" rel="noopener" className="flex items-center justify-between text-sm text-slate-300 hover:text-white bg-white/5 border border-white/8 rounded-lg px-3 py-2.5">
                      {ch.platform} <ExternalLink size={13} className="text-slate-500" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-5">
              <h2 className="text-white font-bold mb-2">Want the same for your brand?</h2>
              <p className="text-slate-400 text-sm mb-4">We run full online presence for brands in Saudi Arabia, the UAE, Pakistan, the UK and the US.</p>
              <Link href="/services/social-media" className="text-red-400 text-sm font-semibold inline-flex items-center gap-1 hover:text-red-300">Social media management <ArrowRight size={13} /></Link><br />
              <Link href="/agency/digital-marketing-agency-saudi-arabia" className="text-red-400 text-sm font-semibold inline-flex items-center gap-1 hover:text-red-300 mt-2">Our work in Saudi Arabia <ArrowRight size={13} /></Link>
            </div>
            {others.map((o) => (
              <Link key={o.slug} href={`/case-studies/${o.slug}`} className="card p-5 block hover:border-red-500/30">
                <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">Next case study</p>
                <p className="text-white font-bold">{o.client}</p>
                <p className="text-slate-400 text-xs mt-1">{o.industry}</p>
              </Link>
            ))}
          </aside>
        </div>
      </section>

      <CTASection />
    </>
  );
}
