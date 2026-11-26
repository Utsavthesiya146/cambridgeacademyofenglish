'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon, { type IconName } from '@/components/Icon';
import { openCounselling } from '@/lib/counselling';
import { trackWhatsAppClick } from '@/lib/analytics';
import { whatsappLink, CATEGORY_THEME, DEFAULT_THEME, themeGradient } from '@/data/site';

/* ─────────────────────────── Hero actions ─────────────────────────── */

export function HeroActions() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link href="/#courses" className="btn liquid-glass liquid-glass-tint shine px-7 text-white">
        Explore courses <Icon name="arrow-right" className="h-4 w-4" />
      </Link>
      <a
        href={whatsappLink('Hello Cambridge Academy of English, please share course details and batch timings.')}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick('Homepage Hero')}
        className="btn liquid-glass liquid-glass-green px-7 text-white"
      >
        <Icon name="whatsapp" className="h-[18px] w-[18px]" /> WhatsApp us for course details
      </a>
      <button
        type="button"
        onClick={() => openCounselling('General Enquiry / Free Counselling', 'Homepage Hero')}
        className="btn liquid-glass px-7 text-white"
      >
        Book a free counselling session
      </button>
    </div>
  );
}

/* ─────────────────────────── Course finder ─────────────────────────── */

export type FinderCourse = { slug: string; title: string; mode: 'online' | 'classroom' | 'both'; duration: string; enquiry: string };
type Level = 'Beginner' | 'Intermediate' | 'Advanced';
type Mode = 'Classroom' | 'Online';

type Goal = {
  id: string;
  label: string;
  icon: IconName;
  /** optional second question (e.g. which exam / which language) */
  options?: { label: string; slug: string }[];
  pick?: (level: Level, mode: Mode) => string;
};

const FINDER_GOALS: Goal[] = [
  {
    id: 'speak',
    label: 'Speak fluently',
    icon: 'mic',
    pick: (l, m) => (l === 'Advanced' ? 'advanced-spoken-english' : m === 'Online' ? 'spoken-english-online' : 'spoken-english-offline'),
  },
  {
    id: 'exam',
    label: 'Clear an exam',
    icon: 'award',
    options: [
      { label: 'IELTS', slug: 'ielts-preparation' },
      { label: 'PTE', slug: 'pte-preparation' },
      { label: 'OET', slug: 'oet-preparation' },
      { label: 'TOEFL', slug: 'toefl-preparation' },
      { label: 'CELPIP', slug: 'celpip-preparation' },
      { label: 'LanguageCert', slug: 'languagecert-preparation' },
      { label: 'Cambridge C1', slug: 'cae-preparation' },
      { label: 'Cambridge C2', slug: 'cpe-preparation' },
    ],
  },
  {
    id: 'career',
    label: 'English for work',
    icon: 'briefcase',
    pick: (l) => (l === 'Beginner' ? 'general-english' : l === 'Intermediate' ? 'professional-english' : 'business-communication'),
  },
  {
    id: 'intl',
    label: 'Study in India',
    icon: 'globe',
    pick: (l) => (l === 'Beginner' ? 'diploma-in-english-language' : l === 'Intermediate' ? 'advanced-diploma-in-english-language' : 'master-diploma-in-english-language'),
  },
  {
    id: 'teach',
    label: 'Teach English',
    icon: 'teacher',
    options: [
      { label: 'TEFL / TESOL', slug: 'teacher-training' },
      { label: 'Cambridge TKT', slug: 'tkt-preparation' },
      { label: 'Train the Trainer', slug: 'corporate-trainer-certification' },
    ],
  },
  {
    id: 'lang',
    label: 'Foreign language',
    icon: 'languages',
    options: [
      { label: 'German', slug: 'german-language' },
      { label: 'French', slug: 'french-language' },
      { label: 'Spanish', slug: 'spanish-language' },
      { label: 'Chinese', slug: 'chinese-mandarin-language' },
      { label: 'Japanese', slug: 'japanese-language' },
      { label: 'Arabic', slug: 'arabic-language' },
    ],
  },
  {
    id: 'kids',
    label: 'For my child',
    icon: 'child',
    pick: (l) => (l === 'Beginner' ? 'kids-academic-english' : l === 'Intermediate' ? 'a2-key-for-schools' : 'b1-preliminary-for-schools'),
  },
];

