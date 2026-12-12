import type { Metadata } from "next";
import { pageMeta } from "@/lib/pageMeta";

export const metadata: Metadata = pageMeta({
  title: "Free Strategy Call: Get a 90-Day Growth Plan",
  description:
    "Book a free 30-minute call with HaadinGlobal. We review your website, ads and social media and give you a clear 90-day plan. No obligation, no pressure.",
  path: "/consultation",
});

export default function ConsultationLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
