import { lazy, Suspense, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const HeroCanvas = lazy(() => import('./HeroCanvas').then(m => ({ default: m.HeroCanvas })));

export function Hero() {
  const { siteContent, projects } = useSiteData();
  const { hero } = siteContent;
  const modelRef = useRef<HTMLDivElement>(null);
  const visible = useInView(modelRef);
  const reduceMotion = useReducedMotion();

  return (
    <section id="hero" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 pt-32 lg:pt-36 pb-12 lg:pb-20 grid lg:grid-cols-12 gap-6 items-center lg:min-h-[88svh]">
        <div className="lg:col-span-7">
          <p className="section-label">Addis Ababa University · CTBE</p>
          <h1 className="font-display font-medium text-[clamp(2.75rem,5.1vw,4.6rem)] tracking-[-0.04em] leading-[1.03] text-slate-900 mb-6">
            {hero.headlineStart}{' '}
            <span className="text-sky-700">{hero.headlineHighlight}</span>{' '}
            {hero.headlineEnd}
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-8 max-w-xl">
            {hero.intro}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href={projects.length ? '#projects' : '#team'} className="inline-flex items-center gap-3 px-5 py-3 rounded-sm bg-slate-900 text-white font-semibold hover:bg-sky-700">
              {projects.length ? 'View projects' : 'Meet the team'}
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a href="#mission-vision" className="font-semibold text-slate-800 underline underline-offset-4 decoration-sky-700 hover:text-sky-700">
              {hero.secondaryCta}
            </a>
          </div>
        </div>
        <div ref={modelRef} className="lg:col-span-5 h-[min(88vw,420px)] lg:h-[500px] min-w-0 relative">
          <Suspense fallback={<span role="status" className="absolute inset-0 flex items-center justify-center text-slate-600">Loading 3D model…</span>}>
            <HeroCanvas active={visible && !reduceMotion} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
