'use client';

import { useEffect, useState } from 'react';
import EnquiryForm from './EnquiryForm';
import Icon from './Icon';
import { SITE } from '@/data/site';

export default function CounsellingModal() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [targetCourse, setTargetCourse] = useState('Spoken English Offline (Classroom)');
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ course?: string }>).detail;
      if (detail?.course) setTargetCourse(detail.course);
      setFormKey((k) => k + 1);
      setMounted(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
    };
    window.addEventListener('open-counselling-modal', handleOpen);
    return () => window.removeEventListener('open-counselling-modal', handleOpen);
  }, []);

  const close = () => {
    setVisible(false);
    setTimeout(() => setMounted(false), 380);
  };

  useEffect(() => {
    if (!mounted) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      window.removeEventListener('keydown', onKey);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Book a free counselling session">
      <div
        onClick={close}
        className={`absolute inset-0 bg-brand-950/60 backdrop-blur-md transition-opacity duration-400 ${visible ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        className={`relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl transition-all duration-500 ease-(--ease-out-expo) sm:rounded-[28px] md:flex-row ${
          visible ? 'translate-y-0 opacity-100 sm:scale-100' : 'translate-y-10 opacity-0 sm:translate-y-4 sm:scale-[0.97]'
        }`}
      >
        {/* Side panel */}
        <div className="relative hidden overflow-hidden bg-brand-900 p-8 text-white md:flex md:w-2/5 md:shrink-0 md:flex-col">
          <img src="/images/hero-classroom.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-900/40 via-brand-900/80 to-brand-950" />
          <div className="relative">
            <img src="/images/logo.png" alt="" className="h-12 w-auto rounded-lg bg-white px-2 py-1.5" />
            <p className="mt-8 text-2xl font-bold leading-snug">A 20-minute conversation can save you months.</p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-brand-100">
              Tell us your goal — a counsellor will check your level and recommend the right course and batch.
            </p>
          </div>
          <ul className="relative mt-auto space-y-3 pt-8 text-[14px] text-brand-100">
            {['Free, no obligation', 'Classroom or online batches', 'Morning, evening & weekend timings'].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-gold-500 text-brand-950">
                  <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
            <li className="flex items-center gap-2.5 pt-2 font-semibold text-white">
              <Icon name="phone" className="h-4 w-4 text-gold-300" /> {SITE.phones[0].label}
            </li>
          </ul>
        </div>

        {/* Form */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y p-6 pt-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] [-webkit-overflow-scrolling:touch] sm:p-8 md:w-3/5 md:max-h-[90dvh]">
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-line sm:hidden" />
          <EnquiryForm key={formKey} initialCourse={targetCourse} source="Counselling Popup Modal" />
        </div>

        <button
          type="button"
          onClick={close}
          className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-line/60 bg-paper text-ink shadow-sm transition-all duration-300 hover:rotate-90 hover:bg-brand-50"
          aria-label="Close"
        >
          <Icon name="close" className="h-5 w-5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
