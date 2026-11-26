import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { COURSES_DATA, CourseDetail } from '@/data/coursesData';
import EnquiryForm from '@/components/EnquiryForm';
import Icon, { type IconName } from '@/components/Icon';
import { Faq } from '@/components/home/HomeClient';
import { LineGrid, Rings, DotGrid, Waves, Laurel } from '@/components/Decor';
import { SITE, CATEGORY_THEME, DEFAULT_THEME, themeGradient, whatsappLink, type Theme } from '@/data/site';
import { CourseSchema, FAQSchema, BreadcrumbSchema } from '@/components/StructuredData';

export async function generateStaticParams() {
  return Object.keys(COURSES_DATA).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSES_DATA[slug];

  if (!course) {
    return {
      title: 'Course Not Found | Cambridge Academy of English',
    };
  }

  const siteUrl = 'https://cambridgeacademyofenglish.vercel.app';
  const canonicalUrl = `${siteUrl}/courses/${course.slug}`;

  return {
    title: course.metaTitle,
    description: course.metaDescription,
    keywords: course.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: course.metaTitle,
      description: course.metaDescription,
      url: canonicalUrl,
      siteName: 'Cambridge Academy of English',
      images: [
        {
          url: `${siteUrl}${course.heroImage}`,
          width: 1200,
          height: 630,
          alt: course.title,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: course.metaTitle,
      description: course.metaDescription,
      images: [`${siteUrl}${course.heroImage}`],
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course: CourseDetail | undefined = COURSES_DATA[slug];

  if (!course) {
    notFound();
  }

  const theme = CATEGORY_THEME[course.category] ?? DEFAULT_THEME;
  const grad = themeGradient(theme);
  const canonicalUrl = `https://cambridgeacademyofenglish.vercel.app/courses/${course.slug}`;
  const related = Object.values(COURSES_DATA)
    .filter((c) => c.category === course.category && c.slug !== course.slug && c.slug !== 'ket-for-schools')
    .slice(0, 3);
  const modeLabel =
    course.mode === 'Both Online & Offline Available' ? 'Online & Classroom' : course.mode === 'Online Live' ? 'Live Online' : 'Classroom, Bangalore';

  const facts: { icon: IconName; label: string; value: string }[] = [
    { icon: 'monitor', label: 'Mode', value: modeLabel },
    { icon: 'calendar', label: 'Duration', value: course.duration },
    { icon: 'clock', label: 'Batches', value: course.batchTimings },
  ];

  const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'who', label: 'Who it’s for' },
    { id: 'learn', label: 'What you’ll learn' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'method', label: 'How we teach' },
    { id: 'faq', label: 'FAQ' },
  ];

  return (
    <>
      <CourseSchema name={course.title} description={course.metaDescription} url={canonicalUrl} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://cambridgeacademyofenglish.vercel.app' },
          { name: 'Courses', url: 'https://cambridgeacademyofenglish.vercel.app/courses' },
          { name: course.shortTitle, url: canonicalUrl },
        ]}
      />
      <FAQSchema items={course.faqs} />

      {/* ═════════════ HERO ═════════════ */}
      <section
        className="relative isolate overflow-hidden text-white"
        style={{ background: `linear-gradient(120deg, #0d1333 0%, ${theme.ink} 50%, ${theme.from} 100%)` }}
      >
        <LineGrid className="inset-0 -z-10 h-full w-full text-white/[0.06]" id="course-grid" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[30rem] w-[30rem] rounded-full opacity-40 blur-3xl" style={{ background: theme.to }} />
        <Rings className="-bottom-48 -left-40 -z-10 h-[32rem] w-[32rem] animate-spin-slow text-white/[0.07]" />

        <div className="container-custom grid gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:items-center lg:pb-20">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="fade-in-up mb-7 flex flex-wrap items-center gap-1.5 text-[13px] text-white/65">
              <Link href="/" className="hover:text-white">Home</Link>
              <Icon name="chevron-right" className="h-3.5 w-3.5 opacity-60" />
              <Link href="/courses" className="hover:text-white">Courses</Link>
              <Icon name="chevron-right" className="h-3.5 w-3.5 opacity-60" />
              <span className="text-white/90">{course.shortTitle}</span>
            </nav>
            <p className="fade-in-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: theme.to }} />
              {course.categoryName}
            </p>
            <h1 className="fade-in-up stagger-1 mt-5 text-[2.1rem] font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-5xl lg:text-[3.1rem]">
              {course.title}
            </h1>
            <p className="fade-in-up stagger-2 mt-5 max-w-2xl text-[17px] leading-relaxed text-white/80 sm:text-lg">{course.tagline}</p>
            <div className="fade-in-up stagger-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#enrol" className="btn-gold px-7">
                Enquire about this course <Icon name="arrow-right" className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink(`Hello, I would like details about the ${course.shortTitle} course (fees, batch timings).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light px-7"
              >
                <Icon name="whatsapp" className="h-4 w-4" /> Ask on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative lg:col-span-5" data-reveal="right">
            <div className="relative rounded-[30px] p-1.5" style={{ background: `linear-gradient(140deg, ${theme.to}, rgb(255 255 255 / .15), #c9a45c)` }}>
              <div className="overflow-hidden rounded-[26px] bg-brand-950">
                <img src={course.heroImage} alt={course.title} className="aspect-[4/3] w-full object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-6 left-4 right-4 grid grid-cols-2 gap-2 rounded-2xl bg-white p-3 text-ink shadow-2xl sm:left-8 sm:right-auto sm:w-80">
              <div className="rounded-xl px-3 py-2" style={{ background: theme.soft }}>
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Mode</p>
                <p className="text-sm font-bold" style={{ color: theme.ink }}>{modeLabel}</p>
              </div>
              <div className="rounded-xl px-3 py-2" style={{ background: theme.soft }}>
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Duration</p>
                <p className="text-sm font-bold" style={{ color: theme.ink }}>{course.duration.split('(')[0].trim()}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1" style={{ background: `linear-gradient(90deg, ${theme.from}, ${theme.to}, #c9a45c)` }} />
      </section>

      {/* ═════════════ IN-PAGE NAV ═════════════ */}
      <div className="sticky top-[72px] z-30 lg:top-[80px] border-b border-line bg-white/90 backdrop-blur-xl">
        <div className="container-custom">
          <nav aria-label="On this page" className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="flex min-h-12 shrink-0 items-center whitespace-nowrap px-3 text-[14px] font-semibold text-muted transition-colors hover:text-brand-700">
                {s.label}
              </a>
            ))}
            <a href="#enrol" className="ml-auto hidden min-h-12 shrink-0 items-center gap-1.5 px-3 text-[14px] font-bold sm:flex" style={{ color: theme.from }}>
              Enquire <Icon name="arrow-right" className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </div>

      {/* ═════════════ BODY ═════════════ */}
      <section className="relative py-14 md:py-20">
        <DotGrid className="right-0 top-0 h-96 w-72 text-brand-100" id="course-dots" />
        <div className="container-custom relative grid gap-12 lg:grid-cols-12">
          <div className="space-y-16 lg:col-span-8">
            {/* Overview */}
            <div id="overview" className="scroll-mt-40" data-reveal>
              <SectionTitle theme={theme} eyebrow="Overview" title={`About the ${course.shortTitle} course`} />
              <p className="mt-5 text-[17px] leading-[1.75] text-ink/85">{course.intro}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.label} className="card flex gap-3 p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: grad }}>
                      <Icon name={f.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">{f.label}</span>
                      <span className="mt-0.5 block text-[14px] font-semibold leading-snug text-ink">{f.value}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Who */}
            <div id="who" className="scroll-mt-40" data-reveal>
              <SectionTitle theme={theme} eyebrow="Who it’s for" title="This course is a good fit if you are…" />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {course.whoShouldJoin.map((w, i) => (
                  <li key={w} className="card card-hover flex gap-3.5 p-5" data-reveal data-reveal-delay={i * 60}>
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white" style={{ background: grad }}>
                      <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-[15px] leading-relaxed text-ink/85">{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Learn */}
            <div id="learn" className="scroll-mt-40" data-reveal>
              <SectionTitle theme={theme} eyebrow="Outcomes" title="What you’ll learn" />
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div className="relative overflow-hidden rounded-2xl p-6 text-white" style={{ background: grad }}>
                  <Waves className="inset-0 h-full w-full text-white/10" />
                  <p className="relative text-[12px] font-bold uppercase tracking-[0.14em] text-white/80">Course objectives</p>
                  <ul className="relative mt-4 space-y-3">
                    {course.objectives.map((o) => (
                      <li key={o} className="flex gap-3 text-[15px] leading-relaxed">
                        <Icon name="sparkle" className="mt-1 h-4 w-4 shrink-0 text-gold-300" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card p-6">
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em]" style={{ color: theme.from }}>
                    Skills covered
                  </p>
                  <ul className="mt-4 space-y-3">
                    {course.whatYouLearn.map((o) => (
                      <li key={o} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
                        <Icon name="check" className="mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Curriculum */}
            <div id="curriculum" className="scroll-mt-40" data-reveal>
              <SectionTitle theme={theme} eyebrow="Curriculum" title="Course structure, module by module" />
              <ol className="relative mt-8 space-y-5 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-px before:bg-line">
                {course.curriculum.map((m, i) => (
                  <li key={m.title} className="relative flex gap-5" data-reveal data-reveal-delay={i * 70}>
                    <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white shadow-lg ring-4 ring-paper" style={{ background: grad }}>
                      {i + 1}
                    </span>
                    <div className="card card-hover flex-1 p-5 sm:p-6">
                      <h3 className="text-[17px] font-bold text-ink">{m.title}</h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{m.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {m.topics.map((t) => (
                          <span key={t} className="rounded-full px-3 py-1 text-[12.5px] font-semibold" style={{ background: theme.soft, color: theme.ink }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Method */}
            <div id="method" className="scroll-mt-40" data-reveal>
              <SectionTitle theme={theme} eyebrow="How we teach" title="Methodology & trainers" />
              <div className="mt-6 grid gap-5 md:grid-cols-5">
                <div className="card p-6 md:col-span-3">
                  <p className="text-[15.5px] leading-[1.75] text-ink/85">{course.methodology}</p>
                  <div className="mt-5 flex gap-3 rounded-xl p-4" style={{ background: theme.soft }}>
                    <Icon name="graduation" className="mt-0.5 h-5 w-5 shrink-0" />
                    <p className="text-[14.5px] leading-relaxed" style={{ color: theme.ink }}>{course.trainerInfo}</p>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-2xl bg-brand-950 p-6 text-white md:col-span-2">
                  <Laurel className="absolute -bottom-6 -right-4 h-44 w-auto text-gold-400/15" flip />
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-gold-300">Included</p>
                  <ul className="relative mt-4 space-y-3">
                    {course.benefits.map((b) => (
                      <li key={b} className="flex gap-3 text-[14.5px] leading-relaxed text-white/90">
                        <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-gold-300" strokeWidth={2.5} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div id="faq" className="scroll-mt-40" data-reveal>
              <SectionTitle theme={theme} eyebrow="FAQ" title={`Questions about ${course.shortTitle}`} />
              <div className="mt-6">
                <Faq items={course.faqs} />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside id="enrol" className="scroll-mt-36 lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-36">
              <div className="relative overflow-hidden rounded-[26px] border border-line bg-white p-6 shadow-(--shadow-lift) sm:p-7">
                <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: grad }} />
                <EnquiryForm initialCourse={course.title} source={`Landing Page: ${course.slug}`} compact />
              </div>
              <div className="relative overflow-hidden rounded-[22px] p-6 text-white" style={{ background: grad }}>
                <Rings className="-right-16 -top-16 h-56 w-56 text-white/15" />
                <p className="relative text-[12px] font-bold uppercase tracking-[0.14em] text-white/80">Talk to admissions</p>
                <div className="relative mt-3 space-y-2">
                  {SITE.phones.slice(0, 2).map((p) => (
                    <a key={p.raw} href={p.href} className="flex items-center gap-2.5 text-[17px] font-bold">
                      <Icon name="phone" className="h-4 w-4" /> {p.label}
                    </a>
                  ))}
                </div>
                <p className="relative mt-4 flex gap-2 text-[13.5px] text-white/85">
                  <Icon name="map-pin" className="mt-0.5 h-4 w-4 shrink-0" />
                  {SITE.address.line1}, {SITE.address.line2}
                </p>
                <p className="relative mt-2 flex gap-2 text-[13.5px] text-white/85">
                  <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0" />
                  Mon – Sat, 9 AM – 9 PM
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ═════════════ RELATED ═════════════ */}
      {related.length > 0 && (
        <section className="relative py-16 md:py-20">
          <div className="container-custom">
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end" data-reveal>
              <div>
                <p className="eyebrow">More in {course.categoryName}</p>
                <h2 className="mt-3 text-3xl font-bold text-ink">Related courses</h2>
              </div>
              <Link href="/courses" className="link-underline text-sm font-semibold text-brand-700">
                All courses →
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c, i) => (
                <Link key={c.slug} href={`/courses/${c.slug}`} className="card card-hover group overflow-hidden" data-reveal data-reveal-delay={i * 80}>
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img src={c.heroImage} alt={c.shortTitle} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-105" />
                    <div className="absolute inset-x-0 bottom-0 h-1" style={{ background: grad }} />
                  </div>
                  <div className="flex items-center justify-between gap-4 p-5">
                    <span>
                      <span className="block text-[16.5px] font-bold text-ink group-hover:text-brand-700">{c.shortTitle}</span>
                      <span className="mt-1 block text-[13px] text-muted">{c.duration.split('(')[0].trim()}</span>
                    </span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white transition-transform duration-500 group-hover:rotate-45" style={{ background: grad }}>
                      <Icon name="arrow-up-right" className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function SectionTitle({ theme, eyebrow, title }: { theme: Theme; eyebrow: string; title: string }) {
  return (
    <div>
      <p className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.18em]" style={{ color: theme.from }}>
        <span className="h-px w-6" style={{ background: theme.to }} />
        {eyebrow}
      </p>
      <h2 className="mt-3 text-[1.65rem] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-3xl">{title}</h2>
    </div>
  );
}
