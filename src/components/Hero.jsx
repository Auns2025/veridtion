
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

import {
  ArrowDown,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

import heroDubaiImg from '../assets/images/office.jpeg';
import { EDITORIAL_EASE } from './MotionPrimitives';

export default function Hero() {
  const { t, i18n } = useTranslation();

  const isRtl = i18n.dir() === 'rtl';
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', '10%']
  );

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const scrollTo = (id) => {
    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      dir={isRtl ? 'rtl' : 'ltr'}
      className="relative min-h-[94vh] bg-[#0B203B] text-white pt-28 pb-12 md:pt-36 md:pb-16 flex flex-col justify-between overflow-hidden"
    >

      {/* Architectural Background Grid */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px)',
          backgroundSize: '25% 100%',
        }}
      />

      {/* Main Hero Container */}

      <div
        className="
          relative z-10
          my-auto mx-auto
          w-full max-w-[1600px]
          px-6 sm:px-8 md:px-10 lg:px-14 xl:px-20
          grid grid-cols-1
          lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)]
          gap-10 lg:gap-10 xl:gap-14
          items-center
        "
      >

        {/* LEFT SIDE — TEXT 42% */}

        <div className="min-w-0 space-y-7 md:space-y-8">

          {/* Eyebrow */}

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 14 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: EDITORIAL_EASE,
            }}
            className="flex items-center gap-3"
          >

            <span className="h-px w-8 shrink-0 bg-[#C9A85F]" />

            <span
              className={`text-[11px] md:text-xs font-medium text-[#C9A85F] ${
                isRtl
                  ? 'tracking-normal'
                  : 'uppercase tracking-eyebrow'
              }`}
            >
              {t('hero.eyebrow')}
            </span>

          </motion.div>

          {/* Main Heading */}

          <h1 className="font-editorial text-hero-display text-white">

            {/* Heading Line 1 */}

            <span className="block overflow-hidden">

              <motion.span
                className="block"
                initial={
                  shouldReduceMotion
                    ? false
                    : { y: '105%', opacity: 0 }
                }
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.08,
                  ease: EDITORIAL_EASE,
                }}
              >
                {t('hero.headingLine1')}
              </motion.span>

            </span>

            {/* Heading Line 2 */}

            <span className="block overflow-hidden">

              <motion.span
                className="block"
                initial={
                  shouldReduceMotion
                    ? false
                    : { y: '105%', opacity: 0 }
                }
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.18,
                  ease: EDITORIAL_EASE,
                }}
              >
                {t('hero.headingLine2')}
              </motion.span>

            </span>

            {/* Gold Heading Line */}

            <span className="block overflow-hidden">

              <motion.span
                className="block text-[#C9A85F]"
                initial={
                  shouldReduceMotion
                    ? false
                    : { y: '105%', opacity: 0 }
                }
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.28,
                  ease: EDITORIAL_EASE,
                }}
              >
                {t('hero.headingLine3')}
              </motion.span>

            </span>

          </h1>

          {/* Hero Description */}

          <motion.p
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 16 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.42,
              ease: EDITORIAL_EASE,
            }}
            className="max-w-xl text-base md:text-lg text-white/80 leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* CTA Buttons */}

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 16 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.54,
              ease: EDITORIAL_EASE,
            }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >

            {/* Primary Button */}

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="
                group inline-flex items-center
                justify-center gap-3
                bg-[#C9A85F] text-[#0B203B]
                px-7 py-4
                text-sm font-semibold
                transition-all duration-300
                hover:bg-[#d8b872]
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#C9A85F]
                cursor-pointer
              "
            >

              <span>{t('hero.primaryCta')}</span>

              <ArrowIcon
                aria-hidden="true"
                className="
                  w-4 h-4 shrink-0
                  transition-transform duration-300
                  group-hover:translate-x-1
                  rtl:group-hover:-translate-x-1
                "
              />

            </button>

            {/* Secondary Button */}

            <button
              type="button"
              onClick={() => scrollTo('services')}
              className="
                inline-flex items-center
                justify-center gap-2
                border border-white/30
                text-white
                px-7 py-4
                text-sm font-medium
                transition-colors duration-300
                hover:border-[#C9A85F]
                hover:text-[#C9A85F]
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#C9A85F]
                cursor-pointer
              "
            >
              <span>{t('hero.secondaryCta')}</span>
            </button>

          </motion.div>

        </div>

        {/* RIGHT SIDE — IMAGE 58% */}

        <div className="relative w-full min-w-0">

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    clipPath: 'inset(100% 0% 0% 0%)',
                    opacity: 0.6,
                  }
            }
            animate={{
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
            }}
            transition={{
              duration: 1.05,
              delay: 0.2,
              ease: EDITORIAL_EASE,
            }}
            className="
              relative
              w-full
              aspect-[4/3]
              md:aspect-[16/10]
              lg:aspect-[16/11]
              overflow-hidden
              border border-white/15
              bg-[#102B4D]
            "
          >

            {/* Office Photography */}

            <motion.img
              src={heroDubaiImg}
              alt={t('hero.imageAlt')}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              style={
                shouldReduceMotion
                  ? undefined
                  : { y: imageY }
              }
              className="
                absolute
                inset-x-0
                -top-[14%]
                w-full
                h-[114%]
                object-cover
                object-center
                photo-editorial
              "
            />

            {/* Subtle Image Overlay */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0
                bg-gradient-to-t
                from-[#0B203B]/40
                via-transparent
                to-[#0B203B]/10
              "
            />

            {/* Gold Architectural Line */}

            <div
              aria-hidden="true"
              className="
                absolute bottom-5
                inset-x-5
                h-px
                bg-[#C9A85F]/60
              "
            />

          </motion.div>

        </div>

      </div>

      {/* Bottom Scroll Indicator */}

      <div
        className="
          relative z-10
          mx-auto
          w-full max-w-[1600px]
          px-6 sm:px-8 md:px-10 lg:px-14 xl:px-20
          mt-12 md:mt-16
        "
      >

        <div className="flex items-center justify-between gap-5 border-t border-white/10 pt-7">

          <button
            type="button"
            onClick={() => scrollTo('challenges')}
            className="
              group inline-flex items-center gap-3
              text-xs text-white/60
              hover:text-[#C9A85F]
              transition-colors
              cursor-pointer
            "
          >

            <motion.span
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, 4, 0] }
              }
              transition={{
                duration: 2.2,
                repeat: shouldReduceMotion ? 0 : Infinity,
                ease: 'easeInOut',
              }}
              className="
                inline-flex items-center
                justify-center
                w-8 h-8
                border border-white/20
                group-hover:border-[#C9A85F]
              "
            >

              <ArrowDown
                aria-hidden="true"
                className="w-3.5 h-3.5"
              />

            </motion.span>

            <span
              className={
                isRtl
                  ? 'tracking-normal'
                  : 'uppercase tracking-eyebrow'
              }
            >
              {t('hero.scrollCue')}
            </span>

          </button>

          

        </div>

      </div>

    </section>
  );
}
