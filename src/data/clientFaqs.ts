import { STARTING_PRICE } from "./services";

/**
 * Client FAQ hub (/faq): the questions prospects actually ask before hiring an
 * agency. Each answer opens with the direct answer (for featured snippets and
 * AI answers), then explains. Kept consistent with /terms and /pricing:
 * monthly billing in advance, 30 days' notice, ad spend paid to the platform,
 * no guaranteed rankings or sales.
 *
 * `usd` marks a region-dependent answer: `a` is shown in Pakistan, `usd`
 * elsewhere, and the question is left out of FAQPage schema because the
 * visible text differs by country.
 */
export interface ClientFaq {
  q: string;
  a: string;
  usd?: string;
}

export interface ClientFaqGroup {
  id: string;
  title: string;
  intro: string;
  faqs: ClientFaq[];
}

export const CLIENT_FAQ_GROUPS: ClientFaqGroup[] = [
  {
    id: "results",
    title: "Results and timelines",
    intro: "What to expect, and when. These are typical ranges from our own accounts, not promises.",
    faqs: [
      {
        q: "When will I see results from digital marketing?",
        a: "Paid ads usually show first leads or sales within the first one to two weeks and become stable after about 2 to 4 weeks of testing. SEO, AEO and GEO usually show early movement within about 3 months and steady traffic in 4 to 6 months. Organic social media growth usually takes 3 to 6 months of consistent posting. The first 14 days of any account are a calibration period, where we collect data before scaling spend.",
      },
      {
        q: "Can you rank my website on Google in a few days?",
        a: "No honest agency can. Google decides rankings and usually takes weeks to re-crawl and re-evaluate a site. What can happen within days is fixing technical problems, requesting indexing of updated pages, completing your Google Business Profile and running search ads, which put you at the top of Google immediately while SEO builds.",
      },
      {
        q: "Do you guarantee rankings, leads or sales?",
        a: "No. Google, Meta and TikTok control their algorithms and auctions, so anyone guaranteeing a number-one ranking or a fixed number of sales is guessing. We commit to the work, to clear targets agreed with you, to full transparency on spend and results, and to changing course quickly when something does not work.",
      },
      {
        q: "What happens in the first 30 days?",
        a: "Week one: audit of your accounts, website and competitors, and setup of tracking (Pixel, Conversions API, Google Analytics 4 and lead events) before any money is spent. Weeks one and two: calibration campaigns with small budgets to test audiences, creatives and offers. Weeks three and four: we keep what works, cut what does not, and agree a monthly roadmap with you.",
      },
      {
        q: "How do you measure success?",
        a: "By business numbers, not likes. Before we start, we agree the few numbers that matter for you, such as leads, cost per lead, orders, cost per purchase, return on ad spend, calls or bookings, and report against them. Followers and reach are tracked, but they are not treated as results on their own.",
      },
      {
        q: "Why did my previous agency not get results?",
        a: "The most common reasons we see are missing or broken tracking, boosting posts instead of running proper campaigns, a weak offer, a slow or confusing website, and slow replies to enquiries. Ads can only bring people to the door; the offer, the page and the follow-up decide whether they buy.",
      },
    ],
  },
  {
    id: "performance",
    title: "Improving performance",
    intro: "How we raise results once an account is running.",
    faqs: [
      {
        q: "How can I increase sales from my ads?",
        a: "Fix tracking first, then improve in this order: the offer, the creative, the audience, the landing page and the follow-up. In practice that means testing two or three offers, refreshing creatives every few weeks, retargeting people who visited or messaged but did not buy, making the page load fast on mobile, and replying to every enquiry within minutes. Budgets are raised gradually, around 20% at a time, only on campaigns that are already profitable.",
      },
      {
        q: "My ads get clicks but no sales. Why?",
        a: "Usually the problem is after the click: an unclear price or offer, a slow or untrusted page, missing reviews or delivery details, a complicated checkout, or slow replies on WhatsApp. It can also be broken tracking, where sales happen but are not counted. We check each step from ad to payment and fix the weakest one first.",
      },
      {
        q: "How much ad budget do I need?",
        a: "Enough to get data quickly. Meta's own guidance is that an ad set needs about 50 conversions in a week to finish its learning phase, so very small budgets learn slowly. We usually start with a test budget that can deliver a meaningful number of leads or sales in two weeks, then scale what works. We recommend a budget during the free consultation, based on your price point and goals.",
      },
      {
        q: "How do you improve SEO rankings?",
        a: "We fix technical issues (speed, indexing, mobile, structured data), build pages that answer the exact searches your customers make, strengthen internal links, optimise your Google Business Profile, earn reviews, and win links and mentions from relevant websites. Progress is reported monthly with rankings, clicks from Google Search Console and enquiries.",
      },
      {
        q: "What are AEO and GEO, and do I need them?",
        a: "AEO (answer engine optimisation) structures your content so Google's featured snippets and AI Overviews can quote it. GEO (generative engine optimisation) helps assistants such as ChatGPT, Gemini and Perplexity recognise and recommend your brand. More buyers now ask AI tools for recommendations, so if you invest in SEO, it is worth making your site AEO and GEO friendly at the same time.",
      },
      {
        q: "How fast should we reply to leads?",
        a: "Within minutes during working hours. Leads go cold quickly, and the business that replies first often wins the sale. We can set up instant WhatsApp replies, lead alerts and simple follow-up messages, and for some clients our team handles the chats and order follow-up directly.",
      },
    ],
  },
  {
    id: "offers",
    title: "Offers and creative",
    intro: "The offer often matters more than the targeting.",
    faqs: [
      {
        q: "How do you create an offer that sells?",
        a: "We start from the customer's problem and the result they want, then build an offer that is easy to say yes to: a clear price or starting price, what is included, proof (reviews, results, before and after), a way to reduce risk (free delivery, easy returns, a trial or consultation) and an honest reason to act now. We then test two or three versions in ads and keep the one that produces the lowest cost per sale.",
      },
      {
        q: "Should I offer discounts to get more sales?",
        a: "Not always. Constant discounts train customers to wait and cut your margin. Bundles, free delivery, a gift, a limited launch price or an extended warranty often sell as well without lowering your price. Discounts work best for clear moments such as Ramadan, Eid, White Friday, national days or clearing stock.",
      },
      {
        q: "Who makes the ad creatives and videos?",
        a: "Our in-house designers and video editors create static ads, carousels, Reels and short videos for each campaign. For products, the best-performing videos usually use real product footage, so we may ask you for samples, photos or short clips filmed on a phone; we guide you on what to shoot.",
      },
      {
        q: "Do you create content in Arabic and Urdu?",
        a: "Yes. We create content and ads in English, Urdu and Arabic, and plan Gulf campaigns around Ramadan, Eid and national days.",
      },
    ],
  },
  {
    id: "working-together",
    title: "Working together",
    intro: "How an engagement runs day to day.",
    faqs: [
      {
        q: "How do we get started?",
        a: "Book a free consultation. We review your current marketing, ask about your goals, customers and budget, and send a written plan with scope and price. After you approve it, onboarding takes a few days: account access, tracking setup and a content and campaign plan.",
      },
      {
        q: "What do you need from me?",
        a: "Access to your ad accounts, website and social pages (as partner or admin access, never your passwords), your logo and brand assets, product or service details, quick approvals on creatives, and someone on your side who replies to customers or tells us how orders are handled.",
      },
      {
        q: "Who owns the ad accounts, website and data?",
        a: "You do. Ad accounts, pages, pixels, analytics and your website stay in your business's name, and we work through partner access. If you stop working with us, everything stays with you. Creative work becomes your property on full payment, as set out in our terms.",
      },
      {
        q: "How do you report results?",
        a: "You get a monthly report showing spend, results against the agreed targets and what we will change next month, plus regular review calls; retainer clients usually have two reviews a month. You can also ask for live access to the ad dashboards at any time.",
      },
      {
        q: "Can you manage our WhatsApp chats and online orders?",
        a: "Yes, where it helps. For our Saudi e-commerce clients, Marshan Store and Celibery, our team runs their social platforms from scratch and also handles WhatsApp chats and order follow-up, so ads, conversations and orders are managed together. See our case studies for how these accounts are run.",
      },
      {
        q: "Do you work with businesses outside Pakistan?",
        a: "Yes. We work with businesses in Saudi Arabia, the UAE, Qatar, the UK and the USA, remotely, with calls and approvals scheduled in your time zone. Our office is in Sahiwal, Pakistan.",
      },
      {
        q: "Will I have one point of contact?",
        a: "Yes. Each client has an account manager who coordinates our ads, SEO, design and development specialists, so you do not have to explain your business to several people.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing and contracts",
    intro: "Straight answers on money.",
    faqs: [
      {
        q: "How much do your services cost?",
        a: `Monthly services start from PKR ${STARTING_PRICE.pkr.toLocaleString("en-US")}, and the price depends on the services and the number of platforms. Websites, Shopify stores, branding and AI automation are one-time projects. See the pricing page for each service, or book a free consultation for an exact quote.`,
        usd: `Monthly services start from $${STARTING_PRICE.usd}, and the price depends on the services and the number of platforms. Websites, Shopify stores, branding and AI automation are one-time projects. See the pricing page for each service, or book a free consultation for an exact quote.`,
      },
      {
        q: "Is the ad budget included in your fee?",
        a: "No. Your ad budget is paid directly to Meta, Google, TikTok or Snapchat from your own account, so you can see exactly what was spent. Our fee covers strategy, setup, creatives, management and reporting.",
      },
      {
        q: "Do I need to sign a long-term contract?",
        a: "No. Monthly services run month to month, and either side can stop with 30 days' written notice. We suggest giving SEO at least three months, because that is how long it usually takes to show its value.",
      },
      {
        q: "How does payment work?",
        a: "Monthly services are billed in advance at the start of each month. Project work, such as a website, needs a 50% deposit to start, with the rest due as set out in your proposal. Payment is by bank transfer or the other methods listed on your invoice, and international clients are invoiced in USD or their local currency.",
      },
    ],
  },
];

export const ALL_CLIENT_FAQS = CLIENT_FAQ_GROUPS.flatMap((g) => g.faqs);
