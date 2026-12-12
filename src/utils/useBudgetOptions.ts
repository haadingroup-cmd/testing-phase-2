"use client";
import { useCurrency } from "@/utils/useCurrency";
import { localAmount } from "@/utils/pricing";

/**
 * Returns budget dropdown options in the visitor's currency.
 * Server render = PKR options (home market default) → hydration-safe.
 */
export function useBudgetOptions(): string[] {
  const { local, format } = useCurrency();

  if (local === "PKR") {
    return [
      "Under PKR 50,000/month",
      "PKR 50,000 – 150,000/month",
      "PKR 150,000 – 300,000/month",
      "PKR 300,000+/month",
    ];
  }
  const f = (usd: number) => format(localAmount(local, 0, usd));
  return [
    `Under ${f(300)}/month`,
    `${f(300)} – ${f(600)}/month`,
    `${f(600)} – ${f(1200)}/month`,
    `${f(1200)}+/month`,
  ];
}
