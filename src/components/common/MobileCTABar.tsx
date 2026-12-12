"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Send, Phone } from "lucide-react";
import { SITE } from "@/data/siteConfig";
import { trackContactClick } from "@/lib/trackLead";

/**
 * Sticky mobile action bar (mobile only).
 * The path to contact is never more than one tap away as the visitor scrolls
 * any page: call, WhatsApp or a free quote. Hidden on desktop (md+) where the
 * floating WhatsApp button and in-page CTAs already cover this. On the
 * consultation page the quote button would point at the page itself, so it is
 * swapped for email.
 */
export default function MobileCTABar() {
  const pathname = usePathname() || "";
  const onConsultation = pathname.startsWith("/consultation");

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-[auto_1fr_1fr] gap-2 px-3 pt-2.5 bg-[#050508]/95 backdrop-blur border-t border-white/10"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={`tel:${SITE.phoneClean}`}
        aria-label="Call HaadinGlobal"
        onClick={() => trackContactClick("call-mobile-bar")}
        className="w-12 flex items-center justify-center rounded-xl active:scale-95 transition-transform"
        style={{ background: "#ffffff", color: "#0b0b12" }}
      >
        <Phone size={18} />
      </a>
      <a
        href={SITE.social.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContactClick("whatsapp-mobile-bar")}
        className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#25D366] text-white font-bold text-sm active:scale-95 transition-transform"
      >
        <MessageCircle size={16} /> WhatsApp
      </a>
      {onConsultation ? (
        <a
          href={`mailto:${SITE.email}`}
          onClick={() => trackContactClick("email-mobile-bar")}
          className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-red-600 text-white font-bold text-sm active:scale-95 transition-transform"
        >
          <Send size={15} /> Email Us
        </a>
      ) : (
        <Link
          href="/consultation"
          className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-red-600 text-white font-bold text-sm active:scale-95 transition-transform"
        >
          <Send size={15} /> Free Quote
        </Link>
      )}
    </div>
  );
}
