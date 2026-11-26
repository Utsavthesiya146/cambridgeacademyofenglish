import type { Metadata } from "next";
import PageHero from '@/components/PageHero';
import { CATEGORY_THEME } from '@/data/site';
import Icon from '@/components/Icon';

export const metadata: Metadata = {
  title: "Vision & Mission | Cambridge Academy of English",
  description: "Learn about the Vision and Mission of Cambridge Academy of English in Bangalore.",
};

export default function Page() {
  return (
    <div className="overflow-hidden min-h-screen">
      <PageHero
        eyebrow="About the academy"
        title="Vision"
        highlight="& Mission"
        intro="Empowering individuals through globally recognized linguistic excellence."
        crumbs={[{ label: "About", href: "/about" }, { label: "Vision & Mission" }]}
        theme={CATEGORY_THEME["spoken-english"]}
      />
      
      <section className="py-24 container-custom">
        <div className="bg-white p-10 rounded-2xl shadow-lg border border-slate-100 max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
              <Icon name="globe" className="h-8 w-8 text-crimson-600" /> Our Vision
            </h2>
            <p className="text-slate-600 leading-relaxed">
              To be India's premier language training institute, recognized globally for transforming lives through communicative excellence, fostering cultural understanding, and enabling students to achieve their academic and professional goals on a global stage.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
              <Icon name="award" className="h-8 w-8 text-crimson-600" /> Our Mission
            </h2>
            <p className="text-slate-600 leading-relaxed">
              We are committed to delivering highest quality language education using proven, innovative methodologies. We strive to provide a supportive, immersive learning environment with certified trainers, ensuring personalized attention that unlocks every student's true potential.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
