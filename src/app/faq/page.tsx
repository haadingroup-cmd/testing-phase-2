import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/pageMeta";
import { CLIENT_FAQ_GROUPS, ALL_CLIENT_FAQS } from "@/data/clientFaqs";
import RegionalText from "@/components/common/RegionalText";
import { CTASection } from "@/components/home/SiteSections";

export const metadata: Metadata = pageMeta({
  title: "Client FAQ: Results, Offers, Budgets & Pricing",
  description:
    "When will I see results? How do you increase sales and build offers? How much ad budget do I need? Straight answers from HaadinGlobal before you hire us.",
  path: "/faq",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": "https://www.haadinglobal.com/faq#faq",
      // Region-dependent answers (price) are left out: their visible text differs by country.
      mainEntity: ALL_CLIENT_FAQS.filter((f) => !f.usd).map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.haadinglobal.com" },
        { "@type": "ListItem", position: 2, name: "Client FAQ", item: "https://www.haadinglobal.com/faq" },
      ],
    },
  ],
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-36 pb-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0215] to-[#020205]" />
        <div className="container relative z-10 text-center max-w-3xl">
          <div className="label mb-5">Client FAQ</div>
          <h1 className="font-display font-black text-white mb-5">
            Questions Clients Ask <span className="gradient-text">Before Hiring Us</span>
          </h1>
          <p className="text-slate-400 leading-relaxed">
            When results come, how we increase performance, how we build offers, what budget you need and how contracts work.
            Straight answers, no sales talk.
          </p>
          <nav aria-label="FAQ topics" className="mt-8 flex flex-wrap justify-center gap-2.5">
            {CLIENT_FAQ_GROUPS.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="text-sm text-slate-300 hover:text-white px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-red-500/30 transition-colors"
              >
                {g.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="pb-20 bg-[#030306] pt-14">
        <div className="container max-w-3xl space-y-14">
          {CLIENT_FAQ_GROUPS.map((g) => (
            <div key={g.id} id={g.id} className="scroll-mt-28">
              <h2 className="font-display font-black text-white text-2xl md:text-3xl mb-2">{g.title}</h2>
              <p className="text-slate-400 text-sm mb-6">{g.intro}</p>
              <div className="space-y-3">
                {g.faqs.map((f, i) => (
                  <details key={f.q} className="card p-5 group" open={g.id === "results" && i === 0}>
                    <summary className="font-semibold text-white cursor-pointer list-none flex items-center justify-between gap-4">
                      <h3 className="text-base">{f.q}</h3>
                      <ArrowRight size={16} className="text-red-400 flex-shrink-0 group-open:rotate-90 transition-transform" />
                    </summary>
                    <p className="text-slate-400 text-sm leading-relaxed mt-3 pt-3 border-t border-white/8">
                      {f.usd ? <RegionalText pkr={f.a} usd={f.usd} /> : f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}

          <div className="card p-6 text-center">
            <p className="text-white font-semibold mb-2">See how we run real accounts</p>
            <p className="text-slate-400 text-sm mb-5">
              Read our Saudi e-commerce case studies, browse the portfolio, or check prices for each service.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              <Link href="/case-studies/marshan-store" className="btn-ghost text-sm py-2.5 px-5">Marshan Store case study</Link>
              <Link href="/case-studies/celibery" className="btn-ghost text-sm py-2.5 px-5">Celibery case study</Link>
              <Link href="/portfolio" className="btn-ghost text-sm py-2.5 px-5">Portfolio</Link>
              <Link href="/pricing" className="btn-ghost text-sm py-2.5 px-5">Pricing</Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
