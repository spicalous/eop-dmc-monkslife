export const LOCALES = ['en', 'de'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'

export type Localized<T> = Record<Locale, T>

interface LocaleInfo {
  /** The language's name for itself, as the language switcher shows it. */
  name: string
  /** For `<html lang>` and hreflang. No region, so German reaches Austria and Switzerland too. */
  lang: string
  /** For Intl date and language names. */
  intl: string
  /** Open Graph insists on a region, joined with an underscore. */
  og: string
}

export const LOCALE_INFO: Localized<LocaleInfo> = {
  en: { name: 'English', lang: 'en', intl: 'en-GB', og: 'en_GB' },
  de: { name: 'Deutsch', lang: 'de', intl: 'de-DE', og: 'de_DE' },
}

export function isLocale(value: string | undefined): value is Locale {
  return LOCALES.includes(value as Locale)
}

/** The language of the page being rendered. Astro reads it from the URL, so pass `Astro`. */
export function getLocale(astro: { currentLocale: string | undefined }): Locale {
  return isLocale(astro.currentLocale) ? astro.currentLocale : DEFAULT_LOCALE
}

/**
 * Takes one language out of side-by-side copy: `{ title: { en, de } }` becomes `{ title }`.
 * Every entry must give every language, so a missing translation fails `astro check`.
 */
export function pick<T extends Record<string, Localized<unknown>>>(
  locale: Locale,
  copy: T,
): { [K in keyof T]: T[K][Locale] } {
  return Object.fromEntries(Object.entries(copy).map(([key, value]) => [key, value[locale]])) as {
    [K in keyof T]: T[K][Locale]
  }
}
