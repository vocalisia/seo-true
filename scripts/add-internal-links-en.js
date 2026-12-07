// add-internal-links-en.js — patch existing EN articles with links to the 15 new cluster articles
// Run: node scripts/add-internal-links-en.js
const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "../lib/articles-data.json");
const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

// Map: existing article ID → array of {anchor, slug} to inject
const LINKS_TO_ADD = {
  // "How to Rank #1 on Google in 2025"
  51: [
    { anchor: "SEO tools guide", slug: "seo-tools-2026-complete-guide-to-every-tool-you-need" },
    { anchor: "keyword research guide", slug: "keyword-research-complete-2026-step-by-step-guide" },
    { anchor: "rank tracker guide", slug: "rank-tracker-how-to-monitor-seo-rankings-and-win-more-traffic-2026" },
    { anchor: "SEO audit checklist", slug: "seo-audit-complete-checklist-to-fix-your-website-in-2026" },
  ],
  // "SEO On-Page: 10 Essential Techniques"
  52: [
    { anchor: "SEO keywords guide", slug: "seo-keywords-how-to-find-prioritize-and-target-the-right-terms-2026" },
    { anchor: "best SEO tools", slug: "best-seo-tools-2026-25-platforms-ranked-by-category" },
    { anchor: "keyword research guide", slug: "keyword-research-complete-2026-step-by-step-guide" },
  ],
  // "Link Building in 2025: Complete Strategy"
  53: [
    { anchor: "backlink checker tools", slug: "backlink-checker-10-best-tools-to-analyze-your-link-profile-2026" },
    { anchor: "competitor analysis", slug: "competitor-analysis-for-seo-how-to-outrank-any-website-in-2026" },
  ],
  // "Technical SEO: The Complete Guide"
  54: [
    { anchor: "site audit guide", slug: "site-audit-how-to-find-and-fix-every-technical-issue-2026" },
    { anchor: "SEO audit checklist", slug: "seo-audit-complete-checklist-to-fix-your-website-in-2026" },
  ],
  // "Google Search Console: Master the Free Tool"
  55: [
    { anchor: "rank tracker tools", slug: "rank-tracker-how-to-monitor-seo-rankings-and-win-more-traffic-2026" },
    { anchor: "site audit guide", slug: "site-audit-how-to-find-and-fix-every-technical-issue-2026" },
    { anchor: "SEO audit", slug: "seo-audit-complete-checklist-to-fix-your-website-in-2026" },
  ],
  // "Core Web Vitals: Complete Optimization Guide"
  56: [
    { anchor: "site audit guide", slug: "site-audit-how-to-find-and-fix-every-technical-issue-2026" },
    { anchor: "SEO audit checklist", slug: "seo-audit-complete-checklist-to-fix-your-website-in-2026" },
  ],
  // "Semantic SEO: How to Build Topical Authority"
  58: [
    { anchor: "keyword research", slug: "keyword-research-complete-2026-step-by-step-guide" },
    { anchor: "SEO keywords guide", slug: "seo-keywords-how-to-find-prioritize-and-target-the-right-terms-2026" },
    { anchor: "SEO competitor analysis", slug: "seo-competitor-analysis-full-2026-methodology-to-steal-market-share" },
  ],
  // "AI for Keyword Research: Advanced Methods"
  67: [
    { anchor: "keyword research tool comparison", slug: "keyword-research-tool-8-best-platforms-compared-for-2026" },
    { anchor: "keyword research guide", slug: "keyword-research-complete-2026-step-by-step-guide" },
    { anchor: "SEO keywords strategy", slug: "seo-keywords-how-to-find-prioritize-and-target-the-right-terms-2026" },
    { anchor: "competitor keyword research", slug: "competitor-keyword-research-how-to-steal-your-rivals-best-keywords" },
  ],
  // "SEO Workflow Guide 2026"
  213: [
    { anchor: "SEO tools guide", slug: "seo-tools-2026-complete-guide-to-every-tool-you-need" },
    { anchor: "best SEO tools 2026", slug: "best-seo-tools-2026-25-platforms-ranked-by-category" },
    { anchor: "rank tracker", slug: "rank-tracker-how-to-monitor-seo-rankings-and-win-more-traffic-2026" },
    { anchor: "SEO audit", slug: "seo-audit-complete-checklist-to-fix-your-website-in-2026" },
  ],
  // "SEO Workflow Tools 2026: Complete Stack"
  217: [
    { anchor: "best SEO tools 2026", slug: "best-seo-tools-2026-25-platforms-ranked-by-category" },
    { anchor: "keyword research tool", slug: "keyword-research-tool-8-best-platforms-compared-for-2026" },
    { anchor: "backlink checker", slug: "backlink-checker-10-best-tools-to-analyze-your-link-profile-2026" },
    { anchor: "site audit guide", slug: "site-audit-how-to-find-and-fix-every-technical-issue-2026" },
  ],
  // "SEO Complete Guide 2026"
  268: [
    { anchor: "SEO tools", slug: "seo-tools-2026-complete-guide-to-every-tool-you-need" },
    { anchor: "keyword research", slug: "keyword-research-complete-2026-step-by-step-guide" },
    { anchor: "competitor analysis", slug: "competitor-analysis-for-seo-how-to-outrank-any-website-in-2026" },
    { anchor: "SEO audit", slug: "seo-audit-complete-checklist-to-fix-your-website-in-2026" },
    { anchor: "backlink checker", slug: "backlink-checker-10-best-tools-to-analyze-your-link-profile-2026" },
    { anchor: "rank tracker", slug: "rank-tracker-how-to-monitor-seo-rankings-and-win-more-traffic-2026" },
  ],
  // "Link Building Strategy 2026"
  273: [
    { anchor: "backlink checker tools", slug: "backlink-checker-10-best-tools-to-analyze-your-link-profile-2026" },
    { anchor: "SEO competitor analysis", slug: "seo-competitor-analysis-full-2026-methodology-to-steal-market-share" },
    { anchor: "find competitors", slug: "how-to-find-competitors-in-your-niche-complete-seo-guide-2026" },
  ],
};

let patchCount = 0;

const updated = data.map((article) => {
  const links = LINKS_TO_ADD[article.id];
  if (!links) return article;

  // Build "See also" paragraph
  const linkList = links
    .map(({ anchor, slug }) => `[${anchor}](/blog/${slug})`)
    .join(", ");
  const seeAlso = `\n\n**See also**: ${linkList}.`;

  // Only add if not already present (idempotent)
  if (article.body.includes(links[0].slug)) {
    console.log(`⏭  ID ${article.id} already has links — skipped`);
    return article;
  }

  patchCount++;
  return { ...article, body: article.body + seeAlso };
});

fs.writeFileSync(dataPath, JSON.stringify(updated, null, 2), "utf-8");
console.log(`✓ Patched ${patchCount} articles with internal links.`);
