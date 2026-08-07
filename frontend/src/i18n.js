import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import translationDE from './assets/locales/de/translation.json';
import translationEN from './assets/locales/en/translation.json';

i18n
  .use(LanguageDetector) // Detektuje jezik preglednika; podrazumijeva njemački ako nije podržan
  .use(initReactI18next)
  .init({
    resources: {
      de: { translation: translationDE },
      en: { translation: translationEN }
    },
    fallbackLng: 'de',    // Njemački kao rezervni jezik
    supportedLngs: ['de', 'en'],
    nonExplicitSupportedLngs: true,
    detection: {
      // Only detect from the browser itself — no persistence, so every
      // visit re-detects fresh rather than sticking to a stale choice.
      order: ['navigator'],
      caches: []
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;