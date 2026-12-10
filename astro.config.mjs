// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Static build: `npm run build` outputs plain HTML/CSS/JS into `dist/`,
// which can be uploaded as-is to any Apache host (GoDaddy cPanel etc.).
export default defineConfig({
  site: 'https://moroz-logistik.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: {
    plugins: [tailwindcss()],
  },
});
