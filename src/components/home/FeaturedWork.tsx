import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { CASE_STUDIES } from "@/data/caseStudies";
import { PROJECTS } from "@/data/portfolio";

/**
 * Homepage proof block: real, named client work early in the page, so a
 * visitor sees evidence before pricing and forms. Server-rendered (no JS).
 */
const MORE = ["royal-school", "royal-painter-dubai", "core-sportswears"];

export default function FeaturedWork() {
  const more = MORE.map((s) => PROJECTS.find((p) => p.slug === s)).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));
  return (
    <section className="section-pad bg-[#030306]" id="work">
      <div className="container">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <div className="label mb-4">Client Work</div>
          <h2 className="font-display font-black text-white mb-4">
            Brands We Run <span className="gradient-text">Right Now</span>
          </h2>
          <p className="text-slate-400">
            Real, named clients. Two Saudi online stores whose social platforms we built from zero, plus websites and software in Pakistan and the UAE.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-5">
          {CASE_STUDIES.map((c) => (
            <Link key={c.slug} href={`/case-studies/${c.slug}`} className="card p-6 group hover:border-red-500/30 transition-colors">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">{c.industry}</span>
                <span className="flex items-center gap-1 text-xs text-slate-400"><MapPin size={12} /> {c.market} · since {c.since}</span>
              </div>
              <h3 className="font-bold text-white text-xl mb-2">{c.client}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{c.summary}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400">
                Read the case study <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {more.map((p) => (
            <Link key={p.slug} href="/portfolio" className="card p-5 hover:border-red-500/30 transition-colors">
              <p className="text-white font-semibold text-sm">{p.name}</p>
              <p className="text-slate-400 text-xs mt-1">{p.category} · {p.location}</p>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/portfolio" className="btn-ghost inline-flex">
            See the full portfolio <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
