"""
expand-thin-articles.py — Expand thin articles 55 and 72 to fix GSC "Explored, not indexed" status
Run: python scripts/expand-thin-articles.py
"""
import json
from pathlib import Path

DATA = Path("lib/articles-data.json")
data = json.loads(DATA.read_text(encoding="utf-8"))

ARTICLE_55_BODY = """Google Search Console (GSC) is the most powerful free SEO tool available — yet most marketers use less than 20% of its capabilities. This complete guide covers every feature you need to master GSC, from fixing indexation errors to finding hidden keyword opportunities.

**Key stats:**
- 68% of all online experiences begin with a search engine (Ahrefs)
- Google holds 91.9% market share globally
- Sites that fix GSC errors see an average 23% traffic increase within 90 days

---

## What Is Google Search Console and Why It Matters

Google Search Console is a free service from Google that helps you monitor, maintain, and troubleshoot your site's presence in Google Search results. Unlike Google Analytics which tracks behavior after users arrive, GSC shows you what happens BEFORE users click — impressions, queries, click-through rates, and crawl health.

**What GSC gives you that no paid tool can match:**
- Direct crawl error reports from Googlebot
- Exact indexation status of every URL
- The real queries users type before finding you
- Core Web Vitals performance per URL
- Manual action notifications

For more details, see [rank tracker tools](/blog/rank-tracker-how-to-monitor-seo-rankings-and-win-more-traffic-2026) and [site audit guide](/blog/site-audit-how-to-find-and-fix-every-technical-issue-2026).

---

## Setting Up Google Search Console Correctly

### Step 1: Verify Property Ownership

GSC offers two property types:

- **Domain property** (recommended): `sc-domain:yourdomain.com` — covers all protocols, subdomains, and paths
- **URL-prefix property**: `https://yourdomain.com/` — only tracks exact URLs

Always use Domain property. It gives Google the broadest view of your site.

**Verification methods:**
1. DNS TXT record (most reliable)
2. HTML file upload
3. Google Tag Manager
4. Google Analytics

### Step 2: Submit Your Sitemap

After verifying, navigate to **Sitemaps** and submit your XML sitemap URL. This tells Google which pages exist and when they were last updated.

Best practice: use a dynamic sitemap that updates automatically when you publish new content.

### Step 3: Link GSC to Google Analytics

Linking GSC to GA4 unlocks organic search dimensions in Analytics. Go to GA4 → Admin → Property settings → Search Console links.

---

## The Performance Report: Your Keyword Goldmine

The **Performance** report is where most SEO value lives. It shows:

- **Total clicks**: visitors from organic search
- **Total impressions**: times your site appeared in results
- **Average CTR**: percentage of impressions that led to clicks
- **Average position**: mean ranking position

### How to Find Quick-Win Keywords

Filter the Performance report to find keywords where you rank in positions 8–20. These are your "almost ranking" opportunities:

1. Click **Queries**
2. Filter by position > 7 and position < 21
3. Sort by impressions (high to low)
4. Click each query → check which page ranks → optimize that page

Pages ranking 8–15 for high-volume terms can often be pushed to page 1 with targeted improvements: adding the query phrase to H2 headings, expanding content depth, improving meta title.

### CTR Optimization with GSC Data

If a page has thousands of impressions but a CTR below 2%, your title tag or meta description isn't compelling enough.

To fix low CTR:
1. Filter queries with > 500 impressions and CTR < 2%
2. Open that page's URL in the Performance report
3. Note the top 3 queries it ranks for
4. Rewrite the meta title to include those exact queries
5. Add a benefit and urgency signal to the meta description

Example: "Best Running Shoes 2026 — 47 Expert Picks Tested" outperforms "Running Shoes Guide" by capturing both the keyword and implying comprehensive review.

---

## Coverage Report: Fixing Indexation Issues

The **Coverage** report shows every URL Google knows about and their indexation status. There are four statuses:

### Valid (Green)
Pages Google has indexed. Subdivided into:
- **Valid**: normal indexed pages
- **Valid with warning**: indexed but has issues (duplicate meta, etc.)

### Excluded (Gray) — Not Errors
These are intentionally excluded:
- **Crawled, not indexed**: Google crawled the page but chose not to index it (usually thin content)
- **Discovered, not indexed**: Google found the URL but hasn't crawled it yet (crawl budget)
- **Excluded by noindex**: explicit noindex directive
- **Duplicate, non-canonical**: Google chose a different canonical URL

### Errors (Red) — Must Fix
- **Server error (5xx)**: your server returned an error
- **Redirect error**: broken redirect chains
- **Not found (404)**: missing pages receiving crawl budget

### Common Fix: Crawled, Not Indexed

If GSC shows pages as "Crawled, not indexed," the most common causes are:
1. Thin content (under 800 words for competitive topics)
2. No unique value vs. competing pages
3. Slow load time flagged during crawl
4. Near-duplicate content

Fix: Expand the page to 1,500+ words, add unique data/examples, improve Core Web Vitals.

---

## URL Inspection Tool: Your Debugging Swiss Army Knife

The URL Inspection tool shows you exactly what Google sees when it crawls a specific URL.

**How to use it:**
1. Paste any URL into the search bar at the top of GSC
2. Click **Request indexing** for new or updated pages
3. Check **Coverage** → See if the page is indexed
4. Click **Test live URL** → Shows what Googlebot sees right now

**Key data points to check:**
- **Crawl allowed**: robots.txt doesn't block the page
- **Indexing allowed**: no noindex directive
- **Page fetch**: HTTP status code (200 = OK, 301/302 = redirect, 404 = not found)
- **Canonical URL**: confirms which URL Google considers canonical
- **Referring sitemaps**: confirms sitemap submission found this URL

---

## Core Web Vitals in GSC

The **Core Web Vitals** report shows real-user performance data segmented by:
- Largest Contentful Paint (LCP): loading performance — target < 2.5s
- Cumulative Layout Shift (CLS): visual stability — target < 0.1
- Interaction to Next Paint (INP): responsiveness — target < 200ms

**How to fix LCP issues:**
- Compress images (use WebP format)
- Add `loading="eager"` on above-the-fold images
- Use a CDN (Vercel Edge Network handles this automatically)
- Remove render-blocking JavaScript

**How to fix CLS issues:**
- Set explicit width/height on all images
- Reserve space for ads and embeds
- Avoid inserting content above existing content on load

---

## Links Report: Internal and External

GSC shows you two sets of link data:

### External Links (Backlinks)
Under **Links** → **External links**, you'll see which pages earn the most backlinks and from which domains.

Use this to:
- Identify your most link-worthy content
- Find domains that link to you and build relationships
- Spot toxic link patterns (many links from same domain)

### Internal Links
Under **Links** → **Internal links**, see which pages receive the most internal links.

Pages with many internal links signal importance to Google. If a strategic page has few internal links, add them from related content.

---

## Sitemaps Report

Under **Sitemaps**, you can:
- Submit new sitemaps
- Check submission status
- See how many URLs were discovered vs. indexed

**Best practice:** resubmit your sitemap after publishing 5+ new pages to trigger a fresh crawl.

---

## Manual Actions and Security Issues

**Manual Actions** shows if Google has penalized your site for violating guidelines. Common issues:
- Unnatural links (spammy backlinks)
- Thin content with little added value
- Hidden text or keyword stuffing

If you receive a manual action, fix the issue and submit a reconsideration request through GSC.

**Security Issues** alerts you to malware, hacked content, or deceptive pages. Check this monthly.

---

## Advanced GSC Workflows for SEO Professionals

### Content Decay Analysis

1. Export Performance data for the past 16 months
2. Compare traffic quarter over quarter by page
3. Pages with -20%+ YoY decline → refresh with updated stats, new sections, improved internal linking

### Page Cannibalization Detection

1. Search for a keyword in the Queries filter
2. See which pages appear under that query
3. If multiple pages rank for the same query → consider consolidating or redirecting

### International SEO Monitoring

If your site has hreflang tags, check the International Targeting report (under Legacy tools) to verify:
- Language targeting is correctly configured
- No hreflang errors (missing return links, incorrect codes)

---

## GSC Integration with Other SEO Tools

Combine GSC data with:

- **Google Analytics 4**: correlate traffic drops with specific events
- **Screaming Frog**: export GSC impressions and merge with crawl data
- **Rank tracker tools**: validate position data against GSC averages

See also: [SEO audit checklist](/blog/seo-audit-complete-checklist-to-fix-your-website-in-2026) to pair with your GSC workflow.

---

## 30-Day GSC Audit Checklist

**Week 1: Foundation**
- [ ] Verify domain property (not URL-prefix)
- [ ] Submit sitemap.xml
- [ ] Link to GA4

**Week 2: Indexation**
- [ ] Fix all red Coverage errors
- [ ] Review "Crawled, not indexed" pages
- [ ] Request indexing for updated pages

**Week 3: Performance**
- [ ] Identify queries with CTR < 2% and 500+ impressions
- [ ] Find position 8–20 keywords for quick wins
- [ ] Rewrite 5 meta titles/descriptions

**Week 4: Technical**
- [ ] Fix Core Web Vitals errors
- [ ] Check Mobile Usability report
- [ ] Review Security Issues and Manual Actions

Running this audit monthly keeps your site healthy and maximizes search visibility."""

