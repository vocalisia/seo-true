import { getAllArticles, slugify, type Article } from "./articles"

type PairSlugs = { fr?: string; en?: string; de?: string; nl?: string }

const EXPLICIT_PAIRS: ReadonlyArray<PairSlugs> = [
  {
    en: "google-search-console-master-the-free-tool-every-seo-needs",
    fr: "google-search-console-maitriser-loutil-gratuit-de-google",
  },
  {
    en: "seo-on-page-10-essential-techniques-to-rank-higher-in-2025",
    fr: "seo-on-page-les-10-techniques-indispensables-en-2025",
  },
  {
    en: "schema-markup-complete-guide-to-structured-data-for-seo",
    fr: "schema-markup-guide-complet-des-donnees-structurees",
  },
  {
    en: "technical-seo-the-complete-guide-to-a-perfectly-optimized-website",
    fr: "seo-technique-guide-complet-pour-un-site-parfaitement-optimise",
  },
  {
    en: "automate-your-seo-content-with-ai-complete-workflow-guide",
    fr: "automatiser-votre-contenu-seo-avec-lia-guide-complet",
  },
  {
    en: "seo-nice-local-search-for-french-riviera-businesses",
    fr: "seo-nice-referencement-local-pour-entreprises-de-la-cote-dazur",
  },
  {
    en: "saas-seo-content-strategy-for-tech-startups",
    fr: "seo-saas-strategie-de-contenu-pour-startups-tech",
  },
  // SEO Workflow / Content Automation cocon (9 pairs)
  { fr: "seo-workflow-complet-2026-methodologie-outils-templates", en: "seo-workflow-guide-2026-methodology-tools-templates" },
  { fr: "architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets", en: "seo-content-automation-pipeline-2026-architecture-roi-case-studies" },
  { fr: "content-automation-seo-12-workflows-concrets-templates-2026", en: "content-automation-seo-12-workflows-ready-to-use-2026-templates" },
  { fr: "workflow-seo-solo-gerer-tout-en-5-heures-par-semaine", en: "solo-seo-workflow-managing-everything-in-5-hours-per-week" },
  { fr: "outils-seo-workflow-2026-stack-complet-comparatif-honnete", en: "seo-workflow-tools-2026-complete-stack-honest-comparison" },
  { fr: "30-prompts-seo-production-templates-workflow-ia-2026", en: "30-seo-production-prompts-ai-workflow-templates-2026" },
  { fr: "metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord", en: "seo-workflow-metrics-9-kpis-to-track-dashboard-template" },
  { fr: "agents-ia-autonomes-seo-workflow-production-sans-humain-2026", en: "autonomous-ai-seo-agents-workflow-without-human-intervention-2026" },
  { fr: "audit-workflow-seo-checklist-50-points-pour-detecter-les-bottlenecks", en: "seo-workflow-audit-50-point-checklist-to-detect-bottlenecks" },
  // Multilingual SEO series (10 pairs)
  {
    fr: "seo-multilingue-12-etapes-pour-reussir-votre-strategie-internationale",
    en: "multilingual-seo-12-key-steps-for-international-success",
  },
  {
    fr: "referencement-site-multilingue-guide-complet-avec-exemples-decathlon-et-nina-ricci",
    en: "multilingual-site-seo-guide-decathlon-and-nina-ricci-examples",
  },
  {
    fr: "structure-url-multilingue-domaines-fr-sous-domaines-ou-repertoires",
    en: "multilingual-url-structures-country-tlds-subdomains-or-folders",
  },
  {
    fr: "mots-cles-locaux-pour-seo-bilingue-trainers-vs-sneakers-lexemple-mode",
    en: "local-keywords-for-bilingual-seo-trainers-vs-sneakers-in-fashion",
  },
  {
    fr: "creer-un-site-bilingue-francais-anglais-balises-hreflang-et-selecteur-de-langue",
    en: "build-a-french-english-bilingual-site-hreflang-tags-and-language-switcher",
  },
  {
    fr: "optimisations-seo-pour-site-multilingue-tld-par-pays-vs-dossiers-fr-en",
    en: "seo-optimizations-for-multilingual-sites-tlds-vs-fr-en-folders",
  },
  {
    fr: "seo-international-avec-domaine-fr-cibler-uk-de-et-plus-sans-perdre-en-trafic",
    en: "international-seo-with-fr-domain-target-uk-de-without-losing-traffic",
  },
  {
    fr: "site-multilingue-wordpress-traduction-seo-titre-meta-et-images-pour-ranker-en-fr",
    en: "wordpress-multilingual-site-translate-seo-titles-metas-and-images-for-fr-ranking",
  },
  {
    fr: "strategie-seo-multilingue-adapter-contenu-ton-et-expressions-par-marche",
    en: "multilingual-seo-strategy-adapt-content-tone-and-expressions-per-market",
  },
  {
    fr: "bien-referencer-un-site-en-anglais-depuis-un-fr-astuces-multiregionales",
    en: "rank-your-english-site-from-fr-multiregional-seo-tips",
  },
  // Batch 3 EN piliers (8 pairs) — articles merged 2026-05-23
  { fr: "referencement-naturel-guide-complet-2026-seo-debutant-a-expert", en: "seo-complete-guide-2026-from-beginner-to-expert" },
  { fr: "google-analytics-4-guide-complet-2026-configuration-rapports-kpis", en: "google-analytics-4-complete-guide-2026-setup-reports-kpis" },
  { fr: "google-tag-manager-guide-complet-2026-installation-balises-triggers", en: "google-tag-manager-complete-guide-2026-setup-tags-triggers" },
  { fr: "ia-seo-comment-lintelligence-artificielle-revolutionne-le-referencement-2026", en: "ai-seo-2026-how-artificial-intelligence-is-revolutionizing-search" },
  { fr: "meta-description-guide-complet-2026-redaction-longueur-exemples", en: "meta-description-complete-guide-2026-writing-length-examples" },
  { fr: "netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026", en: "link-building-strategy-2026-how-to-build-powerful-backlinks" },
  { fr: "seo-youtube-guide-complet-pour-referencer-ses-videos-2026", en: "youtube-seo-complete-guide-to-ranking-videos-in-2026" },
  { fr: "balise-title-guide-complet-seo-2026-redaction-exemples", en: "title-tag-complete-seo-guide-2026-writing-examples" },
  // Batch 4 (5 pairs)
  { fr: "referencement-local-guide-complet-seo-local-2026", en: "local-seo-complete-guide-2026-strategy-citations-google-business" },
  { fr: "core-web-vitals-guide-complet-pour-ameliorer-lexperience-utilisateur-2026", en: "core-web-vitals-complete-guide-to-optimizing-user-experience-2026" },
  { fr: "donnees-structurees-guide-schema-markup-seo-2026", en: "structured-data-complete-schema-markup-seo-guide-2026" },
  { fr: "seo-mobile-guide-complet-mobile-first-indexing-2026", en: "mobile-seo-complete-guide-to-mobile-first-indexing-2026" },
  { fr: "e-e-a-t-google-comment-construire-votre-autorite-seo-en-2026", en: "e-e-a-t-google-how-to-build-your-seo-authority-in-2026" },
  // Reddit backlinks pillar (2026-05-23)
  {
    fr: "reddit-backlinks-2026-comment-obtenir-des-liens-reddit-dofollow-pour-booster-son-seo",
    en: "reddit-backlinks-2026-how-to-build-dofollow-reddit-links-that-boost-seo",
  },
  // Reddit cocon satellites (7 pairs, 2026-05-23)
  { fr: "reddit-karma-threshold-2026-combien-faut-il-pour-poster-des-liens-dofollow", en: "reddit-karma-threshold-2026-how-much-do-you-need-to-post-dofollow-links" },
  { fr: "automoderator-reddit-comment-eviter-les-bans-automatiques-en-2026", en: "automoderator-reddit-how-to-avoid-automatic-bans-in-2026" },
  { fr: "top-50-subreddits-seo-value-2026-notre-classement-par-niche", en: "top-50-seo-value-subreddits-2026-our-ranking-by-niche" },
  { fr: "reddit-ama-marketing-strategie-complete-pour-backlinks-autoritaires", en: "reddit-ama-marketing-complete-strategy-for-authoritative-backlinks" },
  { fr: "reddit-vs-quora-backlinks-comparatif-complet-2026", en: "reddit-vs-quora-backlinks-complete-comparison-2026" },
  { fr: "reddit-comment-marketing-7-templates-dofollow-approuves-par-les-mods", en: "reddit-comment-marketing-7-dofollow-templates-approved-by-mods" },
  { fr: "subreddit-niche-research-trouver-les-communautes-a-fort-seo-impact", en: "subreddit-niche-research-finding-communities-with-high-seo-impact" },
]

