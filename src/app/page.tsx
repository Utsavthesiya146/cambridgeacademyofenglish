import Link from 'next/link';
import EnquiryForm from '@/components/EnquiryForm';
import LocationCard from '@/components/LocationCard';
import Icon, { type IconName } from '@/components/Icon';
import { FAQSchema } from '@/components/StructuredData';
import { DotGrid, LineGrid, Waves, Rings, Laurel, Glow, BrandRule } from '@/components/Decor';
import {
  HeroActions,
  CourseFinder,
  CountUp,
  CourseExplorer,
  Testimonials,
  Faq,
  CampusVideo,
  CounsellingButton,
  HeroVideo,
  HeroVideoCard,
  LiquidEdge,
  type CourseCategory,
  type FinderCourse,
} from '@/components/home/HomeClient';
import { COURSES_DATA } from '@/data/coursesData';
import { ORIGINAL_TESTIMONIALS } from '@/data/testimonialsData';
import { SITE, FACTS, EXAMS, CATEGORY_THEME, themeGradient } from '@/data/site';

const CATEGORY_META: { id: CourseCategory['id']; label: string; icon: IconName; summary: string }[] = [
  { id: 'spoken-english', label: 'Spoken English', icon: 'mic', summary: 'Build everyday fluency and confidence — in our Kammanahalli classrooms or live online, with practice in all four skills.' },
  { id: 'exam-preparation', label: 'Exam Preparation', icon: 'award', summary: 'Structured coaching, mock tests and personal feedback for IELTS, PTE, OET, TOEFL, CELPIP, LanguageCert and Cambridge exams.' },
  { id: 'english-adults', label: 'English for Adults', icon: 'briefcase', summary: 'General, professional and business English for working adults who need to communicate clearly at work and in daily life.' },
  { id: 'foreign-nationals', label: 'Foreign Nationals', icon: 'globe', summary: 'Diploma programmes for international students, with an admission letter for your student visa and accommodation assistance.' },
  { id: 'teacher-training', label: 'Teacher Training', icon: 'teacher', summary: 'TEFL / TESOL and Cambridge TKT preparation for new and experienced English teachers.' },
  { id: 'foreign-languages', label: 'Foreign Languages', icon: 'languages', summary: 'German, French, Spanish, Chinese, Japanese and Arabic for all ages, from beginner (A1) to advanced levels.' },
  { id: 'kids-english', label: 'English for Kids', icon: 'child', summary: 'Academic English and Cambridge school exams (A2 Key, B1 Preliminary) for young learners.' },
];

function buildCategories(): CourseCategory[] {
  const all = Object.values(COURSES_DATA);
  return CATEGORY_META.map((m) => ({
    ...m,
    courses: all
      .filter((c) => c.category === m.id && c.slug !== 'ket-for-schools')
      .map((c) => ({
        slug: c.slug,
        title: c.shortTitle,
        mode: c.mode === 'Both Online & Offline Available' ? 'Online & Classroom' : c.mode === 'Online Live' ? 'Live Online' : 'Classroom',
        duration: c.duration.split('(')[0].trim(),
        image: c.heroImage,
        blurb: c.tagline,
        category: c.category,
      })),
  }));
}

const WHY = [
  { icon: 'graduation' as IconName, title: 'TESOL / CELTA certified faculty', text: 'Trainers qualified to teach IELTS, PTE, TOEFL and Cambridge English exams. A1–B2 classes are taught by TKT-certified faculty; C1–C2 classes are also taught by UK/USA-based faculty in summer.' },
  { icon: 'clipboard' as IconName, title: 'A personal study plan', text: 'Your trainer builds a plan around your goals, monitors your progress from day one and gives regular, detailed feedback.' },
  { icon: 'book' as IconName, title: 'CEFR-aligned curriculum', text: 'Six levels from absolute beginner (A1) to mastery (C2), with equal focus on reading, writing, listening and speaking.' },
  { icon: 'mic' as IconName, title: 'Task-based, communicative classes', text: 'Role-plays, group discussions and presentations instead of rote learning — so you build real-world confidence.' },
  { icon: 'calendar' as IconName, title: 'Flexible batches', text: 'Morning to evening timings, weekday and weekend batches, in the classroom or online.' },
  { icon: 'shield' as IconName, title: 'Weekly assessment', text: 'Weekly assessments, mock interviews and unit tests, with a certificate you can verify online.' },
];

