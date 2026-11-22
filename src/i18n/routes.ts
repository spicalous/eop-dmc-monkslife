import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from './locales'

/*
 * Every page on the site, as the URL it is built to. The files are never loaded: reading the
 * folder means a translation is linked the moment its page exists, with no list to keep in step.
 * '../pages/de/about/index.astro' becomes '/de/about/'.
 */
const pages = new Set(
  Object.keys(import.meta.glob('../pages/**/*.astro')).map((file) =>
    file.replace(/^\.\.\/pages/, '').replace(/\.astro$/, '/').replace(/\/index\/$/, '/'),
  ),
)

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`)

/** Where the page at an unprefixed path lives in a language: '/about/' is '/de/about/' in German. */
const inLocale = (locale: Locale, path: string) => (locale === DEFAULT_LOCALE ? path : `/${locale}${path}`)

/** The path with its language folder taken off, so '/de/about/' and '/about' both give '/about/'. */
export function stripLocale(pathname: string): string {
  const path = withSlash(pathname)
  const first = path.split('/')[1]
  return isLocale(first) && first !== DEFAULT_LOCALE ? path.slice(first.length + 1) : path
}

/** Whether the page at an unprefixed path has been written in that language. */
export function hasPage(locale: Locale, path: string): boolean {
  return pages.has(inLocale(locale, withSlash(path)))
}

/**
 * The link to a page for a reader of this language: its translation when there is one, and the
 * English page until then. Takes an unprefixed site path and keeps any #fragment; anything else,
 * such as a bare fragment or another site, comes back as it was.
 */
export function localizeHref(locale: Locale, href: string): string {
  if (!href.startsWith('/')) return href
  const [path, fragment] = href.split('#')
  const target = hasPage(locale, path) ? inLocale(locale, withSlash(path)) : path
  return fragment === undefined ? target : `${target}#${fragment}`
}

/**
 * Whether a link from a page in this language lands on a page in another, because the page it
 * points to is not translated yet. Fragments and other sites never do.
 */
export function leavesLocale(locale: Locale, href: string): boolean {
  return href.startsWith('/') && !hasPage(locale, href.split('#')[0])
}

/** Every language's version of the page at an unprefixed path, for hreflang links. */
export function translationsOf(path: string): { locale: Locale; href: string }[] {
  return LOCALES.filter((locale) => hasPage(locale, path)).map((locale) => ({
    locale,
    href: inLocale(locale, withSlash(path)),
  }))
}

/**
 * Where the language switcher sends a reader: the same page in that language, or that language's
 * home page while this one is untranslated, so a German reader can always find the German pages.
 */
export function switchHref(locale: Locale, path: string): string {
  return hasPage(locale, path) ? inLocale(locale, withSlash(path)) : inLocale(locale, '/')
}
