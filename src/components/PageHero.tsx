import Link from 'next/link';
import Icon from '@/components/Icon';
import { LineGrid, Laurel, Rings } from '@/components/Decor';
import { type Theme, DEFAULT_THEME } from '@/data/site';

type Crumb = { label: string; href?: string };

/**
 * Shared inner-page hero. Each page passes its own theme (colour pair), so
 * About, Admission, Courses etc. are visually distinct but clearly one family.
 */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  intro,
  crumbs = [],
  theme = DEFAULT_THEME,
  image,
  children,
  align = 'left',
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  intro?: string;
  crumbs?: Crumb[];
  theme?: Theme;
  image?: string;
  children?: React.ReactNode;
  align?: 'left' | 'center';
}) {
  const center = align === 'center';
  return (
    <section
      className="relative isolate overflow-hidden text-white"
      style={{ background: `linear-gradient(120deg, #0d1333 0%, ${theme.ink} 45%, ${theme.from} 100%)` }}
    >
      {image && (
        <>
          <img src={image} alt="" className="kenburns absolute inset-0 -z-20 h-full w-full object-cover opacity-25" />
          <div
            className="absolute inset-0 -z-10"
            style={{ background: `linear-gradient(100deg, #0d1333 0%, rgb(13 19 51 / .88) 45%, rgb(13 19 51 / .35) 100%)` }}
          />
        </>
      )}
      <LineGrid className="inset-0 -z-10 h-full w-full text-white/[0.06]" id={`ph-grid-${theme.label.replace(/\W/g, '')}`} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl"
        style={{ background: theme.to }}
      />
      <Rings className="-bottom-40 -left-40 -z-10 h-[30rem] w-[30rem] animate-spin-slow text-white/[0.07]" />
      <Laurel className="absolute -bottom-8 right-[6%] -z-10 hidden h-64 w-auto text-white/[0.07] md:block" flip />

      <div className={`container-custom pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 ${center ? 'text-center' : ''}`}>
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className={`fade-in-up mb-8 flex flex-wrap items-center gap-1.5 text-[13px] text-white/65 ${center ? 'justify-center' : ''}`}>
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1.5">
                <Icon name="chevron-right" className="h-3.5 w-3.5 opacity-60" />
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white/90">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className={center ? 'mx-auto max-w-3xl' : 'max-w-3xl'}>
          {eyebrow && (
            <p
              className="fade-in-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur"
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: theme.to }} />
              {eyebrow}
            </p>
          )}
          <h1 className="fade-in-up stagger-1 mt-5 text-[2.1rem] font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-5xl lg:text-[3.25rem]">
            {title}
            {highlight && (
              <>
                {' '}
                <span className="text-gradient-brand">{highlight}</span>
              </>
            )}
          </h1>
          {intro && <p className={`fade-in-up stagger-2 mt-5 max-w-2xl text-[16.5px] leading-relaxed text-white/80 sm:text-lg ${center ? 'mx-auto' : ''}`}>{intro}</p>}
          {children && <div className="fade-in-up stagger-3 mt-8">{children}</div>}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1" style={{ background: `linear-gradient(90deg, ${theme.from}, ${theme.to}, #c9a45c)` }} />
    </section>
  );
}
