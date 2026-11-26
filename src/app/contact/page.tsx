import type { Metadata } from 'next';
import EnquiryForm from '@/components/EnquiryForm';
import PageHero from '@/components/PageHero';
import LocationCard from '@/components/LocationCard';
import Icon, { type IconName } from '@/components/Icon';
import { Rings } from '@/components/Decor';
import { CATEGORY_THEME, SITE, whatsappLink, themeGradient } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact Us | Cambridge Academy of English, Kammanahalli, Bangalore',
  description:
    'Visit Cambridge Academy of English at No 87, Nehru Road, Kammanahalli, Bangalore. Call 080-40943580 / 8970506004, WhatsApp or email us to book a free counselling session.',
  alternates: { canonical: 'https://cambridgeacademyofenglish.vercel.app/contact' },
};

const CHANNELS: { icon: IconName; title: string; lines: { text: string; href?: string }[]; theme: string }[] = [
  {
    icon: 'phone',
    title: 'Call admissions',
    lines: SITE.phones.map((p) => ({ text: p.label, href: p.href })),
    theme: 'exam-preparation',
  },
  {
    icon: 'whatsapp',
    title: 'WhatsApp',
    lines: [{ text: 'Chat for fees, batches & brochures', href: whatsappLink() }, { text: SITE.phones[1].label }],
    theme: 'kids-english',
  },
  {
    icon: 'mail',
    title: 'Email',
    lines: [{ text: SITE.email, href: `mailto:${SITE.email}` }, { text: 'We reply within one working day' }],
    theme: 'spoken-english',
  },
  {
    icon: 'clock',
    title: 'Opening hours',
    lines: SITE.hours.map((h) => ({ text: `${h.days}: ${h.time}` })),
    theme: 'english-adults',
  },
];

export default function ContactPage() {
  const theme = CATEGORY_THEME['exam-preparation'];
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about"
        highlight="your goals."
        intro="Visit our Kammanahalli campus, call or WhatsApp our admissions team, or send an enquiry and we’ll call you back."
        crumbs={[{ label: 'Contact' }]}
        theme={theme}
      />

      {/* Channels */}
      <section className="relative z-10 -mt-10">
        <div className="container-custom grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((c, i) => {
            const t = CATEGORY_THEME[c.theme];
            return (
              <div key={c.title} className="card card-hover relative overflow-hidden p-6" data-reveal data-reveal-delay={i * 80}>
                <div className="absolute inset-x-0 top-0 h-1" style={{ background: themeGradient(t, 90) }} />
                <span className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ background: themeGradient(t) }}>
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-[16.5px] font-bold text-ink">{c.title}</h2>
                <ul className="mt-2 space-y-1 text-[14.5px] text-muted">
                  {c.lines.map((l) => (
                    <li key={l.text}>
                      {l.href ? (
                        <a
                          href={l.href}
                          {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="break-words font-semibold text-ink transition-colors hover:text-brand-700"
                        >
                          {l.text}
                        </a>
                      ) : (
                        l.text
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Form + map */}
      <section className="section">
        <div className="container-custom grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal="left">
            <div className="relative overflow-hidden rounded-[28px] border border-line bg-white p-6 shadow-(--shadow-lift) sm:p-10">
              <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: themeGradient(theme, 90) }} />
              <EnquiryForm source="Contact Page" />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-5" data-reveal="right">
            <LocationCard />
            <div className="relative overflow-hidden rounded-3xl bg-brand-950 p-7 text-white">
              <Rings className="-right-20 -top-20 h-60 w-60 text-white/10" />
              <p className="relative text-[11px] font-bold uppercase tracking-[0.18em] text-gold-300">Getting here</p>
              <p className="relative mt-3 text-[15px] leading-relaxed text-brand-100">
                We&rsquo;re on the 2nd floor at No 87, Nehru Road in Kammanahalli — close to Kalyan Nagar, HRBR Layout and
                Banaswadi. Walk in any time during opening hours for a free counselling session.
              </p>
              <a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold btn-sm relative mt-5">
                Open in Google Maps <Icon name="arrow-up-right" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
