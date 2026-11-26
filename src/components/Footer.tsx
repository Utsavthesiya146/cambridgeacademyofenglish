'use client';

import Link from 'next/link';
import Icon from '@/components/Icon';
import { SITE, COURSE_NAV, whatsappLink } from '@/data/site';
import { trackPhoneCall, trackWhatsAppClick } from '@/lib/analytics';
import { openCounselling } from '@/lib/counselling';

const POPULAR = [
  { label: 'Spoken English Classes in Bangalore', href: '/courses/spoken-english-offline' },
  { label: 'IELTS Coaching in Bangalore', href: '/courses/ielts-preparation' },
  { label: 'PTE Coaching in Bangalore', href: '/courses/pte-preparation' },
  { label: 'OET Coaching in Bangalore', href: '/courses/oet-preparation' },
  { label: 'German Classes in Bangalore', href: '/courses/german-language' },
  { label: 'French Classes in Bangalore', href: '/courses/french-language' },
  { label: 'TEFL / TESOL Course in Bangalore', href: '/courses/teacher-training' },
  { label: 'English Course for Foreign Students', href: '/courses/diploma-in-english-language' },
];

const ACADEMY = [
  { label: 'About the Academy', href: '/about' },
  { label: 'Vision & Mission', href: '/about/vision-mision' },
  { label: 'Our Trainers', href: '/our-trainers' },
  { label: 'Student Testimonials', href: '/testimonials' },
  { label: 'Success Stories', href: '/success-stories' },
  { label: 'Free English Level Test', href: '/test' },
  { label: 'Verify a Certificate', href: '/certificate' },
  { label: 'International Students', href: '/extra' },
];

const ADMISSION = [
  { label: 'How to Apply', href: '/admission' },
  { label: 'Indian Students', href: '/admission/indian-students' },
  { label: 'Foreign Students', href: '/admission/foreign-students' },
  { label: 'Terms & Process', href: '/admission/terms-process' },
  { label: 'Book a Course', href: '/book' },
  { label: 'Contact Us', href: '/contact' },
];

const LEGAL = [
  { label: 'Privacy policy', href: '/privacy-policy' },
  { label: 'Terms & conditions', href: '/terms-conditions' },
  { label: 'Refund policy', href: '/refund-policy' },
  { label: 'Sitemap', href: '/sitemap' },
];

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-brand-950 text-brand-100">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="container-custom grid gap-8 py-14 md:py-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow eyebrow-light">Admissions open</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Your next batch starts soon. <span className="text-gold-300">Let&rsquo;s find the right one.</span>
            </h2>
            <p className="mt-3 max-w-xl text-brand-200">
              Speak to a counsellor about your level, goals and timings — morning, evening and weekend batches,
              in the classroom or online.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end" data-reveal data-reveal-delay="120">
            <button type="button" onClick={() => openCounselling('General Enquiry / Free Counselling', 'Footer CTA')} className="btn-gold">
              Book free counselling
            </button>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('Footer CTA')}
              className="btn-ghost-light"
            >
              <Icon name="whatsapp" className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="container-custom grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {/* Brand + contact */}
        <div className="lg:col-span-4">
          <Link href="/" className="inline-block rounded-xl bg-white px-4 py-3" aria-label={`${SITE.name} — Home`}>
            <img src="/images/logo.png" alt={SITE.name} className="h-14 w-auto" />
          </Link>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-brand-200">
            English and foreign-language training in Kammanahalli, Bangalore for {SITE.years} years — for
            professionals, students, teachers, children and international learners.
          </p>
          <ul className="mt-6 space-y-3.5 text-[15px]">
            <li className="flex gap-3">
              <Icon name="map-pin" className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                {SITE.address.line1},<br />
                {SITE.address.line2}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <span className="flex flex-col gap-1">
                {SITE.phones.map((p) => (
                  <a key={p.raw} href={p.href} onClick={() => trackPhoneCall(p.raw)} className="transition-colors hover:text-white">
                    {p.label}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <a href={`mailto:${SITE.email}`} className="break-all transition-colors hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <span>
                Mon – Sat: 9:00 AM – 9:00 PM
                <br />
                Sunday: Closed
              </span>
            </li>
          </ul>
        </div>

        <FooterCol title="Courses" className="lg:col-span-2">
          {COURSE_NAV.map((g) => (
            <FooterLink key={g.title} href={g.href}>
              {g.title}
            </FooterLink>
          ))}
          <FooterLink href="/courses">All courses</FooterLink>
        </FooterCol>

        <FooterCol title="Academy" className="lg:col-span-2">
          {ACADEMY.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Admission" className="lg:col-span-2">
          {ADMISSION.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Popular in Bangalore" className="lg:col-span-2">
          {POPULAR.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterCol>
      </div>

      {/* Legal bar. The floating WhatsApp / back-to-top buttons dock above it
          (data-fab-avoid), so every link here stays tappable. */}
      <div data-fab-avoid className="border-t border-white/10 bg-black/15">
        <div className="container-custom py-5 text-[13.5px] text-brand-200">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <nav aria-label="Legal" className="grid grid-cols-2 gap-x-3 gap-y-1 sm:flex sm:flex-wrap sm:items-center sm:gap-x-1">
              {LEGAL.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="flex min-h-11 items-center rounded-lg px-3 font-medium transition-colors hover:bg-white/10 hover:text-white active:bg-white/15 max-sm:bg-white/[0.06] max-sm:ring-1 max-sm:ring-inset max-sm:ring-white/10"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/admin/leads"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-400/50 bg-gold-500/10 px-5 font-semibold text-gold-300 transition-colors hover:border-gold-300 hover:bg-gold-500/20 hover:text-white sm:shrink-0"
            >
              <Icon name="lock" className="h-4 w-4" /> Staff login
            </Link>
          </div>
          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5 text-[13px] text-brand-300 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {SITE.name}, Bangalore. All rights reserved.
            </p>
            <a
              href="https://webhostingbaba.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 self-start transition-colors hover:text-white sm:self-auto"
            >
              Designed &amp; Developed by
              <img src="/images/hosting-baba-logo.png" alt="HostingBaba" className="h-7 w-auto rounded bg-white px-1.5 py-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className = '', children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-white">{title}</p>
      <ul className="mt-5 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="link-underline text-[14.5px] text-brand-200 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
