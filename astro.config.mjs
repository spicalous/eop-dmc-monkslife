// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.monkslife.org',
  integrations: [sitemap()],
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
