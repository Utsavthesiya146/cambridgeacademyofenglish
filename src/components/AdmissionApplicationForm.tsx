'use client';

import { useState } from 'react';
import { trackFormSubmission, trackCourseEnquiry, trackWhatsAppClick } from '@/lib/analytics';
import { buildWhatsAppEnquiryUrl } from '@/lib/counselling';

interface AdmissionApplicationFormProps {
  variant: 'indian' | 'foreign';
}

const ADMISSION_COURSES = [
  'English courses',
  'Diploma in ELT',
  'Advanced Diploma',
  'TKT',
  'TEFL',
  'Foreign language',
  'Exam Preparation',
  'OET',
];

/** Full admission application form wired into /api/enquiry and /admin/leads. */
export default function AdmissionApplicationForm({ variant }: AdmissionApplicationFormProps) {
  const isForeign = variant === 'foreign';
  const [form, setForm] = useState({
    course: '',
    name: '',
    surname: '',
    address: '',
    phone: '',
    email: '',
    dob: '',
    age: '',
    sex: '',
    nationality: '',
    passportNumber: '',
    placeOfIssue: '',
    passportIssueDate: '',
    passportExpiryDate: '',
    visaIssueDate: '',
    visaExpiryDate: '',
    education: '',
    honeypot: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const fieldCls =
    'w-full p-3 border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all';
  const labelCls = 'text-sm font-semibold text-slate-700';

  const fullName = [form.name.trim(), form.surname.trim()].filter(Boolean).join(' ');

  const compiledDetails = () =>
    [
      form.surname ? `Surname: ${form.surname.trim()}` : '',
      form.address ? `Address: ${form.address.trim()}` : '',
      form.dob ? `DOB: ${form.dob}` : '',
      form.age ? `Age: ${form.age}` : '',
      form.sex ? `Sex: ${form.sex}` : '',
      isForeign && form.nationality ? `Nationality: ${form.nationality.trim()}` : '',
      isForeign && form.passportNumber ? `Passport No: ${form.passportNumber.trim()}` : '',
      isForeign && form.placeOfIssue ? `Place of Issue: ${form.placeOfIssue.trim()}` : '',
      isForeign && form.passportIssueDate ? `Passport Issue: ${form.passportIssueDate}` : '',
      isForeign && form.passportExpiryDate ? `Passport Expiry: ${form.passportExpiryDate}` : '',
      isForeign && form.visaIssueDate ? `Visa Issue: ${form.visaIssueDate}` : '',
      isForeign && form.visaExpiryDate ? `Visa Expiry: ${form.visaExpiryDate}` : '',
      form.education ? `Education: ${form.education.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    const courseValue = form.course || 'General Admission';
    const messageValue = compiledDetails();

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          phone: form.phone,
          email: form.email,
          course: courseValue,
          learningMode: 'Offline',
          message: messageValue,
          type: 'enquiry',
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
          leadSource: isForeign ? 'Foreign Student Admission Form' : 'Indian Student Admission Form',
          honeypot: form.honeypot,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        trackFormSubmission(courseValue, isForeign ? 'Foreign Admission Form' : 'Indian Admission Form');
        trackCourseEnquiry(courseValue, typeof window !== 'undefined' ? window.location.href : '');
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to submit application. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error submitting application. Please send directly on WhatsApp.');
    }
  };

  if (status === 'success') {
    return (
      <div className="py-10 text-center space-y-4">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-slate-900">Application Received, {form.name.trim()}!</h3>
        <p className="mx-auto max-w-md text-sm text-slate-600">
          Your admission application for <strong>{form.course || 'Cambridge Academy of English'}</strong> has been recorded. Our admissions team will reach out to you shortly.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <a
            href={buildWhatsAppEnquiryUrl({
              name: fullName,
              phone: form.phone,
              email: form.email,
              course: form.course || 'Admission Application',
              message: compiledDetails(),
            })}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('Admission Success Screen')}
            className="btn-whatsapp"
          >
            Connect on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="btn-outline"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          value={form.honeypot}
          onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className={labelCls}>Course Selected *</label>
          <select
            required
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
            className={fieldCls}
          >
            <option value="">Select a Course</option>
            {ADMISSION_COURSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className={labelCls}>Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={fieldCls}
            placeholder="Your full name"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className={labelCls}>Surname</label>
          <input
            type="text"
            value={form.surname}
            onChange={(e) => setForm({ ...form, surname: e.target.value })}
            className={fieldCls}
            placeholder="Your surname"
          />
        </div>
        <div className="space-y-2">
          <label className={labelCls}>Permanent Address *</label>
          <input
            type="text"
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className={fieldCls}
            placeholder="Your address"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className={labelCls}>Phone *</label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={fieldCls}
            placeholder="Phone number (with country code)"
          />
        </div>
        <div className="space-y-2">
          <label className={labelCls}>Email Address *</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={fieldCls}
            placeholder="Your email"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className={labelCls}>Date of Birth</label>
          <input
            type="date"
            value={form.dob}
            onChange={(e) => setForm({ ...form, dob: e.target.value })}
            className={fieldCls}
          />
        </div>
        <div className="space-y-2">
          <label className={labelCls}>Age</label>
          <input
            type="number"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            className={fieldCls}
            placeholder="Your age"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className={labelCls}>Sex</label>
          <select
            value={form.sex}
            onChange={(e) => setForm({ ...form, sex: e.target.value })}
            className={fieldCls}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        {isForeign ? (
          <div className="space-y-2">
            <label className={labelCls}>Nationality</label>
            <input
              type="text"
              value={form.nationality}
              onChange={(e) => setForm({ ...form, nationality: e.target.value })}
              className={fieldCls}
              placeholder="Your nationality"
            />
          </div>
        ) : (
          <div className="space-y-2">
            <label className={labelCls}>Educational Background</label>
            <textarea
              rows={3}
              value={form.education}
              onChange={(e) => setForm({ ...form, education: e.target.value })}
              className={fieldCls}
              placeholder="Please provide your educational background"
            />
          </div>
        )}
      </div>

      {isForeign && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className={labelCls}>Passport Number</label>
              <input
                type="text"
                value={form.passportNumber}
                onChange={(e) => setForm({ ...form, passportNumber: e.target.value })}
                className={fieldCls}
                placeholder="Passport number"
              />
            </div>
            <div className="space-y-2">
              <label className={labelCls}>Place of Issue</label>
              <input
                type="text"
                value={form.placeOfIssue}
                onChange={(e) => setForm({ ...form, placeOfIssue: e.target.value })}
                className={fieldCls}
                placeholder="Place of issue"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className={labelCls}>Date of Issue</label>
              <input
                type="date"
                value={form.passportIssueDate}
                onChange={(e) => setForm({ ...form, passportIssueDate: e.target.value })}
                className={fieldCls}
              />
            </div>
            <div className="space-y-2">
              <label className={labelCls}>Date of Expiry</label>
              <input
                type="date"
                value={form.passportExpiryDate}
                onChange={(e) => setForm({ ...form, passportExpiryDate: e.target.value })}
                className={fieldCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className={labelCls}>Visa Issue Date</label>
              <input
                type="date"
                value={form.visaIssueDate}
                onChange={(e) => setForm({ ...form, visaIssueDate: e.target.value })}
                className={fieldCls}
              />
            </div>
            <div className="space-y-2">
              <label className={labelCls}>Visa Expiry Date</label>
              <input
                type="date"
                value={form.visaExpiryDate}
                onChange={(e) => setForm({ ...form, visaExpiryDate: e.target.value })}
                className={fieldCls}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className={labelCls}>Educational Background</label>
            <textarea
              rows={3}
              value={form.education}
              onChange={(e) => setForm({ ...form, education: e.target.value })}
              className={fieldCls}
              placeholder="Please provide your educational background"
            />
          </div>
        </>
      )}

      {status === 'error' && (
        <div role="alert" className="space-y-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          <p>{errorMessage}</p>
          <div className="flex flex-wrap gap-2">
            <a
              href={buildWhatsAppEnquiryUrl({
                name: fullName,
                phone: form.phone,
                email: form.email,
                course: form.course || 'Admission Application',
                message: compiledDetails(),
              })}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('Admission Form Fallback')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1faa53] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#178d43]"
            >
              Send Application on WhatsApp &rarr;
            </a>
            <a
              href="tel:+918970506004"
              className="inline-flex items-center rounded-lg border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Call +91 89705 06004
            </a>
          </div>
        </div>
      )}

      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="py-4 px-10 bg-primary text-white rounded-xl font-bold text-lg hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50"
        >
          {status === 'loading' ? 'Submitting...' : 'Submit Application'}
        </button>
      </div>
    </form>
  );
}

