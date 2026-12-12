/**
 * Fires a GA4 "generate_lead" event whenever a visitor successfully submits
 * any lead form on the site (contact form, lead magnet, landing pages).
 *
 * This is what lets GA4 (and the "Qualified Leads" / "Converted Leads" cards)
 * actually count real leads — without this, GA4 only sees generic page views
 * and has no signal that a form submission ever happened.
 *
 * Safe to call anywhere: does nothing if gtag hasn't loaded (e.g. GA_ID env
 * var not set yet, or the script hasn't finished loading).
 *
 * To use this GA4 event as a "Key Event": in GA4 go to
 * Admin → Events → find "generate_lead" → toggle "Mark as key event".
 */
export function trackLead(source: string, country?: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== "function") return;
  // lead_country lets GA4 report leads per market (register it as a custom dimension).
  w.gtag("event", "generate_lead", { lead_source: source, ...(country ? { lead_country: country } : {}) });
}

/**
 * Fires a GA4 "contact_click" event for WhatsApp/phone clicks. A click only
 * opens a chat — it is not a confirmed lead — so it must not inflate the
 * "generate_lead" key event that counts real form submissions.
 */
export function trackContactClick(source: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== "function") return;
  w.gtag("event", "contact_click", { contact_method: source.startsWith("whatsapp") ? "whatsapp" : source.startsWith("call") ? "phone" : source.startsWith("email") ? "email" : "other", contact_source: source });
}
