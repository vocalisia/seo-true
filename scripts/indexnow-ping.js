#!/usr/bin/env node
/**
 * indexnow-ping.js
 * Generates an IndexNow key, writes the verification file, then pings
 * https://api.indexnow.org with every URL on seo-true.com.
 *
 * Usage:
 *   node scripts/indexnow-ping.js           # live POST
 *   node scripts/indexnow-ping.js --dry-run # validate only, no network call
 */

'use strict';

const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------
const HOST = 'seo-true.com';
const BASE_URL = `https://${HOST}`;
const DRY_RUN = process.argv.includes('--dry-run');

// Paths relative to project root (one level up from /scripts)
const PROJECT_ROOT = path.resolve(__dirname, '..');
const ARTICLES_JSON = path.join(PROJECT_ROOT, 'lib', 'articles-data.json');
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');

// ---------------------------------------------------------------------------
// Key generation — 32-char hex string
// ---------------------------------------------------------------------------
// Stable key already deployed at public/551683f27598a229d3e9dc91cb786208.txt
// Override with --key=XXX or env INDEXNOW_KEY
const STABLE_KEY = '551683f27598a229d3e9dc91cb786208';
function generateKey() {
  const fromArg = process.argv.find(a => a.startsWith('--key='));
  if (fromArg) return fromArg.slice('--key='.length);
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY;
  return STABLE_KEY;
}

// ---------------------------------------------------------------------------
// Slugify (mirror of lib/articles.ts slugify)
// ---------------------------------------------------------------------------
function slugify(title) {
  return title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

// ---------------------------------------------------------------------------
// Build URL list
// ---------------------------------------------------------------------------
function buildUrlList(key) {
  const staticPaths = [
    '/',
    '/blog',
    '/a-propos',
    '/agence-ia',
    '/order',
    '/rapport-concurrent',
    '/auteur/richard-cohen',
  ];

  const staticUrls = staticPaths.map((p) => `${BASE_URL}${p}`);

  // Add key verification file URL
  const keyFileUrl = `${BASE_URL}/${key}.txt`;

  // Article URLs from articles-data.json (slug-based, skip noindex/draft)
  let articleUrls = [];
  if (fs.existsSync(ARTICLES_JSON)) {
    try {
      const raw = fs.readFileSync(ARTICLES_JSON, 'utf8');
      const articles = JSON.parse(raw);
      articleUrls = articles
        .filter((a) => a.title && a.status === 'published' && !a.noindex)
        .map((a) => `${BASE_URL}/blog/${slugify(a.title)}`);
      console.log(`[indexnow] Loaded ${articleUrls.length} published articles (slug-based)`);
    } catch (err) {
      console.warn('[indexnow] Warning: could not parse articles-data.json:', err.message);
    }
  } else {
    console.warn('[indexnow] Warning: articles-data.json not found at', ARTICLES_JSON);
  }

  return [keyFileUrl, ...staticUrls, ...articleUrls];
}

// ---------------------------------------------------------------------------
// Write key verification file to public/
// ---------------------------------------------------------------------------
function writeKeyFile(key) {
  const keyFilePath = path.join(PUBLIC_DIR, `${key}.txt`);
  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }
  fs.writeFileSync(keyFilePath, key, 'utf8');
  console.log(`[indexnow] Key file written: ${keyFilePath}`);
  return keyFilePath;
}

// ---------------------------------------------------------------------------
// HTTP POST (native https, no external deps)
// ---------------------------------------------------------------------------
function post(url, body) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const data = JSON.stringify(body);

    const options = {
      hostname: parsed.hostname,
      path: parsed.pathname + parsed.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(data),
      },
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, body }));
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  console.log('[indexnow] Starting IndexNow ping for', HOST);
  if (DRY_RUN) console.log('[indexnow] DRY RUN — no network requests will be made');

  const key = generateKey();
  console.log(`[indexnow] Generated key: ${key}`);

  const keyFilePath = writeKeyFile(key);

  const urlList = buildUrlList(key);
  console.log(`[indexnow] Total URLs to submit: ${urlList.length}`);
  urlList.forEach((u) => console.log('  ', u));

  const payload = {
    host: HOST,
    key,
    keyLocation: `${BASE_URL}/${key}.txt`,
    urlList,
  };

  console.log('\n[indexnow] Payload:');
  console.log(JSON.stringify(payload, null, 2));

  if (DRY_RUN) {
    console.log('\n[indexnow] DRY RUN complete. Deploy public/' + key + '.txt before running live.');
    return;
  }

  // Submit to IndexNow via Bing (api.indexnow.org sometimes refuses ECONNRESET)
  // Bing endpoint propagates to Yandex, Seznam, Naver, IndexNow shared infra
  const INDEXNOW_ENDPOINT = 'https://www.bing.com/indexnow';
  console.log(`\n[indexnow] POSTing to ${INDEXNOW_ENDPOINT} ...`);

  try {
    const result = await post(INDEXNOW_ENDPOINT, payload);
    console.log(`[indexnow] Response status: ${result.status}`);
    if (result.body) console.log('[indexnow] Response body:', result.body);

    if (result.status === 200 || result.status === 202) {
      console.log('\n[indexnow] SUCCESS — URLs accepted by IndexNow.');
    } else if (result.status === 400) {
      console.error('[indexnow] ERROR 400 — Invalid request. Check payload format.');
    } else if (result.status === 403) {
      console.error('[indexnow] ERROR 403 — Key not found at keyLocation. Deploy the key file first.');
    } else if (result.status === 422) {
      console.error('[indexnow] ERROR 422 — URLs do not belong to the declared host.');
    } else if (result.status === 429) {
      console.warn('[indexnow] WARN 429 — Too many requests. Retry later.');
    } else {
      console.warn(`[indexnow] Unexpected status: ${result.status}`);
    }
  } catch (err) {
    console.error('[indexnow] Network error:', err.message);
    process.exit(1);
  }

  console.log('\n[indexnow] Summary:');
  console.log(`  Key:         ${key}`);
  console.log(`  Key file:    ${keyFilePath}`);
  console.log(`  URLs sent:   ${urlList.length}`);
  console.log(`  Endpoint:    ${INDEXNOW_ENDPOINT}`);
  console.log('\n[indexnow] IMPORTANT: Commit public/' + key + '.txt to your repo and redeploy before running live again.');
}

main();
