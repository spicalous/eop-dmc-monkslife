import { LOCALE_INFO, type Locale, type Localized } from '../i18n/locales'

export interface Ordination {
  /** Anchor id for the temple's card. The same in every language. */
  id: string
  /** What the temple is called on its own, e.g. on the timeline. */
  name: Localized<string>
  /** The temple's proper name, which is not translated. */
  temple: string
  /** Town or region, then country. */
  place: Localized<string>
  flag: string
  /** ISO dates (YYYY-MM-DD). `end` is the last day of the program. */
  start: string
  end: string
  ceremony: string
  /** Language codes, such as 'en'. Each page names them in its own language. */
  languages: string[]
}

export const ordinations: Ordination[] = [
  {
    id: 'belgium',
    name: { en: 'Belgium', de: 'Belgien' },
    temple: 'Wat Phra Dhammakaya Belgium',
    place: { en: 'Lede, Belgium', de: 'Lede, Belgien' },
    flag: '🇧🇪',
    start: '2027-06-12',
    end: '2027-06-30',
    ceremony: '2027-06-19',
    languages: ['en', 'de'],
  },
  {
    id: 'sjaelland',
    name: { en: 'Sjælland', de: 'Seeland' },
    temple: 'Wat Phra Dhammakaya Sjælland',
    place: { en: 'Denmark', de: 'Dänemark' },
    flag: '🇩🇰',
    start: '2027-07-05',
    end: '2027-07-18',
    ceremony: '2027-07-11',
    languages: ['en'],
  },
  {
    id: 'bavaria',
    name: { en: 'Bavaria', de: 'Bayern' },
    temple: 'Wat Phra Dhammakaya Bavaria',
    place: { en: 'Königsbrunn, Germany', de: 'Königsbrunn, Deutschland' },
    flag: '🇩🇪',
    start: '2027-08-01',
    end: '2027-08-15',
    ceremony: '2027-08-08',
    languages: ['de'],
  },
  {
    id: 'london',
    name: { en: 'London', de: 'London' },
    temple: 'Wat Phra Dhammakaya London',
    place: { en: 'Woking, United Kingdom', de: 'Woking, Großbritannien' },
    flag: '🇬🇧',
    start: '2027-08-15',
    end: '2027-08-29',
    ceremony: '2027-08-22',
    languages: ['en'],
  },
]

export const DAY_MS = 86_400_000

/* Dates are read and formatted as UTC so the build machine's time zone can never shift them a day. */
export const parseDate = (iso: string): Date => new Date(`${iso}T00:00:00Z`)

export function formatDate(iso: string, options: Intl.DateTimeFormatOptions, locale: Locale): string {
  return new Intl.DateTimeFormat(LOCALE_INFO[locale].intl, { timeZone: 'UTC', ...options }).format(parseDate(iso))
}

/** A language code as a reader of `locale` would name it: 'de' is "German" in English and "Deutsch" in German. */
export function languageName(code: string, locale: Locale): string {
  return new Intl.DisplayNames(LOCALE_INFO[locale].intl, { type: 'language' }).of(code) ?? code
}

/** Counts both the first and last day. */
export function lengthInDays({ start, end }: Ordination): number {
  return Math.round((parseDate(end).getTime() - parseDate(start).getTime()) / DAY_MS) + 1
}

/**
 * The day as it is written in front of a month: "12" in English but "12." in German. Formatting the
 * day alone would drop the German point, so it is cut from the full date instead.
 */
function dayBeforeMonth(iso: string, locale: Locale): string {
  const parts = new Intl.DateTimeFormat(LOCALE_INFO[locale].intl, { timeZone: 'UTC', day: 'numeric', month: 'long' })
    .formatToParts(parseDate(iso))
  return parts.slice(0, parts.findIndex((part) => part.type === 'month')).map((part) => part.value).join('').trim()
}

const RANGE_JOIN: Localized<string> = { en: 'to', de: 'bis' }

/** "12 to 30 June", or "28 June to 5 July" when it crosses a month. In German, "12. bis 30. Juni". */
export function formatRange({ start, end }: Ordination, locale: Locale): string {
  const sameMonth = start.slice(0, 7) === end.slice(0, 7)
  const from = sameMonth ? dayBeforeMonth(start, locale) : formatDate(start, { day: 'numeric', month: 'long' }, locale)
  return `${from} ${RANGE_JOIN[locale]} ${formatDate(end, { day: 'numeric', month: 'long' }, locale)}`
}
