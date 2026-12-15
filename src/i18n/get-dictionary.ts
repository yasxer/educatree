import 'server-only';
import type { Locale } from './config';
import type { Dictionary } from './dictionaries/fr';

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => import('./dictionaries/fr').then((m) => m.default),
  en: () => import('./dictionaries/en').then((m) => m.default),
  de: () => import('./dictionaries/de').then((m) => m.default),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
