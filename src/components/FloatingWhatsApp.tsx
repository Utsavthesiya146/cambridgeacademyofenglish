'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Icon from './Icon';
import { trackWhatsAppClick } from '@/lib/analytics';

interface FloatingWhatsAppProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export default function FloatingWhatsApp({
  phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918970506004',
  defaultMessage = 'Hello Cambridge Academy of English, I would like to enquire about courses and batch timings.',
}: FloatingWhatsAppProps) {
  const waUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(defaultMessage)}`;
  const pathname = usePathname();
  const dockRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const [top, setTop] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 900);
    const onScroll = () => setTop(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Dock above the footer's legal bar: as that bar scrolls into view the
  // buttons ride up with it, so they never sit on top of its links.
  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const bar = document.querySelector<HTMLElement>('[data-fab-avoid]');
      const lift = bar ? Math.max(0, window.innerHeight - bar.getBoundingClientRect().top) : 0;
      dock.style.transform = lift ? `translate3d(0, ${-Math.round(lift)}px, 0)` : '';
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    const ro = 'ResizeObserver' in window ? new ResizeObserver(queue) : null;
    ro?.observe(document.body);
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      ro?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <aside
      aria-label="Quick contact"
      className={`pointer-events-none fixed bottom-5 right-5 z-40 transition-[opacity,translate] duration-700 ease-(--ease-out-expo) sm:bottom-6 sm:right-6 ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <div ref={dockRef} className={`flex flex-col items-end gap-3 will-change-transform ${show ? 'pointer-events-auto' : ''}`}>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className={`grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-brand-700 shadow-lg transition-all duration-500 ease-(--ease-out-expo) hover:-translate-y-0.5 hover:border-brand-300 ${
            top ? 'scale-100 opacity-100' : 'pointer-events-none scale-75 opacity-0'
          }`}
        >
          <Icon name="arrow-right" className="h-5 w-5 -rotate-90" strokeWidth={2} />
        </button>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('Floating Button')}
          aria-label="Chat with Cambridge Academy of English on WhatsApp"
          className="group relative flex h-14 items-center gap-2 rounded-full bg-[#1faa53] pl-4 pr-4 text-white shadow-[0_16px_32px_-12px_rgb(31_170_83/0.7)] transition-all duration-500 ease-(--ease-out-expo) hover:pr-5"
        >
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#1faa53]/30 [animation-duration:2.6s]" />
          <Icon name="whatsapp" className="h-6 w-6" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-[14.5px] font-semibold transition-all duration-500 ease-(--ease-out-expo) group-hover:max-w-[160px] sm:max-w-[160px]">
            Chat with us
          </span>
        </a>
      </div>
    </aside>
  );
}
