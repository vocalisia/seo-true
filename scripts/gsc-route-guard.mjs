import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const source = '/blog/profound-vs-seo-clarity-quel-outil-pour-automatiser-votre-workflow-seo';
const target = '/blog/profound-vs-seo-clarity-outil-automatiser-workflow-seo';
const require = createRequire(import.meta.url);
const ts = require('typescript');
const previous = require.extensions['.ts'];
require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpileModule(readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
    fileName: filename,
  }).outputText, filename);
};
let redirects, excluded, published, catalog;
try {
  const data = require('../lib/legacy-seo3000-404-redirects-20260829.ts');
  redirects = data.legacySeo3000RecoveryRedirects;
  excluded = data.legacySeo3000SitemapExcludedSlugs;
  const articles = require('../lib/articles.ts');
  published = new Set(articles.getAllSlugs());
  catalog = articles.getAllArticles();
} finally {
  if (previous) require.extensions['.ts'] = previous;
  else delete require.extensions['.ts'];
}

test('Profound legacy URL reaches its published canonical article', () => {
  assert.deepEqual(redirects.find(x => x.source === source), { source, destination: target, permanent: true });
  assert(published.has(target.slice('/blog/'.length)));
  assert(excluded.has(source.slice('/blog/'.length)));
});

test('GA4 e-commerce legacy URL reaches its published canonical article', () => {
  const from = '/blog/google-analytics-4-configuration-e-commerce-guide-pas-a-pas';
  const to = '/blog/ga4-e-commerce-configuration-complete';
  assert.deepEqual(redirects.find(x => x.source === from), { source: from, destination: to, permanent: true });
  assert(published.has(to.slice('/blog/'.length)));
  assert(excluded.has(from.slice('/blog/'.length)));
});

test('Legacy redirects remain permanent, unique and one-hop', () => {
  const sources = new Set(redirects.map(x => x.source));
  assert.equal(sources.size, redirects.length);
  for (const route of redirects) {
    assert.equal(route.permanent, true);
    assert.notEqual(route.source, route.destination);
    assert(!sources.has(route.destination), 'Redirect chain: ' + route.source);
  }
});

test('Legacy redirect sources stay out of the sitemap and article targets exist', () => {
  for (const route of redirects) {
    assert(excluded.has(route.source.slice('/blog/'.length)));
    if (route.destination.startsWith('/blog/')) {
      assert(published.has(route.destination.slice('/blog/'.length)), 'Missing target: ' + route.destination);
    } else {
      assert.equal(route.destination, '/getautoseo-alternative');
    }
  }
});

test('Public article enumeration cannot emit legacy redirect source cards', () => {
  for (const article of catalog) assert(!excluded.has(article.slug), 'Legacy card: ' + article.slug);
  for (const slug of published) assert(!excluded.has(slug), 'Legacy static route: ' + slug);
  assert(!published.has('link-building-2025-strategie-complete-pour-obtenir-des-backlinks'));
  assert(published.has('netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026'));
});
