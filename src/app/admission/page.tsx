import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Icon, { type IconName } from '@/components/Icon';
import { Waves, Laurel } from '@/components/Decor';
import { CounsellingButton } from '@/components/home/HomeClient';
import { CATEGORY_THEME, themeGradient } from '@/data/site';

export const metadata: Metadata = {
  title: 'Admissions | Cambridge Academy of English, Bangalore',
  description:
    'How to join Cambridge Academy of English: free level test, counselling, and enrolment. Admission forms for Indian and foreign students, visa letter and accommodation assistance.',
  alternates: { canonical: 'https://cambridgeacademyofenglish.vercel.app/admission' },
};

const STEPS: { icon: IconName; title: string; text: string; href: string; cta: string }[] = [
  { icon: 'clipboard', title: 'Assessment test', text: 'Take our free 20-minute online test to evaluate your current English level.', href: '/test', cta: 'Start the test' },
  { icon: 'users', title: 'Counselling', text: 'Speak with an academic counsellor to choose the right batch and curriculum for your goals.', href: '/contact', cta: 'Book counselling' },
  { icon: 'graduation', title: 'Enrol & start', text: 'Complete your registration, receive your course materials and begin your classes.', href: '/book', cta: 'Book a course' },
];

const FORMS = [
  { title: 'Indian students', text: 'Apply online for any English, exam-preparation, teacher-training or foreign-language course.', href: '/admission/indian-students', theme: 'spoken-english', icon: 'book' as IconName },
  { title: 'Foreign students', text: 'Includes passport and visa details. We issue an admission letter for your student visa.', href: '/admission/foreign-students', theme: 'foreign-nationals', icon: 'globe' as IconName },
];

const MORE = [
  { t: 'Terms & process', d: 'Application, level assessment, fee payment and confirmation.', href: '/admission/terms-process' },
  { t: 'Academic extracts', d: 'Our CEFR curriculum, teaching method and assessment.', href: '/admission/academic-extracts' },
  { t: 'Refund policy', d: 'Cancellations, transfers and refunds explained.', href: '/refund-policy' },
];

export default function AdmissionPage() {
  const theme = CATEGORY_THEME['foreign-nationals'];
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Admission"
        title="Join Cambridge Academy"
        highlight="in three steps."
        intro="Take the first step towards global opportunities — classroom batches in Kammanahalli, or live online from anywhere."
        crumbs={[{ label: 'Admission' }]}
        theme={theme}
        image="/images/courses/course-foreign-nationals.jpg"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/admission/indian-students" className="btn-gold">
            Apply now <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
          <CounsellingButton className="btn-ghost-light" source="Admission Hero">
            Talk to a counsellor
          </CounsellingButton>
        </div>
      </PageHero>

      {/* Steps */}
      <section className="section">
        <div className="container-custom">
          <div className="mb-12 max-w-2xl" data-reveal>
            <p className="eyebrow">How to apply</p>
            <h2 className="h-section mt-4 text-ink">From your first test to your first class.</h2>
          </div>
          <ol className="relative grid gap-6 md:grid-cols-3">
            <div aria-hidden="true" className="absolute left-[16%] right-[16%] top-9 hidden h-0.5 md:block" style={{ background: `linear-gradient(90deg, ${theme.from}, ${theme.to}, #c9a45c)` }} />
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative text-center" data-reveal data-reveal-delay={i * 120}>
                <span className="relative mx-auto grid h-[72px] w-[72px] place-items-center rounded-full text-white shadow-xl ring-8 ring-[#fbfaf7]" style={{ background: themeGradient(theme) }}>
                  <Icon name={s.icon} className="h-7 w-7" />
                  <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-gold-500 text-[13px] font-extrabold text-brand-950">{i + 1}</span>
                </span>
                <div className="card mt-6 p-6">
                  <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.text}</p>
                  <Link href={s.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: theme.from }}>
                    {s.cta} <Icon name="arrow-right" className="h-4 w-4" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Forms */}
      <section className="section-tight">
        <div className="container-custom grid gap-6 md:grid-cols-2">
          {FORMS.map((f, i) => {
            const t = CATEGORY_THEME[f.theme];
            return (
              <Link key={f.href} href={f.href} className="group relative overflow-hidden rounded-[28px] p-8 text-white shadow-(--shadow-lift) sm:p-10" style={{ background: themeGradient(t) }} data-reveal data-reveal-delay={i * 120}>
                <Waves className="inset-0 h-full w-full text-white/10" />
                <Laurel className="absolute -bottom-6 -right-2 h-48 w-auto text-white/10" flip />
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white/15 backdrop-blur">
                  <Icon name={f.icon} className="h-6 w-6" />
                </span>
                <p className="relative mt-6 text-[12px] font-bold uppercase tracking-[0.16em] text-white/75">Admission form</p>
                <h3 className="relative mt-1 text-2xl font-bold sm:text-3xl">{f.title}</h3>
                <p className="relative mt-3 max-w-md text-[15px] leading-relaxed text-white/85">{f.text}</p>
                <span className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold transition-all duration-300 group-hover:gap-3" style={{ color: t.ink }}>
                  Open form <Icon name="arrow-right" className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* More */}
      <section className="section-tight">
        <div className="container-custom grid gap-4 md:grid-cols-3">
          {MORE.map((m, i) => (
            <Link key={m.href} href={m.href} className="card card-hover group flex items-start justify-between gap-4 p-6" data-reveal data-reveal-delay={i * 80}>
              <span>
                <span className="block text-[16.5px] font-bold text-ink group-hover:text-brand-700">{m.t}</span>
                <span className="mt-1.5 block text-[14px] leading-relaxed text-muted">{m.d}</span>
              </span>
              <Icon name="arrow-up-right" className="mt-1 h-5 w-5 shrink-0 text-brand-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
