/*
 * The words the shared components and layouts put around a page's own copy: the nav, footer,
 * buttons and labels. Each group is read with `pick(locale, ui.nav)` and so on. A page's own copy
 * lives beside its markup instead, in the same side-by-side form.
 *
 * The German addresses the reader as "Sie", matching the program's German application form.
 */
export const ui = {
  nav: {
    logoAlt: { en: "Monk's Life logo", de: "Monk's Life Logo" },
    toggle: { en: 'Toggle navigation', de: 'Navigation umschalten' },
    home: { en: 'Being a Monk', de: 'Mönchsleben' },
    program: { en: 'Program details', de: 'Programm' },
    about: { en: 'About', de: 'Über das Programm' },
    news: { en: 'Latest news', de: 'Aktuelles' },
    whatIs: { en: 'What is the European Ordination Program?', de: 'Was ist das Europäische Ordinationsprogramm?' },
    teachers: { en: 'Teachers', de: 'Lehrer' },
    temples: { en: 'Temples in Europe', de: 'Tempel in Europa' },
    media: { en: 'Media', de: 'Medien' },
    mediaProgram: { en: 'European ordination program', de: 'Europäisches Ordinationsprogramm' },
    podcast: { en: 'Podcast', de: 'Podcast' },
    testimonials: { en: 'Testimonials', de: 'Erfahrungen' },
    apply: { en: 'Apply', de: 'Bewerben' },
  },

  footer: {
    addressHeading: { en: 'Address of the training program', de: 'Anschrift des Ausbildungsprogramms' },
    country: { en: 'Belgium', de: 'Belgien' },
    contact: { en: 'For further information:', de: 'Weitere Informationen:' },
    mission: {
      en: 'World peace through inner peace. A non-profit organisation, whose purpose is to teach meditation for world peace.',
      de: 'Weltfrieden durch inneren Frieden. Eine gemeinnützige Organisation, deren Ziel es ist, Meditation für den Weltfrieden zu lehren.',
    },
  },

  apply: {
    now: { en: 'Apply now', de: 'Jetzt bewerben' },
    forTemple: {
      en: (name: string) => `Apply for ${name}`,
      de: (name: string) => `Für ${name} bewerben`,
    },
    /* The no-break space keeps the last word from sitting on a line of its own on a wide screen. */
    finaleTitle: { en: 'Your path to inner peace starts here', de: 'Ihr Weg zu innerem Frieden beginnt\u00A0hier' },
    finaleText: {
      en: 'Pick your temple and send in your application today.',
      de: 'Wählen Sie Ihren Tempel und bewerben Sie sich noch heute.',
    },
    seeDates: { en: 'See the dates', de: 'Termine ansehen' },
    /* The no-break space keeps the count with its word when a narrow phone wraps the label. */
    stickyLabel: { en: 'Summer 2027 · 4\u00A0temples', de: 'Sommer 2027 · 4\u00A0Tempel' },
    /* The bar shares a phone's width with its label, which leaves no room for "Jetzt bewerben". */
    stickyButton: { en: 'Apply now', de: 'Bewerben' },
    /* Takes the place of the Apply buttons where applications are closed: see config/site.ts. */
    closed: {
      en: 'We are currently not accepting applications from your region.',
      de: 'Derzeit nehmen wir keine Bewerbungen aus Ihrer Region an.',
    },
  },

  ordination: {
    day: { en: 'Ordination day', de: 'Ordinationstag' },
    days: {
      en: (count: number) => `${count} days`,
      de: (count: number) => `${count} Tage`,
    },
    language: { en: 'Language', de: 'Sprache' },
    languages: { en: 'Languages', de: 'Sprachen' },
  },

  video: {
    play: {
      en: (title: string) => `Play video: ${title}`,
      de: (title: string) => `Video abspielen: ${title}`,
    },
  },

  gallery: {
    photoAlt: {
      en: (year: number, n: number, total: number) => `European Ordination Program ${year}, photo ${n} of ${total}`,
      de: (year: number, n: number, total: number) => `Europäisches Ordinationsprogramm ${year}, Foto ${n} von ${total}`,
    },
  },

  portrait: {
    alt: {
      en: (name: string) => `Portrait of ${name}`,
      de: (name: string) => `Porträt von ${name}`,
    },
  },

  testimonial: {
    eyebrow: { en: 'Testimonial', de: 'Erfahrungsbericht' },
    more: { en: 'Read more testimonials', de: 'Weitere Erfahrungsberichte lesen' },
    /* Closes a translated story, with a link to the participant's own words. Never shown in English. */
    translated: { en: 'Translated from English.', de: 'Aus dem Englischen übersetzt.' },
    original: { en: 'Read the original', de: 'Zum Original' },
  },

  link: {
    /* Follows a link in the copy that leads to a page not yet translated, which is then in English. */
    untranslated: { en: ' (in English)', de: ' (auf Englisch)' },
  },

  checklist: {
    /* Read before each crossed-out item, which is something to leave out. */
    no: { en: 'No ', de: 'Nicht: ' },
  },
}
