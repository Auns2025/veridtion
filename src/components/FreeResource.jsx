import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Info } from 'lucide-react';
import { EditorialReveal } from './MotionPrimitives';

export default function FreeResource({ onOpenPrivacy }) {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t('resource.errors.nameRequired');
    if (!form.email.trim()) {
      next.email = t('resource.errors.emailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = t('resource.errors.emailInvalid');
    }
    if (!form.company.trim()) next.company = t('resource.errors.companyRequired');
    if (!form.consent) next.consent = t('resource.errors.consentRequired');
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <section className="section-pad bg-[#F7F4EC] text-[#14243A] border-b border-[#E7E2D7]">
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Editorial Heading */}
        <EditorialReveal className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#C9A85F]" />
            <span className="text-xs font-semibold uppercase tracking-eyebrow text-[#9A7A39]">
              {t('resource.eyebrow')}
            </span>
          </div>
          <h2 className="font-editorial text-section-display text-[#0B203B]">
            {t('resource.heading')}
          </h2>
          <p className="text-[#687487] text-base md:text-lg leading-relaxed">
            {t('resource.subtitle')}
          </p>
          <span className="inline-block text-[11px] uppercase tracking-wider px-3 py-1 border border-[#E7E2D7] bg-white text-[#687487]">
            {t('resource.demoBadge')}
          </span>
        </EditorialReveal>

        {/* Minimal Editorial Form */}
        <EditorialReveal delay={0.1} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white border border-[#E7E2D7] p-6 sm:p-8 md:p-10 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="resource-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#14243A] mb-2"
                >
                  {t('resource.nameLabel')}
                </label>
                <input
                  id="resource-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder={t('resource.namePlaceholder')}
                  className="w-full border border-[#E7E2D7] bg-[#F7F4EC]/40 px-4 py-3 text-sm text-[#14243A] placeholder:text-[#687487]/70 focus:border-[#0B203B] focus:bg-white focus:outline-none transition-colors"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="resource-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#14243A] mb-2"
                >
                  {t('resource.emailLabel')}
                </label>
                <input
                  id="resource-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder={t('resource.emailPlaceholder')}
                  className="w-full border border-[#E7E2D7] bg-[#F7F4EC]/40 px-4 py-3 text-sm text-[#14243A] placeholder:text-[#687487]/70 focus:border-[#0B203B] focus:bg-white focus:outline-none transition-colors"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="resource-company"
                className="block text-xs font-semibold uppercase tracking-wider text-[#14243A] mb-2"
              >
                {t('resource.companyLabel')}
              </label>
              <input
                id="resource-company"
                type="text"
                value={form.company}
                onChange={(e) => {
                  setForm({ ...form, company: e.target.value });
                  if (errors.company) setErrors({ ...errors, company: undefined });
                }}
                placeholder={t('resource.companyPlaceholder')}
                className="w-full border border-[#E7E2D7] bg-[#F7F4EC]/40 px-4 py-3 text-sm text-[#14243A] placeholder:text-[#687487]/70 focus:border-[#0B203B] focus:bg-white focus:outline-none transition-colors"
              />
              {errors.company && (
                <p className="mt-1.5 text-xs text-red-700" role="alert">
                  {errors.company}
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
                  {t('resource.consentLabel')}{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="underline text-[#0B203B] hover:text-[#9A7A39] cursor-pointer"
                  >
                    {t('resource.privacyLink')}
                  </button>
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
              className="w-full sm:w-auto bg-[#0B203B] text-white px-8 py-4 text-sm font-semibold transition-colors duration-200 hover:bg-[#102B4D] cursor-pointer"
            >
              {t('resource.submitButton')}
            </button>

            {submitted && (
              <div
                role="status"
                className="p-4 border border-[#C9A85F]/60 bg-[#F7F4EC] text-xs text-[#14243A] flex items-start gap-3 leading-relaxed"
              >
                <Info className="w-4 h-4 text-[#9A7A39] shrink-0 mt-0.5" />
                <span>{t('resource.demoNotice')}</span>
              </div>
            )}
          </form>
        </EditorialReveal>
      </div>
    </section>
  );
}
