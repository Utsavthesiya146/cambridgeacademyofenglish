import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Icon, { type IconName } from '@/components/Icon';
import { Rings, Laurel, Waves } from '@/components/Decor';
import { CounsellingButton } from '@/components/home/HomeClient';
import { CATEGORY_THEME, themeGradient } from '@/data/site';

export const metadata: Metadata = {
  title: 'Our Trainers & Teaching Standards | Cambridge Academy of English Bangalore',
  description:
    'TESOL / CELTA certified faculty qualified to teach IELTS, PTE, TOEFL and Cambridge English exams. TKT-certified trainers for A1–B2 and UK/USA-based faculty for C1–C2 in summer.',
  alternates: { canonical: 'https://cambridgeacademyofenglish.vercel.app/our-trainers' },
};

const TEAMS: { title: string; level: string; text: string; image: string; theme: string; icon: IconName; areas: string[] }[] = [
  {
    title: 'Communicative English',
    level: 'Spoken English · General & Professional English',
    text: 'TESOL / CELTA certified trainers who teach all four skills — reading, writing, listening and speaking — through role-plays, discussions and presentations.',
    image: '/images/courses/course-advanced-spoken.jpg',
    theme: 'spoken-english',
    icon: 'mic',
    areas: ['Fluency & confidence', 'Grammar in context', 'Pronunciation', 'Presentations & interviews'],
  },
  {
    title: 'Exam preparation',
    level: 'IELTS · PTE · TOEFL · OET · Cambridge',
    text: 'Trainers qualified in teaching IELTS, PTE, TOEFL and Cambridge English exams, using time-tested techniques, mock tests and detailed feedback.',
    image: '/images/courses/course-ielts.jpg',
    theme: 'exam-preparation',
    icon: 'award',
    areas: ['Band-score strategies', 'Writing feedback', 'Speaking mock interviews', 'Timed practice tests'],
  },
  {
    title: 'Teacher training',
    level: 'TEFL / TESOL · Cambridge TKT',
    text: 'Experienced teacher trainers who prepare new and practising teachers in methodology, lesson planning and classroom management.',
    image: '/images/courses/course-tefl.jpg',
    theme: 'teacher-training',
    icon: 'teacher',
    areas: ['Lesson planning', 'Teaching young learners', 'Classroom management', 'TKT modules'],
  },
  {
    title: 'Foreign languages',
    level: 'German · French · Spanish · Chinese · Japanese · Arabic',
    text: 'Language trainers for students of all ages, from beginner (A1) to advanced levels, online or in the classroom.',
    image: '/images/courses/course-german.jpg',
    theme: 'foreign-languages',
    icon: 'languages',
    areas: ['Beginner to advanced', 'Conversation practice', 'Exam-level preparation', 'Kids & adults'],
  },
];

const STANDARDS: { icon: IconName; t: string; d: string }[] = [
  { icon: 'graduation', t: 'TESOL / CELTA certified', d: 'Professional faculty qualified in teaching IELTS, PTE, TOEFL and Cambridge English exams.' },
  { icon: 'shield', t: 'TKT-certified for A1 – B2', d: 'Beginner to upper-intermediate classes are taught by TKT-certified Indian faculty with a British accent.' },
  { icon: 'globe', t: 'UK / USA faculty for C1 – C2', d: 'Advanced classes are also taught by UK- and USA-based faculty during the summer.' },
  { icon: 'clipboard', t: 'Personal study plans', d: 'Your trainer builds a plan around your goals and gives regular feedback from day one.' },
];

export default function TrainersPage() {
  const theme = CATEGORY_THEME['teacher-training'];
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Our trainers"
        title="Certified trainers."
        highlight="Personal attention."
        intro="Every class at Cambridge Academy of English is taught by qualified faculty who follow one standard: a clear CEFR path, real speaking practice and constant feedback."
        crumbs={[{ label: 'About', href: '/about' }, { label: 'Our trainers' }]}
        theme={theme}
        image="/images/course-teacher.jpg"
      />

      {/* Standards */}
      <section className="relative z-10 -mt-10">
        <div className="container-custom grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STANDARDS.map((s, i) => {
            const t = Object.values(CATEGORY_THEME)[i + 3];
            return (
              <div key={s.t} className="card card-hover p-6" data-reveal data-reveal-delay={i * 80}>
                <span className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ background: themeGradient(t) }}>
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-[16.5px] font-bold text-ink">{s.t}</h2>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{s.d}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Teams */}
      <section className="section">
        <div className="container-custom">
          <div className="mb-12 max-w-2xl" data-reveal>
            <p className="eyebrow">Faculty by programme</p>
            <h2 className="h-section mt-4 text-ink">Specialists for every kind of learner.</h2>
          </div>
          <div className="space-y-8">
            {TEAMS.map((tm, i) => {
              const t = CATEGORY_THEME[tm.theme];
              const flip = i % 2 === 1;
              return (
                <article key={tm.title} className="card grid overflow-hidden md:grid-cols-2" data-reveal>
                  <div className={`relative min-h-64 overflow-hidden ${flip ? 'md:order-2' : ''}`}>
                    <img src={tm.image} alt={`${tm.title} trainers`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 opacity-40 mix-blend-multiply" style={{ background: themeGradient(t) }} />
                    <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-2xl bg-white/90 shadow-lg backdrop-blur" style={{ color: t.from }}>
                      <Icon name={tm.icon} className="h-6 w-6" />
                    </span>
                  </div>
                  <div className="relative p-7 sm:p-10">
                    <Rings className="-right-20 -top-20 h-56 w-56 text-brand-100" />
                    <p className="text-[12px] font-bold uppercase tracking-[0.14em]" style={{ color: t.from }}>
                      {tm.level}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-ink">{tm.title}</h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{tm.text}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {tm.areas.map((a) => (
                        <span key={a} className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold" style={{ background: t.soft, color: t.ink }}>
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-tight">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-[32px] p-8 text-white sm:p-12" style={{ background: themeGradient(theme) }}>
            <Waves className="inset-0 h-full w-full text-white/10" />
            <Laurel className="absolute -bottom-8 right-6 h-60 w-auto text-white/10" flip />
            <div className="relative grid gap-6 md:grid-cols-3 md:items-center">
              <div className="md:col-span-2">
                <h2 className="text-3xl font-bold leading-tight">Meet a trainer before you join.</h2>
                <p className="mt-3 max-w-xl text-white/85">Book a free counselling session — we&rsquo;ll assess your level and introduce you to the right batch.</p>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <CounsellingButton className="btn-gold" source="Trainers CTA">
                  Book free counselling
                </CounsellingButton>
                <Link href="/courses" className="btn-ghost-light">
                  Browse courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
