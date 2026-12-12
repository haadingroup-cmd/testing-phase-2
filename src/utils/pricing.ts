/**
 * Pure pricing helpers — safe to import from server (API routes) and client.
 * No "use client", no React, no browser APIs.
 *
 * Both PKR and USD prices are now stored EXPLICITLY in the data files —
 * we no longer compute USD from a base value × uplift. This keeps numbers
 * round and predictable for both markets.
 */

export type Currency = "PKR" | "USD";

export interface DualPrice {
  pkr: number;
  usd: number;
}

export function formatPrice(currency: Currency, price: DualPrice): string {
  return currency === "PKR"
    ? `PKR ${price.pkr.toLocaleString()}`
    : `$${price.usd.toLocaleString()}`;
}

export function priceFor(currency: Currency, price: DualPrice): number {
  return currency === "PKR" ? price.pkr : price.usd;
}

/**
 * Display currency for the visitor's country. Prices are stored in PKR and
 * USD; every other currency is the USD price converted at a fixed rate and
 * rounded to a clean number. SAR, AED and QAR are pegged to the dollar, so
 * those are exact; GBP, EUR and INR are approximate (review the rates every
 * few months).
 */
export type LocalCurrency = "PKR" | "USD" | "SAR" | "AED" | "QAR" | "GBP" | "EUR" | "INR";

export const USD_TO: Record<Exclude<LocalCurrency, "PKR">, number> = {
  USD: 1,
  SAR: 3.75,
  AED: 3.6725,
  QAR: 3.64,
  GBP: 0.75,
  EUR: 0.86,
  INR: 88,
};

/** Currencies pegged to the US dollar: the converted price is exact. */
export const PEGGED: LocalCurrency[] = ["USD", "SAR", "AED", "QAR"];

const EURO_COUNTRIES = new Set([
  "AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT",
  "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK",
]);

export function currencyForCountry(cc: string | null | undefined): LocalCurrency {
  const c = (cc || "").toUpperCase();
  if (!c || c === "PK") return "PKR";
  if (c === "SA") return "SAR";
  if (c === "AE") return "AED";
  if (c === "QA") return "QAR";
  if (c === "GB") return "GBP";
  if (c === "IN") return "INR";
  if (EURO_COUNTRIES.has(c)) return "EUR";
  return "USD";
}

/** Rounds a converted price to a figure a person would quote. */
function nice(n: number): number {
  const step = n < 100 ? 5 : n < 1000 ? 10 : n < 10000 ? 50 : n < 100000 ? 500 : 1000;
  return Math.round(n / step) * step;
}

export function localAmount(cur: LocalCurrency, pkr: number, usd: number): number {
  if (cur === "PKR") return pkr;
  if (cur === "USD") return usd;
  return nice(usd * USD_TO[cur]);
}

const SYMBOL: Partial<Record<LocalCurrency, string>> = { USD: "$", GBP: "£", EUR: "€", INR: "₹" };

export function formatAmount(cur: LocalCurrency, amount: number): string {
  const n = amount.toLocaleString("en-US");
  const sym = SYMBOL[cur];
  return sym ? `${sym}${n}` : `${cur} ${n}`;
}

export function formatLocal(cur: LocalCurrency, pkr: number, usd: number): string {
  return formatAmount(cur, localAmount(cur, pkr, usd));
}
