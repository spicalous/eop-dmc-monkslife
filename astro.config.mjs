// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { DEFAULT_LOCALE, LOCALES, LOCALE_INFO } from './src/i18n/locales.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.monkslife.org',
  // English keeps the unprefixed URLs it has always had; German pages live in src/pages/de/.
  i18n: {
    locales: [...LOCALES],
    defaultLocale: DEFAULT_LOCALE,
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    // Lists each page's other-language versions beside it, for pages that have one.
    sitemap({
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(LOCALES.map((locale) => [locale, LOCALE_INFO[locale].lang])),
      },
    }),
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Bootstrap 5's Sass predates the module system. `quietDeps` hushes the
          // warnings from inside the package, and `import` the ones raised by
          // src/styles/bootstrap.scss, which has to @import it.
          quietDeps: true,
          silenceDeprecations: ['import']
        }
      }
    }
  }
});