const STEPS = [
  { n: '01', title: 'Assessment test', text: 'Take our free 20-minute online test to find your current English level.', href: '/test', cta: 'Take the test' },
  { n: '02', title: 'Counselling', text: 'Speak with an academic counsellor to choose the right batch and curriculum for your goals.', href: '/contact', cta: 'Talk to us' },
  { n: '03', title: 'Enrol & start', text: 'Complete your registration, receive your course materials and begin your classes.', href: '/admission', cta: 'How to apply' },
];

const COUNTRIES = [
  { name: 'South Korea', href: '/extra/korea' },
  { name: 'Japan', href: '/extra/japan' },
  { name: 'Thailand', href: '/extra/thailand' },
  { name: 'Iran', href: '/extra/iran' },
  { name: 'Iraq', href: '/extra/iraq' },
  { name: 'Yemen', href: '/extra/yemen' },
  { name: 'Saudi Arabia', href: '/extra/saudi-arabia' },
  { name: 'Kuwait', href: '/extra/kuwait' },
  { name: 'Bahrain', href: '/extra/bahrain' },
  { name: 'Egypt', href: '/extra/egypt' },
  { name: 'Turkey', href: '/extra/turkey' },
];

const FAQS = [
  {
    question: 'Which courses does Cambridge Academy of English offer?',
    answer:
      'Spoken English (classroom and online), exam preparation for IELTS, PTE, OET, TOEFL, CELPIP, LanguageCert and Cambridge C1/C2, English for adults and business, diploma programmes for foreign nationals, TEFL/TESOL and TKT teacher training, foreign languages (German, French, Spanish, Chinese, Japanese, Arabic) and English for kids.',
  },
  {
    question: 'Can I study online if I am not in Bangalore?',
    answer:
      'Yes. Spoken English, exam preparation and foreign-language courses are available as live online classes with the same trainers and materials as our classroom batches.',
  },
  {
    question: 'How do I know which level to join?',
    answer:
      'Take our free 20-minute online level test. You get your result immediately, and a counsellor can then recommend the right course and batch.',
  },
  {
    question: 'Do you help international students with visas and accommodation?',
    answer:
      'Yes. We provide an admission letter that you can use to apply for a student visa, and accommodation assistance is available on request well before you arrive.',
  },
  {
    question: 'Where is the academy and when is it open?',
    answer: `We are at ${SITE.address.line1}, ${SITE.address.line2}. Open Monday to Saturday, 9:00 AM to 9:00 PM; closed on Sunday.`,
  },
];

function buildFinderCourses(): Record<string, FinderCourse> {
  const out: Record<string, FinderCourse> = {};
  for (const c of Object.values(COURSES_DATA)) {
    out[c.slug] = {
      slug: c.slug,
      title: c.shortTitle,
      mode: c.mode === 'Online Live' ? 'online' : c.mode === 'Classroom (Bangalore Campus)' ? 'classroom' : 'both',
      duration: c.duration.split('(')[0].trim(),
      enquiry: c.title,
    };
  }
  return out;
}

