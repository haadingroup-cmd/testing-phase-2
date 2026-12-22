const { withWorkflow } = require("workflow/next");
/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://connect.facebook.net https://analytics.ahrefs.com https://www.clarity.ms https://scripts.clarity.ms https://bzrcdn.openai.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://*.supabase.co https://formspree.io https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://connect.facebook.net https://www.facebook.com https://analytics.ahrefs.com https://www.clarity.ms https://*.clarity.ms https://bzr.openai.com https://bzrcdn.openai.com",
      "frame-src 'self' https://www.google.com https://maps.google.com",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self' https://formspree.io",
    ].join("; "),
  },
];
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["pdf-lib", "@pdf-lib/fontkit"],
    outputFileTracingIncludes: {
      "/api/seo/export": ["./public/seo-fonts/*.ttf"],
      "/api/seo/jobs/[id]/export": ["./public/seo-fonts/*.ttf"],
    },
  },
  typescript: { ignoreBuildErrors: false },
  eslint: { ignoreDuringBuilds: false },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "api.dicebear.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "wrwcyilvmmustqgshkyp.supabase.co" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      // Service renamed from "YouTube Automation"; keep old links and rankings.
      { source: "/services/youtube-automation", destination: "/services/youtube-channel-management", permanent: true },
      // URLs the short-lived replacement site (Oct 2026) listed in its sitemap; send them to the closest real page.
      { source: "/audit", destination: "/free-seo-audit", permanent: true },
      { source: "/audit/:path*", destination: "/free-seo-audit", permanent: true },
      { source: "/results", destination: "/portfolio", permanent: true },
      { source: "/results/:path*", destination: "/portfolio", permanent: true },
      { source: "/refund-policy", destination: "/terms", permanent: true },
      { source: "/security", destination: "/privacy-policy", permanent: true },
      // City pages Google declined to index (no unique local proof); their country hubs cover the same intent.
      { source: "/agency/digital-marketing-agency-london", destination: "/agency/digital-marketing-agency-uk", permanent: true },
      { source: "/agency/digital-marketing-agency-new-york", destination: "/agency/digital-marketing-agency-usa", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};
const workflowConfig = withWorkflow(nextConfig);
module.exports = async (phase, context) => {
  const config = await workflowConfig(phase, context);
  // Next 14 uses Webpack; the SDK also supplies a Next 15+ Turbopack option.
  delete config.turbopack;
  return config;
};
