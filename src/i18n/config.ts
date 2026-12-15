export const locales = ['fr', 'en', 'de'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';
export const LOCALE_COOKIE = 'NEXT_LOCALE';

export const localeLabels: Record<Locale, { short: string; name: string; og: string }> = {
  fr: { short: 'FR', name: 'Français', og: 'fr_DZ' },
  en: { short: 'EN', name: 'English', og: 'en_GB' },
  de: { short: 'DE', name: 'Deutsch', og: 'de_DE' },
};

export const isLocale = (value: string | undefined): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);
