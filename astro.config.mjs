import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Domain produksi. `site` diperlukan untuk canonical, OG absolute URL dan sitemap.
const SITE = 'https://kuahjetty.com';

const config = {
  site: SITE,
  output: 'static',
  integrations: [],
  vite: {
    plugins: [tailwindcss()],
  },
};

if (config.site) {
  config.integrations.push(sitemap({
    filter: page => !/\/404(?:\.html|\/)?$/.test(page),
    serialize(item) {
      const path = new URL(item.url).pathname;
      const nearby = path.match(/^\/(?:sekitar|(?:en|zh)\/nearby)\/(.*)$/);
      const suffix = nearby?.[1] ?? '';
      const malay = SITE + (nearby ? '/sekitar/' + suffix : '/');
      item.links = [
        { lang: 'ms', url: malay },
        { lang: 'en', url: SITE + (nearby ? '/en/nearby/' + suffix : '/en/') },
        { lang: 'zh-Hant', url: SITE + (nearby ? '/zh/nearby/' + suffix : '/zh/') },
        { lang: 'x-default', url: malay },
      ];
      return item;
    },
  }));
}

export default defineConfig(config);
