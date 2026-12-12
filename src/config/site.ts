import type { Localized } from '../i18n/locales'

export const FORM_LINK: Localized<string> = {
  en: 'https://forms.gle/KxcHbeLUMkrtbVQ68',
  de: 'https://docs.google.com/forms/d/e/1FAIpQLSfPOlAdBPnHuEulhw09PO7_cnJI7gOMOt8rnQtuDwnLTWRsHg/viewform',
}

export const APPLICATIONS_CLOSED_TIME_ZONES = ['Asia/Dhaka', 'Asia/Dacca']

/** Appended to every page title, and used as the Open Graph site name. */
export const SITE_NAME: Localized<string> = {
  en: 'European Ordination Program',
  de: 'Europäisches Ordinationsprogramm',
}

/** Falls back to this when a page sets no description of its own. */
export const SITE_DESCRIPTION =
  'A Theravada Buddhist ordination program in Europe, open to men of all backgrounds. Learn meditation, the monastic discipline, and the teachings of the Buddha.'
