// Generates app/sitemap.ts from the articles defined in public/index.html
const fs = require('fs');
const content = fs.readFileSync('public/index.html', 'utf-8');

// Extract and eval articles block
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

function toSlug(title) {
  return title
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

const base = 'https://seo-true.com';

// Build article entries
const articleEntries = articles.map(a => {
  const slug = toSlug(a.title);
  const lang = a.lang || 'fr';
  const priority = a.views > 2000 ? 0.8 : a.views > 1000 ? 0.7 : 0.6;
  const altKey = lang === 'en' ? 'en' : 'fr';
  return `    {
      url: '${base}/blog/${slug}',
      lastModified: new Date('${a.date}'),
      changeFrequency: 'monthly',
      priority: ${priority},
      alternates: {
        languages: {
          ${altKey}: '${base}/blog/${slug}',
        },
      },
    },`;
}).join('\n');

const sitemapTs = `import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: '${base}',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          fr: '${base}',
          en: '${base}',
        },
      },
    },
    {
      url: '${base}/blog',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
      alternates: {
        languages: {
          fr: '${base}/blog',
          en: '${base}/blog',
        },
      },
    },
    {
      url: '${base}/register',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
${articleEntries}
  ]
}
`;

fs.writeFileSync('app/sitemap.ts', sitemapTs);
console.log(`app/sitemap.ts generated — ${3 + articles.length} URLs total`);
console.log(`FR articles: ${articles.filter(a=>a.lang==='fr').length} | EN articles: ${articles.filter(a=>a.lang==='en').length}`);
