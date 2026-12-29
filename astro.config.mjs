import { defineConfig } from 'astro/config';

const pages = process.env.GITHUB_PAGES === 'true';
const site = pages
  ? 'https://chibihaven.github.io'
  : process.env.PUBLIC_SITE_URL || 'http://localhost:4321';
const base = pages ? '/miyawaki-forest-school' : '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'th',
    locales: ['th', 'en', 'zh', 'ja'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
