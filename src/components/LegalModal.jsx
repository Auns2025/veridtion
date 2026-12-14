import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';

export default function LegalModal({ type, onClose }) {
  const { t } = useTranslation();

  useEffect(() => {
    if (!type) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [type, onClose]);

  const sections = type ? t(`legal.${type}.sections`, { returnObjects: true }) : [];

  return (
    <AnimatePresence>
      {type && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B203B]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#F7F4EC] text-[#14243A] border border-[#E7E2D7] p-6 sm:p-10 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E7E2D7]">
              <div>
                <span className="inline-block text-[11px] uppercase tracking-wider px-2.5 py-1 border border-[#C9A85F]/60 text-[#9A7A39] mb-3">
                  {t('legal.draftBadge')}
                </span>
                <h2
                  id="legal-modal-title"
                  className="font-editorial text-3xl sm:text-4xl text-[#0B203B]"
                >
                  {t(`legal.${type}.title`)}
                </h2>
                <p className="text-xs text-[#687487] mt-1">
                  {t(`legal.${type}.lastUpdated`)}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('legal.closeModal')}
                className="p-2 border border-[#E7E2D7] text-[#0B203B] hover:border-[#0B203B] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-6 space-y-6 text-sm leading-relaxed">
              <p className="text-[#14243A] font-medium">
                {t(`legal.${type}.intro`)}
              </p>

              {Array.isArray(sections) &&
                sections.map((sec, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <h3 className="font-editorial text-xl text-[#0B203B]">
                      {sec.heading}
                    </h3>
                    <p className="text-[#687487]">{sec.body}</p>
                  </div>
                ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
