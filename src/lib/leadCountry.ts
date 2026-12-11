/**
 * Lead-form helpers shared by the consultation and landing forms.
 *
 * Country: the middleware sets the `hg-country` cookie from Vercel's edge geo
 * header. Forms use it to pre-fill the visitor's country, so every lead in
 * Formspree, the CRM and GA4 says which market it came from.
 */

export const LEAD_COUNTRIES = [
  { code: "PK", name: "Pakistan" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "QA", name: "Qatar" },
  { code: "GB", name: "United Kingdom" },
  { code: "US", name: "United States" },
] as const;

export const OTHER_COUNTRY = "Other";

/** The visitor's country name from the geo cookie, or "Other" if unknown or outside the list. */
export function visitorCountryName(): string {
  if (typeof document === "undefined") return OTHER_COUNTRY;
  const m = document.cookie.match(/(?:^|;\s*)hg-country=([^;]+)/);
  const code = m ? decodeURIComponent(m[1]).toUpperCase() : "";
  return LEAD_COUNTRIES.find((c) => c.code === code)?.name ?? OTHER_COUNTRY;
}

/** A lead needs at least one way to reply: a WhatsApp/phone number or an email. */
export function hasContactChannel(phone: string, email: string): boolean {
  return phone.trim().length > 0 || email.trim().length > 0;
}