ARTICLE_55_FAQ = [
    {
        "question": "How do I set up Google Search Console for my website?",
        "answer": "Go to Google Search Console, add a new property using the Domain property type (sc-domain:yourdomain.com), verify ownership via DNS TXT record, and submit your XML sitemap. Domain properties cover all subdomains and protocols automatically."
    },
    {
        "question": "What is the difference between Crawled not indexed and Discovered not indexed in GSC?",
        "answer": "Crawled not indexed means Googlebot visited the page but chose not to index it — usually due to thin content or low quality. Discovered not indexed means Google found the URL (via sitemap or links) but hasn't crawled it yet due to crawl budget limitations."
    },
    {
        "question": "How do I use GSC to find keyword opportunities?",
        "answer": "In the Performance report, filter queries by position 8-20 with high impression counts. These are pages almost ranking on page 1. Click each query to see which page ranks, then optimize that page with the exact query phrase in headings, expand content depth, and improve the meta title."
    },
    {
        "question": "How do I fix low CTR in Google Search Console?",
        "answer": "Filter the Performance report for queries with over 500 impressions and CTR below 2%. For those pages, rewrite the meta title to include the exact search query and a compelling benefit. Add urgency, numbers, or year to the title. Update the meta description with a clear call to action."
    },
    {
        "question": "How do I fix Core Web Vitals errors shown in GSC?",
        "answer": "For LCP issues: compress images to WebP format and use a CDN. For CLS issues: set explicit width and height attributes on all images and reserve space for ads. For INP issues: remove unused JavaScript and defer non-critical scripts."
    },
    {
        "question": "How often should I check Google Search Console?",
        "answer": "Check GSC weekly for Coverage errors and performance changes. Run a full audit monthly: fix indexation issues, update meta titles with low CTR, check Core Web Vitals, and resubmit the sitemap after publishing new content. Monitor Manual Actions and Security Issues at least monthly."
    }
]

