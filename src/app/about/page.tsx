import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { SITE } from "@/data/siteConfig";
import { TEAM as ROSTER } from "@/data/team";
import { pageMeta } from "@/lib/pageMeta";

export const metadata: Metadata = pageMeta({
  title: "About Us: Our Story & Team",
  description:
    "Sahiwal-based digital agency, founded in 2025, running SEO, web development, ads and full social media for brands in Pakistan, the Gulf, UK and USA.",
  path: "/about",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://www.haadinglobal.com/about#page",
      url: "https://www.haadinglobal.com/about",
      name: "About HaadinGlobal",
      mainEntity: { "@id": "https://www.haadinglobal.com/#org" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.haadinglobal.com" },
        { "@type": "ListItem", position: 2, name: "About", item: "https://www.haadinglobal.com/about" },
      ],
    },
  ],
};

// Plain facts in one place: what search engines and AI assistants quote
// when someone asks "who is HaadinGlobal?". Keep in sync with /llms.txt.
const FACTS: { k: string; v: React.ReactNode }[] = [
  { k: "What we are", v: "A digital marketing and web development agency" },
  { k: "Founded", v: "2025" },
  { k: "Headquarters", v: SITE.address },
  { k: "Founder", v: <Link href="/team/muhammad-haseeb" className="text-red-400 hover:underline">Muhammad Haseeb</Link> },
  { k: "Team", v: <Link href="/team" className="text-red-400 hover:underline">10 people: ads, SEO, design, development and client management</Link> },
  { k: "Markets", v: "Pakistan, Saudi Arabia, the UAE, Qatar, the UK and the USA" },
  { k: "Services", v: <Link href="/services" className="text-red-400 hover:underline">SEO, AEO & GEO, Meta, Google & TikTok Ads, social media, websites, Shopify, branding, AI automation</Link> },
  { k: "Languages", v: "English, Urdu and Arabic" },
  { k: "Current clients include", v: <><Link href="/case-studies/marshan-store" className="text-red-400 hover:underline">Marshan Store</Link> and <Link href="/case-studies/celibery" className="text-red-400 hover:underline">Celibery</Link> (Saudi Arabia), <Link href="/portfolio" className="text-red-400 hover:underline">Royal International School System</Link> (Multan)</> },
  { k: "Working hours", v: SITE.hours },
];

const PRINCIPLES = [
  { t: "Tracking before spending", d: "Pixel, Conversions API, GA4 and lead events are checked before a single rupee, riyal or dollar goes into ads." },
  { t: "Business numbers, not likes", d: "We agree the few numbers that matter (leads, cost per lead, orders, return on ad spend) and report against them every month." },
  { t: "You own everything", d: "Ad accounts, pages, pixels, analytics and your website stay in your name. We work through partner access." },
  { t: "Honest timelines", d: "Ads can bring enquiries in weeks; SEO takes months. We say so up front, and we never promise a #1 ranking." },
  { t: "No shortcuts that get sites penalised", d: "No bought links, private blog networks, fake reviews or keyword stuffing." },
  { t: "One team, one point of contact", d: "Ads, SEO, content, design and development under one roof, coordinated by your account manager." },
];

