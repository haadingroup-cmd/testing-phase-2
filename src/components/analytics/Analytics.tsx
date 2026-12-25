"use client";
import { useEffect } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

// IDs come from Vercel env vars (NEXT_PUBLIC_*), set under
// Settings -> Environment Variables. If a var isn't set yet, that
// script simply doesn't load -- no code changes needed later.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

// Microsoft Clarity project ID (heatmaps + session recordings).
// Not sensitive (it's visible in the public script tag anyway), so it's
// safe to keep as a plain constant rather than an env var.
const CLARITY_ID = "yg8kuvv42v";

// OpenAI Ads pixel (conversion tracking for ChatGPT ads). Public like the
// Clarity ID: it is visible in the script tag on every page.
const OPENAI_PIXEL_ID = "TjjJ9CmnYRLgtXDwQyHhiY";

// Campaign parameters in the landing URL. GA4 reads them from the page URL
// when gtag.js runs, so a visit that carries them loads gtag.js at once.
// googsrc: Google adds it to organic links from AI Overviews, AI Mode and AI
// features in Discover (documented value: googsrc=ai-uk).
const CAMPAIGN_PARAMS = /[?&](utm_[a-z]+|gclid|gbraid|wbraid|fbclid|msclkid|ttclid|googsrc)=/i;

// Visits referred by AI assistants also load gtag.js at once, so a reader who
// arrives from an AI answer is counted even if they leave without scrolling.
const AI_REFERRERS = /^https?:\/\/([a-z0-9-]+\.)*(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|you\.com|meta\.ai)(\/|$)/i;

/**
 * gtag.js (~196 KB, ~400 ms of main-thread time on a mid-range phone in
 * Lighthouse). The dataLayer and the gtag() queue are set up right after
 * hydration (see Analytics below), so page views and lead events are queued
 * and sent once this script arrives. Organic and direct visits keep their
 * source (GA4 reads it from document.referrer, which client-side navigation
 * does not change); ad and AI-answer visits load it at once (CAMPAIGN_PARAMS,
 * AI_REFERRERS).
 */
function loadGtag() {
  const w = window as unknown as Record<string, unknown>;
  if (!GA_ID || w.__hgGtagLoaded) return;
  w.__hgGtagLoaded = true;
  const t = document.createElement("script");
  t.async = true;
  t.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(t);
}

/**
 * gtag.js, Meta Pixel and Clarity (~390 KB of JS, ~950 ms of main-thread time
 * on a mid-range phone in Lighthouse) start on the visitor's first
 * interaction (scroll, tap, key) or 3.5 s after the page has loaded,
 * whichever comes first. Until then the page stays responsive for the first
 * tap. GA4 events are queued meanwhile; nothing is lost but the PageView of
 * a visitor who leaves within the first seconds without touching the page.
 */
