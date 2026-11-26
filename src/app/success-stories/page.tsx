import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Icon from '@/components/Icon';
import { CounsellingButton } from '@/components/home/HomeClient';
import { ORIGINAL_TESTIMONIALS } from '@/data/testimonialsData';
import { CATEGORY_THEME, themeGradient } from '@/data/site';

export const metadata: Metadata = {
  title: 'Student Success Stories | Cambridge Academy of English',
  description:
    'How international and Indian students improved their English at Cambridge Academy of English, Bangalore — in their own words.',
  alternates: { canonical: 'https://cambridgeacademyofenglish.vercel.app/success-stories' },
};

const COURSE_THEME: Record<string, string> = {
  'Communicative English': 'spoken-english',
  'Diploma in English Language': 'foreign-nationals',
};

export default function SuccessStoriesPage() {
  const stories = ORIGINAL_TESTIMONIALS;
  const countries = Array.from(new Set(stories.map((s) => s.country)));
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Success stories"
        title="Real progress,"
        highlight="in their own words."
        intro="Students from Korea, Iran, Yemen, Tibet and beyond came to Kammanahalli to improve their English. Here is what changed for them."
        crumbs={[{ label: 'Success stories' }]}
        theme={CATEGORY_THEME['exam-preparation']}
        image="/images/student-achievement-1.jpg"
      >
        <div className="flex flex-wrap gap-2">
          {countries.map((c) => (
            <span key={c} className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold backdrop-blur">
              {c}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="section">
        <div className="container-custom columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
          {stories.map((s, i) => {
            const t = CATEGORY_THEME[COURSE_THEME[s.course] ?? 'spoken-english'];
            return (
              <figure key={s.id} className="card card-hover relative break-inside-avoid overflow-hidden p-7" data-reveal data-reveal-delay={(i % 3) * 90}>
                <div className="absolute inset-x-0 top-0 h-1" style={{ background: themeGradient(t, 90) }} />
                <div className="flex items-center gap-3">
                  <img src={s.image} alt="" className="h-12 w-12 rounded-full object-cover ring-2 ring-white shadow" />
                  <figcaption>
                    <span className="block text-[16px] font-bold text-ink">{s.name}</span>
                    <span className="block text-[13px] text-muted">{s.country}</span>
                  </figcaption>
                </div>
                <span className="mt-4 inline-block rounded-full px-3 py-1 text-[12px] font-semibold" style={{ background: t.soft, color: t.ink }}>
                  {s.course}
                </span>
                <blockquote className="mt-4 text-[15.5px] leading-relaxed text-ink/85">
                  <Icon name="quote" className="mb-2 h-6 w-6 text-gold-400" />
                  {s.feedback}
                </blockquote>
              </figure>
            );
          })}
        </div>
      </section>

      <section className="section-tight">
        <div className="container-custom">
          <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:p-10 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">Your story could be next.</h2>
              <p className="mt-2 text-muted">Start with a free level test or a counselling session.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/test" className="btn-outline">
                Free level test
              </Link>
              <CounsellingButton className="btn-accent" source="Success Stories CTA">
                Book counselling <Icon name="arrow-right" className="h-4 w-4" />
              </CounsellingButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