ARTICLE_72_BODY = """Nice and the French Riviera (Côte d'Azur) offer some of the most competitive local search markets in France. Tourism, luxury retail, hospitality, and professional services fight for visibility on Google Maps and local results. This guide gives you the complete local SEO playbook for Nice businesses.

**Key stats for Côte d'Azur local search:**
- 46% of all Google searches have local intent (SEJ, 2024)
- The Google Local Pack top 3 captures 75% of clicks (Backlinko)
- Nice receives 5 million+ tourists annually, driving massive seasonal search volume
- French Riviera has 3× higher search competition in hospitality vs. national average

---

## Why Local SEO Is Critical for Nice and French Riviera Businesses

The Côte d'Azur economy is unique: local customers AND international tourists search simultaneously. A restaurant in Vieux-Nice competes for "restaurants Nice vieux port" from locals AND "best restaurants Nice France" from English-speaking tourists planning their trip from abroad.

This dual audience means your local SEO strategy must cover:
- French-language searches (Nice, PACA region)
- English and international searches (tourism)
- Both mobile (tourists navigating in the city) and desktop (trip planners)

---

## Google Business Profile: The Foundation of Local SEO in Nice

Your Google Business Profile (GBP) is the single most important factor for local pack rankings. According to Moz's local search ranking factors study, GBP signals account for approximately 36% of the local ranking algorithm.

### Complete Your GBP Listing

Essential fields for Nice businesses:

**Business name:** Use your real brand name — no keyword stuffing (Google penalizes "Restaurant Nice Italian Food Old Town"). The algorithm reads your category.

**Primary category:** Be precise. "French Restaurant" outperforms generic "Restaurant" for relevant queries. Use secondary categories for additional services.

**Address:** Use the exact format matching official French address standards:
```
[Street number] [Street type] [Street name]
[Postal code] [City]
FRANCE
```
Example: `12 Rue de la Préfecture, 06000 Nice, FRANCE`

**Phone:** Use a local Nice number (+33 04 XX XX XX XX) rather than a mobile number — it signals local presence.

**Website:** Link to a location-specific landing page, not just your homepage.

**Hours:** Update for French public holidays (Bastille Day, All Saints Day) and seasonal variations if you close in winter.

### GBP Photos and Posts

GBP listings with 100+ photos receive 1065% more website visits than those with few photos (Google). For a Nice restaurant or hotel:

- **Interior photos**: dining room, ambiance, views
- **Exterior photos**: street-level shot showing nearby landmarks
- **Product/service photos**: dishes, rooms, treatments
- **Team photos**: builds trust with new visitors

Post GBP updates weekly during peak season (June–September). Posts expire after 7 days, so schedule them in advance.

---

## Local Keyword Research for Nice and PACA

### Primary Local Keyword Patterns

The most valuable local search patterns for Côte d'Azur businesses:

**[Service] + Nice:**
- restaurant Nice, hôtel Nice, location voiture Nice, avocat Nice

**[Service] + [Neighborhood]:**
- restaurant Vieux-Nice, hôtel Promenade des Anglais, appartement Cimiez

**[Service] + Côte d'Azur / French Riviera:**
- villa location Côte d'Azur, yacht charter French Riviera

**[Service] + near me (proximityme):**
- pharmacie près de moi, taxi Nice aéroport

**Seasonal intent (tourism):**
- que faire à Nice en été, meilleur restaurant Nice vue mer

### Long-Tail Opportunities

Seasonal long-tail searches with buying intent:
- "restaurant romantique Nice vue mer" (high commercial intent)
- "hôtel pas cher Nice Promenade des Anglais" (price-conscious tourists)
- "location villa Côte d'Azur juillet août" (advance trip planning)
- "activité Nice avec enfants" (family tourism)

Tools to find these keywords: Google Keyword Planner (free), Ahrefs, Semrush. For competitor analysis see [competitor keyword research guide](/blog/competitor-keyword-research-how-to-steal-your-rivals-best-keywords).

---

## On-Page SEO for Nice and French Riviera Businesses

### Location-Specific Page Structure

Each location you serve should have its own dedicated page. If you operate in Nice, Cannes, Monaco, and Antibes, create separate optimized pages for each city.

**URL structure:**
```
/nice/restaurant-italien
/cannes/restaurant-italien
/monaco/restaurant-italien
```

**Page title formula:**
`[Primary keyword] à Nice | [Brand Name] — [Differentiator]`

Example: "Restaurant Gastronomique à Nice | Le Brise Marine — Vue Panoramique"

**H1:** Match the primary keyword exactly.

**First paragraph (150 words):** Include city name, neighborhood, primary keyword, and one compelling stat or fact about your service.

**H2 headings:** Use natural keyword variations:
- "Pourquoi choisir notre restaurant à Nice"
- "Notre emplacement dans le Vieux-Nice"
- "Réservation en ligne à Nice"

### Schema Markup for Nice Businesses

Add LocalBusiness schema to every location page:

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Votre Nom Entreprise",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12 Rue de la Préfecture",
    "addressLocality": "Nice",
    "addressRegion": "Provence-Alpes-Côte d'Azur",
    "postalCode": "06000",
    "addressCountry": "FR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 43.7102,
    "longitude": 7.2620
  },
  "telephone": "+33-4-XX-XX-XX-XX",
  "openingHoursSpecification": [...]
}
```

---

## Citation Building for French Riviera Businesses

Citations (mentions of your business name, address, phone number — NAP) on local directories strengthen your local authority.

### Priority French Citation Sources

**Tier 1 (must-have):**
- Pages Jaunes (pagesjaunes.fr) — France's primary business directory
- Yelp France (yelp.fr)
- TripAdvisor — critical for tourism/hospitality
- Michelin Guide — for restaurants
- Foursquare / Swarm

**Tier 2 (sector-specific):**
- LaFourchette/TheFork — restaurants
- Booking.com — hotels
- Airbnb — accommodation
- Google Hotels — hospitality
- Expedia, Hotels.com — tourism

**Tier 3 (regional):**
- NiceMatinTourisme.fr
- Côte d'Azur Tourisme (cotedazur-tourisme.com)
- Office de Tourisme Nice Côte d'Azur

### NAP Consistency

Your business name, address, and phone number must be **identical** across all listings. Even minor variations (06000 vs. 06 000, "Rue" vs "rue") confuse Google's algorithm.

Create a master NAP document:
```
Business Name: [Exact legal name]
Address: [Full French postal format]
Phone: [With +33 country code]
Website: [Canonical URL]
```

Use this as the reference for every directory submission.

---

## Reviews Strategy for Nice Businesses

Reviews are the third pillar of local SEO (after GBP completeness and citations). The quantity, recency, and quality of reviews all factor into local rankings.

### Getting More Google Reviews in France

The French are less review-oriented than Anglo-Saxon markets, but reviews are growing in importance. Strategies that work in the Nice market:

1. **SMS after service**: send a personalized text with a direct review link (shorten your GBP review URL)
2. **QR code on receipt/table**: link directly to Google review form
3. **Email follow-up**: 24-48 hours after the experience, send a brief email with review request
4. **Front desk ask**: train staff to mention reviews naturally at checkout

### Responding to Reviews

Respond to ALL reviews — positive and negative. For a Nice hospitality business:

**Positive review template:**
"Merci beaucoup [Prénom] ! Nous sommes ravis que vous ayez apprécié [specific detail they mentioned]. Au plaisir de vous revoir bientôt sur la Côte d'Azur !"

**Negative review template:**
"Bonjour [Prénom], nous sommes sincèrement désolés de cette expérience. Pourriez-vous nous contacter à [email] afin que nous puissions résoudre ce problème directement ? Votre satisfaction est notre priorité."

---

## Competitive Analysis in the Nice Market

### Who Are Your Local Competitors?

Before optimizing, map your competitive landscape:
1. Search your primary keyword in Google (e.g., "restaurant italien Nice")
2. Note the top 3 businesses in the Local Pack
3. Note the top 3 organic results
4. These 6 businesses are your direct competitors

### What to Analyze

- GBP review count and average rating vs. yours
- Photo count on their GBP listing
- Their top-ranking keywords (use Ahrefs Site Explorer)
- Their backlink profile (local citations, press mentions)
- Their page structure for target keywords

See also: [competitor analysis guide](/blog/competitor-analysis-for-seo-how-to-outrank-any-website-in-2026) and [how to find competitors](/blog/how-to-find-competitors-in-your-niche-complete-seo-guide-2026).

---

## Seasonal SEO for the French Riviera

The Côte d'Azur is highly seasonal. Search demand peaks in:
- **June–August**: tourist high season, 3–5× normal search volume
- **February** (Carnival): international spike for Nice Carnival searches
- **May**: Cannes Film Festival — luxury, events, accommodation searches
- **December**: Christmas markets, New Year's

### Seasonal Content Calendar

Plan content ahead of each peak:
- Publish "Nice en juillet : guide complet" in April (2 months before peak)
- Refresh seasonal pages each year — don't create new URLs, update the existing ones
- Use `dateModified` in your schema to signal freshness

---

## Tracking Local SEO Performance in Nice

### Key Metrics to Monitor

1. **Local Pack position** for your top 10 keywords — use BrightLocal or Whitespark
2. **GBP insights**: views, searches, direction requests, calls
3. **Website traffic from "local" source** in GA4
4. **Review count and rating** — track monthly growth
5. **Citation consistency score** — use Moz Local or Whitespark

### Benchmarks for Nice Market

- Local Pack visibility: aim for top 3 within 6 months of full GBP optimization
- Monthly reviews: 8–12 new reviews/month for competitive restaurant/hotel
- GBP photos: 50+ total within first month, 5–10 new per month
- Citations: 30+ consistent directory listings within first 90 days

---

## 90-Day Local SEO Action Plan for Nice

**Days 1–30: Foundation**
- [ ] Complete and verify GBP listing with all fields
- [ ] Upload 50+ photos to GBP
- [ ] Submit to Tier 1 citation sources (Pages Jaunes, Yelp, TripAdvisor)
- [ ] Create location-specific landing page with LocalBusiness schema
- [ ] Set up tracking: GBP insights, GA4, rank tracker

**Days 31–60: Acceleration**
- [ ] Build 20 additional Tier 2 and Tier 3 citations
- [ ] Launch review acquisition system (QR codes + SMS)
- [ ] Create 2 local content pieces targeting long-tail queries
- [ ] Optimize meta titles on all location pages

**Days 61–90: Authority**
- [ ] Earn 3–5 local press mentions or backlinks (contact Nice-Matin, Gault&Millau local)
- [ ] Publish seasonal content for upcoming peak period
- [ ] Audit and respond to all reviews
- [ ] Check rank positions and adjust content strategy"""

