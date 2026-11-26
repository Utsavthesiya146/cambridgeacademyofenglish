import Icon from '@/components/Icon';
import { SITE } from '@/data/site';

// The academy's verified Google Maps place (same pin as the original website).
const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.262534015509!2d77.6356!3d13.0125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1726a2e99447%3A0xb30ff134a66e6328!2sCambridge%20Academy%20of%20English!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin';

/**
 * Interactive Google Map of the campus with a branded address bar.
 * A drawn street map sits underneath the embed, so the card never looks
 * empty while Google Maps loads (or where embeds are blocked).
 */
export default function LocationCard({ className = '' }: { className?: string }) {
  const embed = process.env.NEXT_PUBLIC_PREVIEW !== '1';
  return (
    <div className={`overflow-hidden rounded-3xl border border-line bg-white shadow-(--shadow-lift) ${className}`}>
      <div className="relative h-72 bg-[#e8eaed] sm:h-80">
        {/* Fallback / loading state: Google-style street map */}
        <svg aria-hidden="true" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="600" height="320" fill="#f1f3f4" />
          <g fill="#e3e6ea">
            <rect x="20" y="20" width="150" height="95" rx="4" />
            <rect x="200" y="20" width="110" height="95" rx="4" />
            <rect x="340" y="20" width="240" height="95" rx="4" />
            <rect x="20" y="170" width="210" height="130" rx="4" />
            <rect x="260" y="170" width="120" height="130" rx="4" />
            <rect x="410" y="170" width="170" height="130" rx="4" />
          </g>
          <rect x="430" y="40" width="80" height="50" rx="6" fill="#ceead6" />
          <path d="M-10 142 C 150 132, 260 150, 610 138" stroke="#fde293" strokeWidth="18" fill="none" />
          <path d="M-10 142 C 150 132, 260 150, 610 138" stroke="#f9ab00" strokeWidth="1.5" fill="none" opacity=".5" />
          <path d="M325 -10 C 321 100, 333 210, 322 330" stroke="#ffffff" strokeWidth="12" fill="none" />
          <path d="M-10 70 H 610 M 185 -10 V 330 M 395 -10 V 330 M -10 250 H 610" stroke="#ffffff" strokeWidth="6" fill="none" />
          <text x="440" y="132" fill="#5f6368" fontSize="13" fontWeight="600" fontFamily="inherit">Nehru Rd</text>
          <text x="332" y="300" fill="#5f6368" fontSize="12" fontWeight="600" fontFamily="inherit" transform="rotate(-88 332 300)">Kammanahalli Main Rd</text>
        </svg>
        <span className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-full">
          <svg viewBox="0 0 24 34" className="h-11 w-8 drop-shadow-lg" aria-hidden="true">
            <path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 34 12 34s12-13.2 12-22.1C24 5.3 18.6 0 12 0z" fill="#ea4335" />
            <circle cx="12" cy="12" r="4.5" fill="#a50e0e" />
          </svg>
        </span>
        <span className="absolute left-1/2 top-[44%] mt-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-[12.5px] font-semibold text-[#202124] shadow">
          Cambridge Academy of English
        </span>

        {embed && (
          <iframe
            title="Cambridge Academy of English on Google Maps"
            src={MAP_EMBED}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}

        <a
          href={SITE.address.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-2 text-[13.5px] font-semibold text-[#1a73e8] shadow-md transition-colors hover:bg-[#f8f9fa]"
        >
          Open in Maps <Icon name="arrow-up-right" className="h-4 w-4" />
        </a>
      </div>

      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-crimson-50 text-crimson-600">
            <Icon name="map-pin" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[15.5px] font-bold text-ink">Cambridge Academy of English</p>
            <p className="mt-0.5 text-[14px] leading-snug text-muted">
              {SITE.address.line1}, {SITE.address.line2}
            </p>
          </div>
        </div>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('Cambridge Academy of English, Nehru Road, Kammanahalli, Bangalore')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary btn-sm shrink-0"
        >
          Get directions <Icon name="arrow-up-right" className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
