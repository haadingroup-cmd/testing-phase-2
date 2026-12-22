import { MapPin, Clock, Phone, Navigation, Star } from "lucide-react";
import { SITE, GBP_MAPS_URL, GBP_REVIEW_URL } from "@/data/siteConfig";

// Keyless Google Maps embed of the Business Profile listing, centred on its pin.
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent("HaadinGlobal, Sahiwal")}&ll=${SITE.geo.lat},${SITE.geo.lng}&z=16&output=embed`;
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${SITE.geo.lat}%2C${SITE.geo.lng}`;

/**
 * Office address, hours and a lazy-loaded map (the Business Profile suggests
 * a map on the website). The address wording matches the profile exactly.
 */
export default function OfficeMap({ heading = "Visit Our Office in Sahiwal" }: { heading?: string }) {
  return (
    <section className="section-pad" aria-labelledby="office-map-heading">
      <div className="container">
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-2">
            <div className="label mb-4">Office &amp; Directions</div>
            <h2 id="office-map-heading" className="font-display font-black text-white text-3xl mb-6">{heading}</h2>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-slate-300">
                  {SITE.address}
                  <span className="block text-slate-400 mt-1">Google plus code: {SITE.geo.plusCode}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-slate-300">{SITE.hours}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <a href={`tel:${SITE.phoneClean}`} className="text-slate-300 hover:text-white">{SITE.phone}</a>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm inline-flex items-center gap-2">
                <Navigation className="w-4 h-4" aria-hidden="true" /> Get directions
              </a>
              <a href={GBP_MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm inline-flex items-center gap-2">
                <MapPin className="w-4 h-4" aria-hidden="true" /> Google profile
              </a>
              <a href={GBP_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm inline-flex items-center gap-2">
                <Star className="w-4 h-4" aria-hidden="true" /> Leave a review
              </a>
            </div>
          </div>
          <div className="lg:col-span-3 card-plain overflow-hidden p-0">
            <iframe
              title="HaadinGlobal office location on Google Maps"
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block w-full h-[320px] md:h-[400px] border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
