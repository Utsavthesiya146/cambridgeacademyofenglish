'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { themeForPath } from '@/data/site';

/**
 * Global motion layer.
 * - Reveals any element marked with `data-reveal` as it scrolls into view
 *   (optional `data-reveal-delay="120"` in ms).
 * - Thin scroll-progress bar in the brand colours.
 * Content is fully visible without JS; the `motion-ready` class is only added
 * once the observer is live, and everything respects prefers-reduced-motion.
 */
export default function SiteChrome({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)').forEach((el) => {
        const d = el.dataset.revealDelay;
        if (d) el.style.setProperty('--reveal-delay', `${d}ms`);
        // Anything already on screen at load shows immediately (no flash).
        const r = el.getBoundingClientRect();
        if (!root.classList.contains('motion-ready') && r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add('is-visible');
          return;
        }
        io.observe(el);
      });
    };

    scan();
    root.classList.add('motion-ready');
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  // Liquid-glass highlight follows the pointer.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let last: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      if (!last) return;
      const el = (last.target as Element | null)?.closest?.('.liquid-glass') as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((last.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty('--my', `${((last.clientY - r.top) / r.height) * 100}%`);
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Page-specific colour wash behind the content (see `.page-backdrop` in globals.css).
  useEffect(() => {
    const t = themeForPath(pathname || '/');
    const r = document.documentElement.style;
    r.setProperty('--page-from', t.from);
    r.setProperty('--page-to', t.to);
    r.setProperty('--page-soft', t.soft);
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? h.scrollTop / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-transparent"
      >
        <div
          ref={barRef}
          className="h-full origin-left bg-gradient-to-r from-brand-600 via-crimson-600 to-gold-500"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
      <div aria-hidden="true" className="page-backdrop">
        <span className="page-blob page-blob-a" />
        <span className="page-blob page-blob-b" />
        <span className="page-blob page-blob-c" />
      </div>
      {children}
    </>
  );
}
