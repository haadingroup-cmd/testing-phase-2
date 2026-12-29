import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import TrustBadges from "@/components/home/TrustBadges";
import ServicesSection from "@/components/home/ServicesSection";
import AboutSection from "@/components/home/AboutSection";
import LatestPosts from "@/components/home/LatestPosts";
import LeadMagnet from "@/components/home/LeadMagnet";
import { FAQSection, ProofCallSection } from "@/components/home/SiteSections";
import FeaturedWork from "@/components/home/FeaturedWork";
import Link from "next/link";
import { SITE } from "@/data/siteConfig";
import { faqJsonLd } from "@/data/faqs";
import { PricingCards } from "@/components/pricing/PricingCards";
import ContactForm from "@/components/contact/ContactForm";
import WhatsAppCTA from "@/components/common/WhatsAppCTA";

export const metadata: Metadata = {
  title: { absolute: "Digital Marketing Agency in Pakistan & Gulf | HaadinGlobal" },
  description:
    "SEO, Meta & Google Ads, websites, Shopify stores and full social media management for brands in Pakistan, Saudi Arabia, the UAE, the UK and the USA.",
  alternates: { canonical: "https://www.haadinglobal.com" },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeroSection />
      <TrustBadges />
      <ServicesSection />
      <FeaturedWork />
      <AboutSection />
      <ProofCallSection />
      <LeadMagnet />

      {/* Pricing */}
      <section className="section-pad bg-[#020205]" id="pricing">
        <div className="container">
          <div className="text-center mb-12">
            <div className="label mb-4">Pricing Plans</div>
            <h2 className="font-display font-black text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-400 max-w-xl mx-auto">No hidden fees. Month to month, 30 days&apos; notice to cancel. Choose the plan that fits your growth.</p>
          </div>
          <PricingCards />
          <p className="text-center mt-8">
            <Link href="/pricing#calculator" className="text-sm font-semibold text-red-400 hover:underline">
              Build your own package with the price calculator →
            </Link>
          </p>
        </div>
      </section>

      <LatestPosts />
      <FAQSection />

      {/* Contact */}
      <section className="section-pad bg-gradient-to-b from-[#020205] to-[#060210]" id="contact">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="label mb-5">Contact Us</div>
              <h2 className="font-display font-black text-white mb-5">
                Grow Your Business <span className="gradient-text">Today</span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                Our team provides a free strategy consultation — no hidden charges. We'll contact you within 24 hours.
              </p>
              <div className="space-y-3">
                {[
                  { icon:"📞", t:"Phone & WhatsApp", v:"+92 305 4782677", href:"https://wa.me/923054782677", whatsapp: true },
                  { icon:"📧", t:"Email", v:"haadinglobal@gmail.com", href:"mailto:haadinglobal@gmail.com", whatsapp: false },
                  { icon:"📍", t:"Office", v:"Canal View Town, Sahiwal, Pakistan", href:SITE.gbp.profileUrl || "/contact", whatsapp: false },
                  { icon:"🕐", t:"Response Time", v:"Within 24 hours (Mon–Sat)", href:"/contact", whatsapp: false },
                ].map(c => {
                  const cardClass = "flex items-center gap-4 card px-5 py-4 border border-transparent hover:border-red-500/25 transition-all";
                  const inner = (
                    <>
                      <span className="text-2xl">{c.icon}</span>
                      <div>
                        <p className="text-[11px] text-slate-500 font-medium">{c.t}</p>
                        <p className="text-white font-semibold text-sm">{c.v}</p>
                      </div>
                    </>
                  );
                  return c.whatsapp ? (
                    <WhatsAppCTA key={c.t} source="home-contact-card" className={cardClass}>{inner}</WhatsAppCTA>
                  ) : (
                    <a key={c.t} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cardClass}>
                      {inner}
                    </a>
                  );
                })}
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
