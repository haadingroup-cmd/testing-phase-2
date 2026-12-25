"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const WHY = [
  { text: "Data-driven strategies — never guesswork", route: "/services/seo" },
  { text: "Dedicated account manager per client", route: "/contact" },
  { text: "Your ad accounts and data stay in your name", route: "/faq#working-together" },
  { text: "International expertise (UAE, UK, USA, PK, KSA)", route: "/portfolio" },
  { text: "All services under one roof", route: "/services" },
  { text: "AI-powered tools and automation", route: "/services/ai-automation" },
  { text: "Month-to-month, 30 days’ notice to cancel", route: "/terms" },
];

export default function AboutSection() {
  const { t } = useLanguage();
  return (
    <section className="section-pad relative overflow-x-clip" id="about">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020205] via-[#060210] to-[#020205]" />
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: CEO card ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="card p-6">
              {/* Agency header (Clickable Logo and Title) */}
              <Link href="/" className="flex items-center gap-3 mb-5 group dynamic-link">
                <div className="relative w-9 h-9 flex-shrink-0">
                  <Image src="/logo-small.png" alt="HaadinGlobal" fill className="object-contain" />
                </div>
                <div>
                  <p className="font-black text-white text-base group-hover:text-red-400 transition-colors">HaadinGlobal</p>
                  <p className="text-xs text-slate-500">Digital Marketing & Web Agency</p>
                </div>
                <span className="ml-auto text-xs font-semibold px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400">Est. 2025</span>
              </Link>

              {/* Founder — compact avatar + name (the large portrait was removed at the owner's request). */}
              <div className="flex items-center gap-3 mb-5 p-3 rounded-2xl bg-gradient-to-b from-[var(--bg-elev)] to-[var(--bg-card)] border border-[var(--border)]">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                  <Image src="/muhammad-haseeb.webp" alt="Muhammad Haseeb — Founder & CEO, HaadinGlobal" fill sizes="56px" className="object-cover" style={{ objectPosition: "center 30%" }} />
                </div>
                <div>
                  <p className="text-white font-black text-lg leading-tight">Muhammad Haseeb</p>
                  <p className="text-red-400 text-sm font-semibold">Founder &amp; CEO</p>
                  <p className="text-slate-400 text-xs mt-0.5">Digital Strategy · SEO · Paid Media · AI Automation</p>
                </div>
              </div>

              {/* Proof links (the stats themselves are shown once, in the hero) */}
              <div className="grid grid-cols-2 gap-3">
                <Link href="/case-studies/marshan-store" className="bg-white/5 border border-white/8 rounded-xl p-3 hover:border-red-500/30 transition-colors">
                  <p className="font-bold text-white text-sm">Marshan Store</p>
                  <p className="text-[11px] text-slate-500">Saudi case study</p>
                </Link>
                <Link href="/case-studies/celibery" className="bg-white/5 border border-white/8 rounded-xl p-3 hover:border-red-500/30 transition-colors">
                  <p className="font-bold text-white text-sm">Celibery</p>
                  <p className="text-[11px] text-slate-500">Saudi case study</p>
                </Link>
                <Link href="/team" className="bg-white/5 border border-white/8 rounded-xl p-3 hover:border-red-500/30 transition-colors">
                  <p className="font-bold text-white text-sm">10-person team</p>
                  <p className="text-[11px] text-slate-500">Meet the specialists</p>
                </Link>
                <Link href="/about" className="bg-white/5 border border-white/8 rounded-xl p-3 hover:border-red-500/30 transition-colors">
                  <p className="font-bold text-white text-sm">Est. 2025, Sahiwal</p>
                  <p className="text-[11px] text-slate-500">Our story</p>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* ── Right: copy ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            <div className="label mb-5">About HaadinGlobal</div>
            <h2 className="font-display font-black text-white mb-5">{t("about_title")}</h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              HaadinGlobal is a digital marketing and web development agency founded in 2025 in Sahiwal, Pakistan.
              <strong className="text-white"> One 10-person team runs SEO, paid ads, social media, websites and Shopify stores</strong> for
              businesses in Pakistan, Saudi Arabia, the UAE, Qatar, the UK and the USA.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              We set up tracking before spending, report on leads and sales rather than likes, and keep your ad accounts,
              website and data in your name. In Saudi Arabia we run the full online presence of two online stores, from content and ads to WhatsApp order chats.
            </p>
            
            {/* Features List (Now each point links directly to a relevant sub-page) */}
            <ul className="space-y-3 mb-8">
              {WHY.map(item => (
                <li key={item.text}>
                  <Link href={item.route} className="flex items-start gap-3 text-sm text-slate-300 hover:text-red-400 transition-colors group">
                    <CheckCircle size={17} className="text-red-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span>{item.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
            
            <div className="flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary">Our Story <ArrowRight size={16}/></Link>
              <Link href="/consultation" className="btn-ghost">Free Consultation</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
