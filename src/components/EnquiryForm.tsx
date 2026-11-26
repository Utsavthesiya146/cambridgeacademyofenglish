'use client';

import { useState } from 'react';
import { trackFormSubmission, trackCourseEnquiry, trackWhatsAppClick } from '@/lib/analytics';
import { buildWhatsAppEnquiryUrl } from '@/lib/counselling';

interface EnquiryFormProps {
  initialCourse?: string;
  source?: string;
  compact?: boolean;
}

const COURSES_LIST = [
  'Spoken English Online',
  'Spoken English Offline (Classroom)',
  'IELTS Preparation (Academic / General)',
  'PTE Academic Preparation',
  'OET Preparation (Occupational English)',
  'CELPIP Preparation',
  'TOEFL iBT Preparation',
  'LanguageCert International ESOL',
  'CAE Preparation (C1 Advanced)',
  'CPE Preparation (C2 Proficiency)',
  'General English for Adults',
  'Professional English for Workplace',
  'Business Communication',
  'Diploma in English Language (Foreign Nationals)',
  'Master Diploma in English Language',
  'TEFL / TESOL Teacher Training',
  'TKT – Teaching Knowledge Test',
  'German Language (A1-B2)',
  'French Language (DELF A1-B2)',
  'Spanish Language (DELE A1-B2)',
  'Chinese (Mandarin) Language',
  'Kids Academic English',
  'A2 Key for Schools (KET)',
  'B1 Preliminary for Schools (PET)',
];

export default function EnquiryForm({
  initialCourse = 'Spoken English Offline (Classroom)',
  source = 'Course Landing Page',
  compact = false,
}: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: initialCourse,
    learningMode: 'Offline',
    message: '',
    honeypot: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          type: 'enquiry',
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
          leadSource: source,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        trackFormSubmission(formData.course, 'Enquiry Form');
        trackCourseEnquiry(formData.course, typeof window !== 'undefined' ? window.location.href : '');
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to submit enquiry. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network connection error. Please connect with us directly on WhatsApp.');
    }
  };

  const options = COURSES_LIST.includes(formData.course) ? COURSES_LIST : [formData.course, ...COURSES_LIST];
  const two = compact ? '' : 'sm:grid-cols-2';

  if (status === 'success') {
    return (
      <div className="animate-pop-in py-6 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        </div>
        <h3 className="mt-5 text-2xl font-bold text-ink">Thank you, {formData.name.split(' ')[0]}!</h3>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-muted">
          We&rsquo;ve received your enquiry for <strong className="text-ink">{formData.course}</strong>. Our admissions team will call you on{' '}
          <strong className="text-ink">{formData.phone}</strong> shortly.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`https://wa.me/918970506004?text=${encodeURIComponent(`Hi, I just submitted an enquiry for ${formData.course}. Name: ${formData.name}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('Enquiry Success Screen')}
            className="btn-whatsapp"
          >
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setFormData({ ...formData, name: '', phone: '', email: '', message: '' });
            }}
            className="btn-outline"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const label = 'mb-1.5 block text-[13px] font-semibold text-ink/80';

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="mb-6">
        <p className="eyebrow">Admissions open</p>
        <h3 className="mt-2 text-[1.45rem] font-bold leading-tight text-ink sm:text-2xl">
          {compact ? 'Enquire about this course' : 'Book your free counselling session'}
        </h3>
        <p className="mt-1.5 text-[14px] text-muted">Fees, syllabus and batch timings — we&rsquo;ll call you back.</p>
      </div>

      {/* Spam honeypot — hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_check">Leave empty</label>
        <input
          id="website_check"
          type="text"
          value={formData.honeypot}
          onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="space-y-4">
        <div>
          <label className={label} htmlFor="eq-name">
            Full name <span className="text-crimson-600">*</span>
          </label>
          <input
            id="eq-name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="field"
          />
        </div>

        <div className={`grid grid-cols-1 gap-4 ${two}`}>
          <div>
            <label className={label} htmlFor="eq-phone">
              Mobile number <span className="text-crimson-600">*</span>
            </label>
            <input
              id="eq-phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              placeholder="10-digit mobile"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="field"
            />
          </div>
          <div>
            <label className={label} htmlFor="eq-email">
              Email <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="eq-email"
              type="email"
              autoComplete="email"
              placeholder="name@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="field"
            />
          </div>
        </div>

        <div className={`grid grid-cols-1 gap-4 ${two}`}>
          <div>
            <label className={label} htmlFor="eq-course">
              Course <span className="text-crimson-600">*</span>
            </label>
            <div className="relative">
              <select
                id="eq-course"
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                className="field appearance-none pr-10"
              >
                {options.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
            </div>
          </div>
          <div>
            <span className={label}>Preferred mode</span>
            <div className="grid min-h-12 grid-cols-2 gap-1 rounded-xl bg-brand-50 p-1" role="radiogroup" aria-label="Preferred mode">
              {['Offline', 'Online'].map((mode) => (
                <button
                  type="button"
                  role="radio"
                  aria-checked={formData.learningMode === mode}
                  key={mode}
                  onClick={() => setFormData({ ...formData, learningMode: mode })}
                  className={`rounded-lg text-[14px] font-semibold transition-all duration-300 ${
                    formData.learningMode === mode ? 'bg-white text-brand-700 shadow-sm' : 'text-muted hover:text-ink'
                  }`}
                >
                  {mode === 'Offline' ? 'Classroom' : 'Online'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className={label} htmlFor="eq-msg">
            Anything we should know? <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="eq-msg"
            rows={compact ? 2 : 3}
            placeholder="Your current level, target score or preferred timings"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="field min-h-0 py-3"
          />
        </div>

        {status === 'error' && (
          <div role="alert" className="animate-fade-in space-y-2.5 rounded-xl border border-crimson-100 bg-crimson-50 p-3.5 text-[13.5px] text-crimson-700">
            <p>{errorMessage}</p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={buildWhatsAppEnquiryUrl({
                  name: formData.name,
                  phone: formData.phone,
                  email: formData.email,
                  course: formData.course,
                  modeOrTime: formData.learningMode === 'Offline' ? 'Classroom' : 'Online',
                  message: formData.message,
                })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('Enquiry Form Fallback')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1faa53] px-3 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#178d43]"
              >
                Send Enquiry on WhatsApp &rarr;
              </a>
              <a
                href="tel:+918970506004"
                className="inline-flex items-center rounded-lg border border-crimson-200 bg-white px-3 py-1.5 text-[12.5px] font-semibold text-ink hover:bg-paper"
              >
                Call +91 89705 06004
              </a>
            </div>
          </div>
        )}

        <button type="submit" disabled={status === 'loading'} className="btn-accent shine w-full">
          {status === 'loading' ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Sending…
            </>
          ) : (
            <>Request a call back</>
          )}
        </button>

        <p className="text-center text-[12.5px] text-muted">We only use your details to contact you about your enquiry.</p>
      </div>
    </form>
  );
}
