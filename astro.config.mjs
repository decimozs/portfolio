// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';
import resume from './integrations/resume.ts';

// https://astro.build/config
export default defineConfig({
  // Production URL: used for canonical links, Open Graph URLs and the sitemap.
  site: 'https://marlonmartin.com',
  // Clean URLs without trailing slashes (/work, /about) to match the nav links.
  trailingSlash: 'never',
  build: { format: 'file' },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap({ filter: (page) => !page.endsWith('.pdf') }), resume()]
});