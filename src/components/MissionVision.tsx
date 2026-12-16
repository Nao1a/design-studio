import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
const DNADualCanvas = React.lazy(() => import('./DNACanvas').then((m) => ({ default: m.DNADualCanvas })));

export const MissionVision: React.FC = () => {
  const { siteContent } = useSiteData();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const hasEntered = useInView(sectionRef, { once: true, margin: '180px' });
  const isInView = useInView(sectionRef, { once: false, margin: '0px' });

  return (
    <section id="mission-vision" className="relative py-20 lg:py-28 bg-[#FAFAFA]">
      {/* DNA models — rendered symmetrically with a shared canvas */}
      <div
        ref={sectionRef}
        className={`hidden xl:block absolute inset-x-0 top-16 bottom-16 pointer-events-none transition-opacity duration-500 ${
          isInView ? 'opacity-70' : 'opacity-0'
        }`}
      >
        {hasEntered && (
          <React.Suspense fallback={null}>
            <DNADualCanvas active={isInView && !reducedMotion} />
          </React.Suspense>
        )}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="section-label">{siteContent.missionVision.badge}</p>
          <h2 className="section-title mb-5">{siteContent.missionVision.headline}</h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            {siteContent.missionVision.subheadline}
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="py-7 border-t-2 border-sky-700 bg-[#FAFAFA]"
          >
            <h3 className="font-display font-medium text-2xl lg:text-3xl text-slate-900 mb-2">
              {siteContent.missionVision.mission?.title}
            </h3>
            <p className="text-base text-slate-500 mb-5">
              {siteContent.missionVision.mission?.subtitle}
            </p>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              {siteContent.missionVision.mission?.description}
            </p>
            <div className="space-y-3 pt-5 border-t border-slate-200/60">
              {siteContent.missionVision.mission?.points?.map((pt, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" />
                  <span className="text-base text-slate-700">{pt}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="py-7 border-t-2 border-sky-700 bg-[#FAFAFA]"
          >
            <h3 className="font-display font-medium text-2xl lg:text-3xl text-slate-900 mb-2">
              {siteContent.missionVision.vision?.title}
            </h3>
            <p className="text-base text-slate-500 mb-5">
              {siteContent.missionVision.vision?.subtitle}
            </p>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              {siteContent.missionVision.vision?.description}
            </p>
            <div className="space-y-3 pt-5 border-t border-slate-200/60">
              {siteContent.missionVision.vision?.points?.map((pt, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" />
                  <span className="text-base text-slate-700">{pt}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

