import fs from 'fs';
import { machinesData } from './app/data/machinesData.js';

const baseUrl = 'https://www.mermveda.com';
const lastmod = new Date().toISOString().split('T')[0];

const staticUrls = [
  '/',
  '/about',
  '/treatments',
  '/clinics',
  '/patient-success'
];

const urls = staticUrls.concat(machinesData.map((m) => `/treatments/${m.slug}`));

const items = urls
  .map((loc) => `  <url>\n    <loc>${baseUrl}${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`)
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>`;

fs.writeFileSync('public/sitemap.xml', sitemap);
console.log('Generated public/sitemap.xml with', urls.length, 'entries');
