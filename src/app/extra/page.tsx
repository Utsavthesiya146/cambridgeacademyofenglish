import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CATEGORY_THEME } from '@/data/site';
import Icon from '@/components/Icon';

export default function ExtraPage() {
  return (
    <div className="overflow-hidden min-h-screen">
      <PageHero
        eyebrow="International students"
        title="Extra Curricular"
        intro="Learning English goes beyond the classroom. Discover our clubs, events, and community activities."
        crumbs={[{ label: "Extra Curricular" }]}
        theme={CATEGORY_THEME["foreign-nationals"]}
      />

      <section className="py-24 container-custom">
        <div className="grid md:grid-cols-2 gap-8 fade-in-up stagger-1">
          <div className="bg-white p-10 rounded-3xl border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Icon name="mic" className="inline-block h-[1.1em] w-[1.1em] align-[-0.15em]" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">Debate & Public Speaking Club</h3>
            <p className="text-slate-500 leading-relaxed mb-6">
              Overcome stage fear and master the art of persuasion. Our weekly debate sessions simulate real-world scenarios to help you articulate your thoughts with confidence and clarity.
            </p>
            <Link href="/contact" className="text-primary font-bold hover:text-accent transition-colors flex items-center gap-2">
              Join the Club <span>→</span>
            </Link>
          </div>

          <div className="bg-white p-10 rounded-3xl border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <Icon name="book" className="inline-block h-[1.1em] w-[1.1em] align-[-0.15em]" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">Book Reading Community</h3>
            <p className="text-slate-500 leading-relaxed mb-6">
              Enhance your vocabulary and comprehension through classic and contemporary literature. We host monthly reading groups followed by deep analytical discussions.
            </p>
            <Link href="/contact" className="text-primary font-bold hover:text-accent transition-colors flex items-center gap-2">
              Join the Community <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
