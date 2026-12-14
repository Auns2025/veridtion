import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import { siteConfig } from '../config/siteConfig';
import { EDITORIAL_EASE } from './MotionPrimitives';

const NAV_ITEMS = [
  { id: 'home', key: 'nav.home' },
  { id: 'services', key: 'nav.services' },
  { id: 'approach', key: 'nav.approach' },
  { id: 'about', key: 'nav.about' },
  { id: 'faq', key: 'nav.faq' },
  { id: 'contact', key: 'nav.contact' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[60] focus:bg-[#C9A85F] focus:text-[#0B203B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        {t('nav.skipToContent')}
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B203B]/95 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(7,24,45,0.22)] py-3.5'
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        <div className="editorial-container flex items-center justify-between gap-4">
          {/* Temporary Typographic Wordmark (no invented brand symbol) */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="group flex items-center gap-3 text-white shrink-0"
            aria-label={siteConfig.companyName}
          >
            <span className="h-5 w-[2px] bg-[#C9A85F] transition-transform duration-300 group-hover:scale-y-110" />
            <span className="font-[Cormorant_Garamond] text-xl md:text-2xl font-semibold tracking-[0.22em] text-white">
              {siteConfig.wordmark}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {t(item.key)}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="absolute bottom-0 inset-x-0 h-[1.5px] bg-[#C9A85F]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <LanguageSwitcher />
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="group inline-flex items-center gap-2 border border-[#C9A85F] bg-[#C9A85F] text-[#0B203B] px-5 py-2.5 text-[13px] font-semibold transition-all duration-200 hover:bg-transparent hover:text-[#C9A85F]"
            >
              <span>{t('nav.bookConsultation')}</span>
              <ArrowIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-3">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              className="p-2 text-white hover:text-[#C9A85F] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-[#0B203B] pt-24 pb-10 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav className="flex flex-col border-t border-white/10" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`py-4 border-b border-white/10 font-editorial text-3xl flex items-center justify-between ${
                    activeSection === item.id ? 'text-[#C9A85F]' : 'text-white'
                  }`}
                >
                  <span>{t(item.key)}</span>
                  <span className="text-xs font-sans text-white/40">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="pt-8 space-y-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#C9A85F] text-[#0B203B] px-6 py-4 text-sm font-semibold"
              >
                <span>{t('nav.bookConsultation')}</span>
                <ArrowIcon className="w-4 h-4" />
              </a>
              <p className="text-xs text-white/50 text-center">
                {t('meta.draftBanner')}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
