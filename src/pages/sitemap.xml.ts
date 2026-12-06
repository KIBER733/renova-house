import type { APIRoute } from 'astro';
import { withBase } from '../utils/url';
import siteData from '../data/site.json';

// Список сторінок — у src/data/site.json (sitemap)
export const GET: APIRoute = ({ site, url }) => {
  const base = site ?? url;
  const urls = siteData.sitemap
    .map((path) => `  <url><loc>${new URL(withBase(path), base).href}</loc></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
