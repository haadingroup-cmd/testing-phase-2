import type { Metadata } from "next";
import { PricingCards } from "@/components/pricing/PricingCards";
import PricingCalculator from "@/components/pricing/PricingCalculator";
import LandingLeadForm from "@/components/landing/LandingLeadForm";
import { pageMeta } from "@/lib/pageMeta";

export const metadata: Metadata = pageMeta({
  title: "Digital Marketing Prices & Packages",
  description:
    "Starting prices for SEO, Meta & Google Ads, websites and Shopify: monthly plans and one-time projects, in PKR for Pakistan and USD worldwide. Ad spend extra.",
  path: "/pricing",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.haadinglobal.com" },
    { "@type": "ListItem", position: 2, name: "Pricing", item: "https://www.haadinglobal.com/pricing" },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pt-36 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0215] to-[#020205]"/>
        <div className="container relative z-10 text-center">
          <div className="label mb-5">Pricing</div>
          <h1 className="font-display font-black text-white mb-5">Simple, <span className="gradient-text">Transparent Pricing</span></h1>
          <p className="text-slate-400 max-w-xl mx-auto">No hidden fees, no long-term contracts. Cancel with 30 days&apos; notice.</p>
        </div>
      </section>
      <section className="py-16 bg-[#030306]" aria-labelledby="plans-heading">
        <div className="container">
          <h2 id="plans-heading" className="font-display font-black text-white text-3xl text-center mb-10">Monthly Plans</h2>
          <PricingCards />
        </div>
      </section>
      <PricingCalculator />
      {/* FREE QUOTE / LEAD FORM — captures straight into the CRM */}
      <section className="py-16 bg-[#020205]">
        <div className="container max-w-xl mx-auto">
          <div className="text-center mb-8">
            <div className="label mb-3">Free Quote</div>
            <h2 className="font-display font-black text-white text-3xl mb-3">Not Sure Which Plan Fits?</h2>
            <p className="text-slate-400">
              Tell us about your business and we&apos;ll recommend the right plan with a custom quote within 24 hours — no cost, no obligation.
            </p>
          </div>
          <div className="card p-6 md:p-8">
            <LandingLeadForm source="pricing" city="" priceNote="Free consultation" leadSource="website" />
          </div>
        </div>
      </section>

    </>
  );
}
