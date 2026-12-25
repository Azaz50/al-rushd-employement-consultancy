// generate-seo-files.mjs — generates public/sitemap.xml and public/robots.txt
// from the canonical site URL declared in data/site.js.
//
// Usage:
//   node scripts/generate-seo-files.mjs          (reads url from data/site.js)
//   node scripts/generate-seo-files.mjs https://www.your-domain.com   (override)
//
// Run automatically before every `next build` (npm prebuild hook).
// After the live domain is set in data/site.js (one line), running this
// script — or simply building — refreshes both files.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const siteJsPath = path.join(here, '..', 'data', 'site.js');

// 1. Resolve the canonical site URL (CLI arg wins over data/site.js).
const override = process.argv[2];
let siteUrl = override;
if (!siteUrl) {
  const source = readFileSync(siteJsPath, 'utf8');
  const match = source.match(/url:\s*'(https?:\/\/[^']+)'/);
  siteUrl = match ? match[1] : 'https://alrushd.example.com';
}
siteUrl = siteUrl.replace(/\/+$/, '');

// 2. Crawlable routes. Keep this list in sync with pages/ — add a new
//    entry whenever a new page is created.
const buildDate = new Date().toISOString().slice(0, 10);
const routes = [
  { path: '/',          priority: '1.0', changefreq: 'weekly'   },
  { path: '/about',     priority: '0.8', changefreq: 'monthly'  },
  { path: '/services',  priority: '0.9', changefreq: 'monthly'  },
  { path: '/vacancies', priority: '0.9', changefreq: 'weekly'   },
  { path: '/clients',   priority: '0.7', changefreq: 'monthly'  },
  { path: '/gallery',   priority: '0.6', changefreq: 'monthly'  },
  { path: '/contact',   priority: '0.8', changefreq: 'monthly'  },
  { path: '/privacy',   priority: '0.3', changefreq: 'yearly'   },
];

// 3. sitemap.xml
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

// 4. robots.txt — everything crawlable, one sitemap reference.
const robots = `# robots.txt — Al Rushd Employment & Consultancy (${siteUrl})
User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

const pubDir = path.join(here, '..', 'public');
writeFileSync(path.join(pubDir, 'sitemap.xml'), sitemap);
writeFileSync(path.join(pubDir, 'robots.txt'), robots);

console.log(`✔ sitemap.xml + robots.txt generated for ${siteUrl} (${routes.length} routes)`);
