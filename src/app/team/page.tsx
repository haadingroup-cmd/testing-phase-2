import type { Metadata } from "next";
import { TEAM as STATIC_TEAM } from "@/data/team";
import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { TEAM } from "@/data/team";
import { supabasePublic } from "@/lib/supabase-server";
import { pageMeta } from "@/lib/pageMeta";

const ORG = [
  { area: "Meta, TikTok & Google Ads", service: "/services/meta-ads", what: "Campaign strategy, creative testing, audiences, tracking and scaling.", people: ["salman-ahmad", "rohab-abdullah", "muhammad-haseeb"] },
  { area: "SEO, AEO & GEO", service: "/services/seo", what: "Technical SEO, keyword and question research, content and AI-search visibility.", people: ["kashif-latif"] },
  { area: "Websites, Shopify & software", service: "/services/web-development", what: "Business websites, online stores, web apps and integrations.", people: ["arooba-shafique", "nafia-aziz", "kashif-latif"] },
  { area: "Social media & content", service: "/services/social-media", what: "Content calendars, posting, replies to comments, DMs and WhatsApp.", people: ["kobsha-ashraf"] },
  { area: "Design & video", service: "/services/graphic-design", what: "Ad creatives, Reels, video editing and brand design.", people: ["muhammad-umer-ayyan"] },
  { area: "Client management & operations", service: "/faq#working-together", what: "Onboarding, reporting, review calls and keeping projects on schedule.", people: ["malaika-farooq", "mirza-shahzad-saleem"] },
];

export const metadata: Metadata = pageMeta({
  title: "Meet Our Team: SEO, Ads, Web & Design",
  description:
    "Meet the HaadinGlobal team: developers, SEO specialists, ad managers and designers working with clients in Pakistan, the Gulf, the UK and the USA.",
  path: "/team",
});

// Cached and rebuilt in the background (ISR) so Google gets a fast, cached page.
// Dashboard edits refresh it at once via revalidatePath; this is the fallback.
export const revalidate = 600;

interface DisplayMember {
  slug: string;
  full_name: string;
  title: string;
  level: string;
  photo_url: string;
  stars: number;
}

async function loadTeam(): Promise<DisplayMember[]> {
  const staticMembers: DisplayMember[] = TEAM.filter((m) => m.is_public).map((m) => ({
    slug: m.slug,
    full_name: m.full_name,
    title: m.title,
    level: m.level,
    photo_url: m.photo_url,
    stars: m.stars,
  }));

  const ready = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  if (!ready) return staticMembers;

  try {
    const supabase = supabasePublic();
    const { data } = await supabase
      .from("profiles")
      .select("id, full_name, title, level, photo_url, stars, is_public")
      .eq("is_public", true)
      .order("sort_order", { ascending: true });

    if (!data || !data.length) return staticMembers;

    const liveMembers: DisplayMember[] = data.map((m) => ({
      slug: m.id,
      full_name: m.full_name,
      title: m.title,
      level: m.level,
      photo_url: m.photo_url || "/logo-small.png",
      stars: m.stars,
    }));

    // Static profiles win (they hold the full rich data + real photos).
    // Only add DB members who are NOT already in the static list
    // (e.g. future dashboard-only members with no static entry).
    const norm = (s: string) => s.trim().toLowerCase();
    const staticNames = new Set(staticMembers.map((m) => norm(m.full_name)));
    const liveExtras = liveMembers.filter((m) => !staticNames.has(norm(m.full_name)));

    return [...staticMembers, ...liveExtras];
  } catch {
    return staticMembers;
  }
}

// The public profiles, as Person entities (each profile page carries the
// full Person with the same @id).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.haadinglobal.com/team#page",
      url: "https://www.haadinglobal.com/team",
      name: "The HaadinGlobal team",
      about: { "@id": "https://www.haadinglobal.com/#org" },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: STATIC_TEAM.filter((m) => m.is_public).map((m, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Person",
            "@id": `https://www.haadinglobal.com/team/${m.slug}#person`,
            name: m.full_name,
            url: `https://www.haadinglobal.com/team/${m.slug}`,
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.haadinglobal.com" },
        { "@type": "ListItem", position: 2, name: "Team", item: "https://www.haadinglobal.com/team" },
      ],
    },
  ],
};

export default async function TeamPage() {
  const members = await loadTeam();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pt-36 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0215] to-[#020205]" />
        <div className="container relative z-10 text-center max-w-2xl mx-auto">
          <div className="label mb-5">Our Team</div>
          <h1 className="font-display font-black text-white text-4xl md:text-5xl mb-5">
            The People Behind <span className="gradient-text">HaadinGlobal</span>
          </h1>
          <p className="text-slate-400 leading-relaxed">
            A focused team of developers, marketers, designers and strategists — building and running the work that grows our clients&apos; businesses.
          </p>
        </div>
      </section>
      <section className="pb-20 bg-[#030306]">
        <div className="container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((m) => (
              <Link key={m.slug} href={`/team/${m.slug}`}
                className="card p-6 hover:-translate-y-1.5 transition-all group text-center">
                <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden ring-2 ring-white/10 group-hover:ring-red-500/40 transition-all">
                  <Image src={m.photo_url} alt={m.full_name} fill className="object-cover" sizes="96px" />
                </div>
                <h2 className="font-bold text-white text-lg group-hover:text-red-300 transition-colors">{m.full_name}</h2>
                <p className="text-red-400 text-sm font-semibold mb-1">{m.title}</p>
                <p className="text-slate-500 text-xs mb-3">{m.level}</p>
                <div className="flex items-center justify-center gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={12} className={j < m.stars ? "text-amber-400 fill-amber-400" : "text-slate-700"} />
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW THE TEAM IS ORGANISED — who does what, linked to profiles and services */}
      <section className="py-16">
        <div className="container max-w-5xl">
          <div className="text-center mb-10">
            <div className="label mb-4">Who Does What</div>
            <h2 className="font-display font-black text-white">How the Team Runs <span className="gradient-text">Your Account</span></h2>
            <p className="text-slate-400 mt-3 max-w-2xl mx-auto">Every client has one account manager. Behind them, specialists handle each channel, so ads, SEO, content and development are planned together.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {ORG.map((g) => (
              <div key={g.area} className="card p-5">
                <p className="text-white font-semibold mb-1">
                  <Link href={g.service} className="hover:text-red-300">{g.area}</Link>
                </p>
                <p className="text-slate-400 text-sm mb-2">{g.what}</p>
                <p className="text-sm">
                  {g.people.map((slug, i) => {
                    const m = STATIC_TEAM.find((t) => t.slug === slug);
                    return m ? (
                      <span key={slug}>
                        {i > 0 && ", "}
                        <Link href={`/team/${slug}`} className="text-red-400 hover:underline">{m.full_name}</Link>
                      </span>
                    ) : null;
                  })}
                </p>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-400 text-sm mt-10">
            Want this team on your business? <Link href="/consultation" className="text-red-400 font-semibold hover:underline">Book a free consultation</Link> or see our <Link href="/careers" className="text-red-400 font-semibold hover:underline">open roles</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