export default function HomePage() {
  const categories = buildCategories();
  const finderCourses = buildFinderCourses();
  const reviews = ORIGINAL_TESTIMONIALS.map((t) => ({
    id: t.id,
    name: t.name,
    course: t.course,
    country: t.country,
    image: t.image,
    feedback: t.feedback,
  }));

  return (
    <>
      <FAQSchema items={FAQS} />

      {/* ════════════════════ HERO ════════════════════ */}
      <section className="relative isolate overflow-hidden bg-brand-700 text-white lg:bg-brand-950">
        <HeroVideo />
        {/* Extra scrim on phones/tablets, where the text spans the full width */}
        {/* Readability scrim: dense behind the headline, open on the right so the video shows */}
        <div className="absolute inset-0 -z-10 hidden lg:block bg-[linear-gradient(100deg,rgb(13_19_51/0.92)_0%,rgb(13_19_51/0.8)_38%,rgb(28_38_97/0.45)_68%,rgb(13_19_51/0.55)_100%)]" />
        <div className="absolute inset-0 -z-10 hidden bg-[radial-gradient(80%_60%_at_15%_40%,rgb(43_57_144/0.35),transparent_70%)] mix-blend-screen lg:block" />
        <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-40 bg-gradient-to-t from-brand-950/90 to-transparent lg:block" />
        <LineGrid className="inset-0 -z-10 hidden h-full w-full text-white/[0.06] lg:block" id="hero-grid" />
        <Glow className="-left-32 top-10 -z-10 hidden h-[420px] w-[420px] animate-float-slow bg-brand-500/30 lg:block" />
        <Glow className="-right-24 bottom-0 -z-10 hidden h-[380px] w-[380px] animate-float bg-crimson-600/25 lg:block" />
        <Glow className="right-1/3 -top-24 -z-10 hidden h-64 w-64 bg-gold-500/20 lg:block" />
        <Laurel className="absolute -bottom-10 left-[46%] -z-10 hidden h-[340px] w-auto opacity-30 lg:block" />
        {/* Phones / tablets: gold laurel pressed into the cloth, clear of the headline */}
        <Laurel className="absolute -right-16 top-[38%] -z-10 h-[460px] w-auto opacity-[0.22] lg:hidden" flip />

        <div className="container-custom grid gap-12 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-28 lg:pt-24">
          <div className="lg:col-span-7">
            <p className="fade-in-up inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-500/10 py-1.5 pl-1.5 pr-4 text-[12.5px] font-semibold text-gold-200">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-500 text-brand-950">
                <Icon name="star" className="h-3.5 w-3.5" />
              </span>
              India&rsquo;s No 1 Language Academy
            </p>
            <h1 className="h-display fade-in-up stagger-1 mt-6">
              Speak with Confidence.
              <br />
              <span className="text-gradient-brand">Communicate with Excellence.</span>
            </h1>
            <p className="fade-in-up stagger-2 mt-5 flex items-center gap-3 text-lg font-semibold text-white sm:text-xl">
              <BrandRule className="w-10 shrink-0" />
              {SITE.years} Years of Excellence in English Language Training
            </p>
            <div className="fade-in-up stagger-2 mt-7 lg:hidden">
              <HeroVideoCard />
            </div>
            <p className="fade-in-up stagger-2 mt-6 max-w-xl text-[16.5px] leading-relaxed text-brand-50 lg:mt-4 lg:text-brand-100/90">
              Transforming communication skills through expert-led training, internationally aligned programmes and
              personalised learning.
            </p>
            <div className="fade-in-up stagger-3 mt-8">
              <HeroActions />
            </div>
            <ul className="fade-in-up stagger-3 mt-9 flex flex-wrap gap-x-6 gap-y-3 text-[13.5px] text-brand-100">
              {['Authorised partner: British Council, IDP & Cambridge ELT exam prep', 'Students from 18+ countries', 'Classroom & live online'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-5" data-reveal="right">
            <Rings className="-right-20 -top-20 hidden h-[520px] w-[520px] animate-spin-slow text-white/10 lg:block" />
            <div className="relative">
              <CourseFinder courses={finderCourses} />
            </div>
          </div>
        </div>

        {/* Exams ribbon */}
        <div className="relative border-t border-white/15 bg-white/[0.06] pb-12 backdrop-blur-xl sm:pb-14">
          <div className="container-custom flex items-center gap-6 py-4">
            <p className="hidden shrink-0 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-300 md:block">We prepare you for</p>
            <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
              <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
                {[...EXAMS, ...EXAMS].map((e, i) => (
                  <span key={i} className="flex items-center gap-10 text-[15px] font-semibold text-white/75">
                    {e}
                    <span className="h-1.5 w-1.5 rotate-45 bg-gold-500/70" />
                  </span>
                ))}
              </div>
            </div>
          </div>
          <LiquidEdge />
        </div>
      </section>

      {/* ════════════════════ ABOUT ════════════════════ */}
      <section id="about" className="section relative overflow-hidden">
        <DotGrid className="-right-10 top-10 h-72 w-72 text-brand-200/70" id="about-dots" />
        <div className="container-custom grid items-center gap-14 lg:grid-cols-12">
          <div className="relative lg:col-span-6" data-reveal="left">
            <div className="relative grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden rounded-[28px] shadow-(--shadow-lift)">
                <img src="/images/hero.jpg" alt="Students in a class at Cambridge Academy of English" className="aspect-[4/5] h-full w-full object-cover" />
              </div>
              <div className="col-span-4 flex flex-col gap-4 pt-10">
                <div className="overflow-hidden rounded-[22px] shadow-(--shadow-soft)">
                  <img src="/images/courses/course-spoken-offline.jpg" alt="Spoken English classroom" className="aspect-square h-full w-full object-cover" />
                </div>
                <div className="relative overflow-hidden rounded-[22px] p-4 text-white" style={{ background: themeGradient(CATEGORY_THEME['exam-preparation']) }}>
                  <p className="text-3xl font-extrabold">18+</p>
                  <p className="mt-1 text-[12.5px] font-semibold leading-snug text-white/90">countries in our classrooms</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4 shadow-(--shadow-lift) sm:left-10">
              <span className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ background: themeGradient(CATEGORY_THEME['spoken-english']) }}>
                <Icon name="award" className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[15px] font-bold text-ink">Authorised exam-prep partner</span>
                <span className="block text-[13px] text-muted">British Council · IDP · Cambridge ELT</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow">About the academy</p>
            <h2 className="h-section mt-4 text-ink">
              Bangalore&rsquo;s institute for English, exams and <span className="text-gradient-ink">foreign languages.</span>
            </h2>
            <p className="lede mt-5">
              We combine personal attention and proven communicative methods to help every student reach their goal —
              whether that&rsquo;s a band 8.5 in IELTS, fluent conversation at work, or a new language for study abroad.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { t: 'Authorised partner', d: 'Registration partner for British Council, IDP and Cambridge ELT exam preparation.', k: 'spoken-english' },
                { t: 'Proven methods', d: 'Time-tested techniques that help candidates reach top IELTS and PTE scores.', k: 'exam-preparation' },
                { t: 'Small batches', d: 'Smaller groups mean more speaking time and personal feedback.', k: 'english-adults' },
                { t: 'Global community', d: 'A multicultural classroom with students from 18+ countries.', k: 'foreign-nationals' },
              ].map((h, i) => (
                <div key={h.t} className="group flex gap-3.5" data-reveal data-reveal-delay={i * 80}>
                  <span
                    className="mt-1 h-10 w-1 shrink-0 rounded-full transition-all duration-500 group-hover:h-12"
                    style={{ background: themeGradient(CATEGORY_THEME[h.k], 180) }}
                  />
                  <span>
                    <span className="block text-[16px] font-bold text-ink">{h.t}</span>
                    <span className="mt-1 block text-[14.5px] leading-relaxed text-muted">{h.d}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary">
                Our story <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
              <Link href="/our-trainers" className="btn-outline">
                Meet the trainers
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ FACTS ════════════════════ */}
      <section className="relative overflow-hidden bg-brand-900 py-14 text-white md:py-16">
        <Waves className="inset-0 h-full w-full text-white/[0.07]" />
        <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--color-brand-500),var(--color-crimson-600),var(--color-gold-500),var(--color-brand-500))] bg-[length:200%_100%] animate-gradient" />
        <div className="container-custom relative grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {FACTS.map((f, i) => (
            <div key={f.label} className={`px-4 sm:px-6 ${i > 0 ? 'lg:border-l lg:border-white/10' : ''} ${i % 2 ? 'border-l border-white/10 lg:border-l' : ''}`} data-reveal data-reveal-delay={i * 90}>
              <p className="flex items-baseline gap-1.5 text-4xl font-extrabold tracking-tight sm:text-5xl">
                <span className="text-gradient-brand">
                  <CountUp to={Number(f.value)} />
                </span>
                <span className="text-lg font-bold text-gold-300 sm:text-xl">{f.suffix}</span>
              </p>
              <p className="mt-2 max-w-[220px] text-[14px] leading-snug text-brand-200">{f.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════ COURSES ════════════════════ */}
      <section id="courses" className="section relative overflow-hidden">
        <Glow className="-left-40 top-40 h-96 w-96 bg-brand-100/70" />
        <Glow className="-right-40 bottom-10 h-96 w-96 bg-gold-100/70" />
        <div className="container-custom relative">
          <div className="mb-10 max-w-3xl" data-reveal>
            <p className="eyebrow">Programmes</p>
            <h2 className="h-section mt-4 text-ink">One academy. Every reason to learn a language.</h2>
            <p className="lede mt-4">Choose a goal to see the courses built for it.</p>
          </div>
          <div data-reveal>
            <CourseExplorer categories={categories} />
          </div>
        </div>
      </section>

      {/* ════════════════════ WHY US ════════════════════ */}
      <section className="section relative overflow-hidden">
        <DotGrid className="left-0 top-0 h-full w-1/3 text-brand-100" id="why-dots" />
        <div className="container-custom relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start" data-reveal>
            <p className="eyebrow">Why students choose us</p>
            <h2 className="h-section mt-4 text-ink">Teaching that is personal, structured and measurable.</h2>
            <p className="lede mt-4">
              Every course follows the same principles — certified trainers, a clear CEFR path and constant feedback.
            </p>
            <div className="relative mt-8 overflow-hidden rounded-3xl shadow-(--shadow-lift)">
              <img src="/images/course-teacher.jpg" alt="Trainer leading a class" className="aspect-[4/3] w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/85 to-transparent p-5 pt-16">
                <p className="text-sm font-semibold text-white">Professional TESOL / CELTA certified faculty</p>
              </div>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {WHY.map((w, i) => {
              const theme = Object.values(CATEGORY_THEME)[i % 7];
              return (
                <div key={w.title} className="card card-hover group relative overflow-hidden p-7" data-reveal data-reveal-delay={(i % 2) * 100}>
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-[0.08] transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-150" style={{ background: themeGradient(theme) }} />
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl text-white shadow-lg" style={{ background: themeGradient(theme) }}>
                    <Icon name={w.icon} className="h-[22px] w-[22px]" />
                  </span>
                  <h3 className="relative mt-5 text-[18px] font-bold text-ink">{w.title}</h3>
                  <p className="relative mt-2 text-[14.5px] leading-relaxed text-muted">{w.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════ HOW TO JOIN ════════════════════ */}
      <section className="section-tight relative">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-[32px] p-8 sm:p-12 lg:p-14" style={{ background: 'linear-gradient(135deg,#f2f4fb 0%,#fdf2f2 55%,#faf5ea 100%)' }}>
            <Rings className="-right-24 -top-24 h-96 w-96 text-brand-300/40" />
            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4" data-reveal>
                <p className="eyebrow">How to join</p>
                <h2 className="h-section mt-4 text-ink">Three steps to your first class.</h2>
              </div>
              <ol className="grid gap-5 md:grid-cols-3 lg:col-span-8">
                {STEPS.map((s, i) => (
                  <li key={s.n} className="group relative rounded-2xl bg-white/80 p-6 shadow-(--shadow-soft) backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:shadow-(--shadow-lift)" data-reveal data-reveal-delay={i * 110}>
                    <span className="text-gradient-ink text-4xl font-extrabold">{s.n}</span>
                    <h3 className="mt-3 text-[17px] font-bold text-ink">{s.title}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{s.text}</p>
                    <Link href={s.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                      {s.cta} <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ INTERNATIONAL ════════════════════ */}
      <section className="section relative overflow-hidden text-white" style={{ background: 'linear-gradient(135deg,#0b4b4e 0%,#141c49 55%,#0d1333 100%)' }}>
        <LineGrid className="inset-0 h-full w-full text-white/[0.05]" id="intl-grid" />
        <Glow className="-left-20 bottom-0 h-80 w-80 animate-float-slow bg-teal-400/20" />
        <Laurel className="absolute -right-6 top-6 hidden h-80 w-auto opacity-45 sm:block lg:-right-2 lg:top-8 lg:h-[420px] lg:opacity-50" flip />
        <div className="container-custom relative grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6" data-reveal="left">
            <p className="eyebrow eyebrow-light">International students</p>
            <h2 className="h-section mt-4">Study English in Bangalore, with support from day one.</h2>
            <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-brand-100">
              Our Diploma, Advanced Diploma and Master Diploma programmes are built for international learners. We
              provide an admission letter for your student visa and help you find accommodation before you arrive.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              {/* Phones: the gold laurel sits in the free space beside the buttons */}
              <Laurel className="absolute -bottom-4 -right-1 h-40 w-auto opacity-90 sm:hidden" flip />
              <Link href="/courses/diploma-in-english-language" className="btn-gold">
                Diploma programmes <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
              <Link href="/admission/foreign-students" className="btn-ghost-light">
                Apply as a foreign student
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6" data-reveal="right">
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-300">Our students come from</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {COUNTRIES.map((c) => (
                  <Link
                    key={c.name}
                    href={c.href}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[14px] font-medium text-white/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400/60 hover:bg-gold-500/15 hover:text-white"
                  >
                    {c.name}
                  </Link>
                ))}
                <Link href="/extra" className="rounded-full bg-gold-500 px-4 py-2 text-[14px] font-semibold text-brand-950 transition-colors hover:bg-gold-400">
                  + more
                </Link>
              </div>
              <div className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                {[
                  { i: 'clipboard' as IconName, t: 'Admission letter for visa' },
                  { i: 'building' as IconName, t: 'Accommodation assistance' },
                  { i: 'users' as IconName, t: 'Multicultural classrooms' },
                ].map((x) => (
                  <div key={x.t} className="flex items-center gap-3 sm:flex-col sm:items-start">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold-300">
                      <Icon name={x.i} className="h-5 w-5" />
                    </span>
                    <span className="text-[14px] font-semibold leading-snug">{x.t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ TESTIMONIALS ════════════════════ */}
      <section id="testimonials" className="section relative overflow-hidden">
        <Glow className="right-0 top-0 h-80 w-80 bg-crimson-100/60" />
        <div className="container-custom relative">
          <Testimonials reviews={reviews} />
          <div className="mt-6 flex justify-center sm:justify-start">
            <Link href="/testimonials" className="link-underline text-sm font-semibold text-brand-700">
              Read all student testimonials →
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════ CAMPUS ════════════════════ */}
      <section className="section-tight relative">
        <div className="container-custom grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7" data-reveal="scale">
            <CampusVideo />
          </div>
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow">Visit the campus</p>
            <h2 className="h-section mt-4 text-ink">Come and see a class in Kammanahalli.</h2>
            <p className="lede mt-4">
              We&rsquo;re on Nehru Road, Kammanahalli — easy to reach from Kalyan Nagar, HRBR Layout and Banaswadi.
              Drop in for a counselling session and a look at our classrooms.
            </p>
            <ul className="mt-6 space-y-3 text-[15px] text-ink/85">
              <li className="flex gap-3">
                <Icon name="map-pin" className="mt-0.5 h-5 w-5 shrink-0 text-crimson-600" />
                {SITE.address.line1}, {SITE.address.line2}
              </li>
              <li className="flex gap-3">
                <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-crimson-600" />
                Monday – Saturday, 9:00 AM – 9:00 PM
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CounsellingButton course="Campus Visit / Counselling" source="Homepage Campus">
                Book a campus visit
              </CounsellingButton>
              <a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Get directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ FAQ ════════════════════ */}
      <section className="section relative">
        <div className="container-custom grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow">Questions</p>
            <h2 className="h-section mt-4 text-ink">Good to know before you join.</h2>
            <p className="lede mt-4">
              Something else on your mind? Call{' '}
              <a href={SITE.phones[0].href} className="font-semibold text-brand-700">
                {SITE.phones[0].label}
              </a>{' '}
              or message us on WhatsApp.
            </p>
          </div>
          <div className="lg:col-span-8" data-reveal>
            <Faq items={FAQS} />
          </div>
        </div>
      </section>

      {/* ════════════════════ ENQUIRY ════════════════════ */}
      <section id="contact-enquiry" className="section relative overflow-hidden">
        <DotGrid className="bottom-0 left-0 h-64 w-64 text-gold-200" id="enq-dots" />
        <div className="container-custom relative grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal="left">
            <p className="eyebrow">Get in touch</p>
            <h2 className="h-section mt-4 text-ink">Tell us your goal. We&rsquo;ll call you back.</h2>
            <p className="lede mt-4">Our admissions team will suggest the right course, level and batch for you.</p>
            <LocationCard className="mt-8" />
          </div>
          <div className="lg:col-span-7" data-reveal="right">
            <div className="relative rounded-[28px] border border-line bg-white p-6 shadow-(--shadow-lift) sm:p-10">
              <div className="absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-crimson-500 to-transparent" />
              <EnquiryForm source="Homepage Enquiry Section" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
