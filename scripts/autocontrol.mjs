#!/usr/bin/env node
/**
 * AutoControl Agent — seo-true.com post-deploy QA
 * Usage: node scripts/autocontrol.mjs [--url https://seo-true.com]
 * Returns exit 0 if all checks pass, exit 1 if any critical check fails.
 */

import { chromium } from '@playwright/test';

const TARGET = process.argv.includes('--url')
  ? process.argv[process.argv.indexOf('--url') + 1]
  : 'https://seo-true.com';

const TIMEOUT = 15_000;
const results = [];
let criticalFail = false;

function ok(name, detail = '') {
  results.push({ status: 'OK', name, detail });
  console.log(`  ✅ ${name}${detail ? ' — ' + detail : ''}`);
}

function warn(name, detail = '') {
  results.push({ status: 'WARN', name, detail });
  console.log(`  ⚠️  ${name}${detail ? ' — ' + detail : ''}`);
}

function fail(name, detail = '') {
  results.push({ status: 'FAIL', name, detail });
  console.log(`  ❌ ${name}${detail ? ' — ' + detail : ''}`);
  criticalFail = true;
}

async function run() {
  console.log(`\n🔍 AutoControl seo-true.com — ${new Date().toISOString()}`);
  console.log(`   Target: ${TARGET}\n`);

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

  try {
    // ── 1. Load page ─────────────────────────────────────────────────────────
    console.log('[ 1 ] Page load');
    const res = await page.goto(TARGET, { waitUntil: 'networkidle', timeout: TIMEOUT });
    const status = res?.status() ?? 0;
    if (status >= 400) fail('HTTP status', `${status}`);
    else ok('HTTP status', `${status}`);

    // Wait for JS to hydrate
    await page.waitForFunction(() => document.getElementById('header-wrap') !== null, { timeout: TIMEOUT });

    // ── 2. Header / nav ───────────────────────────────────────────────────────
    console.log('\n[ 2 ] Header / nav');
    const headerData = await page.evaluate(() => {
      const hw = document.getElementById('header-wrap');
      const nav = document.getElementById('main-nav');
      const topBar = document.getElementById('top-bar');
      const pageHome = document.getElementById('page-home');
      if (!hw || !nav) return null;
      const hwRect = hw.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      const tbRect = topBar?.getBoundingClientRect();
      const pt = pageHome ? parseInt(pageHome.style.paddingTop || '0') : 0;
      return {
        hwTop: hwRect.top,
        hwHeight: Math.round(hwRect.height),
        navTop: Math.round(navRect.top),
        navBottom: Math.round(navRect.bottom),
        tbHeight: tbRect ? Math.round(tbRect.height) : 0,
        pagePaddingTop: pt,
        hwFixed: getComputedStyle(hw).position === 'fixed',
      };
    });

    if (!headerData) {
      fail('Header DOM', 'header-wrap or main-nav not found');
    } else {
      if (!headerData.hwFixed) fail('Header fixed', 'header-wrap is not position:fixed');
      else ok('Header fixed');

      if (headerData.hwTop !== 0) warn('Header top', `expected 0, got ${headerData.hwTop}`);
      else ok('Header at top');

      // Nav must not overlap top-bar (navTop >= tbHeight)
      if (headerData.navTop < headerData.tbHeight) {
        fail('Nav/TopBar overlap', `navTop=${headerData.navTop} < topBarH=${headerData.tbHeight} → OVERLAP`);
      } else {
        ok('No nav/top-bar overlap', `navTop=${headerData.navTop} tbH=${headerData.tbHeight}`);
      }

      // Page padding must match header height
      const diff = Math.abs(headerData.pagePaddingTop - headerData.hwHeight);
      if (diff > 5) warn('Page padding', `paddingTop=${headerData.pagePaddingTop} hwHeight=${headerData.hwHeight} diff=${diff}px`);
      else ok('Page padding matches header', `${headerData.pagePaddingTop}px`);
    }

    // ── 3. Hero section ───────────────────────────────────────────────────────
    console.log('\n[ 3 ] Hero content');
    // Scroll slightly to trigger any lazy init
    await page.evaluate(() => window.scrollBy(0, 10));
    await page.waitForTimeout(500);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    const heroData = await page.evaluate(() => {
      const hero = document.querySelector('.hero-glow, [class*="hero"]');
      const h1 = document.querySelector('h1');
      return {
        heroExists: !!hero,
        h1Text: h1?.textContent?.trim().slice(0, 80) ?? null,
        h1Visible: h1 ? getComputedStyle(h1).visibility !== 'hidden' && getComputedStyle(h1).display !== 'none' : false,
      };
    });

    if (!heroData.heroExists) warn('Hero section', 'no .hero-glow element found');
    else ok('Hero section exists');

    if (!heroData.h1Text) fail('H1 text', 'no h1 found');
    else ok('H1 content', heroData.h1Text);

    if (!heroData.h1Visible) warn('H1 visibility', 'h1 may be hidden');
    else ok('H1 visible');

    // ── 4. Reddit Backlinks section ───────────────────────────────────────────
    console.log('\n[ 4 ] Reddit Backlinks section');
    const redditData = await page.evaluate(() => {
      // Find section containing "Reddit Backlinks"
      const headings = [...document.querySelectorAll('h2')];
      const redditH2 = headings.find(h => h.textContent.includes('Reddit'));
      if (!redditH2) return { found: false };
      const section = redditH2.closest('section');
      const cards = section?.querySelectorAll('a[href*="stripe"]') ?? [];
      const stripeLinks = [...cards].map(a => ({ text: a.textContent?.trim().slice(0, 40), href: a.href }));
      return { found: true, cardCount: stripeLinks.length, links: stripeLinks };
    });

    if (!redditData.found) fail('Reddit section', 'h2 with "Reddit" not found on page');
    else {
      ok('Reddit section found');
      if (redditData.cardCount < 4) warn('Reddit Stripe links', `expected ≥4 links, got ${redditData.cardCount}`);
      else ok('Reddit Stripe links', `${redditData.cardCount} links found`);
    }

    // ── 5. Pricing section ────────────────────────────────────────────────────
    console.log('\n[ 5 ] Pricing section');
    const pricingData = await page.evaluate(() => {
      const section = document.getElementById('pricing') || document.querySelector('[id*="pric"]');
      if (!section) return { found: false };
      const stripeLinks = [...section.querySelectorAll('a[href*="stripe"]')];
      return { found: true, count: stripeLinks.length };
    });

    if (!pricingData.found) warn('Pricing section', '#pricing element not found');
    else ok('Pricing section found', `${pricingData.count} Stripe links`);

    // ── 6. Order page (app route) ─────────────────────────────────────────────
    console.log('\n[ 6 ] /order route');
    const orderRes = await page.goto(`${TARGET}/order`, { waitUntil: 'networkidle', timeout: TIMEOUT });
    const orderStatus = orderRes?.status() ?? 0;
    if (orderStatus >= 400) fail('Order page', `HTTP ${orderStatus}`);
    else ok('Order page', `HTTP ${orderStatus}`);

    // ── 7. Blog index ─────────────────────────────────────────────────────────
    console.log('\n[ 7 ] /blog route');
    const blogRes = await page.goto(`${TARGET}/blog`, { waitUntil: 'networkidle', timeout: TIMEOUT });
    const blogStatus = blogRes?.status() ?? 0;
    if (blogStatus >= 400) fail('Blog page', `HTTP ${blogStatus}`);
    else ok('Blog page', `HTTP ${blogStatus}`);

    // ── 8. Sitemap ────────────────────────────────────────────────────────────
    console.log('\n[ 8 ] /sitemap.xml');
    const sitemapRes = await page.goto(`${TARGET}/sitemap.xml`, { timeout: TIMEOUT });
    const sitemapStatus = sitemapRes?.status() ?? 0;
    const sitemapText = await page.content();
    const urlCount = (sitemapText.match(/<url>/g) ?? []).length;
    if (sitemapStatus >= 400) warn('Sitemap', `HTTP ${sitemapStatus}`);
    else ok('Sitemap', `HTTP ${sitemapStatus} · ${urlCount} URLs`);

  } catch (err) {
    fail('Uncaught error', String(err));
  } finally {
    await browser.close();
  }

  // ── Report ───────────────────────────────────────────────────────────────────
  const passed = results.filter(r => r.status === 'OK').length;
  const warned = results.filter(r => r.status === 'WARN').length;
  const failed = results.filter(r => r.status === 'FAIL').length;

  console.log('\n────────────────────────────────────────');
  console.log(`AutoControl — ${passed} OK · ${warned} WARN · ${failed} FAIL`);
  if (criticalFail) {
    console.log('🚨 RÉSULTAT : ÉCHEC — corriger avant prochaine mise en prod');
    process.exit(1);
  } else if (warned > 0) {
    console.log('🟡 RÉSULTAT : PASS avec avertissements');
    process.exit(0);
  } else {
    console.log('✅ RÉSULTAT : PASS — site opérationnel');
    process.exit(0);
  }
}

run().catch(err => {
  console.error('Fatal:', err);
  process.exit(1);
});
