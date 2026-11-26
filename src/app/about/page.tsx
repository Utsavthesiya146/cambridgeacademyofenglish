import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Icon, { type IconName } from '@/components/Icon';
import { DotGrid, Laurel, Waves, Rings } from '@/components/Decor';
import { CounsellingButton } from '@/components/home/HomeClient';
import { CATEGORY_THEME, themeGradient, SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'About Us | 21 Years of Excellence | Cambridge Academy of English',
  description:
    'Cambridge Academy of English, Kammanahalli, Bangalore — 21 years of English language training, exam preparation and foreign-language courses, with TESOL/CELTA certified faculty and students from 18+ countries.',
  alternates: { canonical: 'https://cambridgeacademyofenglish.vercel.app/about' },
};

const HIGHLIGHTS: { icon: IconName; title: string; text: string; theme: string }[] = [
  { icon: 'award', title: 'Authorised partner', text: 'Official registration partner for British Council, IDP and Cambridge ELT exam preparations.', theme: 'spoken-english' },
  { icon: 'sparkle', title: 'Proven methods', text: 'Time-tested tips and techniques that help candidates achieve top scores on IELTS and PTE.', theme: 'exam-preparation' },
  { icon: 'users', title: 'Small batches', text: 'Focused instruction in smaller groups, with personal attention and feedback for every student.', theme: 'english-adults' },
  { icon: 'globe', title: 'Global community', text: 'A diverse, multicultural classroom with students from 18+ different countries.', theme: 'foreign-nationals' },
];

const VALUES = [
  { t: 'Excellence', d: 'The highest standards in language education, so students achieve exceptional results.' },
  { t: 'Integrity', d: 'Honesty, transparency and ethical conduct with students, staff and partners.' },
  { t: 'Innovation', d: 'Teaching methods and curriculum that keep evolving with global education.' },
  { t: 'Diversity', d: 'An inclusive, welcoming environment for students from all around the world.' },
  { t: 'Commitment', d: 'Deep investment in the academic and professional success of every student.' },
];

