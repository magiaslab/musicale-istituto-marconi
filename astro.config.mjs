// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://musicale.istituto-marconi.edu.it',
  vite: {
    plugins: [tailwindcss()]
  },
  image: {
    domains: ['images.unsplash.com']
  },
  integrations: [react(), sitemap()]
});