import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blog";
import { TEAM } from "@/data/team";
import { SERVICES } from "@/data/services";
import WhatsAppCTA from "@/components/common/WhatsAppCTA";

// The service a reader of this post most likely needs: links each article to
// its money page (internal linking) and gives the reader a next step.
const SERVICE_RULES: [RegExp, string][] = [
  [/shopify|ecommerce|e-commerce|store/, "shopify"],
  [/tiktok/, "tiktok-ads"],
  [/meta ads|facebook|instagram|roas/, "meta-ads"],
  [/google ads|ppc|paid ads/, "google-ads"],
  [/youtube/, "youtube-channel-management"],
  [/ai automation|ai agents|chatbot/, "ai-automation"],
  [/website|web development|wordpress|leads/, "web-development"],
  [/seo|aeo|geo|ai search|google business/, "seo"],
];
function serviceForPost(post: { slug: string; tags: string[]; category: string; title: string }) {
  const hay = [post.slug.replace(/-/g, " "), post.title, post.category, ...post.tags].join(" ").toLowerCase();
  const hit = SERVICE_RULES.find(([re]) => re.test(hay));
  return SERVICES.find((s) => s.id === (hit ? hit[1] : "seo"))!;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map(p => ({ slug: p.slug }));
}

// Post dates are stored like "Sep 3, 2026"; schema.org and Open Graph want ISO 8601.
const isoDate = (d: string) => new Date(`${d} UTC`).toISOString().slice(0, 10);

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = BLOG_POSTS.find(p => p.slug === params.slug);
  if (!post) return { title: "Post Not Found" };
  const url = `/blog/${post.slug}`;
  const description = post.metaDescription ?? post.excerpt;
  return {
    // <title> may be shorter than the on-page headline (seoTitle). Titles that would pass
    // ~60 characters with " | HaadinGlobal" skip the suffix so Google doesn't cut them off.
    title: (() => {
      const t = ("seoTitle" in post && post.seoTitle) || post.title;
      return t.length + " | HaadinGlobal".length > 60 ? { absolute: t } : t;
    })(),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description,
      publishedTime: isoDate(post.date),
      authors: [post.author],
      images: [{ url: post.image, alt: post.title }],
    },
  };
}

// The collective "HaadinGlobal Team" byline is the organization, not a person;
// named authors link to their team profile.
function authorSchema(name: string) {
  const member = TEAM.find((m) => m.full_name === name && m.is_public);
  if (member) return { "@type": "Person", name, url: `https://www.haadinglobal.com/team/${member.slug}` };
  return { "@type": "Organization", "@id": "https://www.haadinglobal.com/#org", name };
}

