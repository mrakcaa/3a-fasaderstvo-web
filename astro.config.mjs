// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://3a-fasaderstvo.si',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (stran) => !stran.includes('/hvala/') })],
  vite: {
    plugins: [tailwindcss()],
  },
});
