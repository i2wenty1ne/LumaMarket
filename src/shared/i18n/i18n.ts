import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import { resources } from '@/shared/i18n/resources';

i18next.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  fallbackLng: 'ru',
  interpolation: {
    escapeValue: false,
  },
  lng: 'ru',
  resources,
});

export { i18next };
