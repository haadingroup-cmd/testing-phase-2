import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Star, MessageCircle, Facebook, Instagram, Youtube, Linkedin, ArrowRight, Award } from "lucide-react";
import { SITE, FOOTER_COMPANY, FOOTER_SERVICES, FOOTER_AREAS, GBP_MAPS_URL, GBP_REVIEW_URL } from "@/data/siteConfig";

/** TikTok has no lucide icon; a minimal inline mark keeps the row consistent. */
function TikTokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9a7.3 7.3 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z" />
    </svg>
  );
}

const linkCls = "text-slate-400 hover:text-white transition-colors text-sm";
const headCls = "font-semibold text-white text-xs uppercase tracking-[0.14em] mb-5";

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { label: "Facebook",  href: SITE.social.facebook,  icon: <Facebook size={16} /> },
    { label: "Instagram", href: SITE.social.instagram, icon: <Instagram size={16} /> },
    { label: "TikTok",    href: SITE.social.tiktok,    icon: <TikTokIcon /> },
    { label: "YouTube",   href: SITE.social.youtube,   icon: <Youtube size={16} /> },
    { label: "LinkedIn",  href: SITE.social.linkedin,  icon: <Linkedin size={16} /> },
    { label: "Clutch",    href: SITE.social.clutch,    icon: <Award size={16} /> },
  ];

  return (
    <footer className="bg-[#030306] border-t border-white/8 mt-10">
      {/* Closing call to action */}
      <div className="container pt-16">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-red-600/15 via-red-500/5 to-transparent p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="text-white font-bold text-lg md:text-xl">Ready to grow? Get a free 90-day growth plan.</p>
            <p className="text-slate-400 text-sm mt-1">A 30-minute call. We review your website, ads and social media and tell you what to fix first.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/consultation" className="btn-primary justify-center text-sm py-3 px-5">
              Book a Free Strategy Call <ArrowRight size={15} />
            </Link>
            <a href={SITE.social.whatsapp} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/10 font-semibold text-sm py-3 px-5 transition-colors">
              <MessageCircle size={15} /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <div className="container pt-14 pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10">
                <Image src="/logo-small.png" alt="HaadinGlobal" fill className="object-contain" />
              </div>
              <div>
                <p className="font-black text-xl text-white">HaadinGlobal</p>
                <p className="text-xs text-slate-400 tracking-wide">Digital Marketing &amp; Web Development</p>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              A full-service digital agency for SEO, paid ads, websites, Shopify stores and social media management. We work with brands in Pakistan, Saudi Arabia, the UAE, Qatar, the United Kingdom and the United States.
            </p>
            <ul className="space-y-3 mb-6">
              <li>
                <a href={`tel:${SITE.phoneClean}`} className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors text-sm">
                  <Phone size={14} className="text-red-400 shrink-0" />{SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors text-sm break-all">
                  <Mail size={14} className="text-red-400 shrink-0" />{SITE.email}
                </a>
              </li>
              <li>
                <a href={GBP_MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-slate-400 hover:text-white transition-colors text-sm">
                  <MapPin size={14} className="text-red-400 shrink-0 mt-0.5" />
                  <span>Headquarters: {SITE.address}</span>
                </a>
              </li>
            </ul>
            <div className="flex flex-wrap gap-2">
              {socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`HaadinGlobal on ${s.label}`} title={s.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/40 hover:bg-red-500/10 flex items-center justify-center text-slate-400 hover:text-white transition-all">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className={headCls}>Services</h3>
            <ul className="space-y-2.5">
              {FOOTER_SERVICES.map(l => (
                <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
              ))}
              <li>
                <Link href="/services" className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 text-sm font-semibold">
                  All services <ArrowRight size={13} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className={headCls}>Company</h3>
            <ul className="space-y-2.5">
              {FOOTER_COMPANY.map(l => (
                <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Trust */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className={headCls}>Work With Us</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex gap-2.5"><span className="text-red-400">✓</span>Free strategy call and written 90-day plan</li>
              <li className="flex gap-2.5"><span className="text-red-400">✓</span>Monthly plans, 30 days&apos; notice to cancel</li>
              <li className="flex gap-2.5"><span className="text-red-400">✓</span>You own your ad accounts, website and data</li>
              <li className="flex gap-2.5"><span className="text-red-400">✓</span>English, Urdu and Arabic</li>
            </ul>
            <a href={GBP_REVIEW_URL} target="_blank" rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white border border-white/10 rounded-lg px-3 py-2 transition-colors">
              <Star size={14} className="text-amber-400" /> Review us on Google
            </a>
          </div>
        </div>

        {/* Locations: internal links to every market and city page (keeps them crawlable). */}
        <div className="mt-14 pt-10 border-t border-white/8 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h3 className={headCls}>Where We Work</h3>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
              Based in Pakistan and working remotely with clients across the Gulf, the UK and the US, with calls scheduled in your time zone.
            </p>
          </div>
          <div className="lg:col-span-4">
            <p className="text-slate-300 text-sm font-semibold mb-3">International</p>
            <ul className="flex flex-wrap gap-2">
              {FOOTER_AREAS.international.map(a => (
                <li key={a.href}>
                  <Link href={a.href} lang={"lang" in a ? a.lang : undefined}
                    className="inline-block text-xs text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/8 px-3 py-1.5 rounded-lg transition-colors">
                    {a.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <p className="text-slate-300 text-sm font-semibold mb-3">Pakistan</p>
            <ul className="flex flex-wrap gap-2">
              {FOOTER_AREAS.pakistan.map(a => (
                <li key={a.href}>
                  <Link href={a.href}
                    className="inline-block text-xs text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/8 px-3 py-1.5 rounded-lg transition-colors">
                    {a.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="container pt-5 pb-28 md:pb-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          {/* Static pages keep the year they were built in until the next deploy. Without
              suppressHydrationWarning, React rebuilds the whole page (and loses the saved theme)
              for every visitor from 1 January. */}
          <p>© <span suppressHydrationWarning>{year}</span> HaadinGlobal. All rights reserved.</p>
          <nav aria-label="Legal" className="flex items-center gap-5">
            <Link href="/privacy-policy" className="inline-block py-1.5 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="inline-block py-1.5 hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <a href="/sitemap.xml" className="inline-block py-1.5 hover:text-white transition-colors">Sitemap</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
