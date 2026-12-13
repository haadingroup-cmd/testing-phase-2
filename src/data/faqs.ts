import { STARTING_PRICE } from "./services";

/**
 * Homepage FAQ data + FAQPage structured data.
 * ---------------------------------------------
 * Kept in a plain (server-safe) module — NOT inside the "use client"
 * SiteSections component — so the JSON-LD object serializes correctly when
 * stringified in the server-rendered homepage. (Importing an object from a
 * client component into a server component was producing an empty {}.)
 */
export const FAQS = [
  { q: "How quickly can I see results?", a: "Paid ads usually bring first leads or sales in the first one to two weeks and stabilise after 2–4 weeks of testing. SEO usually shows early movement within about 3 months and steady traffic in 4–6 months. Website timelines are fixed in your proposal and depend on the pages and features." },
  { q: "Do you work with international clients?", a: "Yes. We work with businesses in Pakistan, Saudi Arabia, the UAE, Qatar, the UK and the USA, with calls scheduled in your time zone. In Saudi Arabia we currently run the full online presence for two online stores, Marshan Store and Celibery." },
  { q: "What makes HaadinGlobal different?", a: "One team for ads, SEO, content, design and development, so nothing falls between agencies. Tracking is set up before money is spent, results are reported against business numbers such as leads and sales, and your ad accounts, website and data stay in your name." },
  // Price answer: `a` is shown in Pakistan, `aUsd` everywhere else.
  {
    q: "What is the minimum budget?",
    a: `Monthly services start from PKR ${STARTING_PRICE.pkr.toLocaleString("en-US")}, plus any ad budget. Website, Shopify, branding and AI automation are one-time projects. Book a free consultation for a tailored quote.`,
    aUsd: `Monthly services start from $${STARTING_PRICE.usd}, plus any ad budget. Website, Shopify, branding and AI automation are one-time projects. Book a free consultation for a tailored quote.`,
  },
  { q: "Do you offer flexible contracts?", a: "Yes. Monthly services run month to month with 30 days' notice to cancel. We suggest giving SEO at least three months, because that is how long it usually takes to show its value." },
  { q: "How do I get started?", a: "Book a free 30-minute consultation. We analyze your digital presence and present a custom strategy — no pressure, no obligation." },
  { q: "What reports do you provide?", a: "A monthly report on spend and results against the targets we agree with you, plus regular review calls. Your ad accounts stay in your name, so you can see live numbers at any time. More answers are on our client FAQ page." },
];

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  // Region-dependent (price) answers are left out: the visible text differs
  // by country, and structured data must match what the page shows.
  mainEntity: FAQS.filter((f) => !("aUsd" in f)).map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};
