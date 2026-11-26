'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import { SITE, MAIN_NAV, COURSE_NAV, whatsappLink, type NavLink } from '@/data/site';
import { trackPhoneCall, trackWhatsAppClick } from '@/lib/analytics';
import { openCounselling } from '@/lib/counselling';

function useTranslateWidget() {
  useEffect(() => {
    const init = () => {
      const w = window as any;
      if (w.google?.translate?.TranslateElement && !document.querySelector('.goog-te-combo')) {
        try {
          new w.google.translate.TranslateElement({ pageLanguage: 'en' }, 'google_translate_element');
        } catch {
          /* widget unavailable */
        }
      }
    };
    init();
    const t = setTimeout(init, 1500);
    return () => clearTimeout(t);
  }, []);
}

export default function Header() {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useTranslateWidget();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus whenever the route changes.
  useEffect(() => {
    setOpen(null);
    setDrawer(false);
  }, [pathname]);

  // Lock page scroll behind the mobile drawer.
  useEffect(() => {
    document.documentElement.style.overflow = drawer ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawer(false);
        setOpen(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [drawer]);

  const enter = useCallback((key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(key);
  }, []);
  const leave = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      {/* ───────────── Utility bar (desktop) ───────────── */}
      <div className="hidden bg-brand-950 text-[12.5px] text-brand-100 lg:block">
        <div className="container-custom flex h-10 items-center justify-between gap-6">
          <div className="flex min-w-0 items-center gap-5">
            <a
              href={SITE.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 truncate transition-colors hover:text-white"
            >
              <Icon name="map-pin" className="h-3.5 w-3.5 shrink-0 text-gold-400" />
              {SITE.address.line1}, Kammanahalli, Bangalore
            </a>
            <span className="h-3.5 w-px bg-white/15" />
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Icon name="clock" className="h-3.5 w-3.5 text-gold-400" />
              Mon – Sat, 9 AM – 9 PM
            </span>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3 whitespace-nowrap">
              <Icon name="phone" className="h-3.5 w-3.5 text-gold-400" />
              {SITE.phones.map((p, i) => (
                <span key={p.raw} className="flex items-center gap-3">
                  {i > 0 && <span className="h-3 w-px bg-white/15" />}
                  <a href={p.href} onClick={() => trackPhoneCall(p.raw)} className="transition-colors hover:text-white">
                    {p.label}
                  </a>
                </span>
              ))}
            </div>
            <span className="h-3.5 w-px bg-white/15" />
            <div id="google_translate_element" className="flex min-h-6 items-center" />
          </div>
        </div>
      </div>

      {/* ───────────── Main header ───────────── */}
      <header
        className={`sticky top-0 z-50 transition-shadow duration-500 ease-(--ease-soft) ${
          scrolled ? 'shadow-[0_12px_32px_-18px_rgb(20_28_73/0.45)]' : ''
        }`}
        style={{
          background: scrolled
            ? 'linear-gradient(100deg, rgb(255 255 255 / 0.92) 0%, rgb(242 244 251 / 0.92) 55%, rgb(253 242 242 / 0.92) 100%)'
            : 'linear-gradient(100deg, #ffffff 0%, #f2f4fb 55%, #fdf2f2 100%)',
          backdropFilter: scrolled ? 'blur(18px) saturate(160%)' : undefined,
          WebkitBackdropFilter: scrolled ? 'blur(18px) saturate(160%)' : undefined,
        }}
      >
        {/* Brand tri-colour rule (logo blue · crimson · gold) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[length:200%_100%] animate-gradient"
          style={{ backgroundImage: 'linear-gradient(90deg, #2b3990, #4f6bed, #d2232a, #c9a45c, #2b3990)' }}
        />
        <div className="container-custom">
          <div
            className="flex h-[72px] items-center justify-between gap-4 lg:h-[80px]"
          >
            {/* Logo — shown exactly as supplied, on white, never cropped or recoloured */}
            <Link href="/" aria-label={`${SITE.name} — Home`} className="flex shrink-0 items-center">
              <img
                src="/images/logo.png"
                alt={SITE.name}
                width={879}
                height={368}
                className={`h-12 w-auto origin-left transition-transform duration-500 ease-(--ease-soft) will-change-transform lg:h-[58px] ${
                  scrolled ? 'scale-[0.88]' : 'scale-100'
                }`}
              />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Main" className="hidden items-center xl:flex">
              {MAIN_NAV.map((item) => {
                const hasMenu = 'children' in item || 'mega' in item;
                const active = isActive(item.href);
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => hasMenu && enter(item.label)}
                    onMouseLeave={() => hasMenu && leave()}
                  >
                    <Link
                      href={item.href}
                      aria-expanded={hasMenu ? open === item.label : undefined}
                      onFocus={() => hasMenu && enter(item.label)}
                      className={`group relative flex h-11 items-center gap-1 rounded-full px-3.5 text-[14.5px] font-semibold transition-colors duration-300 ${
                        active || open === item.label ? 'text-brand-700' : 'text-ink/80 hover:text-brand-700'
                      }`}
                    >
                      {item.label}
                      {hasMenu && (
                        <Icon
                          name="chevron-down"
                          strokeWidth={2.25}
                          className={`h-3.5 w-3.5 opacity-60 transition-transform duration-300 ${
                            open === item.label ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                      <span
                        className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-crimson-600 transition-transform duration-500 ease-(--ease-out-expo) ${
                          active ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </Link>

                    {'children' in item && (
                      <Dropdown open={open === item.label} links={item.children as readonly NavLink[]} />
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <a
                href={SITE.phones[1].href}
                onClick={() => trackPhoneCall(SITE.phones[1].raw)}
                className="hidden h-11 items-center gap-2 rounded-full px-3 text-[14px] font-semibold text-brand-700 transition-colors hover:bg-brand-50 sm:flex xl:hidden 2xl:flex"
                aria-label={`Call ${SITE.phones[1].label}`}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <Icon name="phone" className="h-4 w-4" />
                </span>
                <span className="hidden 2xl:inline">{SITE.phones[1].label}</span>
              </a>
              <button
                type="button"
                onClick={() => openCounselling()}
                className="btn-accent btn-sm hidden px-5 sm:inline-flex"
              >
                Free Counselling
              </button>
              <button
                type="button"
                onClick={() => setDrawer(true)}
                className="grid h-11 w-11 place-items-center rounded-full text-white shadow-[0_8px_20px_-8px_rgb(43_57_144/0.7)] transition-transform duration-300 active:scale-95 xl:hidden"
                style={{ background: 'linear-gradient(135deg, #2b3990, #4f6bed 55%, #d2232a)' }}
                aria-label="Open menu"
                aria-expanded={drawer}
              >
                <Icon name="menu" className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        {/* Courses mega menu */}
        <div
          onMouseEnter={() => enter('Courses')}
          onMouseLeave={leave}
          className={`absolute inset-x-0 top-full hidden xl:block ${open === 'Courses' ? '' : 'pointer-events-none'}`}
        >
          <div
            className={`border-t border-line bg-white shadow-[0_30px_60px_-30px_rgb(20_28_73/0.35)] transition-[opacity,transform] duration-300 ease-(--ease-soft) ${
              open === 'Courses' ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
            }`}
          >
            <div className="container-custom grid grid-cols-12 gap-8 py-8">
              <div className="col-span-9 grid grid-cols-4 gap-x-8 gap-y-7">
                {COURSE_NAV.map((g) => (
                  <div key={g.title}>
                    <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-crimson-600">{g.title}</p>
                    <ul className="space-y-0.5">
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            className="group flex items-center justify-between rounded-lg py-1.5 text-[14px] font-medium text-ink/80 transition-colors hover:text-brand-700"
                          >
                            <span className="transition-transform duration-300 group-hover:translate-x-1">{l.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="col-span-3">
                <div className="relative h-full overflow-hidden rounded-2xl bg-brand-900 p-6 text-white">
                  <img
                    src="/images/hero-classroom.jpg"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-25"
                  />
                  <div className="relative flex h-full flex-col">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-300">Not sure where to start?</p>
                    <p className="mt-2 text-xl font-bold leading-snug">Take the free 20-minute English level test.</p>
                    <p className="mt-2 text-sm text-brand-100">Get your CEFR level and a course recommendation instantly.</p>
                    <div className="mt-auto flex flex-col gap-2 pt-6">
                      <Link href="/test" className="btn-gold btn-sm">
                        Start the test <Icon name="arrow-right" className="h-4 w-4" />
                      </Link>
                      <Link href="/courses" className="btn-ghost-light btn-sm">
                        View all courses
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ───────────── Mobile drawer ───────────── */}
      <div
        className={`fixed inset-0 z-[60] xl:hidden ${drawer ? '' : 'pointer-events-none'}`}
        aria-hidden={!drawer}
      >
        <div
          onClick={() => setDrawer(false)}
          className={`absolute inset-0 bg-brand-950/50 backdrop-blur-sm transition-opacity duration-500 ${
            drawer ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-white shadow-2xl transition-transform duration-500 ease-(--ease-out-expo) ${
            drawer ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-line px-5">
            <img src="/images/logo.png" alt={SITE.name} className="h-11 w-auto" />
            <button
              type="button"
              onClick={() => setDrawer(false)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:bg-brand-50"
              aria-label="Close menu"
            >
              <Icon name="close" className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-3 py-3">
            {MAIN_NAV.map((item, i) => {
              const sub: { title?: string; links: readonly NavLink[] }[] | null =
                'children' in item
                  ? [{ links: item.children as readonly NavLink[] }]
                  : 'mega' in item
                    ? COURSE_NAV.map((g) => ({ title: g.title, links: g.links }))
                    : null;
              const expanded = section === item.label;
              return (
                <div
                  key={item.label}
                  className="border-b border-line/70 last:border-0"
                  style={{
                    transition: 'opacity .5s var(--ease-out-expo), transform .5s var(--ease-out-expo)',
                    transitionDelay: drawer ? `${80 + i * 35}ms` : '0ms',
                    opacity: drawer ? 1 : 0,
                    transform: drawer ? 'none' : 'translateX(16px)',
                  }}
                >
                  {sub ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setSection(expanded ? null : item.label)}
                        aria-expanded={expanded}
                        className="flex min-h-14 w-full items-center justify-between rounded-xl px-3 text-left text-[17px] font-semibold text-ink"
                      >
                        {item.label}
                        <span
                          className={`grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-brand-600 transition-transform duration-300 ${
                            expanded ? 'rotate-45' : ''
                          }`}
                        >
                          <Icon name="plus" className="h-4 w-4" strokeWidth={2.25} />
                        </span>
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows] duration-500 ease-(--ease-out-expo) ${
                          expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="space-y-4 px-3 pb-4">
                            <Link href={item.href} className="text-sm font-semibold text-crimson-600">
                              {'mega' in item ? 'View all courses →' : `${item.label} overview →`}
                            </Link>
                            {sub.map((g, gi) => (
                              <div key={g.title || gi}>
                                {g.title && (
                                  <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">{g.title}</p>
                                )}
                                <ul>
                                  {g.links.map((l) => (
                                    <li key={l.href}>
                                      <Link
                                        href={l.href}
                                        className={`flex min-h-11 items-center rounded-lg px-2 -mx-2 text-[15px] font-medium transition-colors active:bg-brand-50 ${
                                          pathname === l.href ? 'text-brand-700' : 'text-ink/80'
                                        }`}
                                      >
                                        {l.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`flex min-h-14 items-center rounded-xl px-3 text-[17px] font-semibold ${
                        isActive(item.href) ? 'text-brand-700' : 'text-ink'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="shrink-0 space-y-2.5 border-t border-line bg-paper p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => {
                setDrawer(false);
                openCounselling('General Enquiry / Free Counselling', 'Mobile Menu');
              }}
              className="btn-accent w-full"
            >
              Book a free counselling session
            </button>
            <div className="grid grid-cols-2 gap-2.5">
              <a href={SITE.phones[1].href} onClick={() => trackPhoneCall(SITE.phones[1].raw)} className="btn-outline">
                <Icon name="phone" className="h-4 w-4" /> Call
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('Mobile Menu')}
                className="btn-whatsapp"
              >
                <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

function Dropdown({ open, links }: { open: boolean; links: readonly NavLink[] }) {
  return (
    <div
      className={`absolute left-1/2 top-full z-50 w-[300px] -translate-x-1/2 pt-3 ${open ? '' : 'pointer-events-none'}`}
    >
      <div
        className={`rounded-2xl border border-line bg-white p-2 shadow-[0_24px_48px_-20px_rgb(20_28_73/0.35)] transition-[opacity,transform] duration-300 ease-(--ease-soft) ${
          open ? 'translate-y-0 scale-100 opacity-100' : '-translate-y-1.5 scale-[0.98] opacity-0'
        }`}
      >
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="group flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-brand-50"
          >
            <span>
              <span className="block text-[14.5px] font-semibold text-ink group-hover:text-brand-700">{l.label}</span>
              {l.note && <span className="mt-0.5 block text-[12.5px] text-muted">{l.note}</span>}
            </span>
            <Icon
              name="arrow-right"
              className="mt-1 h-4 w-4 shrink-0 -translate-x-1 text-brand-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
