const ARTICLE_LINK_REPLACEMENTS: ReadonlyArray<readonly [string, string]> = [
  ["/blog/schema-markup-guide-complet-seo-2026", "/blog/schema-markup-seo-guide-complet-json-ld-2026"],
  ["/blog/core-web-vitals-france-guide-optimisation-2026", "/blog/core-web-vitals-france-guide-doptimisation-2026"],
  ["/blog/referencement-local-france-guide-complet", "/blog/referencement-local-france-guide-complet-hors-paris-2026"],
  ["/blog/cocon-semantique-seo-ia-2026", "/blog/cocon-semantique-seo-ia-plan-2026"],
  ["/blog/google-analytics-4-configuration-e-commerce-guide-pas-a-pas", "/blog/ga4-e-commerce-configuration-complete"],
  ["/blog/guest-posting-france-obtenir-des-backlinks-de-qualite", "/blog/guest-posting-france-obtenir-des-backlinks-de-qualite-en-2026"],
  ["/blog/article-seo-ia-citable-google-2026", "/blog/article-seo-ia-citable-par-google-structure-2026"],
  ["/blog/profound-vs-seo-clarity-quel-outil-pour-automatiser-votre-workflow-seo", "/blog/profound-vs-seo-clarity-outil-automatiser-workflow-seo"],
  ["/blog/seo-et-intelligence-artificielle-guide-2026", "/blog/seo-et-intelligence-artificielle-guide-complet-2026"],
  ["/blog/referencement-gemini-ai-mode-seo-2026", "/blog/referencement-gemini-et-ai-mode-methode-seo-2026"],
  ["/blog/semantic-seo-cover-a-topic-in-depth-to-dominate-google", "/blog/semantic-seo-how-to-build-topical-authority-and-dominate-google"],
  ["/blog/link-building-2025-strategie-complete-pour-obtenir-des-backlinks", "/blog/netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026"],
  ["/blog/link-building-2026-strategie-complete-pour-obtenir-des-backlinks", "/blog/netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026"],
  ["/blog/referencement-naturel-guide-complet-seo-du-debutant-a-lexpert-2026", "/blog/referencement-naturel-guide-complet-2026-seo-debutant-a-expert"],
  ["/blog/how-to-earn-5000-month-with-seo-in-2025-complete-guide", "/blog/how-to-earn-5000month-with-seo-in-2025-complete-guide"],
  ["/blog/how-to-earn-5000-month-with-seo-in-2026-complete-guide", "/blog/how-to-earn-5000month-with-seo-in-2025-complete-guide"],
  ["/blog/seo-on-page-les-10-techniques-indispensables-en-2026", "/blog/seo-on-page-les-10-techniques-indispensables-en-2025"],
]

export function normalizeArticleLinks(body: string): string {
  return ARTICLE_LINK_REPLACEMENTS.reduce(
    (normalized, [from, to]) => normalized.split(`(${from})`).join(`(${to})`),
    body,
  )
}

export const legacyArticleLinks = ARTICLE_LINK_REPLACEMENTS.map(([from]) => from)