const METHOD = [
  { icon: 'book' as IconName, t: 'Curriculum design', d: 'Our syllabus follows the CEFR standard — from absolute beginner (A1) to mastery (C2) — with equal focus on reading, writing, listening and speaking.' },
  { icon: 'mic' as IconName, t: 'Interactive methodology', d: 'We move beyond rote learning. Role-plays, group discussions and presentations build real-world confidence in using English fluently.' },
  { icon: 'clipboard' as IconName, t: 'Assessment & feedback', d: 'Weekly assessments, mock interviews and unit tests, with detailed feedback so every student knows exactly what to improve.' },
];

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      <PageHero
        eyebrow="About the academy"
        title="Bringing language"
        highlight="to life — for 21 years."
        intro="Bangalore’s institute for English language training, international exam preparation and foreign languages — in Kammanahalli, and online."
        crumbs={[{ label: 'About' }]}
        theme={CATEGORY_THEME['spoken-english']}
        image="/images/hero-classroom.jpg"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/courses" className="btn-gold">
            Explore courses <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
          <CounsellingButton className="btn-ghost-light" source="About Hero">
            Book free counselling
          </CounsellingButton>
        </div>
      </PageHero>

      {/* Mission */}
      <section className="section relative">
        <DotGrid className="-left-10 top-16 h-72 w-72 text-brand-100" id="ab-dots" />
        <div className="container-custom relative grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal="left">
            <p className="eyebrow">Our approach</p>
            <h2 className="h-section mt-4 text-ink">Personal attention, proven methods, real confidence.</h2>
            <p className="lede mt-5">
              We combine a supportive learning environment, personalised attention and proven communicative methods
              to help students reach their goals. Whether you are aiming for band 8.5 in IELTS or learning a new
              foreign language, our certified faculty makes sure you get there.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {HIGHLIGHTS.map((h, i) => (
                <div key={h.title} className="card card-hover p-5" data-reveal data-reveal-delay={i * 80}>
                  <span className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ background: themeGradient(CATEGORY_THEME[h.theme]) }}>
                    <Icon name={h.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-[16.5px] font-bold text-ink">{h.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{h.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative lg:col-span-6" data-reveal="right">
            <Rings className="-right-16 -top-16 h-80 w-80 text-brand-200" />
            <div className="relative overflow-hidden rounded-[30px] shadow-(--shadow-lift)">
              <img src="/images/about-director.jpg" alt="Trainer with students at Cambridge Academy of English" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-4 max-w-[260px] rounded-2xl bg-white p-5 shadow-(--shadow-lift) sm:-left-8">
              <p className="text-gradient-ink text-4xl font-extrabold">21</p>
              <p className="mt-1 text-[14px] font-semibold leading-snug text-ink">years of English language training in Bangalore</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="relative overflow-hidden bg-brand-950 py-16 text-white md:py-24">
        <Waves className="inset-0 h-full w-full text-white/[0.06]" />
        <Laurel className="absolute -left-6 bottom-0 h-72 w-auto text-gold-400/10" />
        <Laurel className="absolute -right-6 bottom-0 h-72 w-auto text-gold-400/10" flip />
        <div className="container-custom relative grid gap-6 md:grid-cols-2">
          {[
            { k: 'Our vision', t: 'To be India’s premier language training institute, recognised globally for transforming lives through communicative excellence, fostering cultural understanding, and enabling students to achieve their academic and professional goals on a global stage.' },
            { k: 'Our mission', t: 'To deliver the highest quality language education using proven, innovative methods — in a supportive, immersive environment with certified trainers and the personal attention that unlocks every student’s potential.' },
          ].map((v, i) => (
            <div key={v.k} className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur sm:p-10" data-reveal data-reveal-delay={i * 120}>
              <p className="eyebrow eyebrow-light">{v.k}</p>
              <p className="mt-5 text-xl font-medium leading-relaxed text-white/90 sm:text-[1.35rem]">{v.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-custom">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end" data-reveal>
            <div>
              <p className="eyebrow">Values of Cambridge</p>
              <h2 className="h-section mt-4 text-ink">The principles we teach by.</h2>
            </div>
            <Link href="/about/values-of-cambridge" className="link-underline text-sm font-semibold text-brand-700">
              Read more about our values →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((v, i) => {
              const theme = Object.values(CATEGORY_THEME)[i];
              return (
                <div key={v.t} className="group relative overflow-hidden rounded-2xl border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-(--shadow-lift)" data-reveal data-reveal-delay={i * 70}>
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-x-100" style={{ background: themeGradient(theme, 90) }} />
                  <p className="text-[13px] font-extrabold" style={{ color: theme.from }}>0{i + 1}</p>
                  <h3 className="mt-3 text-lg font-bold text-ink">{v.t}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{v.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Method */}
      <section className="section-tight">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-[32px] p-8 sm:p-12" style={{ background: 'linear-gradient(135deg,#f2f4fb,#fdf2f2 60%,#faf5ea)' }}>
            <div className="mb-10 max-w-2xl" data-reveal>
              <p className="eyebrow">Academic standards</p>
              <h2 className="h-section mt-4 text-ink">How every course is taught.</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {METHOD.map((m, i) => (
                <div key={m.t} className="rounded-2xl bg-white/85 p-6 shadow-(--shadow-soft) backdrop-blur" data-reveal data-reveal-delay={i * 100}>
                  <Icon name={m.icon} className="h-7 w-7 text-crimson-600" />
                  <h3 className="mt-4 text-lg font-bold text-ink">{m.t}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{m.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="section">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[30px] shadow-(--shadow-lift)" data-reveal="left">
            <img src="/images/course-teacher.jpg" alt="Faculty at Cambridge Academy of English" className="aspect-[16/11] w-full object-cover" />
          </div>
          <div data-reveal="right">
            <p className="eyebrow">Faculty</p>
            <h2 className="h-section mt-4 text-ink">Certified trainers who know the exams inside out.</h2>
            <ul className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-ink/85">
              {[
                'Professional TESOL / CELTA certified faculty, qualified in teaching IELTS, PTE, TOEFL and Cambridge English exams.',
                'A1–B2 classes are taught by TKT-certified Indian faculty with a British accent.',
                'C1–C2 classes are also taught by UK/USA-based faculty during the summer.',
                'A personal study plan for every learner, with progress monitored from day one.',
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/our-trainers" className="btn-primary">
                Our trainers <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
              <a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Visit the campus
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