// The real, named team — same source of truth as /team, so this page never
// drifts out of sync and shows people who don't actually exist.
const TEAM = ROSTER.filter((m) => m.is_public && m.photo_url !== "/logo-small.png").map((m) => ({
  slug: m.slug,
  name: m.full_name,
  role: m.title,
  spec: m.skills.slice(0, 2).join(", "),
  img: m.photo_url,
}));

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pt-36 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0215] to-[#020205]"/>
        <div className="container relative z-10 text-center">
          <div className="label mb-5">Our Story</div>
          <h1 className="font-display font-black text-white mb-6">About <span className="gradient-text">HaadinGlobal</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">HaadinGlobal is a digital marketing and web development agency founded in 2025 in Sahiwal, Pakistan. Our 10-person team runs SEO, paid ads, social media, websites and Shopify stores for businesses in Pakistan, Saudi Arabia, the UAE, Qatar, the UK and the USA.</p>
        </div>
      </section>

      <section className="py-20 bg-[#030306]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display font-black text-white mb-5">From Sahiwal to the <span className="gradient-text">World Stage</span></h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>Muhammad Haseeb founded HaadinGlobal in 2025 to give businesses in Pakistan and abroad one accountable team for their whole online presence, instead of a designer, a media buyer and a web developer who never talk to each other.</p>
                <p>The first clients were local: schools, colleges and shops in Sahiwal and Multan that needed to be found on Google and to get enquiries from Facebook and WhatsApp. Websites and software followed, including a school management system for Royal International School System in Multan and lead-focused websites for businesses in Dubai and Sialkot.</p>
                <p>In 2026 we started running the complete online presence of two Saudi online stores, Marshan Store and Celibery: social platforms built from zero, Arabic and English content, paid campaigns, SEO and the WhatsApp order chats. Today the team works from Sahiwal with clients across Pakistan, the Gulf, the UK and the USA, in English, Urdu and Arabic.</p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[{v:"60+",l:"Projects (agency-reported)"},{v:"90%",l:"Client retention (agency-reported)"},{v:"20+",l:"Clients served"},{v:"6",l:"Markets"}].map(s => (
                  <div key={s.l} className="card px-5 py-4">
                    <p className="text-2xl font-black gradient-text">{s.v}</p>
                    <p className="text-sm text-slate-500">{s.l}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex gap-3">
                <Link href="/consultation" className="btn-primary">Free Consultation <ArrowRight size={16}/></Link>
                <Link href="/portfolio" className="btn-ghost">Our Work</Link>
              </div>
            </div>
            <div className="card p-6">
              {/* Founder — compact avatar + name (the large portrait was removed at the owner's request). */}
              <div className="flex items-center gap-3 mb-5 p-3 rounded-2xl bg-gradient-to-b from-[var(--bg-elev)] to-[var(--bg-card)] border border-[var(--border)]">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                  <Image src="/muhammad-haseeb.webp" alt="Muhammad Haseeb — Founder & CEO" fill sizes="56px" className="object-cover" style={{ objectPosition: "center 30%" }} />
                </div>
                <div>
                  <p className="text-white font-black text-xl leading-tight">Muhammad Haseeb</p>
                  <p className="text-red-400 text-sm font-semibold">Founder &amp; CEO, HaadinGlobal</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed italic">&quot;From Sahiwal to serving clients globally — our mission has always been to deliver real, measurable results for every business we work with.&quot;</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid lg:grid-cols-2 gap-12">
          <div>
            <div className="label mb-4">At a Glance</div>
            <h2 className="font-display font-black text-white mb-6">HaadinGlobal in <span className="gradient-text">10 Facts</span></h2>
            <dl className="card divide-y divide-white/8">
              {FACTS.map((f) => (
                <div key={f.k} className="grid grid-cols-3 gap-4 px-5 py-3 text-sm">
                  <dt className="text-slate-500 font-semibold">{f.k}</dt>
                  <dd className="col-span-2 text-slate-300">{f.v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-slate-500 text-xs mt-4">
              Profiles: <a href={SITE.social.clutch} target="_blank" rel="noopener noreferrer" className="hover:underline">Clutch</a> ·{" "}
              <a href={SITE.social.goodfirms} target="_blank" rel="noopener noreferrer" className="hover:underline">GoodFirms</a> ·{" "}
              <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a> ·{" "}
              <a href={SITE.gbp.profileUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Google Business Profile</a>
            </p>
          </div>
          <div>
            <div className="label mb-4">How We Work</div>
            <h2 className="font-display font-black text-white mb-6">Six Rules We <span className="gradient-text">Don&apos;t Break</span></h2>
            <ul className="space-y-4">
              {PRINCIPLES.map((p) => (
                <li key={p.t} className="flex gap-3">
                  <CheckCircle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-semibold">{p.t}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{p.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-400">
              Questions about results, offers or contracts? See the <Link href="/faq" className="text-red-400 font-semibold hover:underline">client FAQ</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#030306]">
        <div className="container">
          <div className="text-center mb-12">
            <div className="label mb-4">The Team</div>
            <h2 className="font-display font-black text-white">Meet the <span className="gradient-text">Experts</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM.map(m => (
              <Link key={m.slug} href={`/team/${m.slug}`} className="card p-7 text-center hover:-translate-y-2 transition-all block">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden mx-auto mb-4">
                  <Image src={m.img} alt={m.name} fill className="object-cover object-top"/>
                </div>
                <h3 className="font-black text-white text-lg">{m.name}</h3>
                <p className="text-red-400 text-sm font-semibold mb-1">{m.role}</p>
                <p className="text-slate-500 text-xs">{m.spec}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
