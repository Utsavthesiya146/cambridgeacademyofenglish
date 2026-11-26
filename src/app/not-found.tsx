import Link from 'next/link';
import Icon from '@/components/Icon';
import { LineGrid, Laurel } from '@/components/Decor';

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 text-white">
      <LineGrid className="inset-0 -z-10 h-full w-full text-white/[0.06]" id="nf-grid" />
      <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-crimson-600/30 blur-3xl" />
      <Laurel className="absolute -bottom-6 left-1/2 -z-10 h-72 w-auto -translate-x-1/2 text-gold-400/10" />
      <div className="container-custom flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-gradient-brand text-[7rem] font-extrabold leading-none sm:text-[9rem]">404</p>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">This page has moved or no longer exists.</h1>
        <p className="mx-auto mt-4 max-w-lg text-[16.5px] leading-relaxed text-brand-100">
          Try the course directory, or head back to the homepage.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-gold">
            Back to homepage
          </Link>
          <Link href="/courses" className="btn-ghost-light">
            Browse all courses <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
