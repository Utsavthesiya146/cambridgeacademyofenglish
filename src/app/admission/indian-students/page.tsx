import type { Metadata } from "next";
import PageHero from '@/components/PageHero';
import AdmissionApplicationForm from '@/components/AdmissionApplicationForm';
import { CATEGORY_THEME } from '@/data/site';

export const metadata: Metadata = {
  title: "Admission Form For Indian Students | Cambridge Academy of English",
  description: "Apply for courses at Cambridge Academy of English as an Indian student.",
};

export default function Page() {
  return (
    <div className="overflow-hidden min-h-screen pb-24">
      <PageHero
        eyebrow="Admission"
        title="Admission Form For"
        highlight="Indian Students"
        intro="Fill out the application form below to begin your journey with us."
        crumbs={[{ label: "Admission", href: "/admission" }, { label: "Admission Form For Indian Students" }]}
        theme={CATEGORY_THEME["foreign-nationals"]}
      />

      <div className="container-custom max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 md:p-12">
          <AdmissionApplicationForm variant="indian" />
        </div>
      </div>
    </div>
  );
}
