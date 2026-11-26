import { trackCounsellingBooking } from '@/lib/analytics';

/** Opens the global counselling/enquiry modal, optionally pre-selecting a course. */
export const openCounselling = (course = 'General Enquiry / Free Counselling', source = 'Website') => {
  if (typeof window === 'undefined') return;
  trackCounsellingBooking(source);
  window.dispatchEvent(new CustomEvent('open-counselling-modal', { detail: { course } }));
};

/** Builds a pre-filled WhatsApp enquiry URL so students never lose typed form details. */
export function buildWhatsAppEnquiryUrl(fields: {
  name?: string;
  phone?: string;
  email?: string;
  course?: string;
  modeOrTime?: string;
  message?: string;
}): string {
  const digits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918970506004').replace(/[^0-9]/g, '');
  const lines = [
    'Hello Cambridge Academy of English, I would like to book a counselling session:',
    fields.name ? `Name: ${fields.name}` : '',
    fields.phone ? `Phone: ${fields.phone}` : '',
    fields.email ? `Email: ${fields.email}` : '',
    fields.course ? `Course: ${fields.course}` : '',
    fields.modeOrTime ? `Preference: ${fields.modeOrTime}` : '',
    fields.message ? `Notes: ${fields.message}` : '',
  ].filter(Boolean);
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
}
