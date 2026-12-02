import { SITE } from '../site.js';

// Public pages, listed by clean URL. Add new pages here (e.g. an Insights page later).
const pages = [
  { path: '/', priority: '1.0' },
  { path: '/services', priority: '0.9' },
  { path: '/about', priority: '0.8' },
  { path: '/contact', priority: '0.8' },
  { path: '/privacy', priority: '0.3' },
  { path: '/terms', priority: '0.3' },
];

export function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map((p) => `  <url><loc>${new URL(p.path, SITE.url).href}</loc><lastmod>${lastmod}</lastmod><priority>${p.priority}</priority></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
