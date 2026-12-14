
import { useTranslation } from 'react-i18next';
import strategyImg from '../assets/images/strategy_session.webp';
import { EditorialReveal } from './MotionPrimitives';

export default function About() {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.dir() === 'rtl';

  const principles = t('about.principles', {
    returnObjects: true,
  });

  const metrics = t('about.metrics', {
    returnObjects: true,
  });

  return (
    <section
      id="about"
      dir={isArabic ? 'rtl' : 'ltr'}
      className="relative overflow-hidden bg-[#102B4D] text-white py-20 md:py-28 lg:py-32"
    >
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">

        {/* Section Heading */}
        <EditorialReveal className="mb-12 md:mb-16">

          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-[#C9A85F]" />

            <span
              className={`text-[12px] font-semibold text-[#C9A85F] ${
                isArabic
                  ? 'tracking-normal'
                  : 'uppercase tracking-[0.22em]'
              }`}
            >
              {t('about.eyebrow')}
            </span>
          </div>

          <h2 className="font-editorial max-w-5xl text-[clamp(42px,5.5vw,84px)] font-medium leading-[1.08] text-white">
            {t('about.heading')}
          </h2>

        </EditorialReveal>

        {/* Main Editorial Layout */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20">

          {/* Large Photography */}
          <EditorialReveal className="lg:col-span-6">

            <div className="group relative h-full min-h-[360px] overflow-hidden md:min-h-[460px]">

              <img
                src={strategyImg}
                alt={t('about.imageAlt')}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07182D]/25 to-transparent"
              />

              <span
                aria-hidden="true"
                className="absolute bottom-0 start-0 h-[3px] w-24 bg-[#C9A85F]"
              />

            </div>

          </EditorialReveal>

          {/* Core Principles */}
          <div className="flex flex-col justify-center lg:col-span-6">

            {Array.isArray(principles) &&
              principles.map((item, idx) => (
                <EditorialReveal
                  key={idx}
                  delay={idx * 0.12}
                  className="group border-b border-white/15 py-7 first:pt-0 last:border-b-0 last:pb-0 md:py-9"
                >

                  <div className="grid grid-cols-[36px_minmax(0,1fr)] gap-4">

                    <span className="pt-2 text-xs font-semibold tabular-nums text-[#C9A85F]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <div>

                      <h3 className="font-editorial mb-3 text-[32px] font-medium leading-tight text-white transition-colors duration-300 group-hover:text-[#C9A85F] md:text-[38px]">
                        {item.title}
                      </h3>

                      <p className="max-w-[520px] text-[16px] font-normal leading-[1.8] text-white/80 md:text-[17px]">
                        {item.description}
                      </p>

                    </div>

                  </div>

                </EditorialReveal>
              ))}

          </div>

        </div>

        {/* Experience Statistics */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-y border-white/20 py-10 sm:grid-cols-2 md:mt-20 md:py-14 lg:gap-16">

          {Array.isArray(metrics) &&
            metrics.map((metric, idx) => (
              <EditorialReveal
                key={idx}
                delay={idx * 0.12}
                className={`${
                  idx > 0
                    ? 'border-t border-white/15 pt-8 sm:border-s sm:border-t-0 sm:ps-12 sm:pt-0'
                    : ''
                }`}
              >

                <div className="font-editorial text-[clamp(56px,6vw,96px)] font-medium leading-none text-[#C9A85F]">
                  {metric.value}
                </div>

                <p className="mt-5 max-w-md text-[17px] font-medium leading-relaxed text-white md:text-[19px]">
                  {metric.label}
                </p>

                <p className="mt-2 max-w-md text-[14px] leading-relaxed text-white/65">
                  {metric.detail}
                </p>

              </EditorialReveal>
            ))}

        </div>

        {/* Professional Credentials */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-14 md:grid-cols-2 lg:gap-16">

          <EditorialReveal>

            <h4
              className={`mb-4 text-[12px] font-semibold text-[#C9A85F] ${
                isArabic
                  ? 'tracking-normal'
                  : 'uppercase tracking-[0.18em]'
              }`}
            >
              {t('about.sectorsLabel')}
            </h4>

            <p className="text-[17px] leading-[1.8] text-white/85">
              {t('about.sectors')}
            </p>

          </EditorialReveal>

          <EditorialReveal delay={0.1}>

            <h4
              className={`mb-4 text-[12px] font-semibold text-[#C9A85F] ${
                isArabic
                  ? 'tracking-normal'
                  : 'uppercase tracking-[0.18em]'
              }`}
            >
              {t('about.credentialsLabel')}
            </h4>

            <p className="text-[16px] leading-[1.9] text-white/80">
              {t('about.credentials')}
            </p>

          </EditorialReveal>

        </div>

        

      </div>
    </section>
  );
}
