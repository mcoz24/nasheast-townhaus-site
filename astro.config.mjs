import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import site from './src/data/site.json' with { type: 'json' };

export default defineConfig({
  site: process.env.SITE_URL || site.url,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !p.includes('/thanks/') })],
  image: { responsiveStyles: false },
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
