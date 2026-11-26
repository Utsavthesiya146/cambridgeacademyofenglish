import type { Metadata } from "next";
import PageHero from '@/components/PageHero';
import { CATEGORY_THEME } from '@/data/site';

export const metadata: Metadata = {
  title: "Academic Extracts | Cambridge Academy of English",
  description: "Learn about the academic structure, extracts, and curriculum at Cambridge Academy of English.",
};

export default function Page() {
  return (
    <div className="overflow-hidden min-h-screen">
      <PageHero
        eyebrow="Admission"
        title="Academic Extracts"
        intro="Insights into our curriculum, teaching methods, and student assessment."
        crumbs={[{ label: "Admission", href: "/admission" }, { label: "Academic Extracts" }]}
        theme={CATEGORY_THEME["foreign-nationals"]}
      />
      
      <section className="py-24 container-custom">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-slate-100 max-w-4xl mx-auto">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">Curriculum Design</h2>
              <p className="text-slate-600 leading-relaxed">
                Our academic syllabus is rigorously structured to follow international CEFR (Common European Framework of Reference) standards. From absolute beginner (A1) to advanced mastery (C2), our modules focus equally on reading, writing, listening, and speaking.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">Interactive Methodology</h2>
              <p className="text-slate-600 leading-relaxed">
                We move beyond traditional rote learning. Our classrooms employ task-based communicative approaches. Students participate in role-plays, group discussions, and presentations to build real-world confidence in using English fluently.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">Assessment & Feedback</h2>
              <p className="text-slate-600 leading-relaxed">
                Academic progress is continuously monitored through weekly assessments, mock interviews, and unit tests. Trainers provide detailed, constructive feedback, ensuring that every student identifies their weak points and receives the necessary support to overcome them.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
