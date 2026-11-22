import type { Localized } from '../i18n/locales'

/** Country names in every language, keyed by ISO 3166 code, for the temple list and participant portraits. */
export const countries = {
  AT: { en: 'Austria', de: 'Österreich' },
  BE: { en: 'Belgium', de: 'Belgien' },
  CH: { en: 'Switzerland', de: 'Schweiz' },
  CZ: { en: 'Czech Republic', de: 'Tschechien' },
  DE: { en: 'Germany', de: 'Deutschland' },
  DK: { en: 'Denmark', de: 'Dänemark' },
  FR: { en: 'France', de: 'Frankreich' },
  GB: { en: 'United Kingdom', de: 'Großbritannien' },
  IS: { en: 'Iceland', de: 'Island' },
  IT: { en: 'Italy', de: 'Italien' },
  LU: { en: 'Luxembourg', de: 'Luxemburg' },
  NL: { en: 'Netherlands', de: 'Niederlande' },
  NO: { en: 'Norway', de: 'Norwegen' },
  SE: { en: 'Sweden', de: 'Schweden' },
} satisfies Record<string, Localized<string>>

export type Country = keyof typeof countries
