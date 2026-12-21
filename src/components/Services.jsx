import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowLeft, Plus, Minus } from 'lucide-react';
import strategyImg from '../assets/images/strategy_session.webp';
import governanceImg from '../assets/images/dubai_glass.webp';
import taxImg from '../assets/images/dubai_skyline.webp';
import logisticsImg from '../assets/images/logistics_port.webp';
import { EditorialReveal, EDITORIAL_EASE } from './MotionPrimitives';

const SERVICE_IMAGES = {
  'strategy-finance': strategyImg,
  'transactions-value': governanceImg,
  'tax-advisory': taxImg,
  'finance-transformation': strategyImg,
  'logistics-supply-chain': logisticsImg,
};

export default function Services({ onSelectService }) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const shouldReduceMotion = useReducedMotion();
  const services = t('services.items', { returnObjects: true });
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState(0);

  const activeService = Array.isArray(services) ? services[activeIndex] : null;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const handleConsultClick = (serviceId) => {
    if (onSelectService) {
      onSelectService(serviceId);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="services" className="section-pad bg-[#F7F4EC] text-[#14243A]">
      <div className="editorial-container">
        <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 md:pb-16 border-b border-[#E7E2D7]">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C9A85F]" />
              <span className="text-xs font-semibold uppercase tracking-eyebrow text-[#9A7A39]">
                {t('services.eyebrow')}
              </span>
            </div>
            <h2 className="font-editorial text-section-display text-[#0B203B]">
              {t('services.heading')}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[#687487] text-base md:text-lg lg:text-end">
              {t('services.subtitle')}
            </p>
          </div>
        </EditorialReveal>

        {/* Desktop Interactive Split Showcase */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12 pt-10 items-start">
          {/* Numbered Service Rows (7 cols) */}
          <div className="lg:col-span-7 divide-y divide-[#E7E2D7] border-b border-[#E7E2D7]">
            {Array.isArray(services) &&
              services.map((service, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className="py-7 transition-colors duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-expanded={isSelected}
                      className="w-full text-start flex items-baseline justify-between gap-6 cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-6">
                        <span
                          className={`text-xs font-semibold tracking-widest transition-colors ${
                            isSelected ? 'text-[#C9A85F]' : 'text-[#687487]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <h3
                          className={`font-editorial text-3xl xl:text-4xl transition-colors duration-200 ${
                            isSelected
                              ? 'text-[#0B203B]'
                              : 'text-[#687487] group-hover:text-[#0B203B]'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      <span
                        className={`text-xs font-medium uppercase tracking-wider transition-colors ${
                          isSelected ? 'text-[#C9A85F]' : 'text-[#687487]'
                        }`}
                      >
                        {isSelected ? '—' : '+'}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="ps-10 pt-4 space-y-5">
                            <p className="text-[#687487] text-base max-w-xl leading-relaxed">
                              {service.summary}
                            </p>

                            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 pt-1">
                              {service.capabilities.map((cap, capIdx) => (
                                <li
                                  key={capIdx}
                                  className="text-sm text-[#14243A] flex items-center gap-2.5"
                                >
                                  <span className="w-1.5 h-1.5 bg-[#C9A85F] shrink-0" />
                                  <span>{cap}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="pt-2">
                              <button
                                type="button"
                                onClick={() => handleConsultClick(service.id)}
                                className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#0B203B] border-b border-[#C9A85F] pb-1 hover:text-[#9A7A39] transition-colors cursor-pointer"
                              >
                                <span>{t('services.ctaLabel')}</span>
                                <ArrowIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
          </div>

          {/* Sticky Architectural Image & Context Panel (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            {activeService && (
              <div className="border border-[#E7E2D7] bg-white p-3">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#0B203B]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeService.id}
                      src={SERVICE_IMAGES[activeService.id]}
                      alt={activeService.imageAlt}
                      loading="lazy"
                      initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="w-full h-full object-cover photo-editorial"
                    />
                  </AnimatePresence>
                </div>
                <div className="pt-4 pb-2 px-2 flex items-center justify-between text-xs text-[#687487]">
                  <span className="font-semibold text-[#0B203B]">
                    {activeService.number} — {activeService.title}
                  </span>
                  <span className="text-[#C9A85F]">VERIDION</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile & Tablet Accessible Accordion */}
        <div className="lg:hidden divide-y divide-[#E7E2D7] border-b border-[#E7E2D7]">
          {Array.isArray(services) &&
            services.map((service, idx) => {
              const isOpen = mobileOpenIndex === idx;
              return (
                <div key={service.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setMobileOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-start cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-semibold text-[#C9A85F]">
                        {service.number}
                      </span>
                      <h3 className="font-editorial text-2xl sm:text-3xl text-[#0B203B]">
                        {service.title}
                      </h3>
                    </div>
                    <span className="text-[#0B203B] shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 space-y-4">
                          <div className="aspect-[16/10] overflow-hidden border border-[#E7E2D7]">
                            <img
                              src={SERVICE_IMAGES[service.id]}
                              alt={service.imageAlt}
                              loading="lazy"
                              className="w-full h-full object-cover photo-editorial"
                            />
                          </div>
                          <p className="text-sm text-[#687487] leading-relaxed">
                            {service.summary}
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {service.capabilities.map((cap, capIdx) => (
                              <li
                                key={capIdx}
                                className="text-sm text-[#14243A] flex items-center gap-2"
                              >
                                <span className="w-1.5 h-1.5 bg-[#C9A85F] shrink-0" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => handleConsultClick(service.id)}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B203B] border-b border-[#C9A85F] pb-1 cursor-pointer"
                          >
                            <span>{t('services.ctaLabel')}</span>
                            <ArrowIcon className="w-4 h-4" />
                          </button>
                        </div>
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
