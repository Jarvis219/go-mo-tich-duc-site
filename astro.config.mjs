// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://go-mo.jarvistran.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [sitemap({
    i18n: { defaultLocale: 'vi', locales: { vi: 'vi', en: 'en' } },
    // The holidays page has a different address in each language, so the plugin can't pair it by itself.
    serialize: (item) => /\/(ngay-le|en\/holidays)\/$/.test(item.url)
      ? { ...item, links: [['vi', 'ngay-le/'], ['en', 'en/holidays/']].map(([lang, path]) => ({ lang, url: item.url.replace(/(ngay-le|en\/holidays)\/$/, path) })) } : item,
  })],
});
