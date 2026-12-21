import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowLeft, Info, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { EditorialReveal } from './MotionPrimitives';

export default function Contact({ selectedService, onOpenPrivacy }) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [form, setForm] = useState({
    fullName: '',
    company: '',
    workEmail: '',
    service: selectedService || 'strategy-finance',
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = t('contact.errors.fullNameRequired');
    if (!form.company.trim()) next.company = t('contact.errors.companyRequired');
    if (!form.workEmail.trim()) {
      next.workEmail = t('contact.errors.emailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail.trim())) {
      next.workEmail = t('contact.errors.emailInvalid');
    }
    if (!form.message.trim()) next.message = t('contact.errors.messageRequired');
    if (!form.consent) next.consent = t('contact.errors.consentRequired');
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  const serviceKeys = [
    'strategy-finance',
    'transactions-value',
    'tax-advisory',
    'finance-transformation',
    'logistics-supply-chain',
    'general',
  ];

  return (
    <section id="contact" className="section-pad bg-[#F7F4EC] text-[#14243A]">
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Direct Partner Contact Details */}
        <EditorialReveal className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C9A85F]" />
              <span className="text-xs font-semibold uppercase tracking-eyebrow text-[#9A7A39]">
                {t('contact.eyebrow')}
              </span>
            </div>
            <h2 className="font-editorial text-section-display text-[#0B203B]">
              {t('contact.heading')}
            </h2>
            <p className="text-[#687487] text-base md:text-lg leading-relaxed">
              {t('contact.subtitle')}
            </p>
          </div>

          <div className="border-t border-[#E7E2D7] pt-7 space-y-6">
            <div className="flex items-start gap-4">
              <Mail className="w-4 h-4 text-[#C9A85F] mt-1 shrink-0" />
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-eyebrow text-[#687487]">
                  {t('contact.emailLabel')}
                </div>
                <a
                  href={`mailto:${siteConfig.email}`}
                  dir="ltr"
                  className="inline-block text-base font-medium text-[#0B203B] border-b border-[#C9A85F]/70 hover:text-[#9A7A39] transition-colors mt-1"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="w-4 h-4 text-[#C9A85F] mt-1 shrink-0" />
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-eyebrow text-[#687487]">
                  {t('contact.officeLabel')}
                </div>
                <p className="text-sm md:text-base text-[#14243A] mt-1 leading-relaxed">
                  {t('contact.officeAddress')}
                </p>
              </div>
            </div>
          </div>
        </EditorialReveal>

        {/* Right: Consultation Form */}
        <EditorialReveal delay={0.1} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white border border-[#E7E2D7] p-6 sm:p-8 md:p-10 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#14243A] mb-2"
                >
                  {t('contact.fullNameLabel')}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => {
                    setForm({ ...form, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                  }}
                  placeholder={t('contact.fullNamePlaceholder')}
                  className="w-full border border-[#E7E2D7] bg-[#F7F4EC]/40 px-4 py-3 text-sm text-[#14243A] placeholder:text-[#687487]/70 focus:border-[#0B203B] focus:bg-white focus:outline-none transition-colors"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#14243A] mb-2"
                >
                  {t('contact.companyLabel')}
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={form.company}
                  onChange={(e) => {
                    setForm({ ...form, company: e.target.value });
                    if (errors.company) setErrors({ ...errors, company: undefined });
                  }}
                  placeholder={t('contact.companyPlaceholder')}
                  className="w-full border border-[#E7E2D7] bg-[#F7F4EC]/40 px-4 py-3 text-sm text-[#14243A] placeholder:text-[#687487]/70 focus:border-[#0B203B] focus:bg-white focus:outline-none transition-colors"
                />
                {errors.company && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.company}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#14243A] mb-2"
                >
                  {t('contact.workEmailLabel')}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.workEmail}
                  onChange={(e) => {
                    setForm({ ...form, workEmail: e.target.value });
                    if (errors.workEmail) setErrors({ ...errors, workEmail: undefined });
                  }}
                  placeholder={t('contact.workEmailPlaceholder')}
                  className="w-full border border-[#E7E2D7] bg-[#F7F4EC]/40 px-4 py-3 text-sm text-[#14243A] placeholder:text-[#687487]/70 focus:border-[#0B203B] focus:bg-white focus:outline-none transition-colors"
                />
                {errors.workEmail && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.workEmail}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#14243A] mb-2"
                >
                  {t('contact.serviceLabel')}
                </label>
                <select
                  id="contact-service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full border border-[#E7E2D7] bg-[#F7F4EC]/40 px-4 py-3 text-sm text-[#14243A] focus:border-[#0B203B] focus:bg-white focus:outline-none transition-colors"
                >
                  {serviceKeys.map((key) => (
                    <option key={key} value={key}>
                      {t(`contact.serviceOptions.${key}`)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-[#14243A] mb-2"
              >
                {t('contact.messageLabel')}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: undefined });
                }}
                placeholder={t('contact.messagePlaceholder')}
                className="w-full border border-[#E7E2D7] bg-[#F7F4EC]/40 px-4 py-3 text-sm text-[#14243A] placeholder:text-[#687487]/70 focus:border-[#0B203B] focus:bg-white focus:outline-none transition-colors resize-y"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-700" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => {
                    setForm({ ...form, consent: e.target.checked });
                    if (errors.consent) setErrors({ ...errors, consent: undefined });
                  }}
                  className="mt-1 h-4 w-4 accent-[#0B203B] cursor-pointer shrink-0"
                />
                <span className="text-xs text-[#687487] leading-relaxed">
                  {t('contact.consentLabel')}{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="underline text-[#0B203B] hover:text-[#9A7A39] cursor-pointer"
                  >
                    {t('contact.privacyLink')}
                  </button>
                  .
                </span>
              </label>
              {errors.consent && (
                <p className="mt-1.5 text-xs text-red-700" role="alert">
                  {errors.consent}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#0B203B] text-white px-8 py-4 text-sm font-semibold transition-colors duration-200 hover:bg-[#102B4D] disabled:opacity-60 cursor-pointer"
            >
              <span>
                {submitting ? t('contact.submitting') : t('contact.submitButton')}
              </span>
              <ArrowIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </button>

            {submitted && (
              <div
                role="status"
                className="p-4 border border-[#C9A85F]/60 bg-[#F7F4EC] text-xs text-[#14243A] flex items-start gap-3 leading-relaxed"
              >
                <Info className="w-4 h-4 text-[#9A7A39] shrink-0 mt-0.5" />
                <span>{t('contact.demoNotice')}</span>
              </div>
            )}
          </form>
        </EditorialReveal>
      </div>
    </section>
  );
}
