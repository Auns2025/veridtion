import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EditorialReveal } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export default function Approach() {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);
  const steps = t('approach.steps', { returnObjects: true });

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current || !progressLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 65%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion, i18n.language]);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="section-pad bg-white text-[#14243A] border-b border-[#E7E2D7]"
    >
      <div className="editorial-container">
        <EditorialReveal className="max-w-3xl pb-14 md:pb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#C9A85F]" />
            <span className="text-xs font-semibold uppercase tracking-eyebrow text-[#9A7A39]">
              {t('approach.eyebrow')}
            </span>
          </div>
          <h2 className="font-editorial text-section-display text-[#0B203B]">
            {t('approach.heading')}
          </h2>
        </EditorialReveal>

        {/* Progressive Timeline */}
        <div className="relative">
          {/* Base hairline & animated gold progress line (desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-3 inset-x-0 h-px bg-[#E7E2D7]"
          />
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="hidden md:block absolute top-3 inset-x-0 h-[1.5px] bg-[#C9A85F] origin-left rtl:origin-right"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {Array.isArray(steps) &&
              steps.map((step, idx) => (
                <EditorialReveal
                  key={step.number}
                  delay={idx * 0.1}
                  className="relative pt-8 md:pt-12 border-t md:border-t-0 border-[#E7E2D7]"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className="hidden md:flex items-center justify-center absolute top-[5px] start-0 w-3.5 h-3.5 bg-white border-[1.5px] border-[#C9A85F]"
                  />

                  <span className="block text-xs font-semibold tracking-widest text-[#C9A85F] mb-3">
                    {step.number}
                  </span>
                  <h3 className="font-editorial text-3xl md:text-[34px] text-[#0B203B] mb-4">
                    {step.title}
                  </h3>
                  <p className="text-[#687487] text-base leading-relaxed max-w-sm">
                    {step.description}
                  </p>
                </EditorialReveal>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