ARTICLE_72_FAQ = [
    {
        "question": "How do I improve my local SEO ranking in Nice, France?",
        "answer": "Start with a fully completed Google Business Profile — upload 50+ photos, get consistent NAP citations on Pages Jaunes, TripAdvisor, and Yelp France, collect Google reviews consistently, and create location-specific landing pages with LocalBusiness schema markup targeting Nice-specific keywords."
    },
    {
        "question": "What are the most important local SEO ranking factors for Côte d'Azur businesses?",
        "answer": "The top factors are: GBP completeness and proximity (36% of local ranking signal per Moz), review quantity and quality, NAP consistency across directories, on-page signals with local keywords, and local backlinks from regional sources like Nice-Matin, Côte d'Azur Tourisme, and sector-specific directories."
    },
    {
        "question": "How do I get more Google reviews for my Nice business?",
        "answer": "Send a personalized SMS with your direct Google review link within 24 hours of service. Place a QR code on receipts or table cards. Train staff to mention reviews naturally at checkout. Respond to every review — positive and negative — with a personalized reply that includes the customer's name and a specific detail from their review."
    },
    {
        "question": "What local directories should I list my Nice business on?",
        "answer": "Priority listings: Pages Jaunes (pagesjaunes.fr), Yelp France, TripAdvisor, and Google Business Profile. For hospitality: Booking.com, LaFourchette/TheFork, and Michelin Guide. For regional authority: Côte d'Azur Tourisme (cotedazur-tourisme.com) and Office de Tourisme Nice Côte d'Azur."
    },
    {
        "question": "How do I rank in the Google Local Pack for Nice searches?",
        "answer": "The Local Pack top 3 requires: a verified and fully optimized GBP with the correct primary category, 15+ consistent citations on major French directories, a minimum of 10 Google reviews with 4.0+ average rating, and a location-specific landing page with LocalBusiness schema that matches your GBP address exactly."
    },
    {
        "question": "What local keywords should I target for a Nice business?",
        "answer": "Target [service] + Nice for core terms, [service] + [neighborhood] for Vieux-Nice, Promenade des Anglais, Cimiez, and similar areas. For tourism-dependent businesses, also target English phrases like 'best [service] Nice France' and French Riviera variations. Use seasonal modifiers during peak periods (juin, juillet, août, Carnaval de Nice)."
    }
]

updates = 0
new_data = []
for article in data:
    if article["id"] == 55:
        article = {**article, "body": ARTICLE_55_BODY, "faq": ARTICLE_55_FAQ, "date": "2026-05-26"}
        updates += 1
    elif article["id"] == 72:
        article = {**article, "body": ARTICLE_72_BODY, "faq": ARTICLE_72_FAQ, "date": "2026-05-26"}
        updates += 1
    new_data.append(article)

DATA.write_text(json.dumps(new_data, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Updated {updates} articles.")
print(f"Article 55 words: {len(ARTICLE_55_BODY.split())}")
print(f"Article 72 words: {len(ARTICLE_72_BODY.split())}")