const LEVELS: Level[] = ['Beginner', 'Intermediate', 'Advanced'];

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  icons,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
  icons?: Partial<Record<T, IconName>>;
}) {
  const i = Math.max(0, options.indexOf(value));
  return (
    <div role="radiogroup" aria-label={label} className="relative grid rounded-xl bg-black/25 p-1 ring-1 ring-inset ring-white/15" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      <span
        aria-hidden="true"
        className="absolute bottom-1 top-1 rounded-lg bg-white shadow-[0_6px_16px_-6px_rgb(0_0_0/0.5)] transition-transform duration-500 ease-(--ease-out-expo)"
        style={{ left: 4, width: `calc((100% - 8px) / ${options.length})`, transform: `translateX(${i * 100}%)` }}
      />
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={value === o}
          onClick={() => onChange(o)}
          className={`relative z-10 flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2 text-[13.5px] font-semibold transition-colors duration-300 ${
            value === o ? 'text-brand-800' : 'text-white/85 hover:text-white'
          }`}
        >
          {icons?.[o] && <Icon name={icons[o]!} className="h-4 w-4" />}
          {o}
        </button>
      ))}
    </div>
  );
}

export function CourseFinder({ courses }: { courses: Record<string, FinderCourse> }) {
  const [goalId, setGoalId] = useState('speak');
  const [option, setOption] = useState<Record<string, number>>({});
  const [level, setLevel] = useState<Level>('Beginner');
  const [mode, setMode] = useState<Mode>('Classroom');

  const goal = FINDER_GOALS.find((g) => g.id === goalId)!;
  const slug = goal.options ? goal.options[option[goal.id] ?? 0].slug : goal.pick!(level, mode);
  const course = courses[slug];
  const classroomOnly = course?.mode === 'classroom';
  const onlineOnly = course?.mode === 'online';
  const modeNote =
    classroomOnly && mode === 'Online'
      ? 'Classroom only — at our Kammanahalli campus'
      : onlineOnly && mode === 'Classroom'
        ? 'Taught live online'
        : course?.mode === 'both'
          ? `Available ${mode === 'Online' ? 'live online' : 'in the classroom'}`
          : mode === 'Online'
            ? 'Live online'
            : 'Classroom, Kammanahalli';

  return (
    <div className="liquid-glass liquid-glass-dark rounded-3xl p-5 text-white sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-300">Course finder</p>
        <span className="text-[11.5px] font-medium text-white/60">3 quick questions</span>
      </div>

      {/* 1. Goal */}
      <p className="mt-3 text-[15px] font-bold" id="finder-goal">
        1. What do you want to achieve?
      </p>
      <div role="radiogroup" aria-labelledby="finder-goal" className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
        {FINDER_GOALS.map((g) => {
          const on = g.id === goalId;
          return (
            <button
              key={g.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setGoalId(g.id)}
              className={`flex min-h-11 items-center gap-2 rounded-xl px-2.5 text-left text-[13px] font-semibold leading-tight ring-1 ring-inset transition-all duration-300 ${
                on ? 'bg-white text-brand-800 ring-white shadow-[0_8px_20px_-10px_rgb(0_0_0/0.6)]' : 'bg-white/[0.06] text-white/90 ring-white/15 hover:bg-white/[0.12]'
              }`}
            >
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-colors ${on ? 'bg-brand-600 text-white' : 'bg-white/10 text-gold-300'}`}>
                <Icon name={g.icon} className="h-4 w-4" />
              </span>
              {g.label}
            </button>
          );
        })}
      </div>

      {/* 2. Detail */}
      <div key={goal.id} className="animate-fade-in">
        {goal.options ? (
          <>
            <p className="mt-4 text-[15px] font-bold">2. Which one?</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {goal.options.map((o, i) => {
                const on = (option[goal.id] ?? 0) === i;
                return (
                  <button
                    key={o.slug}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setOption({ ...option, [goal.id]: i })}
                    className={`min-h-9 rounded-full px-3.5 text-[13px] font-semibold ring-1 ring-inset transition-all duration-300 ${
                      on ? 'bg-gold-500 text-brand-950 ring-gold-400' : 'bg-white/[0.06] text-white/90 ring-white/15 hover:bg-white/[0.12]'
                    }`}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <p className="mt-4 text-[15px] font-bold">2. {goal.id === 'kids' ? 'Your child’s English level' : 'Your current English level'}</p>
            <div className="mt-2.5">
              <Segmented label="English level" value={level} options={LEVELS} onChange={setLevel} />
            </div>
          </>
        )}
      </div>

      {/* 3. Mode */}
      <p className="mt-4 text-[15px] font-bold">3. How would you like to study?</p>
      <div className="mt-2.5">
        <Segmented label="Study mode" value={mode} options={['Classroom', 'Online'] as const} onChange={setMode} icons={{ Classroom: 'building', Online: 'monitor' }} />
      </div>

      {/* Result */}
      {course && (
        <div key={slug + mode} className="animate-pop-in mt-5 rounded-2xl bg-white p-4 text-ink shadow-[0_18px_40px_-18px_rgb(0_0_0/0.6)]">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-crimson-600">We recommend</p>
          <p className="mt-1 text-[17px] font-bold leading-snug">{course.title}</p>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-muted">
            <span className="flex items-center gap-1">
              <Icon name="clock" className="h-3.5 w-3.5" /> {course.duration}
            </span>
            <span className={`flex items-center gap-1 ${classroomOnly && mode === 'Online' ? 'font-semibold text-crimson-600' : ''}`}>
              <Icon name={classroomOnly ? 'building' : 'monitor'} className="h-3.5 w-3.5" /> {modeNote}
            </span>
          </p>
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <Link href={`/courses/${slug}`} className="btn-primary btn-sm">
              View course <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
            <button type="button" onClick={() => openCounselling(course.enquiry, 'Hero Course Finder')} className="btn-outline btn-sm">
              Enquire
            </button>
          </div>
        </div>
      )}

      <Link
        href="/test"
        className="mt-3 flex items-center justify-between gap-3 rounded-xl px-1 py-2 text-[13px] text-white/75 transition-colors hover:text-white"
      >
        <span>
          <span className="font-semibold text-white">Not sure of your level?</span> Take the free 20-minute test
        </span>
        <Icon name="arrow-right" className="h-4 w-4 shrink-0" />
      </Link>
    </div>
  );
}

/* ─────────────────────────── Count-up number ─────────────────────────── */

export function CountUp({ to, duration = 1600 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setVal(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          setVal(Math.round(to * (1 - Math.pow(1 - p, 4))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);
  return (
    <span ref={ref} className="tabular-nums">
      {val}
    </span>
  );
}

/* ─────────────────────────── Course explorer ─────────────────────────── */

export type CourseCard = {
  slug: string;
  title: string;
  mode: string;
  duration: string;
  image: string;
  blurb: string;
  category?: string;
};
export type CourseCategory = { id: string; label: string; icon: IconName; summary: string; courses: CourseCard[] };

export function CourseExplorer({ categories }: { categories: CourseCategory[] }) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const cat = categories[active];
  const theme = CATEGORY_THEME[cat.id] ?? DEFAULT_THEME;

  const select = (i: number) => {
    setActive(i);
    const btn = tabsRef.current?.children[i] as HTMLElement | undefined;
    // Scroll only the tab strip. scrollIntoView would also drag the whole page sideways on phones.
    const strip = tabsRef.current;
    if (btn && strip) {
      strip.scrollTo({ left: btn.offsetLeft - (strip.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' });
    }
  };

  return (
    <div>
      <div className="relative -mx-5 sm:mx-0">
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Course categories"
          className="no-scrollbar flex snap-x gap-2 overflow-x-auto px-5 pb-1 sm:flex-wrap sm:px-0"
        >
          {categories.map((c, i) => (
            <button
              key={c.id}
              role="tab"
              type="button"
              aria-selected={active === i}
              onClick={() => select(i)}
              style={active === i ? { background: themeGradient(CATEGORY_THEME[c.id] ?? DEFAULT_THEME) } : undefined}
              className={`flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition-all duration-300 ${
                active === i
                  ? 'border-transparent text-white shadow-[0_10px_24px_-12px_rgb(20_28_73/0.8)]'
                  : 'border-line bg-white text-ink/75 hover:border-brand-300 hover:text-brand-700'
              }`}
            >
              <Icon name={c.icon} className="h-4 w-4" />
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div key={cat.id} className="mt-8 animate-fade-in">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted">{cat.summary}</p>
          <Link href="/courses" className="link-underline shrink-0 text-sm font-semibold text-brand-700">
            All {categories.reduce((n, c) => n + c.courses.length, 0)} courses →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cat.courses.map((c, i) => (
            <Link
              key={c.slug}
              href={`/courses/${c.slug}`}
              className="card card-hover group flex flex-col overflow-hidden animate-pop-in"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-brand-100">
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-30" style={{ background: themeGradient(theme) }} />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11.5px] font-semibold shadow-sm backdrop-blur" style={{ color: theme.ink }}>
                  {c.mode}
                </span>
                <div className="absolute inset-x-0 bottom-0 h-1" style={{ background: themeGradient(theme, 90) }} />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[17px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-700">{c.title}</h3>
                <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-muted">{c.blurb}</p>
                <div className="mt-auto flex items-center justify-between pt-5 text-[13px]">
                  <span className="flex items-center gap-1.5 font-medium text-muted">
                    <Icon name="clock" className="h-4 w-4" />
                    {c.duration}
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-full text-white transition-transform duration-500 ease-(--ease-out-expo) group-hover:rotate-45" style={{ background: themeGradient(theme) }}>
                    <Icon name="arrow-up-right" className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Testimonials ─────────────────────────── */

export type Review = { id: string; name: string; course: string; country: string; image: string; feedback: string };

export function Testimonials({ reviews }: { reviews: Review[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      setAtStart(el.scrollLeft < 8);
      setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
    };
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-6">
        <div data-reveal>
          <p className="eyebrow">In their own words</p>
          <h2 className="h-section mt-3 text-ink">Students from Korea to Yemen, learning in Bangalore.</h2>
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={atStart}
            aria-label="Previous testimonials"
            className="grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-ink transition-all hover:border-brand-600 hover:text-brand-700 disabled:opacity-35"
          >
            <Icon name="arrow-right" className="h-5 w-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={atEnd}
            aria-label="Next testimonials"
            className="grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-ink transition-all hover:border-brand-600 hover:text-brand-700 disabled:opacity-35"
          >
            <Icon name="arrow-right" className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={track}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 sm:mx-0 sm:px-0"
      >
        {reviews.map((r) => (
          <figure
            key={r.id}
            className="card flex w-[86%] shrink-0 snap-start flex-col p-6 sm:w-[calc(50%-10px)] sm:p-7 lg:w-[calc(33.333%-14px)]"
          >
            <Icon name="quote" className="h-8 w-8 text-gold-400" />
            <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-ink/85">{r.feedback}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
              <img src={r.image} alt="" className="h-11 w-11 rounded-full object-cover ring-2 ring-gold-100" />
              <span>
                <span className="block text-[15px] font-bold text-ink">{r.name}</span>
                <span className="block text-[13px] text-muted">
                  {r.course} · {r.country}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────── FAQ ─────────────────────────── */

export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.question}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span className={`text-[16.5px] font-semibold transition-colors ${isOpen ? 'text-brand-700' : 'text-ink group-hover:text-brand-700'}`}>
                {f.question}
              </span>
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-(--ease-out-expo) ${
                  isOpen ? 'rotate-45 border-brand-600 bg-brand-600 text-white' : 'border-line text-brand-600'
                }`}
              >
                <Icon name="plus" className="h-4 w-4" strokeWidth={2.25} />
              </span>
            </button>
            <div className={`grid transition-[grid-template-rows] duration-500 ease-(--ease-out-expo) ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-6 pr-12 text-[15px] leading-relaxed text-muted">{f.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─────────────────────────── Campus video ─────────────────────────── */

export function CampusVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  // Autoplay (muted) while on screen; pause when scrolled away.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  return (
    <div className="group relative aspect-video overflow-hidden rounded-3xl bg-brand-950 shadow-(--shadow-lift)">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/hero-classroom.jpg"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover"
      >
        <source src="/videos/campus-video.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-950/60 to-transparent" />
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
        <span className="liquid-glass liquid-glass-dark rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-white">
          {playing ? 'Playing' : 'Campus film'}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              const v = ref.current;
              if (!v) return;
              if (v.paused) v.play().catch(() => {});
              else v.pause();
            }}
            className="liquid-glass liquid-glass-dark grid h-11 w-11 place-items-center rounded-full text-white"
            aria-label={playing ? 'Pause video' : 'Play video'}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            ) : (
              <Icon name="play" className="ml-0.5 h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            className="liquid-glass liquid-glass-dark flex h-11 items-center gap-2 rounded-full px-4 text-[13px] font-semibold text-white"
            aria-label={muted ? 'Unmute video' : 'Mute video'}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
              {muted ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
            </svg>
            {muted ? 'Tap for sound' : 'Sound on'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Small CTA button ─────────────────────────── */

export function CounsellingButton({
  children,
  course = 'General Enquiry / Free Counselling',
  source = 'Homepage',
  className = 'btn-primary',
}: {
  children: React.ReactNode;
  course?: string;
  source?: string;
  className?: string;
}) {
  return (
    <button type="button" onClick={() => openCounselling(course, source)} className={className}>
      {children}
    </button>
  );
}

/* ─────────────────────────── Hero background video ─────────────────────────── */

/** `null` until mounted, so nothing media-dependent loads on the wrong layout. */
function useMedia(query: string) {
  const [match, setMatch] = useState<boolean | null>(null);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return match;
}

function LoopVideo({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // Pause when off-screen to save battery and keep scrolling smooth.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/images/hero-classroom.jpg"
      onCanPlay={() => setReady(true)}
      className={`[backface-visibility:hidden] [transform:translateZ(0)] transition-opacity duration-[1.2s] ease-(--ease-soft) ${ready ? 'opacity-100' : 'opacity-0'} ${className}`}
    >
      <source src="/videos/hero-loop.mp4" type="video/mp4" />
    </video>
  );
}

/**
 * Hero background.
 * Desktop (≥1024px, close to 16:9): the video fills the hero.
 * Phones and tablets: the hero is tall and narrow, so a full-bleed video would
 * be cropped to a thin strip. There the background is woven Cambridge-blue
 * book cloth with soft light, and the video is shown whole in <HeroVideoCard />.
 */
export function HeroVideo() {
  const desktop = useMedia('(min-width: 1024px)');
  const reduce = useMedia('(prefers-reduced-motion: reduce)');
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
      <div className="hero-cloth absolute inset-0 lg:hidden" />
      <div className="absolute inset-0 hidden lg:block">
        <img src="/images/hero-classroom.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        {desktop === true && reduce === false && (
          <div className="animate-hero-drift absolute inset-0">
            <LoopVideo className="absolute inset-0 h-full w-full object-cover" />
          </div>
        )}
      </div>
    </div>
  );
}

/** Gold-framed, fully visible 16:9 video for phones and tablets. */
export function HeroVideoCard() {
  const desktop = useMedia('(min-width: 1024px)');
  const reduce = useMedia('(prefers-reduced-motion: reduce)');
  return (
    <div className="gold-frame relative mx-auto w-full max-w-[640px] rounded-[22px] p-[5px] lg:hidden">
      <div className="relative aspect-video overflow-hidden rounded-[17px] bg-brand-900">
        <img src="/images/hero-classroom.jpg" alt="Students in class at Cambridge Academy of English" className="absolute inset-0 h-full w-full object-cover" />
        {desktop === false && reduce === false && <LoopVideo className="absolute inset-0 h-full w-full object-cover" />}
        <span className="liquid-glass liquid-glass-dark absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11.5px] font-semibold text-white">
          Inside our classrooms
        </span>
      </div>
    </div>
  );
}

/** Animated liquid wave edge at the bottom of the hero. */
export function LiquidEdge({ fill = '#fbfaf7' }: { fill?: string }) {
  const wave = 'M0 40 C 150 10, 300 70, 450 40 S 750 10, 900 40 S 1200 70, 1350 40 S 1650 10, 1800 40 V80 H0 Z';
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 overflow-hidden sm:h-20">
      <svg viewBox="0 0 3600 80" preserveAspectRatio="none" className="animate-liquid-slow absolute bottom-0 left-0 h-full w-[200%] opacity-30">
        <path d={wave} fill="#c9a45c" />
        <path d={wave} fill="#c9a45c" transform="translate(1800 0)" />
      </svg>
      <svg viewBox="0 0 3600 80" preserveAspectRatio="none" className="animate-liquid absolute bottom-0 left-0 h-[85%] w-[200%]">
        <path d={wave} fill={fill} />
        <path d={wave} fill={fill} transform="translate(1800 0)" />
      </svg>
    </div>
  );
}
