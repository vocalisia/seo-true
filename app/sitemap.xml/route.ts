import { getAllArticles, getArticleBySlug } from "@/lib/articles"
import { getArticlePair } from "@/lib/article-pairs"
import { legacySeo3000SitemapExcludedSlugs } from "@/lib/legacy-seo3000-404-redirects-20260829"

const BASE = "https://seo-true.com"

// These blog articles intentionally canonicalize to static landing pages.
// Keeping non-canonical URLs in the sitemap sends mixed indexation signals.
const CANONICALIZED_ARTICLE_SLUGS = new Set([
  "alternative-a-oliverlist-2026-top-5-agences-prospection-b2b",
  "best-autoseo-alternatives-2026-proof-and-workflow-comparison",
  "link-building-2025-strategie-complete-pour-obtenir-des-backlinks",
])

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

interface Alternate {
  lang: string
  url: string
}

interface SitemapEntry {
  url: string
  lastmod: string
  changefreq: string
  priority: string
  alternates: Alternate[]
}

const LANG_TAG_MAP: Record<string, string> = {
  fr: "fr-FR",
  en: "en-US",
  de: "de-DE",
  nl: "nl-NL",
  es: "es-ES",
}

function buildAlternates(pair: Record<string, string | undefined> | null): Alternate[] {
  if (!pair) return []
  const alternates: Alternate[] = []
  for (const [lang, slug] of Object.entries(pair)) {
    if (slug && LANG_TAG_MAP[lang]) {
      const article = getArticleBySlug(slug)
      alternates.push({ lang: article?.locale ?? LANG_TAG_MAP[lang], url: `${BASE}/blog/${slug}` })
    }
  }
  const fallback = pair.fr ?? pair.en ?? pair.de ?? pair.nl
  if (fallback) alternates.push({ lang: "x-default", url: `${BASE}/blog/${fallback}` })
  return alternates
}

function toIsoDate(d: string): string {
  // Accept "YYYY-MM-DD" or full ISO; normalize to YYYY-MM-DD for <lastmod>.
  if (/^\d{4}-\d{2}-\d{2}/.test(d)) return d.slice(0, 10)
  const parsed = new Date(d)
  if (Number.isNaN(parsed.getTime())) return new Date().toISOString().slice(0, 10)
  return parsed.toISOString().slice(0, 10)
}

