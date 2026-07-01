import { makeAutoObservable } from 'mobx';

import type { Locale } from '@/features/catalog/model/product';

import { i18next } from '@/shared/i18n/i18n';

export class LocaleStore {
  currentLocale: Locale = 'ru';

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  setLocale(locale: Locale) {
    this.currentLocale = locale;
    i18next.changeLanguage(locale);
  }
}
