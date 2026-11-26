import { trackCounsellingBooking } from '@/lib/analytics';

/** Opens the global counselling/enquiry modal, optionally pre-selecting a course. */
export const openCounselling = (course = 'General Enquiry / Free Counselling', source = 'Website') => {
  if (typeof window === 'undefined') return;
  trackCounsellingBooking(source);
  window.dispatchEvent(new CustomEvent('open-counselling-modal', { detail: { course } }));
};
