import { useTranslation } from 'react-i18next';
import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Footer({ onOpenLegal, onSelectService }) {
  const { t } = useTranslation();
  const services = t('services.items', { returnObjects: true });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B203B] text-white pt-16 pb-10 border-t border-white/10">
      <div className="editorial-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/15">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-5 w-[2px] bg-[#C9A85F]" />
              <span className="font-[Cormorant_Garamond] text-2xl font-semibold tracking-[0.22em] text-white">
                {siteConfig.wordmark}
              </span>
            </div>

            <p className="font-editorial text-2xl md:text-3xl text-white/90 whitespace-pre-line leading-snug">
              {t('footer.tagline')}
            </p>

          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-[#C9A85F]">
              {t('footer.navigationTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {['home', 'services', 'approach', 'about', 'faq', 'contact'].map(
                (id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(id);
                      }}
                      className="hover:text-[#C9A85F] transition-colors"
                    >
                      {t(`nav.${id}`)}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Service Links */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-[#C9A85F]">
              {t('footer.servicesTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {Array.isArray(services) &&
                services.map((srv) => (
                  <li key={srv.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (onSelectService) onSelectService(srv.id);
                        scrollTo('services');
                      }}
                      className="text-start hover:text-[#C9A85F] transition-colors cursor-pointer"
                    >
                      {srv.title}
                    </button>
                  </li>
                ))}
            </ul>
          </div>

          {/* Office & Back to top */}
          <div className="md:col-span-3 space-y-4 flex flex-col justify-between">
            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-[#C9A85F]">
                {t('footer.contactTitle')}
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                {t('contact.officeAddress')}
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                dir="ltr"
                className="inline-block text-sm text-white hover:text-[#C9A85F] border-b border-white/25 pb-0.5 transition-colors"
              >
                {siteConfig.email}
              </a>
            </div>

            {/* <div className="pt-4">
              <button
                type="button"
                onClick={() => scrollTo('home')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-eyebrow text-white/70 hover:text-[#C9A85F] transition-colors cursor-pointer"
              >
                <span>{t('footer.backToTop')}</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div> */}
          </div>
        </div>

        {/* Disclaimer & Legal Bar */}
        <div className="pt-8 space-y-5">
          {/* <p className="text-xs text-white/55 max-w-4xl leading-relaxed">
            {t('footer.disclaimer')}
          </p> */}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/60">
            <span>{t('footer.copyright')}</span>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#C9A85F] underline underline-offset-4 transition-colors cursor-pointer"
              >
                {t('footer.privacy')}
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[#C9A85F] underline underline-offset-4 transition-colors cursor-pointer"
              >
                {t('footer.terms')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
