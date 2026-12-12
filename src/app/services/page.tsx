import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/home/SiteSections";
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

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pt-36 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0215] to-[#020205]"/>
        <div className="container relative z-10 text-center">
          <div className="label mb-5">All Services</div>
          <h1 className="font-display font-black text-white mb-5">Complete Digital <span className="gradient-text">Growth Stack</span></h1>
          <p className="text-slate-400 max-w-xl mx-auto">12 premium services to grow your business at every stage.</p>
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
      <CTASection />
    </>
  );
}
