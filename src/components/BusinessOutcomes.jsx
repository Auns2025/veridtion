import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { EditorialReveal, EDITORIAL_EASE } from './MotionPrimitives';

export default function BusinessOutcomes() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const items = t('outcomes.items', { returnObjects: true });

  return (
    <section className="section-pad bg-white text-[#14243A] border-y border-[#E7E2D7]">
      <div className="editorial-container">
        <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 md:pb-16 border-b border-[#E7E2D7]">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C9A85F]" />
              <span className="text-xs font-semibold uppercase tracking-eyebrow text-[#9A7A39]">
                {t('outcomes.eyebrow')}
              </span>
            </div>
            <h2 className="font-editorial text-section-display text-[#0B203B]">
              {t('outcomes.heading')}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[#687487] text-base md:text-lg lg:text-end">
              {t('outcomes.subtitle')}
            </p>
          </div>
        </EditorialReveal>

        {/* Horizontal 5-column architectural grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-[#E7E2D7]">
          {Array.isArray(items) &&
            items.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="group relative py-8 sm:px-6 first:ps-0 last:pe-0 flex flex-col justify-between min-h-[170px] transition-colors duration-200 hover:bg-[#F7F4EC]/50"
              >
                <span className="text-xs font-semibold tracking-widest text-[#C9A85F]">
                  {item.number}
                </span>
                <h3 className="font-editorial text-2xl md:text-[26px] text-[#0B203B] leading-snug pt-6 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                  {item.title}
                </h3>
                <span className="block h-[1.5px] w-0 bg-[#C9A85F] transition-all duration-300 group-hover:w-12 mt-4" />
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
