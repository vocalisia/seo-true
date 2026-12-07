#!/usr/bin/env node
/**
 * google-sitemap-ping.js
 * Pings Bing with the sitemap URL.
 * Includes a stub/comment for Google (deprecated endpoint + GSC API info).
 *
 * Usage:
 *   node scripts/google-sitemap-ping.js           # live GET
 *   node scripts/google-sitemap-ping.js --dry-run # print only
 */

'use strict';

const https = require('https');

const SITEMAP_URL = 'https://seo-true.com/sitemap.xml';
const DRY_RUN = process.argv.includes('--dry-run');

// ---------------------------------------------------------------------------
// HTTP GET (native https, no external deps)
// ---------------------------------------------------------------------------
function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, body }));
    }).on('error', reject);
  });
}

// ---------------------------------------------------------------------------
// Google — DEPRECATED endpoint (informational only)
// ---------------------------------------------------------------------------
function printGoogleInfo() {
  console.log('');
  console.log('=== GOOGLE — Sitemap Ping ===');
  console.log('');
  console.log('Google deprecated the ping endpoint in January 2024:');
  console.log('  https://developers.google.com/search/blog/2023/06/sitemaps-robots-txt');
  console.log('');
  console.log('Recommended alternatives:');
  console.log('');
  console.log('  OPTION 1 — Google Search Console UI (manual):');
  console.log('    1. Go to https://search.google.com/search-console');
  console.log('    2. Open "Sitemaps" in the left menu');
  console.log('    3. Enter: sitemap.xml and click Submit');
  console.log('');
  console.log('  OPTION 2 — GSC API (requires OAuth2, service account):');
  console.log('    Endpoint: POST https://searchconsole.googleapis.com/v1/sitemaps');
  console.log('    Scope: https://www.googleapis.com/auth/webmasters');
  console.log('    Body: { "feedpath": "https://seo-true.com/sitemap.xml", "siteUrl": "https://seo-true.com/" }');
  console.log('');
  console.log('  OPTION 3 — gcloud CLI (if service account configured):');
  console.log('    gcloud auth application-default login');
  console.log('    curl -X POST \\');
  console.log('      "https://searchconsole.googleapis.com/v1/sitemaps?feedpath=https%3A%2F%2Fseo-true.com%2Fsitemap.xml&siteUrl=https%3A%2F%2Fseo-true.com%2F" \\');
  console.log('      -H "Authorization: Bearer $(gcloud auth print-access-token)"');
  console.log('');
  console.log('  → Submit manually via GSC UI for immediate effect.');
  console.log('');
}

// ---------------------------------------------------------------------------
// Bing — ping endpoint still active
// ---------------------------------------------------------------------------
async function pingBing() {
  const bingUrl = `https://www.bing.com/ping?sitemap=${encodeURIComponent(SITEMAP_URL)}`;
  console.log('=== BING — Sitemap Ping ===');
  console.log(`Endpoint: ${bingUrl}`);

  if (DRY_RUN) {
    console.log('[dry-run] Skipping network request.');
    return;
  }

  try {
    const result = await get(bingUrl);
    console.log(`Status: ${result.status}`);

    if (result.status === 200) {
      console.log('SUCCESS — Bing acknowledged the sitemap.');
    } else if (result.status === 400) {
      console.error('ERROR 400 — Bad request. Check sitemap URL format.');
    } else if (result.status === 429) {
      console.warn('WARN 429 — Too many requests. Retry in a few minutes.');
    } else {
      console.log(`Response: ${result.body.slice(0, 200)}`);
    }
  } catch (err) {
    console.error('Network error pinging Bing:', err.message);
    process.exit(1);
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  console.log(`[sitemap-ping] Sitemap: ${SITEMAP_URL}`);
  if (DRY_RUN) console.log('[sitemap-ping] DRY RUN — no network requests will be made');

  printGoogleInfo();
  await pingBing();

  console.log('');
  console.log('[sitemap-ping] Done.');
}

main();