const pairBySlug = new Map<string, PairSlugs>()
for (const pair of EXPLICIT_PAIRS) {
  for (const slug of Object.values(pair)) {
    if (slug) pairBySlug.set(slug, pair)
  }
}

function buildAutoPair(article: Article, siblings: Article[]): PairSlugs | null {
  const myKw = new Set(
    (article.keywords || "")
      .toLowerCase()
      .split(/[\s,]+/)
      .filter((w) => w.length > 2),
  )
  if (myKw.size === 0) return null

  let best: Article | null = null
  let bestScore = 0
  for (const sibling of siblings) {
    if (sibling.lang === article.lang) continue
    const siblingKw = new Set(
      (sibling.keywords || "")
        .toLowerCase()
        .split(/[\s,]+/)
        .filter((w) => w.length > 2),
    )
    let inter = 0
    for (const k of myKw) if (siblingKw.has(k)) inter++
    if (inter > bestScore) {
      bestScore = inter
      best = sibling
    }
  }

  if (!best || bestScore < 4) return null

  const mySlug = slugify(article.title)
  const bestSlug = slugify(best.title)
  return article.lang === "en"
    ? { en: mySlug, fr: bestSlug }
    : { fr: mySlug, en: bestSlug }
}

let autoInitialized = false
function initAutoPairs(): void {
  if (autoInitialized) return
  autoInitialized = true
  const all = getAllArticles()

  const byTranslationKey = new Map<string, PairSlugs>()
  for (const article of all) {
    if (!article.translationKey) continue
    const slug = article.slug || slugify(article.title)
    const existing = byTranslationKey.get(article.translationKey) ?? {}
    if (article.lang === "fr" || article.lang === "en" || article.lang === "de" || article.lang === "nl") {
      existing[article.lang] = slug
    }
    byTranslationKey.set(article.translationKey, existing)
  }
  for (const pair of byTranslationKey.values()) {
    if (!pair.fr && !pair.en && !pair.de && !pair.nl) continue
    for (const slug of Object.values(pair)) {
      if (slug && !pairBySlug.has(slug)) pairBySlug.set(slug, pair)
    }
  }

  for (const article of all) {
    const slug = article.slug || slugify(article.title)
    if (pairBySlug.has(slug)) continue
    const auto = buildAutoPair(article, all)
    if (!auto) continue
    if (!auto.fr || !auto.en) continue
    if (pairBySlug.has(auto.fr) || pairBySlug.has(auto.en)) continue
    pairBySlug.set(auto.fr, auto)
    pairBySlug.set(auto.en, auto)
  }
}

export function getArticlePair(slug: string): PairSlugs | null {
  initAutoPairs()
  const pair = pairBySlug.get(slug)
  if (!pair) return null
  const publishedSlugs = new Set(getAllArticles().map((article) => article.slug))
  const existingPair = Object.fromEntries(
    Object.entries(pair).filter(([language, target]) => {
      if (!target || !publishedSlugs.has(target)) return false
      const article = getAllArticles().find((entry) => entry.slug === target)
      return article?.lang === language
    }),
  ) as PairSlugs
  return Object.keys(existingPair).length ? existingPair : null
}
