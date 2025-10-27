import { writeFileSync } from 'fs';
import { resolve } from 'path';

// Define your routes manually since we're not using Next.js
const routes = [
  {
    url: '/',
    lastmod: new Date().toISOString(),
    priority: 1.0,
  },
  {
    url: '/about',
    lastmod: new Date().toISOString(),
    priority: 1.0,
  },
  {
    url: '/products',
    lastmod: new Date().toISOString(),
    priority: 1.0,
  },
  {
    url: '/products/step-down-transformers',
    lastmod: new Date().toISOString(),
    priority: 0.8,
  },
  {
    url: '/products/step-up-transformers',
    lastmod: new Date().toISOString(),
    priority: 0.8,
  },
  {
    url: '/products/distribution-transformers',
    lastmod: new Date().toISOString(),
    priority: 0.8,
  },
  {
    url: '/contact',
    lastmod: new Date().toISOString(),
    priority: 1.0,
  },
];

const siteUrl = 'https://www.vvvelectronics.com';

// Generate sitemap XML
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `<url>
	<loc>${siteUrl}${route.url}</loc>
	<lastmod>${route.lastmod}</lastmod>
	<priority>${route.priority}</priority>
</url>`
  )
  .join('\n')}
</urlset>`;

// Write sitemap to dist directory
const distPath = resolve('./dist');
writeFileSync(`${distPath}/sitemap.xml`, sitemap);

console.log('✅ Sitemap generated successfully at dist/sitemap.xml');
console.log(`📄 Generated ${routes.length} URLs`); 