import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import boardroomImg from '../assets/images/boardroom.webp';
import { EditorialReveal, ArchitecturalRule, EDITORIAL_EASE } from './MotionPrimitives';

export default function BusinessChallenges() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const items = t('challenges.items', { returnObjects: true });

  return (
    <section id="challenges" className="section-pad bg-[#F7F4EC] text-[#14243A]">
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Editorial Typographic Stack (7 cols) */}
        <div className="lg:col-span-7">
          <EditorialReveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-8 bg-[#C9A85F]" />
              <span className="text-xs font-semibold uppercase tracking-eyebrow text-[#9A7A39]">
                {t('challenges.eyebrow')}
              </span>
            </div>
          </EditorialReveal>

          <div className="border-t border-[#E7E2D7]">
            {Array.isArray(items) &&
              items.map((statement, idx) => (
                <motion.div
                  key={idx}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: EDITORIAL_EASE,
                  }}
                  className="py-5 md:py-7 border-b border-[#E7E2D7] flex items-baseline gap-6"
                >
                  <span className="text-xs font-medium text-[#C9A85F] shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="font-editorial text-2xl sm:text-3xl md:text-4xl text-[#14243A] leading-tight">
                    {statement}
                  </p>
                </motion.div>
              ))}
          </div>

          <EditorialReveal delay={0.25} className="pt-8 md:pt-10 flex items-center gap-5">
            <span className="h-10 w-[2px] bg-[#C9A85F]" />
            <p className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#0B203B]">
              {t('challenges.conclusion')}
            </p>
          </EditorialReveal>
        </div>

        {/* Authentic Executive Boardroom Photography (5 cols) */}
        <div className="lg:col-span-5">
          <EditorialReveal delay={0.15}>
            <div className="relative overflow-hidden border border-[#E7E2D7] bg-white">
              <img
                src={boardroomImg}
                alt={t('challenges.imageAlt')}
                loading="lazy"
                className="w-full aspect-[4/3] lg:aspect-[4/5] object-cover photo-editorial"
              />
            </div>
            <ArchitecturalRule className="mt-4" />
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
