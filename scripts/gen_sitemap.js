const fs = require('fs');
const content = fs.readFileSync('public/index.html', 'utf-8');

// Extract articles block and evaluate
const start = content.indexOf('if (articles.length === 0)');
const marker = "localStorage.setItem('autoseo-articles', JSON.stringify(articles));";
const mIdx = content.indexOf(marker, start);
const block = content.slice(start, mIdx + marker.length + 3);

let articles = [];
const localStorage = {
  setItem: (k, v) => { if (k === 'autoseo-articles') articles = JSON.parse(v); },
  getItem: () => null
};
eval(block);

// Generate slug from title
function toSlug(title) {
  return title
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

const today = '2026-03-22';
const base = 'https://seo-true.com';

let urls = [];

// Static pages
urls.push(`  <url>
    <loc>${base}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="${base}/"/>
    <xhtml:link rel="alternate" hreflang="en" href="${base}/"/>
  </url>`);

urls.push(`  <url>
    <loc>${base}/blog</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="${base}/blog"/>
    <xhtml:link rel="alternate" hreflang="en" href="${base}/blog"/>
  </url>`);

urls.push(`  <url>
    <loc>${base}/register</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);

// Article pages
articles.forEach(a => {
  const slug = toSlug(a.title);
  const lang = a.lang || 'fr';
  const hreflang = lang === 'en' ? 'en' : 'fr';
  const priority = a.views > 2000 ? '0.8' : a.views > 1000 ? '0.7' : '0.6';

  urls.push(`  <url>
    <loc>${base}/blog/${slug}</loc>
    <lastmod>${a.date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${base}/blog/${slug}"/>
  </url>`);
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;

fs.writeFileSync('public/sitemap.xml', sitemap);
console.log(`Sitemap generated: ${urls.length} URLs (3 static + ${articles.length} articles)`);
console.log('Sample slug:', toSlug(articles[0].title));
