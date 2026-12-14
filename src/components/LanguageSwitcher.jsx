import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher({ className = '', onSwitch }) {
  const { i18n } = useTranslation();
  const current = i18n.language === 'ar' ? 'ar' : 'en';

  const handleChange = (lang) => {
    if (lang !== current) {
      i18n.changeLanguage(lang);
      if (onSwitch) onSwitch(lang);
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-2 text-xs font-medium tracking-wider ${className}`}
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => handleChange('en')}
        aria-pressed={current === 'en'}
        className={`px-1.5 py-1 transition-colors duration-200 cursor-pointer ${
          current === 'en'
            ? 'text-[#C9A85F] font-semibold'
            : 'text-white/70 hover:text-white'
        }`}
      >
        EN
      </button>
      <span className="text-white/30 select-none" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        onClick={() => handleChange('ar')}
        aria-pressed={current === 'ar'}
        className={`px-1.5 py-1 transition-colors duration-200 cursor-pointer font-[IBM_Plex_Sans_Arabic] ${
          current === 'ar'
            ? 'text-[#C9A85F] font-semibold'
            : 'text-white/70 hover:text-white'
        }`}
      >
        العربية
      </button>
    </div>
  );
}
