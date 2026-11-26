import type { Metadata } from 'next';
import EnquiryForm from '@/components/EnquiryForm';
import CallbackForm from '@/components/CallbackForm';
import PageHero from '@/components/PageHero';
import { CATEGORY_THEME } from '@/data/site';

export const metadata: Metadata = {
  title: 'Book Your Course | Cambridge Academy of English Bangalore',
  description:
    'Reserve your batch seat for Spoken English, IELTS, PTE, OET, Foreign Languages, or Teacher Training at Cambridge Academy of English.',
  alternates: {
    canonical: 'https://cambridgeacademyofenglish.vercel.app/book',
  },
};

export default function BookCoursePage() {
  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <PageHero
        eyebrow="Book a course"
        title="Book Your Course & Reserve"
        highlight="Your Batch"
        intro="Reserve your seat in upcoming weekday or weekend batches. Free level assessment and counselling included."
        crumbs={[{ label: "Book Your Course & Reserve Your Batch" }]}
        theme={CATEGORY_THEME["exam-preparation"]}
      />

      {/* Booking Form Grid */}
      <section className="container-custom -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <EnquiryForm
              initialCourse="Spoken English Offline (Classroom)"
              source="Course Booking Page"
              compact={false}
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <CallbackForm initialCourse="Batch Reservation Enquiry" />

            <div className="bg-[#141c49] text-white p-8 rounded-3xl shadow-xl space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#c9a45c]">
                Admissions Guarantee
              </span>
              <h3 className="text-xl font-bold text-white">
                Why Reserve Your Seat in Advance?
              </h3>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#c9a45c] font-bold">✓</span>
                  <span><strong>Small Batch Assurance:</strong> Batches are strictly capped at 10-15 students to ensure individual speaking time.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#c9a45c] font-bold">✓</span>
                  <span><strong>Free Diagnostic Placement:</strong> Take our 20-minute language assessment before classes begin.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#c9a45c] font-bold">✓</span>
                  <span><strong>Flexible Rescheduling:</strong> If your work schedule changes, switch between weekday and weekend batches without fees.</span>
                </li>
              </ul>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <a
                  href="https://wa.me/918970506004?text=Hello%20Cambridge%20Academy%2C%20I%20would%20like%20to%20reserve%20a%20seat%20for%20an%20upcoming%20batch."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c9a45c] font-bold hover:underline"
                >
                  Reserve on WhatsApp →
                </a>
                <span className="text-slate-400">21 Yrs Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
