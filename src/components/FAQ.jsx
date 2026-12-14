import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { EditorialReveal, EDITORIAL_EASE } from './MotionPrimitives';

export default function FAQ() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const items = t('faq.items', { returnObjects: true });
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-pad bg-white text-[#14243A] border-b border-[#E7E2D7]">
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Sticky Left Column */}
        <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#C9A85F]" />
            <span className="text-xs font-semibold uppercase tracking-eyebrow text-[#9A7A39]">
              {t('faq.eyebrow')}
            </span>
          </div>
          <h2 className="font-editorial text-section-display text-[#0B203B]">
            {t('faq.heading')}
          </h2>
        </EditorialReveal>

        {/* Accessible Accordion */}
        <div className="lg:col-span-8 divide-y divide-[#E7E2D7] border-t border-b border-[#E7E2D7]">
          {Array.isArray(items) &&
            items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="py-5 md:py-6">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    id={`faq-trigger-${idx}`}
                    className="w-full flex items-center justify-between gap-6 text-start cursor-pointer group"
                  >
                    <span
                      className={`font-editorial text-xl sm:text-2xl transition-colors duration-200 ${
                        isOpen
                          ? 'text-[#0B203B]'
                          : 'text-[#14243A] group-hover:text-[#0B203B]'
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-7 h-7 flex items-center justify-center border transition-colors shrink-0 ${
                        isOpen
                          ? 'border-[#C9A85F] text-[#9A7A39]'
                          : 'border-[#E7E2D7] text-[#687487] group-hover:border-[#0B203B]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${idx}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${idx}`}
                        initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 text-[#687487] text-sm md:text-base leading-relaxed max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
