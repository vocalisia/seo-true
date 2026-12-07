/**
 * IndexNow ping for all 42 new URLs (batch3 + batch4 + batch3-EN)
 */
const ALL_SLUGS = [
  // batch3 FR (24)
  "referencement-naturel-guide-complet-2026-seo-debutant-a-expert",
  "google-analytics-4-guide-complet-2026-configuration-rapports-kpis",
  "google-tag-manager-guide-complet-2026-installation-balises-triggers",
  "ia-seo-comment-lintelligence-artificielle-revolutionne-le-referencement-2026",
  "seo-pour-debutants-les-10-premieres-actions-a-faire",
  "referencement-google-gratuit-7-techniques-sans-budget",
  "google-analytics-4-configuration-e-commerce-guide-pas-a-pas",
  "rapports-ga4-8-rapports-essentiels-pour-piloter-votre-seo",
  "google-tag-manager-installer-le-tag-google-analytics-4-tutoriel",
  "balises-gtm-12-tags-essentiels-pour-le-tracking-marketing",
  "chatgpt-et-seo-comment-utiliser-lia-pour-le-referencement",
  "geo-generative-engine-optimization-etre-cite-par-les-ia-en-2026",
  "meta-description-guide-complet-2026-redaction-longueur-exemples",
  "netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026",
  "seo-youtube-guide-complet-pour-referencer-ses-videos-2026",
  "balise-title-guide-complet-seo-2026-redaction-exemples",
  "meta-description-exemples-20-templates-par-secteur",
  "balise-alt-guide-complet-pour-loptimisation-des-images-seo",
  "guest-posting-guide-complet-pour-obtenir-des-backlinks-da40-en-2026",
  "anchor-text-guide-complet-pour-optimiser-vos-ancres-de-liens-2026",
  "titre-de-video-youtube-seo-methode-15-templates-2026",
  "description-youtube-optimisee-guide-seo-complet-2026",
  "balise-h1-guide-complet-seo-2026-redaction-exemples",
  "balises-hn-seo-h1-h2-h3-comment-structurer-ses-titres",
  // batch4 FR (5)
  "referencement-local-guide-complet-seo-local-2026",
  "core-web-vitals-guide-complet-pour-ameliorer-lexperience-utilisateur-2026",
  "donnees-structurees-guide-schema-markup-seo-2026",
  "seo-mobile-guide-complet-mobile-first-indexing-2026",
  "e-e-a-t-google-comment-construire-votre-autorite-seo-en-2026",
  // batch4 EN (5)
  "local-seo-complete-guide-2026-strategy-citations-google-business",
  "core-web-vitals-complete-guide-to-optimizing-user-experience-2026",
  "structured-data-complete-schema-markup-seo-guide-2026",
  "mobile-seo-complete-guide-to-mobile-first-indexing-2026",
  "e-e-a-t-google-how-to-build-your-seo-authority-in-2026",
  // batch3 EN (8)
  "seo-complete-guide-2026-from-beginner-to-expert",
  "google-analytics-4-complete-guide-2026-setup-reports-kpis",
  "google-tag-manager-complete-guide-2026-setup-tags-triggers",
  "ai-seo-2026-how-artificial-intelligence-is-revolutionizing-search",
  "meta-description-complete-guide-2026-writing-length-examples",
  "link-building-strategy-2026-how-to-build-powerful-backlinks",
  "youtube-seo-complete-guide-to-ranking-videos-in-2026",
  "title-tag-complete-seo-guide-2026-writing-examples",
]

const body = JSON.stringify({
  host: "seo-true.com",
  key: "89f9b9d9a0705ed4f1b6fd2ae04d0f1d",
  keyLocation: "https://seo-true.com/89f9b9d9a0705ed4f1b6fd2ae04d0f1d.txt",
  urlList: ALL_SLUGS.map((s) => "https://seo-true.com/blog/" + s),
})

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body,
})

console.log(`IndexNow ${res.status} ${res.statusText} — pinged ${ALL_SLUGS.length} URLs`)