export async function GET(): Promise<Response> {
  const articles = getAllArticles().filter(
    (a) => !a.noindex && !CANONICALIZED_ARTICLE_SLUGS.has(a.slug) && !legacySeo3000SitemapExcludedSlugs.has(a.slug),
  )

  // Static routes with explicit priorities.
  // lastmod = real deploy/last-edit date, not today, to avoid spam signal.
  const staticEntries: SitemapEntry[] = [
    { url: `${BASE}/`, lastmod: "2026-05-12", changefreq: "weekly", priority: "1.0", alternates: [] },
    { url: `${BASE}/blog`, lastmod: "2026-07-08", changefreq: "daily", priority: "0.9", alternates: [] },
    { url: `${BASE}/agence-ia`, lastmod: "2026-05-12", changefreq: "monthly", priority: "0.9", alternates: [] },
    { url: `${BASE}/contact`, lastmod: "2026-06-29", changefreq: "monthly", priority: "0.8", alternates: [] },
    { url: `${BASE}/free-seo-audit`, lastmod: "2026-07-21", changefreq: "weekly", priority: "0.95", alternates: [] },
    { url: `${BASE}/wordpress-seo-audit`, lastmod: "2026-07-21", changefreq: "monthly", priority: "0.85", alternates: [] },
    { url: `${BASE}/website-redesign-seo`, lastmod: "2026-07-21", changefreq: "monthly", priority: "0.85", alternates: [] },
    { url: `${BASE}/seo-for-south-african-businesses`, lastmod: "2026-07-21", changefreq: "monthly", priority: "0.8", alternates: [] },    { url: `${BASE}/fr/free-seo-audit`, lastmod: "2026-07-24", changefreq: "weekly", priority: "0.9", alternates: [] },
    { url: `${BASE}/de/free-seo-audit`, lastmod: "2026-07-24", changefreq: "weekly", priority: "0.9", alternates: [] },
    { url: `${BASE}/nl/free-seo-audit`, lastmod: "2026-07-24", changefreq: "weekly", priority: "0.9", alternates: [] },
    { url: `${BASE}/fr/wordpress-seo-audit`, lastmod: "2026-07-24", changefreq: "monthly", priority: "0.8", alternates: [] },
    { url: `${BASE}/de/wordpress-seo-audit`, lastmod: "2026-07-24", changefreq: "monthly", priority: "0.8", alternates: [] },
    { url: `${BASE}/nl/wordpress-seo-audit`, lastmod: "2026-07-24", changefreq: "monthly", priority: "0.8", alternates: [] },
    { url: `${BASE}/fr/website-redesign-seo`, lastmod: "2026-07-24", changefreq: "monthly", priority: "0.8", alternates: [] },
    { url: `${BASE}/de/website-redesign-seo`, lastmod: "2026-07-24", changefreq: "monthly", priority: "0.8", alternates: [] },
    { url: `${BASE}/nl/website-redesign-seo`, lastmod: "2026-07-24", changefreq: "monthly", priority: "0.8", alternates: [] },
    { url: `${BASE}/fr/seo-for-south-african-businesses`, lastmod: "2026-07-24", changefreq: "monthly", priority: "0.75", alternates: [] },
    { url: `${BASE}/de/seo-for-south-african-businesses`, lastmod: "2026-07-24", changefreq: "monthly", priority: "0.75", alternates: [] },
    { url: `${BASE}/nl/seo-for-south-african-businesses`, lastmod: "2026-07-24", changefreq: "monthly", priority: "0.75", alternates: [] },
    { url: `${BASE}/simulateur-traduction`, lastmod: "2026-07-07", changefreq: "monthly", priority: "0.8", alternates: [] },
    { url: `${BASE}/simulateur-ctr-seo`, lastmod: "2026-07-10", changefreq: "monthly", priority: "0.85", alternates: [] },
    { url: `${BASE}/generateur-title-meta`, lastmod: "2026-09-23", changefreq: "monthly", priority: "0.85", alternates: [] },
    { url: `${BASE}/audit-search-console`, lastmod: "2026-07-10", changefreq: "weekly", priority: "0.9", alternates: [] },
    { url: `${BASE}/alternatives-outils-seo-ia`, lastmod: "2026-07-10", changefreq: "weekly", priority: "0.9", alternates: [] },
    { url: `${BASE}/methode-seo-true`, lastmod: "2026-07-10", changefreq: "monthly", priority: "0.85", alternates: [] },
    { url: `${BASE}/plan-refresh-gsc`, lastmod: "2026-07-10", changefreq: "monthly", priority: "0.75", alternates: [] },
    { url: `${BASE}/cas-seo`, lastmod: "2026-07-10", changefreq: "monthly", priority: "0.75", alternates: [] },
    { url: `${BASE}/rapport-concurrent`, lastmod: "2026-06-29", changefreq: "monthly", priority: "0.7", alternates: [] },
    {
      url: `${BASE}/services/reddit-backlinks`,
      lastmod: "2026-05-23",
      changefreq: "weekly",
      priority: "0.95",
      alternates: [
        { lang: "fr-FR", url: `${BASE}/services/reddit-backlinks` },
        { lang: "en-US", url: `${BASE}/services/reddit-backlinks-en` },
        { lang: "x-default", url: `${BASE}/services/reddit-backlinks` },
      ],
    },
    {
      url: `${BASE}/services/reddit-backlinks-en`,
      lastmod: "2026-05-23",
      changefreq: "weekly",
      priority: "0.95",
      alternates: [
        { lang: "fr-FR", url: `${BASE}/services/reddit-backlinks` },
        { lang: "en-US", url: `${BASE}/services/reddit-backlinks-en` },
        { lang: "x-default", url: `${BASE}/services/reddit-backlinks` },
      ],
    },
    { url: `${BASE}/oliverlist-alternative`, lastmod: "2026-05-06", changefreq: "monthly", priority: "0.8", alternates: [] },
    { url: `${BASE}/getautoseo-alternative`, lastmod: "2026-07-08", changefreq: "weekly", priority: "0.85", alternates: [] },
    { url: `${BASE}/seobot-alternative`, lastmod: "2026-07-10", changefreq: "monthly", priority: "0.75", alternates: [] },
    { url: `${BASE}/outrank-alternative`, lastmod: "2026-07-10", changefreq: "monthly", priority: "0.75", alternates: [] },
    { url: `${BASE}/seopital-alternative`, lastmod: "2026-07-10", changefreq: "monthly", priority: "0.75", alternates: [] },
    { url: `${BASE}/surferseo-alternative`, lastmod: "2026-07-10", changefreq: "monthly", priority: "0.75", alternates: [] },
    { url: `${BASE}/frase-alternative`, lastmod: "2026-07-10", changefreq: "monthly", priority: "0.75", alternates: [] },
    { url: `${BASE}/neuronwriter-alternative`, lastmod: "2026-07-10", changefreq: "monthly", priority: "0.75", alternates: [] },
    { url: `${BASE}/a-propos`, lastmod: "2026-05-17", changefreq: "monthly", priority: "0.5", alternates: [] },
    { url: `${BASE}/auteur/richard-cohen`, lastmod: "2026-04-28", changefreq: "weekly", priority: "0.6", alternates: [] },
    { url: `${BASE}/mentions-legales`, lastmod: "2025-01-10", changefreq: "yearly", priority: "0.3", alternates: [] },
    { url: `${BASE}/politique-de-confidentialite`, lastmod: "2025-01-10", changefreq: "yearly", priority: "0.3", alternates: [] },
  ]

  // Blog articles. Each URL lists ITS OWN hreflang alternates (bidirectional —
  // the alternate set must include self so Google validates the cluster).
  const blogEntries: SitemapEntry[] = articles.map((a) => {
    const pair = getArticlePair(a.slug)
    const isPillar =
      a.category === "ia" ||
      a.title.toLowerCase().includes("complete guide") ||
      a.title.toLowerCase().includes("guide complet")

    const alternates = buildAlternates(pair)

    return {
      url: `${BASE}/blog/${a.slug}`,
      lastmod: toIsoDate(a.updatedDate ?? a.date),
      changefreq: "weekly",
      priority: isPillar ? "0.8" : "0.7",
      alternates,
    }
  })

  const entries: SitemapEntry[] = [...staticEntries, ...blogEntries]

  const body = entries
    .map((entry) => {
      const altXml = entry.alternates
        .map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${escapeXml(alt.url)}" />`,
        )
        .join("\n")
      return `  <url>
    <loc>${escapeXml(entry.url)}</loc>${altXml ? "\n" + altXml : ""}
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    })
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap-style.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
