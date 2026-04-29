import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

const Languages = ['en', 'ru'];

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: false, // Дар вақти сохтан метавонед true монед
    supportedLngs: Languages, // Ба ҷои whitelist акнун supportedLngs истифода мешавад

    backend: {
      // Роҳ ба файлҳои тарҷума дар папкаи public
      loadPath: '/locales/{{lng}}/translation.json',
    },

    interpolation: {
      escapeValue: false, 
    }
  });

export default i18n;