// Bylines link to who wrote the post: a named team member's profile, or the
// team page for the collective byline.
function authorPage(name: string) {
  const member = TEAM.find((m) => m.full_name === name && m.is_public);
  return member ? `/team/${member.slug}` : "/team";
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find(p => p.slug === params.slug);
  if (!post) notFound();
  // Related posts: most shared tags first (same category breaks ties). Ranking by
  // topic instead of list order spreads internal links across every post, so
  // older guides aren't left with a single link from /blog.
  const tagSet = new Set(post.tags.map((t) => t.toLowerCase()));
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score: p.tags.filter((t) => tagSet.has(t.toLowerCase())).length * 2 + (p.category === post.category ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ p }) => p);
  // Optional per-post FAQs: shown under the article and marked up as FAQPage.
  const faqs: { q: string; a: string }[] =
    "faqs" in post && Array.isArray((post as { faqs?: unknown }).faqs) ? (post as { faqs: { q: string; a: string }[] }).faqs : [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: `https://www.haadinglobal.com${post.image}`,
        datePublished: isoDate(post.date),
        dateModified: isoDate(post.updated ?? post.date),
        author: authorSchema(post.author),
        publisher: {
          "@type": "Organization",
          "@id": "https://www.haadinglobal.com/#org",
          name: "HaadinGlobal",
          logo: { "@type": "ImageObject", url: "https://www.haadinglobal.com/logo.png" },
        },
        mainEntityOfPage: `https://www.haadinglobal.com/blog/${post.slug}`,
        keywords: post.tags.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.haadinglobal.com" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.haadinglobal.com/blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: `https://www.haadinglobal.com/blog/${post.slug}` },
        ],
      },
      ...(faqs.length
        ? [{
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }]
        : []),
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pt-36 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0215] to-[#020205]"/>
        <div className="container relative z-10 max-w-3xl mx-auto">
          <div className="label mb-5">{post.category}</div>
          <h1 className="font-display font-black text-white text-3xl md:text-4xl mb-5">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400">
            <span>By <Link href={authorPage(post.author)} className="text-slate-300 hover:underline">{post.author}</Link></span><span>·</span><span>{post.date}</span>{post.updated && <><span>·</span><span>Updated {post.updated}</span></>}<span>·</span><span>{post.readTime} read</span>
          </div>
        </div>
      </section>
      <section className="py-12 bg-[#030306]">
        <div className="container max-w-3xl mx-auto">
          <div className="relative aspect-[1200/630] w-full rounded-2xl overflow-hidden mb-10">
            <Image src={post.image} alt={post.title} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover"/>
          </div>
          <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed blog-body">
            {"content" in post && (post as { content?: string }).content ? (
              <>
                <p className="text-xl mb-6">{post.excerpt}</p>
                <div dangerouslySetInnerHTML={{ __html: (post as { content: string }).content }} />
              </>
            ) : (
              <>
                <p className="text-xl mb-6">{post.excerpt}</p>
                <p>Full article coming soon. In the meantime, <Link href="/consultation" className="text-red-400 hover:underline">book a free consultation</Link> and our team will help you directly.</p>
              </>
            )}
          </div>
          {faqs.length > 0 && (
            <section className="mt-12" aria-labelledby="post-faq-heading">
              <h2 id="post-faq-heading" className="font-display font-black text-white text-2xl mb-5">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((f) => (
                  <div key={f.q} className="card-plain p-5">
                    <h3 className="text-white font-bold mb-2">{f.q}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          <div className="mt-12 flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <span key={tag} className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-400"># {tag}</span>
            ))}
          </div>

          {/* Google "favorites": readers who add the site see its articles more
              often in Top Stories, AI Overviews and AI Mode. The deeplink needs no
              third-party script. */}
          <p className="mt-8 text-sm text-slate-400">
            Find our guides useful?{" "}
            <a href="https://www.google.com/preferences/favorites?q=haadinglobal.com" target="_blank" rel="noopener noreferrer" className="text-red-400 font-semibold hover:underline">
              Add HaadinGlobal to your favorite sources on Google
            </a>{" "}
            to see them more often in your results.
          </p>

          {/* Next step: the matching service (internal link to the money page) + direct contact */}
          {(() => {
            const svc = serviceForPost(post);
            return (
              <aside className="mt-12 card p-6 md:p-8" aria-label="Get help with this">
                <p className="label mb-3">Need help with this?</p>
                <h2 className="font-display font-black text-white text-2xl mb-3">Let our team do it for you</h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  Our <Link href={`/services/${svc.id}`} className="text-red-400 font-semibold hover:underline">{svc.title}</Link> service puts this guide into practice for businesses in Pakistan, Saudi Arabia, the UAE, the UK and the USA. Tell us about your business and we&apos;ll reply within 24 hours with a plan.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/consultation" className="btn-primary inline-flex justify-center">Book a free consultation</Link>
                  <WhatsAppCTA source={`blog-${post.slug}`} className="btn-ghost inline-flex justify-center">Ask on WhatsApp</WhatsAppCTA>
                </div>
              </aside>
            );
          })()}
        </div>
      </section>

      {/* RELATED ARTICLES — internal linking + keeps readers on site */}
      {related.length > 0 && (
        <section className="section-pad bg-[#020205] border-t border-white/5">
          <div className="container max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <div className="label mb-3">Keep Reading</div>
              <h2 className="font-display font-black text-white">Related <span className="gradient-text">Articles</span></h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map(r => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="card overflow-hidden flex flex-col group">
                  <div className="relative h-40 w-full overflow-hidden">
                    <Image src={r.image} alt={r.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="text-[11px] text-red-400 font-semibold mb-2">{r.category}</div>
                    <h3 className="text-white font-bold text-[15px] leading-snug mb-2 group-hover:text-red-300 transition-colors">{r.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-2 mb-3">{r.excerpt}</p>
                    <span className="mt-auto text-slate-500 text-xs">{r.readTime} read</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

    </>
  );
}
