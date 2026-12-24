import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS } from "@/data/blog";
import { pageMeta } from "@/lib/pageMeta";

export const metadata: Metadata = pageMeta({
  title: "Digital Marketing Blog: SEO, Ads & Websites",
  description:
    "Practical guides on SEO, websites, Shopify, Meta Ads and Google Ads from the HaadinGlobal team: real costs, honest timelines and what actually brings leads.",
  path: "/blog",
});

const isoDate = (d: string) => new Date(`${d} UTC`).toISOString().slice(0, 10);
const lastChanged = (p: (typeof BLOG_POSTS)[number]) => ("updated" in p && p.updated ? p.updated : p.date);
// Newest first, by last update: what a returning visitor (and a crawler) should see first.
const POSTS = [...BLOG_POSTS].sort(
  (a, b) => new Date(lastChanged(b)).getTime() - new Date(lastChanged(a)).getTime()
);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": "https://www.haadinglobal.com/blog#blog",
      url: "https://www.haadinglobal.com/blog",
      name: "HaadinGlobal Blog",
      description: "Guides on SEO, AI search (AEO and GEO), Meta, Google and TikTok Ads, websites and Shopify for businesses in Pakistan, the Gulf, the UK and the USA.",
      publisher: { "@id": "https://www.haadinglobal.com/#org" },
      blogPost: POSTS.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: `https://www.haadinglobal.com/blog/${p.slug}`,
        datePublished: isoDate(p.date),
        dateModified: isoDate(lastChanged(p)),
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.haadinglobal.com" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.haadinglobal.com/blog" },
      ],
    },
  ],
};

export default function BlogPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pt-36 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0215] to-[#020205]"/>
        <div className="container relative z-10 text-center">
          <div className="label mb-5">Blog</div>
          <h1 className="font-display font-black text-white mb-5">Digital Marketing <span className="gradient-text">Insights</span></h1>
          <p className="text-slate-400 max-w-xl mx-auto">Practical guides from HaadinGlobal's team on SEO, AI search (AEO and GEO), Meta, Google and TikTok Ads, websites and Shopify, with real prices and timelines for Pakistan, the Gulf, the UK and the USA.</p>
        </div>
      </section>
      <section className="py-16 bg-[#030306]">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {POSTS.map(post => (
              <Link key={post.slug} href={`/blog/${post.slug}`}
                className="card-plain rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all"
              >
                <div className="relative h-48 w-full">
                  <Image src={post.image} alt={post.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"/>
                  <span className="absolute top-4 left-4 text-xs font-bold text-white bg-red-600 px-2.5 py-1 rounded-full">{post.category}</span>
                </div>
                <div className="p-6">
                  <h2 className="text-white font-bold text-lg mb-2 group-hover:text-red-300 transition-colors">{post.title}</h2>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{post.author} · {"updated" in post && post.updated ? `Updated ${post.updated}` : post.date}</span>
                    <span>{post.readTime} read</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