function loadDeferredTrackers() {
  loadGtag();
  loadOpenAISdk();
  const w = window as unknown as Record<string, unknown>;
  if (w.__hgTrackersLoaded) return;
  w.__hgTrackersLoaded = true;

  if (PIXEL_ID) {
    /* eslint-disable */
    (function (f: any, b: Document, e: string, v: string) {
      if (f.fbq) return;
      const n: any = (f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      });
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
      const t = b.createElement(e) as HTMLScriptElement;
      t.async = true; t.src = v;
      b.head.appendChild(t);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
    const fbq = (window as unknown as { fbq: (...a: unknown[]) => void }).fbq;
    fbq("init", PIXEL_ID);
    fbq("track", "PageView");
  }

  const c = window as unknown as { clarity?: { q?: unknown[] } & ((...a: unknown[]) => void) };
  if (!c.clarity) {
    const stub = function (...args: unknown[]) { (stub.q = stub.q || []).push(args); } as ((...a: unknown[]) => void) & { q?: unknown[] };
    (window as unknown as { clarity: typeof stub }).clarity = stub;
  }
  const t = document.createElement("script");
  t.async = true;
  t.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.appendChild(t);
}

function DeferredTrackers() {
  useEffect(() => {
    if (CAMPAIGN_PARAMS.test(window.location.search) || AI_REFERRERS.test(document.referrer)) loadGtag();
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = () => {
      cleanup();
      loadDeferredTrackers();
    };
    const cleanup = () => {
      events.forEach((e) => window.removeEventListener(e, run));
      if (timer) clearTimeout(timer);
      window.removeEventListener("load", startTimer);
    };
    const startTimer = () => { timer = setTimeout(run, 3500); };
    events.forEach((e) => window.addEventListener(e, run, { once: true, passive: true }));
    if (document.readyState === "complete") startTimer();
    else window.addEventListener("load", startTimer, { once: true });
    return cleanup;
  }, []);
  return null;
}

/**
 * The OpenAI Ads SDK file. Its queue (window.oaiq) is set up at once by
 * OpenAIPixel, so every event is kept; the SDK sends the queue when it loads.
 */
function loadOpenAISdk() {
  const w = window as unknown as Record<string, unknown>;
  if (w.__hgOaiqLoaded) return;
  w.__hgOaiqLoaded = true;
  const j = document.createElement("script");
  j.async = true;
  j.src = "https://bzrcdn.openai.com/sdk/oaiq.min.js";
  document.head.appendChild(j);
}

/**
 * OpenAI Ads pixel, from the setup code in the OpenAI Ads dashboard: the
 * queue and "init" run once after hydration, then a "page_viewed" event on
 * every route change (the App Router does not reload the page, so the SDK
 * cannot see client-side navigation on its own), and
 * "registration-content-view" when a lead form comes into view. Lead events
 * are sent from src/lib/trackLead.ts.
 * The SDK file loads at once when the landing URL has a query string (the ad
 * click ID is read from it, and it is gone after the first navigation) or the
 * visitor comes from an AI assistant; otherwise it loads with Meta and
 * Clarity on the first interaction. It sets a third-party cookie, which
 * Lighthouse flags under Best Practices when it loads with the page.
 */
function OpenAIPixel() {
  const pathname = usePathname();
  useEffect(() => {
    /* eslint-disable */
    const w = window as any;
    if (!w.oaiq) {
      const q: any = function () { q.q.push(arguments); };
      q.q = []; w.oaiq = q;
      w.oaiq("init", { pixelId: OPENAI_PIXEL_ID, debug: true });
    }
    /* eslint-enable */
    if (window.location.search.length > 1 || AI_REFERRERS.test(document.referrer)) loadOpenAISdk();
  }, []);
  useEffect(() => {
    const w = window as unknown as { oaiq?: (...a: unknown[]) => void };
    w.oaiq?.("measure", "page_viewed", { type: "contents" });
  }, [pathname]);
  // Conversion "registration-content-view": a lead form (any element with
  // data-lead-form) comes into view. Sent at most once per page view.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    let fired = false;
    const watched = new WeakSet<Element>();
    const io = new IntersectionObserver((entries) => {
      if (fired || !entries.some((e) => e.isIntersecting)) return;
      fired = true;
      stop();
      const w = window as unknown as { oaiq?: (...a: unknown[]) => void };
      w.oaiq?.("measure", "custom", { type: "custom" }, { custom_event_name: "registration-content-view" });
    }, { threshold: 0.25 });
    const scan = () => {
      document.querySelectorAll("[data-lead-form]").forEach((el) => {
        if (!watched.has(el)) { watched.add(el); io.observe(el); }
      });
    };
    // Forms can mount later (step changes, client navigation), so keep looking.
    const mo = new MutationObserver(scan);
    function stop() { io.disconnect(); mo.disconnect(); }
    scan();
    mo.observe(document.body, { childList: true, subtree: true });
    return stop;
  }, [pathname]);
  return null;
}

export default function Analytics() {
  return (
    <>
      {GA_ID ? (
        // Queue only: gtag.js itself is loaded by loadGtag().
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');`}
        </Script>
      ) : null}
      <OpenAIPixel />
      <DeferredTrackers />
    </>
  );
}
