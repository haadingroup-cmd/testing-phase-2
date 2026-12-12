/**
 * Team roster.
 *
 * This is the STATIC fallback shown on the public /team page before Supabase
 * is connected (and as SEO-friendly server-rendered content). Once the admin
 * dashboard is live, the public page reads live rows from Supabase and this
 * list is used only to seed the database the first time.
 *
 * ORDER:
 * 1. Muhammad Haseeb – Founder & CEO
 * 2. Mirza Shahzad Saleem – Co-Founder & Director of Operations
 * 3. Rohab Abdullah
 * 4. Malaika Farooq
 * 5. Arooba Shafique
 * 6. Nafia Aziz
 * 7. Kashif Latif
 * 8. Salman Ahmad
 * 9. Kobsha Ashraf
 * 10. Muhammad Umer Ayyan
 * (Kobsha Ashraf uses a branded initials avatar instead of a photo, by choice.)
 */
export type TeamLevel = "Junior" | "Mid" | "Senior" | "Lead";

export interface TeamMember {
  slug: string;
  full_name: string;
  title: string;        // job role
  level: TeamLevel;
  bio: string;
  photo_url: string;    // /team/... or remote
  email?: string;
  linkedin?: string;
  skills: string[];
  stars: number;        // 0–5 (admin-set)
  is_public: boolean;
  // ── Optional rich-profile fields (safe to omit; profile page adapts) ──────
  photo_position?: string;   // object-position for framing, e.g. "top" | "center"
  tagline?: string;          // one-line headline under the name
  location?: string;         // e.g. "Faisalabad, Pakistan"
  experience?: string;       // e.g. "5+ years"
  stats?: { label: string; value: string }[];  // achievement counters
  expertise?: { title: string; detail: string }[]; // what they do, expanded
  projects?: string[];       // notable work / clients
  quote?: string;            // a personal line, shown as a pull-quote
  languages?: string[];      // spoken languages
}

