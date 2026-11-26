import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from '@/components/PageHero';
import { CATEGORY_THEME } from '@/data/site';

export const metadata: Metadata = {
  title: "Saudi Arabia | Cambridge Academy of English",
  description: "Information for students from Saudi Arabia at Cambridge Academy of English.",
};

export default function Page() {
  return (
    <div className="overflow-hidden min-h-screen">
      <PageHero
        eyebrow="International students"
        title="Welcome Students from"
        highlight="Saudi Arabia"
        intro="Cambridge Academy of English is proud to welcome students from all over the world."
        crumbs={[{ label: "International students", href: "/extra" }, { label: "Welcome Students from Saudi Arabia" }]}
        theme={CATEGORY_THEME["foreign-nationals"]}
      />
      
      <section className="py-24 container-custom">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="lg:w-2/3">
            <div className="bg-white p-10 rounded-2xl shadow-lg border border-slate-100">
              <h2 className="text-2xl font-bold text-primary mb-6">Studying in Bangalore</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                We are delighted to offer specialized English language and foreign language training to students from Saudi Arabia. 
                Our programs are designed to help you integrate seamlessly while providing top-notch education tailored to your needs.
              </p>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mt-8">
                <h3 className="text-xl font-bold text-primary mb-4">Dedicated Support</h3>
                <ul className="space-y-3 text-slate-700">
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-xl">✓</span>
                    <span>Visa assistance and documentation</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-xl">✓</span>
                    <span>Accommodation finding support</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-xl">✓</span>
                    <span>Cultural integration activities</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-xl">✓</span>
                    <span>Dedicated student counselor</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/3">
            <div className="bg-primary p-8 rounded-2xl shadow-xl text-white sticky top-24">
              <h3 className="text-2xl font-bold mb-6">Ready to apply?</h3>
              <p className="mb-8 text-slate-300">
                Start your educational journey with us today. Fill out our specific admission form for international students.
              </p>
              <Link href="/admission/foreign-students" className="block w-full py-4 px-6 bg-accent text-white text-center rounded-xl font-bold hover:bg-white hover:text-primary transition-all duration-300">
                Go to Admission Form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

