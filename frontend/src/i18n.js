import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationDE from './assets/locales/de/translation.json';
import translationEN from './assets/locales/en/translation.json';

i18n
  .use(initReactI18next) // Koristimo samo React i18next, bez detektora
  .init({
    resources: {
      de: { translation: translationDE },
      en: { translation: translationEN }
    },
    lng: 'de',            // Fiksirano na Njemački
    fallbackLng: 'de',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;