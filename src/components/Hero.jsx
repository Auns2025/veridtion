import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowLeft } from 'lucide-react';
import heroDubaiImg from '../assets/images/dubai_hero.webp';
import { EDITORIAL_EASE } from './MotionPrimitives';

export default function Hero() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[94vh] bg-[#0B203B] text-white pt-28 pb-16 md:pt-36 md:pb-24 flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle architectural hairline grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px)',
          backgroundSize: '25% 100%',
        }}
      />

      <div className="editorial-container relative z-10 my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Editorial Typography Column */}
        <div className="lg:col-span-7 space-y-7 md:space-y-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#C9A85F]" />
            <span className="text-[11px] md:text-xs font-medium uppercase tracking-eyebrow text-[#C9A85F]">
              {t('hero.eyebrow')}
            </span>
          </motion.div>

          <h1 className="font-editorial text-hero-display text-white">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
              >
                {t('hero.headingLine1')}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
              >
                {t('hero.headingLine2')}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block text-[#C9A85F]"
                initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.28, ease: EDITORIAL_EASE }}
              >
                {t('hero.headingLine3')}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: EDITORIAL_EASE }}
            className="max-w-xl text-base md:text-lg text-white/80 leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.54, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="group inline-flex items-center gap-3 bg-[#C9A85F] text-[#0B203B] px-7 py-4 text-sm font-semibold transition-all duration-200 hover:bg-[#d8b872] cursor-pointer"
            >
              <span>{t('hero.primaryCta')}</span>
              <ArrowIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('services')}
              className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-4 text-sm font-medium transition-colors duration-200 hover:border-[#C9A85F] hover:text-[#C9A85F] cursor-pointer"
            >
              <span>{t('hero.secondaryCta')}</span>
            </button>
          </motion.div>
        </div>

        {/* Architectural Photography Column */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.6 }
            }
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            transition={{ duration: 1.05, delay: 0.2, ease: EDITORIAL_EASE }}
            className="relative aspect-[4/5] md:aspect-[16/10] lg:aspect-[4/5] overflow-hidden border border-white/15 bg-[#102B4D]"
          >
            <motion.img
              src={heroDubaiImg}
              alt={t('hero.imageAlt')}
              loading="eager"
              fetchPriority="high"
              style={shouldReduceMotion ? undefined : { y: imageY }}
              className="w-full h-[112%] object-cover object-center photo-editorial"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B203B]/70 via-transparent to-[#0B203B]/20"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-4 inset-x-4 h-px bg-[#C9A85F]/60"
            />
          </motion.div>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div className="editorial-container relative z-10 pt-10 flex items-center justify-between border-t border-white/10 mt-10">
        <button
          type="button"
          onClick={() => scrollTo('challenges')}
          className="group inline-flex items-center gap-3 text-xs uppercase tracking-eyebrow text-white/60 hover:text-[#C9A85F] transition-colors cursor-pointer"
        >
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-7 h-7 border border-white/20 group-hover:border-[#C9A85F]"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
          <span>{t('hero.scrollCue')}</span>
        </button>

        <span className="hidden sm:inline-block text-[11px] text-white/45">
          {t('meta.draftBanner')}
        </span>
      </div>
    </section>
  );
}
