import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Info } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { EDITORIAL_EASE } from './MotionPrimitives';

export default function WhatsAppButton() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const [showDemoNotice, setShowDemoNotice] = useState(false);

  const isConfigured = Boolean(siteConfig.whatsappNumber);
  const prefill = encodeURIComponent(t('whatsapp.prefillMessage'));
  const waUrl = isConfigured
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${prefill}`
    : null;

  const handleClick = (e) => {
    if (!isConfigured) {
      e.preventDefault();
      setShowDemoNotice((prev) => !prev);
    }
  };

  return (
    <div className="fixed bottom-5 end-5 md:bottom-7 md:end-7 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showDemoNotice && !isConfigured && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            role="status"
            className="w-72 sm:w-80 bg-[#0B203B] text-white border border-[#C9A85F]/60 p-4 shadow-2xl text-xs space-y-2"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 font-semibold text-[#C9A85F]">
                <Info className="w-3.5 h-3.5 shrink-0" />
                <span>{t('whatsapp.demoTitle')}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowDemoNotice(false)}
                aria-label={t('whatsapp.demoClose')}
                className="text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-white/80 leading-relaxed">
              {t('whatsapp.demoBody')}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={waUrl || '#contact'}
        target={isConfigured ? '_blank' : undefined}
        rel={isConfigured ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        aria-label={t('whatsapp.ariaLabel')}
        title={t('whatsapp.tooltip')}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8, ease: EDITORIAL_EASE }}
        className="group relative flex items-center justify-center w-13 h-13 bg-[#0B203B] text-white border border-[#C9A85F] shadow-[0_10px_28px_rgba(11,32,59,0.28)] transition-all duration-200 hover:bg-[#102B4D] hover:-translate-y-0.5 cursor-pointer"
      >
        {/* Tooltip on desktop hover */}
        <span className="pointer-events-none hidden md:block absolute end-full me-3 whitespace-nowrap bg-[#0B203B] text-white border border-white/15 px-3 py-1.5 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {t('whatsapp.tooltip')}
        </span>

        {/* Recognizable WhatsApp Vector Icon */}
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 fill-[#C9A85F]"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.97-.32-1.66-.62-2.92-1.26-4.82-4.21-4.97-4.4-.15-.2-1.19-1.58-1.19-3.02 0-1.44.75-2.15 1.02-2.44.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.33-.29.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.37 1.46.3.15.47.12.65-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
        </svg>
      </motion.a>
    </div>
  );
}
