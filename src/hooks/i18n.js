import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import ar from '../locales/ar.json';

const STORAGE_KEY = 'veridion_lang';

const getInitialLanguage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
};

export const applyDocumentLanguage = (lang) => {
  const isArabic = lang === 'ar';
  document.documentElement.lang = isArabic ? 'ar' : 'en';
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  document.title = isArabic
    ? 'فيريديون للاستشارات الاستراتيجية | الاستشارات المالية والأعمال — دبي'
    : 'Veridion Strategic Consulting FZCO | Strategic Finance & Business Advisory';

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute(
      'content',
      isArabic
        ? 'فيريديون للاستشارات الاستراتيجية ش.م.ح — استشارات مالية استراتيجية، حوكمة وضوابط، ضرائب ولوجستيات للشركات المتوسطة والعائلية في دبي والإمارات.'
        : 'Veridion Strategic Consulting FZCO — Partner-led strategic finance, governance, tax advisory, and logistics consulting for mid-sized and family businesses in Dubai and across the UAE.'
    );
  }
};

const initialLang = getInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

applyDocumentLanguage(initialLang);

i18n.on('languageChanged', (lng) => {
  try {
    localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // ignore storage errors
  }
  applyDocumentLanguage(lng);
});

export default i18n;
