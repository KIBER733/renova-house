// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages. Для власного домену: site — домен, base прибрати
  site: 'https://kiber733.github.io',
  base: '/renova-house',
  // CSS — прямо в HTML: без запитів, що блокують показ сторінки
  build: { inlineStylesheets: 'always' },
});
