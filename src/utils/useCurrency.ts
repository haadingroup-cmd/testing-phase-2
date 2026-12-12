"use client";
import { useEffect, useState } from "react";
import {
  currencyForCountry, formatLocal, localAmount, formatAmount,
  type Currency, type LocalCurrency,
} from "@/utils/pricing";

export type { Currency, LocalCurrency };

/**
 * Reads `hg-country` cookie (set by middleware from Vercel's edge geo
 * headers) to decide currency. Synchronous, no fetch, no rate limits.
 *
 * Server + first client render = PKR (matches the agency's home market
 * and avoids hydration mismatch). After mount we read the real cookie.
 *
 * `currency` stays "PKR" | "USD" (which stored price list applies);
 * `local` is the currency shown to the visitor (SAR, AED, GBP, …).
 */
function readCountryFromCookie(): string | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(/(?:^|;\s*)hg-country=([^;]+)/);
  return m ? decodeURIComponent(m[1]).toUpperCase() : null;
}

export function useCurrency() {
  const [local, setLocal] = useState<LocalCurrency>("PKR");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLocal(currencyForCountry(readCountryFromCookie()));
    setReady(true);
  }, []);

  const currency: Currency = local === "PKR" ? "PKR" : "USD";
  return {
    currency,
    local,
    ready,
    isPk: local === "PKR",
    /** Formatted price in the visitor's currency, from the stored PKR and USD prices. */
    money: (pkr: number, usd: number) => formatLocal(local, pkr, usd),
    /** Numeric price in the visitor's currency. */
    amount: (pkr: number, usd: number) => localAmount(local, pkr, usd),
    /** Formats a number that is already in the visitor's currency. */
    format: (n: number) => formatAmount(local, n),
  };
}
