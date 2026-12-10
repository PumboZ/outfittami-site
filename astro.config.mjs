import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://outfittami.com',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
