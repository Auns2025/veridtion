import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BrandStatement() {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          delay: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion, i18n.language]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0B203B] text-white py-24 md:py-36 lg:py-44 overflow-hidden"
    >
      <div className="editorial-container relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div
            ref={lineRef}
            className="mx-auto h-px w-20 bg-[#C9A85F] origin-center"
          />
          <blockquote
            ref={quoteRef}
            className="font-editorial text-statement-display text-white"
          >
            {t('statement.quote')}
          </blockquote>
          <div className="mx-auto h-px w-10 bg-white/20" />
        </div>
      </div>
    </section>
  );
}