export const TEAM: TeamMember[] = [
  /* ──────────────────────── 1. FOUNDER ──────────────────────── */
  {
    slug: "muhammad-haseeb",
    full_name: "Muhammad Haseeb",
    title: "Founder & CEO",
    level: "Lead",
    bio: "Muhammad Haseeb has been working in digital marketing since 2018 — first building hands-on experience solo, then founding HaadinGlobal in 2025 as a full-service agency with a growing, dedicated team. He leads growth strategy, client success, and the team behind campaigns that have delivered measurable results for businesses across Pakistan, the UAE, Qatar, Saudi Arabia, the UK and the USA. His approach is simple: understand the client's real business goal first, then engineer the marketing and technology to hit it — no vanity metrics, just outcomes that show up in revenue.",
    photo_url: "/team/muhammad-haseeb.png",
    photo_position: "top",
    tagline: "Building growth systems that turn ad spend into real revenue.",
    location: "Sahiwal, Pakistan",
    experience: "8+ years (Agency since 2025)",
    email: "haadinglobal@gmail.com",
    linkedin: "https://www.linkedin.com/in/haadinglobal/",
    skills: ["Growth Strategy", "Paid Ads", "Team Leadership", "Client Success", "Meta Ads", "Google Ads"],
    stats: [
      { label: "Businesses Served", value: "20+" },
      { label: "Countries", value: "6" },
      { label: "Projects Delivered", value: "60+" },
    ],
    expertise: [
      { title: "Growth Strategy", detail: "Maps the full funnel — from first ad impression to closed sale — and builds the system to move people through it profitably." },
      { title: "Paid Advertising", detail: "Plans and scales Meta & Google Ads campaigns focused on ROAS, not reach, across multiple international markets." },
      { title: "Team Leadership", detail: "Leads a multidisciplinary team of developers, marketers and designers to deliver work that clients actually come back for." },
    ],
    projects: ["20+ businesses across Pakistan, UAE, Qatar, KSA, UK & USA", "eCommerce & Shopify scaling campaigns", "Lead-generation systems for service businesses"],
    quote: "Marketing isn't about being everywhere — it's about the right message reaching the right buyer at the right moment.",
    languages: ["English", "Urdu"],
    stars: 5,
    is_public: true,
  },
  /* ──────────────────────── 2. CO-FOUNDER ──────────────────────── */
  {
    slug: "mirza-shahzad-saleem",
    full_name: "Mirza Shahzad Saleem",
    title: "Co-Founder & Director of Operations",
    level: "Lead",
    bio: "Over two decades of deep industry insight. A unique blend of strong technical foundations and modern digital strategy, specialising in overseeing complex online business operations, software solutions, and digital agency services. Proven track record in optimising digital storefronts (Shopify), managing performance marketing (Meta Ads), and leading technical teams to deliver scalable online services. Equipped with the strategic vision required to streamline business workflows, enhance brand visibility, and drive revenue growth in today's digital landscape.",
    photo_url: "/team/mirza-shahzad-saleem.webp",
    photo_position: "top",
    tagline: "Two decades of operations leadership — turning strategy into scalable systems.",
    location: "Pakistan",
    experience: "20+ years",
    email: "haadinglobal@gmail.com",
    skills: ["Agency Management", "Software Solutions", "Performance Marketing", "Meta Ads", "Shopify", "Operations", "Team Leadership", "Business Strategy"],
    stats: [
      { label: "Experience", value: "20+" },
      { label: "Focus", value: "Operations" },
      { label: "Specialty", value: "Strategy" },
    ],
    expertise: [
      { title: "Agency Operations", detail: "Oversees the full operational engine of HaadinGlobal — from team allocation and project delivery to quality assurance and process optimisation." },
      { title: "Software Solutions", detail: "Bridges the gap between business needs and technical execution, ensuring software and digital products are built to scale and solve real problems." },
      { title: "Performance Marketing", detail: "Manages Meta Ads and paid media operations with a focus on ROI-driven campaigns, storefront optimisation, and sustainable revenue growth." },
    ],
    projects: ["Digital agency operations & scaling", "Shopify storefront optimisation", "Performance marketing campaigns", "Technical team leadership"],
    quote: "Operations isn't the background work — it's the foundation everything else stands on.",
    languages: ["English", "Urdu"],
    stars: 5,
    is_public: true,
  },
  /* ──────────────────────── 3. ROHAB ──────────────────────── */
  {
    slug: "rohab-abdullah",
    full_name: "Rohab Abdullah",
    title: "Digital Marketing & Lead Generation Expert",
    level: "Senior",
    bio: "Rohab Abdullah is a digital entrepreneur and the CEO of Ragoods.store, specialising in digital marketing, lead generation, brand growth and eCommerce. He helps businesses attract high-quality leads, increase sales, and build a strong online presence through data-driven marketing strategies. His work spans Meta Ads, social media and performance marketing, Shopify and WordPress development, sales-funnel optimisation and brand strategy — all pointed at one outcome: helping businesses grow faster, generate consistent revenue, and build brands that stand out in a crowded digital marketplace.",
    photo_url: "/team/rohab-abdullah.jpeg",
    photo_position: "center",
    tagline: "Turning data-driven marketing into consistent leads, sales, and standout brands.",
    location: "Pakistan",
    experience: "CEO, Ragoods.store",
    email: "haadinglobal@gmail.com",
    skills: ["Meta Ads", "Lead Generation", "Performance Marketing", "Brand Strategy", "Shopify", "WordPress", "Sales Funnels", "eCommerce Growth"],
    stats: [
      { label: "eCommerce Brand", value: "CEO" },
      { label: "Focus", value: "Leads & Sales" },
      { label: "Specialty", value: "Meta Ads" },
    ],
    expertise: [
      { title: "Lead Generation & Performance Marketing", detail: "Builds data-driven campaigns that bring in high-quality leads and turn ad spend into measurable sales." },
      { title: "eCommerce & Brand Growth", detail: "As CEO of his own store, he knows eCommerce from the inside — scaling Shopify & WordPress brands and optimising the full sales funnel." },
      { title: "Meta Ads & Social Strategy", detail: "Plans and runs Meta Ads and social media strategies that grow online presence and drive consistent revenue." },
    ],
    projects: ["Ragoods.store — founder & CEO", "Meta Ads & lead-generation campaigns", "Shopify & WordPress eCommerce builds", "Sales-funnel optimisation for growing brands"],
    quote: "Leads are easy to buy — the real work is turning them into sales and a brand people remember.",
    languages: ["English", "Urdu"],
    stars: 5,
    is_public: true,
  },
  /* ──────────────────────── 4. MALAIKA ──────────────────────── */
  {
    slug: "malaika-farooq",
    full_name: "Malaika Farooq",
    title: "Relationship Manager",
    level: "Senior",
    bio: "Malaika Farooq is the relationship engine of HaadinGlobal. She owns client onboarding and long-term account health — managing follow-ups, sourcing strategic leads, coordinating client meetings, mentoring the team, and keeping the agency's day-to-day operations running smoothly. Clients stay with HaadinGlobal because Malaika makes sure they feel heard, updated, and looked after at every step.",
    photo_url: "/team/malaika-farooq.jpeg",
    photo_position: "top",
    tagline: "The reason clients feel looked after — and stay for the long run.",
    location: "Sahiwal, Pakistan",
    experience: "Client Relations & Operations",
    email: "malaikafarooq381@gmail.com",
    skills: ["Client Management", "Lead Generation", "Operations", "Team Coordination", "Onboarding", "Account Handling"],
    stats: [
      { label: "Client Retention Focus", value: "100%" },
      { label: "Accounts Managed", value: "Multi" },
      { label: "Response Time", value: "Fast" },
    ],
    expertise: [
      { title: "Client Onboarding", detail: "Turns a new signup into a confident, well-informed client with a smooth, structured onboarding experience." },
      { title: "Relationship Management", detail: "Keeps every account warm — proactive follow-ups, clear updates, and a real relationship rather than transactional contact." },
      { title: "Operations & Coordination", detail: "Coordinates meetings, keeps projects moving, and mentors the team so nothing slips through the cracks." },
    ],
    projects: ["End-to-end client onboarding & account handling", "Strategic lead sourcing", "Team coordination & agency operations"],
    quote: "A happy client isn't the one who paid — it's the one who felt taken care of the whole way through.",
    languages: ["English", "Urdu"],
    stars: 5,
    is_public: true,
  },
  /* ──────────────────────── 5. AROOBA ──────────────────────── */
  {
    slug: "arooba-shafique",
    full_name: "Arooba Shafique",
    title: "Full-Stack Developer",
    level: "Mid",
    bio: "Arooba Shafique is a full-stack developer with a portfolio of real, shipped products — from a complete ISP management system to professional websites deployed for international businesses. She's focused on clean, reliable delivery: code that works, scales, and doesn't come back to haunt the client three months later. Whether it's the front-end a customer sees or the database logic behind it, Arooba builds the whole stack.",
    photo_url: "/team/arooba-shafique.jpeg",
    photo_position: "top",
    tagline: "Ships clean, reliable products across the entire stack.",
    location: "Sahiwal, Pakistan",
    experience: "Full-Stack Development",
    email: "aroobas2004@gmail.com",
    linkedin: "https://linkedin.com/in/arooba-shafique",
    skills: ["Full-Stack Development", "Web Apps", "Databases", "Deployment", "React", "APIs"],
    stats: [
      { label: "Systems Built", value: "Multiple" },
      { label: "Focus", value: "Full-Stack" },
      { label: "Delivery", value: "Reliable" },
    ],
    expertise: [
      { title: "Full-Stack Web Apps", detail: "Builds complete applications end to end — user-facing interfaces plus the server logic and databases that power them." },
      { title: "Systems Engineering", detail: "Delivered a full ISP management system — real, complex software handling real business operations." },
      { title: "Deployment & Delivery", detail: "Takes projects from local code to live, deployed products for international clients." },
    ],
    projects: ["Complete ISP management system", "Professional websites for international businesses", "Database-driven web applications"],
    quote: "Good software is invisible — it just works, so the business can get on with business.",
    languages: ["English", "Urdu"],
    stars: 5,
    is_public: true,
  },
  /* ──────────────────────── 6. NAFIA ──────────────────────── */
  {
    slug: "nafia-aziz",
    full_name: "Nafia Aziz",
    title: "Full-Stack Developer",
    level: "Mid",
    bio: "Nafia Aziz is a full-stack developer who has built and delivered professional websites for international clients — including Royal Painters Dubai — alongside ISP management systems and business catalogues. She pairs technical skill with a strong focus on quality and client satisfaction: the goal isn't just to finish a build, it's to hand over something the client is genuinely proud to put their name on.",
    photo_url: "/team/nafia-aziz.jpeg",
    photo_position: "top",
    tagline: "Delivers polished websites international clients are proud of.",
    location: "Sahiwal, Pakistan",
    experience: "Full-Stack Development",
    email: "nafiaaziz.500@gmail.com",
    linkedin: "https://linkedin.com/in/nafia-aziz059",
    skills: ["Full-Stack Development", "Client Websites", "eCommerce", "UI Development", "React", "Web Design"],
    stats: [
      { label: "Intl. Clients", value: "Delivered" },
      { label: "Focus", value: "Quality" },
      { label: "Stack", value: "Full" },
    ],
    expertise: [
      { title: "Client Websites", detail: "Builds professional, production-ready websites for real international businesses from the ground up." },
      { title: "eCommerce & Catalogues", detail: "Develops online stores and business catalogues that are clean, usable, and built to convert." },
      { title: "UI Development", detail: "Turns designs into responsive, polished interfaces that look right on every screen." },
    ],
    projects: ["Royal Painters Dubai — website delivery", "ISP management systems", "Business catalogues & eCommerce sites"],
    quote: "Every project carries my name too — so it ships only when it's something I'd be proud of.",
    languages: ["English", "Urdu"],
    stars: 5,
    is_public: true,
  },
  /* ──────────────────────── 7. KASHIF ──────────────────────── */
  {
    slug: "kashif-latif",
    full_name: "Kashif Latif",
    title: "Web Developer & SEO/AEO/GEO Specialist",
    level: "Mid",
    bio: "Kashif Latif builds websites and makes sure people can find them, on Google and in AI assistants such as ChatGPT, Gemini and Perplexity. Because he works on both the code and the search side, technical SEO is part of the build rather than an afterthought: fast pages, clean structure, structured data, crawlable content and answers written the way people actually ask. At HaadinGlobal he works on client websites and online stores and on SEO, AEO and GEO for brands in Pakistan, Saudi Arabia, the UAE, the UK and the USA.",
    photo_url: "/team/kashif-latif.jpg",
    photo_position: "top",
    tagline: "Builds websites that rank on Google and get cited by AI answers.",
    skills: ["Web Development", "Technical SEO", "AEO", "GEO", "Schema Markup", "Core Web Vitals", "Next.js", "Shopify"],
    expertise: [
      { title: "Search-Ready Development", detail: "Builds fast, well-structured sites with clean URLs, internal links and schema, so search engines understand every page." },
      { title: "SEO, AEO & GEO", detail: "Keyword and question research, on-page optimisation and answer-first content that helps a brand appear in Google results, AI Overviews and AI assistants." },
      { title: "Technical Audits", detail: "Finds and fixes indexing, speed and crawl problems that stop good pages from ranking." },
    ],
    stars: 5,
    is_public: true,
  },
  /* ──────────────────────── 8. SALMAN ──────────────────────── */
  {
    slug: "salman-ahmad",
    full_name: "Salman Ahmad",
    title: "Meta & TikTok Ads Specialist",
    level: "Mid",
    bio: "Salman Ahmad plans and manages paid social campaigns on Meta (Facebook and Instagram) and TikTok, with a focus on Saudi Arabia and experience in the UAE, UK and US markets. He sets up tracking properly before spending, tests creatives and audiences in a structured way and scales the ad sets that bring in sales and leads at a sensible cost. He knows the Gulf buyer: Arabic creatives, local payment options such as Tabby and Tamara, and seasonal peaks like Ramadan, White Friday and the national holidays.",
    photo_url: "/team/salman-ahmad.jpg",
    photo_position: "top",
    tagline: "Runs Meta and TikTok ads that sell in Saudi Arabia, the UAE, the UK and the US.",
    skills: ["Meta Ads", "TikTok Ads", "Saudi Market", "Pixel & Conversions API", "Creative Testing", "E-commerce Ads", "Lead Generation"],
    expertise: [
      { title: "Saudi & Gulf Campaigns", detail: "Arabic-first campaigns built around Gulf buying habits, seasons and payment options." },
      { title: "Meta Ads", detail: "Full-funnel Facebook and Instagram campaigns with Pixel and Conversions API tracking, from first view to purchase." },
      { title: "TikTok Ads", detail: "Short-form video campaigns and Spark Ads that turn TikTok attention into orders and enquiries." },
    ],
    stars: 5,
    is_public: true,
  },
  /* ──────────────────────── 9. KOBSHA ──────────────────────── */
  {
    slug: "kobsha-ashraf",
    full_name: "Kobsha Ashraf",
    title: "Social Media Manager & Developer",
    level: "Mid",
    bio: "Kobsha Ashraf runs day-to-day social media for client brands and also works on their websites. On the social side that means planning and publishing content, keeping the brand voice consistent and replying to comments, direct messages and WhatsApp enquiries so no customer is left waiting. On the development side, Kobsha updates and builds pages so that what is promoted on social media matches what customers find on the site. This combination helps HaadinGlobal manage a brand's full online presence with one team.",
    photo_url: "/team/kobsha-ashraf.jpg",
    tagline: "Keeps client brands active, consistent and responsive on every channel.",
    skills: ["Social Media Management", "Community Management", "Content Planning", "WhatsApp Business", "Web Development", "Instagram", "Facebook", "TikTok"],
    expertise: [
      { title: "Social Media Management", detail: "Monthly content calendars, publishing and brand-consistent captions across Instagram, Facebook and TikTok." },
      { title: "Community & Customer Replies", detail: "Answers comments, DMs and WhatsApp messages with approved replies, and hands sales-ready chats to the client." },
      { title: "Website Updates", detail: "Builds and updates pages so offers, products and campaigns are live on the site when they go out on social." },
    ],
    stars: 5,
    is_public: true,
  },
  /* ──────────────────────── 10. UMER ──────────────────────── */
  {
    slug: "muhammad-umer-ayyan",
    full_name: "Muhammad Umer Ayyan",
    title: "Graphic Designer & Video Editor",
    level: "Mid",
    bio: "Muhammad Umer Ayyan designs the visuals and edits the videos behind HaadinGlobal's campaigns: social media posts, ad creatives, brand assets and short-form video for Reels, TikTok and YouTube. He works across Adobe Photoshop, CorelDRAW, After Effects, Premiere Pro and CapCut, which means he can take an idea from a static design to motion graphics and a finished, platform-ready edit. His focus is on creatives that stop the scroll and are built for performance, not only for looks.",
    photo_url: "/team/muhammad-umer-ayyan.jpg",
    photo_position: "top",
    tagline: "Designs scroll-stopping creatives and edits videos built to perform.",
    skills: ["Graphic Design", "Video Editing", "Adobe Photoshop", "CorelDRAW", "After Effects", "Premiere Pro", "CapCut", "Motion Graphics"],
    expertise: [
      { title: "Ad & Social Creatives", detail: "Post designs, carousels and ad creatives sized and designed for each platform." },
      { title: "Video Editing", detail: "Short-form edits for Reels, TikTok and YouTube Shorts, plus longer YouTube videos, with captions and pacing for retention." },
      { title: "Motion Graphics & Branding", detail: "Animated logos, text animations and brand assets in After Effects, Photoshop and CorelDRAW." },
    ],
    stars: 5,
    is_public: true,
  },
];

export function getMember(slug: string) {
  return TEAM.find((m) => m.slug === slug);
}
