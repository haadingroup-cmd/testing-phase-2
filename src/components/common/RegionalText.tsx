"use client";
import { useCurrency } from "@/utils/useCurrency";

/**
 * Shows the PKR wording to visitors in Pakistan and the USD wording to
 * everyone else, so nobody sees the other market's price. Server render is
 * the PKR text (same rule as the price tags). Dollar amounts in the USD
 * wording are converted to the visitor's currency (SAR, AED, GBP, …).
 */
export default function RegionalText({ pkr, usd }: { pkr: string; usd: string }) {
  const { currency, local, money } = useCurrency();
  if (currency === "PKR") return <>{pkr}</>;
  if (local === "USD") return <>{usd}</>;
  return <>{usd.replace(/\$(\d[\d,]*)/g, (_, n: string) => money(0, Number(n.replace(/,/g, ""))))}</>;
}
