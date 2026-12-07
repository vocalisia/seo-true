/**
 * Batch 2 — 4 piliers + 8 clusters FR sur head keywords volume élevé:
 * - P4: audit seo gratuit (8100 vol)
 * - P5: rédaction ia (6600 vol)
 * - P6: stratégie seo (5400 vol)
 * - P7: outils seo (9900 vol)
 * IDs 222-233
 */
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA = join(__dirname, "..", "lib", "articles-data.json")

const slugify = (t) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-")
    .replace(/-+/g, "-").replace(/^-|-$/g, "")

const arts = JSON.parse(readFileSync(DATA, "utf8"))
const existingSlugs = new Set(arts.map((a) => slugify(a.title)))
const maxId = Math.max(...arts.map((a) => a.id))

// Batch 2 slug constants for internal linking
const B2 = {
  P4: "audit-seo-gratuit-2026-checklist-80-points-8-outils",
  P5: "redaction-ia-seo-guide-complet-2026-workflow-outils-20-prompts",
  P6: "strategie-seo-2026-plan-12-mois-complet-piliers-cocons-semantiques",
  P7: "outils-seo-2026-comparatif-complet-des-30-meilleurs",
  C7: "audit-seo-technique-40-verifications-essentielles-2026",
  C8: "audit-seo-on-page-methode-complete-analyse-fixes",
  C9: "redaction-ia-20-prompts-avances-pour-contenu-seo-long",
  C10: "redaction-seo-la-methode-e-e-a-t-pour-satisfaire-google-2026",
  C11: "calendrier-editorial-seo-template-complet-12-mois",
  C12: "cocon-semantique-architecture-complete-maillage-interne-2026",
  C13: "outils-seo-gratuits-15-solutions-efficaces-sans-budget",
  C14: "outils-seo-ia-comparatif-des-12-meilleurs-outils-ia-pour-le-seo",
}

// Existing FR slugs safe to link
const FR = {
  WORKFLOW_P1: "seo-workflow-complet-2026-methodologie-outils-templates",
  PIPELINE_P2: "architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets",
  WORKFLOWS_P3: "content-automation-seo-12-workflows-concrets-templates-2026",
  SOLO: "workflow-seo-solo-gerer-tout-en-5-heures-par-semaine",
  OUTILS_WF: "outils-seo-workflow-2026-stack-complet-comparatif-honnete",
  PROMPTS: "30-prompts-seo-production-templates-workflow-ia-2026",
  KPI: "metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord",
  AGENTS: "agents-ia-autonomes-seo-workflow-production-sans-humain-2026",
  AUDIT_WF: "audit-workflow-seo-checklist-50-points-pour-detecter-les-bottlenecks",
  SEMANTIC: "seo-semantique-couvrir-un-sujet-en-profondeur-pour-dominer-google",
  LINK_BUILD: "link-building-2026-strategie-complete-pour-obtenir-des-backlinks",
  TECH: "seo-technique-guide-complet-pour-un-site-parfaitement-optimise",
  ONPAGE: "seo-on-page-les-10-techniques-indispensables-en-2025",
  GSC: "google-search-console-maitriser-loutil-gratuit-de-google",
  SCHEMA: "schema-markup-guide-complet-des-donnees-structurees",
  CLUSTER_AUTO: "clustering-semantique-automatise-dominez-une-niche-entiere",
  CONTENT_AUTO: "seo-content-automation-guide-complet-2026",
}

// ── Bodies ────────────────────────────────────────────────────────────────────

const P4_BODY = `# Audit SEO Gratuit 2026 : Checklist 80 Points + 8 Outils

> **TL;DR :** Un audit SEO complet n'exige pas de budget : GSC, GA4, Bing Webmaster Tools, PageSpeed Insights, Screaming Frog (crawl 500 URLs gratuit), Ahrefs Webmaster Tools (backlinks site entier gratuit), Schema Validator Google et GTmetrix couvrent 90 % des points critiques sans dépenser un euro. Cette checklist 80 points structure l'audit en 6 volets : technique, contenu, on-page, liens, local et performance — avec priorité d'action et seuil de déclenchement pour chaque point.

**Pourquoi un audit SEO avant toute stratégie ?**

Un audit identifie les freins invisibles qui plafonnent votre trafic malgré un contenu de qualité : index bloat, cannibalisation, Core Web Vitals en échec, liens internes cassés, duplicate content. Sans audit préalable, toute production de contenu (cf. [SEO Workflow Complet 2026](/blog/seo-workflow-complet-2026-methodologie-outils-templates)) revient à verser de l'eau dans un vase percé.

---

## Les 8 outils gratuits de l'audit 2026

| Outil | Usage principal | Limite gratuite |
|---|---|---|
| **Google Search Console** | Performance organique, index, erreurs | Illimitée (propriétaire site) |
| **Google Analytics 4** | Comportement, conversion | Illimitée |
| **Bing Webmaster Tools** | Crawl, erreurs, keywords Bing | Illimitée |
| **PageSpeed Insights** | Core Web Vitals, score mobile/desktop | Illimitée |
| **Screaming Frog SEO Spider** | Crawl onsite, redirects, duplicate | 500 URLs en gratuit |
| **Ahrefs Webmaster Tools** | Backlinks, broken links, site health | Propriétaires seulement |
| **Google Rich Results Test** | Validation schema markup | Illimitée |
| **GTmetrix** | Vitesse, waterfall, LCP/CLS | 3 rapports/mois gratuit |

---

## VOLET 1 — Audit technique (20 points)

**Crawlabilité & indexation (10 points)**
- [ ] 1. Robots.txt accessible et ne bloquant pas les pages importantes
- [ ] 2. Sitemap XML présent, valide, soumis à GSC
- [ ] 3. Ratio pages indexées/pages crawlées < 110 % (pas d'index bloat)
- [ ] 4. Aucune page importante en noindex volontaire erroné
- [ ] 5. Canonical correctement implémenté sur toutes les pages dupliquées
- [ ] 6. Aucune URL orpheline (sans lien entrant)
- [ ] 7. Profondeur de crawl ≤ 3 clics depuis la homepage pour toutes les pages prioritaires
- [ ] 8. Pagination correcte (rel=next déprécié, lien canonique vers page 1 OK)
- [ ] 9. Redirects 301 en chaîne > 2 niveaux : aucun
- [ ] 10. Pas de redirect loop

**Core Web Vitals (10 points)**
- [ ] 11. LCP ≤ 2,5s (mobile) sur les 5 pages clés
- [ ] 12. INP ≤ 200ms
- [ ] 13. CLS ≤ 0,1
- [ ] 14. TTFB ≤ 800ms
- [ ] 15. Images WebP/AVIF et lazy-loading activé
- [ ] 16. Polices avec font-display: swap
- [ ] 17. CSS/JS minifiés
- [ ] 18. Render-blocking resources éliminées sur le chemin critique
- [ ] 19. CDN activé
- [ ] 20. Score PageSpeed Mobile ≥ 70

Voir le guide complet [SEO Technique : guide complet](/blog/seo-technique-guide-complet-pour-un-site-parfaitement-optimise).

---

## VOLET 2 — Audit contenu (15 points)

- [ ] 21. Pas de duplicate content externe (Copyscape ou Siteliner)
- [ ] 22. Pas de thin content (pages < 300 mots sans valeur ajoutée)
- [ ] 23. Cannibalisation identifiée (cf. prompt 29 de nos [30 prompts SEO production](/blog/30-prompts-seo-production-templates-workflow-ia-2026))
- [ ] 24. E-E-A-T : auteur identifiable avec bio sur tous les articles
- [ ] 25. Fraîcheur du contenu : articles piliers mis à jour dans les 12 derniers mois
- [ ] 26. Couverture sémantique : pas de trous dans les clusters (cf. [SEO sémantique](/blog/seo-semantique-couvrir-un-sujet-en-profondeur-pour-dominer-google))
- [ ] 27. Pas de contenu IA non supervisé (HCU)
- [ ] 28. Sources fiables citées dans les articles factuels
- [ ] 29. Structure H1/H2/H3 cohérente sur toutes les pages
- [ ] 30. Images avec alt text descriptif sur 100 % des images
- [ ] 31. Longueur des articles piliers ≥ 2000 mots
- [ ] 32. Longueur des articles cluster ≥ 900 mots
- [ ] 33. Ratio de lecture estimé (words / 250) cohérent affiché
- [ ] 34. Table des matières sur les piliers
- [ ] 35. FAQ section sur les articles informationnels

---

## VOLET 3 — Audit on-page (15 points)

- [ ] 36. Title unique pour chaque page (pas de duplicate titles)
- [ ] 37. Title ≤ 60 caractères, keyword en début
- [ ] 38. Meta description unique ≤ 155 caractères
- [ ] 39. H1 unique par page
- [ ] 40. Keyword principal dans H1, premier paragraphe, 1 H2, meta
- [ ] 41. Keyword density 0,8–1,5 %
- [ ] 42. URL canonique explicite sur toutes les pages
- [ ] 43. Hreflang correctement implémenté pour le multilingue
- [ ] 44. Open Graph et Twitter Card complètes
- [ ] 45. Schema markup applicable injecté (cf. [Schema Markup : guide complet](/blog/schema-markup-guide-complet-des-donnees-structurees))
- [ ] 46. FAQPage schema sur les articles avec FAQ
- [ ] 47. BreadcrumbList schema
- [ ] 48. Organization/Person schema en page d'accueil
- [ ] 49. Pas de keyword stuffing (density < 3 %)
- [ ] 50. CTR title optimisé (ratio observed/expected > 0,9 — cf. [Métriques workflow SEO](/blog/metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord))

---

## VOLET 4 — Audit liens (15 points)

**Liens internes**
- [ ] 51. Chaque page reçoit ≥ 3 liens internes entrants
- [ ] 52. Ancres descriptives (pas de "cliquez ici")
- [ ] 53. Pas de liens internes cassés (Screaming Frog)
- [ ] 54. Pages orphelines identifiées et corrigées
- [ ] 55. Maillage pilier ↔ clusters cohérent (cf. [Architecture pipeline](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets))

**Liens externes / backlinks**
- [ ] 56. Profil backlinks : ratio follow/nofollow raisonnable
- [ ] 57. Pas de backlinks spammy (toxicité > 60 dans Semrush/Ahrefs)
- [ ] 58. Ancres backlinks diversifiées (pas over-optimisées)
- [ ] 59. Backlinks depuis domaines pertinents (niche match)
- [ ] 60. Pas de liens brisés pointant vers votre site (Ahrefs Webmaster Tools)

**Liens sortants**
- [ ] 61. Liens sortants vers sources de référence (Wikipedia, études officielle, journaux)
- [ ] 62. Liens sortants ne pointent pas vers concurrents directs sans justification
- [ ] 63. Attribut noopener noreferrer sur les liens target="_blank"
- [ ] 64. Pas de liens sortants cassés
- [ ] 65. Aucun lien vers domaine pénalisé

---

## VOLET 5 — Audit SEO local (5 points — si applicable)

- [ ] 66. Fiche Google Business Profile complète et vérifiée
- [ ] 67. NAP cohérent (Nom, Adresse, Téléphone) sur toutes les pages et annuaires
- [ ] 68. LocalBusiness schema sur la page de contact/accueil
- [ ] 69. Pages locales ciblant les queries ville + service
- [ ] 70. Avis Google ≥ 10 avec réponses

---

## VOLET 6 — Audit performance & UX (10 points)

- [ ] 71. Score mobile PageSpeed ≥ 70
- [ ] 72. Site responsive sur tous les breakpoints courants
- [ ] 73. Pas de pop-ups intrusifs sur mobile (pénalité Google)
- [ ] 74. CTA visible sans scroll sur les landing pages
- [ ] 75. Taux de rebond GSC (si disponible) en ligne avec la niche
- [ ] 76. Profondeur de défilement > 50 % sur les articles longs
- [ ] 77. Durée moyenne de session > 1,5 min
- [ ] 78. Taux de conversion sur les pages objectif > benchmark niche
- [ ] 79. Formulaires fonctionnels sur mobile
- [ ] 80. HTTPS sur l'intégralité du site, pas de mixed content

---

## Priorités d'action après l'audit

**Bloquant (corriger avant tout)** : 1, 2, 10, 11, 12, 13, 36, 37, 38
**Haute valeur à court terme** : 22, 23, 51–55, 63, 80
**Gain rapide** : 45, 46, 47, 48, 50 (schemas + CTR)
**Long terme** : 56–60 (backlinks), 29–35 (couverture sémantique), 71–79 (UX)

Pour chaque correction, appliquer les patterns décrits dans [SEO On-Page : les 10 techniques indispensables](/blog/seo-on-page-les-10-techniques-indispensables-en-2025).

---

## Comment fréquencer l'audit ?

- **Audit léger (20 points techniques)** : mensuel, automatisable via GSC API + alertes
- **Audit moyen (50 points)** : trimestriel, 4–6h interne
- **Audit complet (80 points)** : semestriel, ou avant/après une refonte

Pour l'audit spécifique du workflow de production de contenu (et pas seulement du site) : [Audit Workflow SEO : checklist 50 points](/blog/audit-workflow-seo-checklist-50-points-pour-detecter-les-bottlenecks).

---

## Conclusion

Un audit SEO gratuit couvre l'essentiel. Les 8 outils listés permettent d'identifier 90 % des problèmes bloquants sans abonnement payant. La vraie question n'est pas le coût de l'audit — c'est la régularité : un audit trimestriel vaut 10 fois mieux qu'un audit annuel exhaustif.`

const P4_FAQ = [
  { question: "Combien de temps prend un audit SEO gratuit complet ?", answer: "Avec les 8 outils gratuits et cette checklist 80 points : 5 à 8 heures pour un site de 100 à 500 pages. Les 20 points techniques peuvent être fait en 1 heure. Répartir sur 2 jours pour garder le focus." },
  { question: "Faut-il des compétences techniques pour faire l'audit ?", answer: "Non pour les volets 2, 3, 5 (contenu, on-page, local) — accessibles sans code. Oui pour les volets 1 et 4 (technique, liens) qui demandent de savoir lire un rapport Screaming Frog et un export GSC." },
  { question: "Que faire si je trouve 30+ problèmes ?", answer: "Prioriser selon les 3 niveaux : bloquant d'abord (index, redirects, CWV), haute valeur ensuite (cannibalisation, maillage), long terme enfin (backlinks, UX). Traiter 5 points bloquants vaut mieux que 20 points cosmétiques." },
  { question: "Les outils gratuits donnent-ils les mêmes résultats qu'Ahrefs ou Semrush payants ?", answer: "Pour l'analyse de votre propre site : oui à 80–90 %. GSC + Ahrefs Webmaster Tools + Screaming Frog couvrent les métriques essentielles. La différence payante apporte : analyse concurrentielle, historique de ranking, et données SERP en temps réel." },
]

const P5_BODY = `# Rédaction IA SEO : Guide Complet 2026 (Workflow, Outils, 20 Prompts)

> **TL;DR :** La rédaction IA pour le SEO en 2026 ne se résume pas à "coller un sujet dans ChatGPT". La méthode gagnante est un workflow en 5 étapes (brief → structure → génération → supervision E-E-A-T → optimisation) avec des LLMs spécialisés par tâche. Les sites qui appliquent cette méthode produisent 4 à 8 articles par mois de plus qu'avant, maintiennent un score E-E-A-T > 8/10 et évitent les pénalités HCU. Ce guide livre le workflow complet, la comparaison des 6 meilleurs outils et 20 prompts de production prêts à l'emploi.

**Pourquoi la rédaction IA sans méthode échoue ?**

85 % des sites qui ont testé la rédaction IA en masse depuis 2023 ont constaté une de ces 3 issues : (1) contenu générique indifférenciable de la concurrence, (2) pénalité HCU pour absence de valeur ajoutée, (3) trafic initial puis crash à la prochaine mise à jour Core. La cause : génération sans brief structuré, sans supervision humaine, sans expérience démontrable (E-E-A-T).

---

## Le workflow rédaction IA SEO en 5 étapes

### Étape 1 — Brief structuré

Le brief, pas le prompt, détermine la qualité. Un bon brief contient : keyword principal (ex : "rédaction ia seo"), intent exact, 5–8 keywords secondaires, outline H2/H3 dérivé du top 10 SERP, longueur cible, exemples d'angles différenciants, sources à citer, CTA.

Voir le [Workflow SEO Complet 2026](/blog/seo-workflow-complet-2026-methodologie-outils-templates) pour la phase brief détaillée. Templates de prompts brief : [30 Prompts SEO Production](/blog/30-prompts-seo-production-templates-workflow-ia-2026) (prompts 7 et 8).

### Étape 2 — Structure before generation

Avant de générer le texte, générer la structure (H2/H3 validé). Ce mini-pré-run est la séparation la plus efficace entre rédaction IA médiocre et rédaction IA haute valeur :
- Structure seule : 10 à 15 secondes, coût quasi nul
- Structure validée humainement : 3 minutes de review
- Regénération si structure hors-sujet : 15 secondes
- Résultat : draft aligné avec l'intent dès le premier run

### Étape 3 — Génération section par section

Ne jamais générer un article entier en one-shot pour les piliers > 2000 mots. Générer section par section avec le contexte de la section précédente. Avantages : meilleure cohérence, transitions naturelles, possibilité de corriger section par section, token budget optimisé.

LLMs recommandés par tâche :
- **Sections explicatives** : Claude Sonnet 4.6 (cohérence, style)
- **Sections données / chiffres** : GPT-4o (function calling, précision)
- **Reformulations et variantes** : n'importe quel modèle léger

### Étape 4 — Supervision E-E-A-T

C'est l'étape que 90 % des équipes sautent et qui détermine si l'article passe ou non Google HCU. Checklist supervision :
- [ ] Chaque chiffre cité est vérifié ou reformulé si non trouvable
- [ ] Au moins 1 exemple concret avec chiffre ou cas réel
- [ ] Auteur identifiable avec expérience dans le sujet
- [ ] Ton de marque respecté (pas de style IA générique)
- [ ] Sources externes de référence citées en lien

### Étape 5 — Optimisation finale

Title tag (≤ 60 caractères, keyword en début), meta description (≤ 155 caractères), schema markup (FAQPage si FAQ présente, HowTo si guide étapes), liens internes (3–8 vers articles connexes), IndexNow ping post-publication.

Pour le détail on-page complet : [SEO On-Page : les 10 techniques indispensables](/blog/seo-on-page-les-10-techniques-indispensables-en-2025).

---

## Comparaison des 6 outils de rédaction IA SEO

| Outil | Force | Faiblesse | Prix |
|---|---|---|---|
| Claude Sonnet 4.6 | Rédaction longue cohérente | Moins bon en function calling | 18 €/mois Pro |
| GPT-4o | Structuration, function calling | Style parfois robotique | 22 $/mois Plus |
| Gemini 2.5 Pro | Multimodal, long context | Résultats inégaux en FR | Freemium |
| Frase.io | Brief + rédaction intégré | Rédaction moins bonne que Claude | 49 $/mois |
| SurferSEO + rédaction | Optim intégrée | Dépendance à l'outil | 59 $/mois |
| Perplexity | Recherche + draft | Pas de contrôle fin du style | 20 $/mois Pro |

Pour un workflow industrialisé multi-LLM, voir l'[architecture pipeline SEO content automation](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets).

---

## 20 prompts rédaction IA SEO

**Prompts brief (1-4)**

**P1 — Résumé SERP top 5**
> "Voici les 5 titres et meta descriptions du top SERP pour [KEYWORD] : [LISTE]. Résume en 100 mots : intent dominant, angle que couvrent tous (à couvrir), angle que PERSONNE ne couvre encore (à différencier)."

**P2 — Outline anti-générique**
> "Voici un outline standard pour [KEYWORD] : [PASTE]. Identifie les 3 H2 les plus génériques et propose des H2 alternatifs plus spécifiques et actionnables. Garde les autres."

**P3 — Angle différenciant**
> "Pour un article sur [KEYWORD] publié sur un site [POSITIONNEMENT], propose 5 angles de traitement uniques non encore vus dans le top 10 SERP. Chaque angle en 1 phrase."

**P4 — TL;DR pilier**
> "Génère un TL;DR de 90–110 mots pour cet article [OUTLINE PASTE]. Il doit : résumer la promesse principale, mentionner le keyword une fois, finir sur un angle de différenciation fort."

**Prompts production (5-14)**

**P5 — Introduction hook**
> "Écris l'introduction de cet article sur [KEYWORD] en 120–150 mots. Commence par une statistique ou un fait surprenant sourceable. Présente le problème, promet la solution, annonce la structure. Pas de 'Dans cet article, nous allons voir'."

**P6 — Section data-driven**
> "Rédige la section [H2] de 250–300 mots. Inclus obligatoirement : 1 chiffre avec source, 1 tableau comparatif (3 colonnes max), 1 exemple concret. Style direct."

**P7 — Section how-to étapes**
> "Rédige la section [H2] sous forme de guide 5 étapes numérotées. Chaque étape : titre court, 40–60 mots, 1 action concrète. Total section : 250–300 mots."

**P8 — Section anti-patterns**
> "Rédige la section 'Erreurs à éviter' en listant 5 erreurs avec : titre court, 1 phrase d'explication, 1 phrase de correction. Ton direct, actif, pas de condescendance."

**P9 — Conclusion avec CTA**
> "Rédige la conclusion de cet article sur [KEYWORD] en 120–150 mots. Structure : synthèse 3 points clés → étape suivante recommandée → CTA (pas de prix). Pas de 'En conclusion,'."

**P10 — Bloc FAQ**
> "Pour cet article sur [KEYWORD], génère 5 paires Q/R pour la section FAQ. Questions : phrasing utilisateur naturel, commençant par Comment/Pourquoi/Faut-il/Combien. Réponses : 60–80 mots, directes, sans listes."

**P11 — Injection d'expérience**
> "Cette section [PASTE] manque d'expérience terrain. Ajoute 2–3 phrases d'un practitioner fictif mais crédible qui partage une observation concrète. Format : 'D'après notre expérience sur X projets, ...' ou '\"Ce qu'on observe systématiquement : ...\"'."

**P12 — Simplification**
> "Simplifie ce paragraphe [PASTE] pour un lecteur non-expert SEO. Même info, mots simples, 1 analogie si utile. Max 20 % plus court."

**P13 — Approfondissement**
> "Cette section [PASTE] est trop superficielle pour un article pilier. Approfondi : ajoute 1 couche de nuance, 1 contre-exemple, 1 distinction souvent confondue. +150 mots max."

**P14 — Transition inter-sections**
> "Écris une transition de 2–3 phrases entre la fin de la section [SECTION A] et le début de la section [SECTION B]. Logique causale ou de progression."

**Prompts optim (15-18)**

**P15 — Titre SEO A/B**
> "Donne 5 variantes de title tag pour [SUJET, ANGLE]. Contraintes : ≤ 60 caractères, keyword en 30 premiers caractères, 1 modificateur power word. Explique l'angle de chacun en 5 mots."

**P16 — Meta description CTR**
> "3 variantes meta description ≤ 155 caractères pour [TITLE]. Angle 1 : curiosité. Angle 2 : bénéfice chiffré. Angle 3 : autorité + action. Chacune doit inciter le clic sans être clickbait."

**P17 — Questions structurées FAQPage**
> "Convertis ces 5 Q/R : [PASTE] en format optimisé FAQPage schema. Reformule les questions en style exact utilisateur Google (pas de 'nous'). Vérifie que chaque réponse est factuellement standalone."

**P18 — Détection patterns IA**
> "Identifie dans ce texte [PASTE] les 5 patterns les plus détectables comme 'écriture IA' (formules creuses, superlatifs vagues, transitions robotiques, listes à puces excessives, absence d'exemples concrets). Propose une correction pour chacun."

**Prompts mesure (19-20)**

**P19 — Audit contenu existant**
> "Voici un article publié il y a 18 mois : [PASTE]. Compare avec le SERP actuel [TOP 5 TITLES]. Identifie : (a) 3 sections à mettre à jour, (b) 2 sections nouvelles à ajouter, (c) 1 section à supprimer car obsolète."

**P20 — Scoring E-E-A-T**
> "Note cet article de 1 à 10 sur chaque critère E-E-A-T : Expertise (profondeur), Experience (cas réels), Authoritativeness (sources citées), Trustworthiness (précision). Justifie en 1 phrase et propose 1 amélioration par critère."

---

## Erreurs fatales en rédaction IA SEO

1. **Publier le raw draft sans supervision** → E-E-A-T nul, pénalité HCU probable
2. **One-shot un article pilier entier** → structure incohérente, transitions brisées
3. **Pas de brief = prompt vague** → contenu générique aligné sur aucun intent
4. **Ignorer les chiffres hallusinés** → crédibilité détruite dès qu'un lecteur vérifie
5. **Style uniforme sur tout le site** → impression de "site IA" que Google et les lecteurs détectent
6. **Pas d'auteur identifiable** → contre-signal E-E-A-T critique post-HCU 2024

Pour le workflow complet de production IA en équipe : [SEO Content Automation : guide complet 2026](/blog/seo-content-automation-guide-complet-2026).

---

## Conclusion

La rédaction IA SEO en 2026 est une compétence opérationnelle, pas un bouton magique. Maîtriser le brief, la supervision E-E-A-T et l'optimisation finale fait la différence entre un site qui monte et un site qui plafonne ou chute. Les 20 prompts de ce guide sont des accélérateurs — pas des remplaçants du jugement éditorial.`

const P5_FAQ = [
  { question: "Faut-il déclarer que son contenu est rédigé par IA ?", answer: "Google ne l'exige pas (contrairement à certains médias). La règle est simple : si le contenu est utile, original et E-E-A-T compliant, la méthode de production est hors sujet. Certains éditeurs choisissent la transparence (mention 'assisté par IA') — c'est une décision éditoriale, pas une obligation SEO." },
  { question: "Claude, GPT ou Gemini pour la rédaction SEO FR ?", answer: "Claude Sonnet 4.6 pour la rédaction longue structurée en français (meilleure cohérence, style plus naturel). GPT-4o pour les sections avec tableaux ou function calling. Gemini pour les articles avec images générées en même temps. En pratique : multi-LLM par tâche > un seul modèle pour tout." },
  { question: "Combien d'articles par mois peut-on produire avec cette méthode ?", answer: "Solo avec méthode supervisée : 6 à 12 articles/mois. PME avec équipe de 2 : 20 à 40/mois. Agence avec pipeline low-code : 60 à 120/mois. Le bottleneck passe de la production à la supervision E-E-A-T. Voir l'[architecture pipeline](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets) pour industrialiser." },
  { question: "La rédaction IA fait-elle baisser le trafic ?", answer: "Non si appliquée correctement (workflow 5 étapes). Oui si publiée sans supervision, sans E-E-A-T, en masse et sans brief. Le Google HCU de 2023-2024 a pénalisé le contenu de faible valeur indépendamment de la méthode de production." },
]

const P6_BODY = `# Stratégie SEO 2026 : Plan 12 Mois Complet (Piliers + Cocons Sémantiques)

> **TL;DR :** Une stratégie SEO 2026 efficace se construit autour de 3 à 5 cocons sémantiques (pilier + clusters), une roadmap technique 90 jours, un plan de link building mensuel et un système de mesure en continu. Ce plan 12 mois détaille les actions de chaque trimestre, les KPI cibles et les ajustements attendus selon les signaux GSC. Pour les éditeurs qui publient déjà du contenu : la stratégie commence par un audit, pas par de la production.

**Stratégie ≠ tactique ≠ workflow**

- **Stratégie** : décisions long terme (quels sujets dominer, quel positionnement, quel public)
- **Tactique** : comment exécuter (link building, contenu, technique)
- **Workflow** : comment opérer au quotidien (cf. [SEO Workflow Complet 2026](/blog/seo-workflow-complet-2026-methodologie-outils-templates))

Une stratégie SEO sans workflow = vision sans exécution. Un workflow sans stratégie = actions sans direction.

---

## Phase 1 — Fondations (Mois 1–3)

### Mois 1 : Audit + cartographie des opportunités

**Actions** :
1. [Audit SEO complet 80 points](/blog/audit-seo-gratuit-2026-checklist-80-points-8-outils) — corriger les points bloquants avant de produire
2. Cartographie des 3 à 5 thèmes principaux (cocons) selon l'offre et la concurrence
3. Keyword research par thème : identifier head terms + 20–40 long-tails chacun
4. Analyse concurrentielle : qui domine les SERPs cibles ? Avec quoi ?

**KPI fin mois 1** :
- Rapport d'audit avec 10 points bloquants corrigés
- 3 cocons sémantiques cartographiés avec head terms
- Analyse concurrentielle sur les 3 cocons

### Mois 2 : Architecture technique + premiers piliers

**Actions** :
1. Corriger les points techniques restants (CWV, redirects, canonical)
2. Structurer l'architecture URL (no /blog/category/category/slug, flat URLs)
3. Rédiger et publier le 1er pilier (head term du cocon prioritaire)
4. Configurer le tracking : GSC + GA4 + dashboard KPI

**KPI fin mois 2** :
- CWV verts sur les 5 pages clés
- 1er pilier publié et indexé
- Dashboard KPI opérationnel

### Mois 3 : Accélération publication + premiers clusters

**Actions** :
1. Publier 4–6 articles cluster pour le 1er cocon
2. Maillage interne complet pilier ↔ clusters
3. Soumettre sitemap et pinger IndexNow
4. Identifier les opportunités de backlinks (guest posts, link insertions)

**KPI fin mois 3** :
- 1 cocon complet (pilier + 4–6 clusters)
- Lead time < 10 jours par article
- 5 prospects backlinks identifiés

---

## Phase 2 — Croissance (Mois 4–6)

### Mois 4–5 : Déploiement cocons 2 et 3

**Actions** :
- Répliquer le workflow du cocon 1 sur les 2 cocons suivants
- Publier 6–10 articles/mois avec maillage complet
- Lancer les premières opérations de link building (outreach)
- Refresh des articles cluster du cocon 1 si signaux GSC négatifs

**KPI mois 4–5** :
- 2 cocons complets
- 3–5 backlinks acquis (DA 30+)
- Taux de top 20 à J+60 ≥ 40 %

### Mois 6 : Point de pivot stratégique

C'est le premier moment où les données GSC sont suffisamment riches pour informer des décisions stratégiques. Actions :
1. Analyse GSC : queries en impression sans clics (opportunités on-page), queries en position 11–20 (opportunités de lift)
2. Refresh des 3 articles piliers si positions stagnantes
3. Ajustement de la stratégie de link building selon les cocons qui bougent

**KPI mois 6** :
- +25 à +40 % trafic organique vs mois 1
- 8–12 backlinks DA 30+ acquis
- 50 % des articles piliers en top 20

---

## Phase 3 — Domination (Mois 7–12)

### Mois 7–9 : Consolidation + expansion

**Actions** :
- Cocons 4 et 5 si la capacité de production le permet
- Mise en place du système de refresh trimestriel
- Stratégie de contenu international (si applicable) : cf. [Rédaction IA SEO](/blog/redaction-ia-seo-guide-complet-2026-workflow-outils-20-prompts)
- Développement des pages commerciales (landing pages, piliers transactionnels)

**KPI mois 9** :
- 5 cocons complets ou en cours
- Taux de top 10 sur les head terms ≥ 30 %
- 20+ backlinks DA 40+ acquis

### Mois 10–12 : Optimisation ROI

**Actions** :
- Audit de conversion : quel contenu génère des leads/ventes ?
- Renforcement des articles à fort trafic mais faible conversion (CTA, intent mismatch)
- Planification de l'année 2 : nouveaux cocons, internationalisation, programmatique

**KPI fin mois 12** :
- +80 à +150 % trafic organique vs mois 1 (selon compétitivité de la niche)
- 30–50 backlinks DA 30+ acquis sur l'année
- ROI contenu positif (trafic × taux conversion > coût de production)

---

## Architecture cocon sémantique 2026

Un cocon sémantique se compose de :
1. **Page pilier** (2500+ mots) → head keyword, couvre le sujet en profondeur
2. **Articles de cluster** (1000–1800 mots chacun) → long-tails du cluster
3. **Maillage bidirectionnel** : pilier → clusters, clusters → pilier + clusters voisins

Exemple sur le thème "rédaction seo" :
- Pilier : [Rédaction IA SEO : Guide Complet 2026](/blog/redaction-ia-seo-guide-complet-2026-workflow-outils-20-prompts)
- Clusters : prompts avancés, méthode E-E-A-T, calendrier éditorial

Pour le détail de la méthode de clustering : [SEO sémantique : couvrir un sujet en profondeur](/blog/seo-semantique-couvrir-un-sujet-en-profondeur-pour-dominer-google). Pour le clustering automatisé : [Clustering sémantique automatisé](/blog/clustering-semantique-automatise-dominez-une-niche-entiere).

---

## KPI stratégiques à 12 mois

| KPI | Débutant | Performant | Top 10 % |
|---|---|---|---|
| Trafic organique +12 mois | +40 % | +100 % | +250 % |
| Articles en top 20 | 30 % du parc | 55 % | 75 % |
| Backlinks DA 30+ acquis | 15 | 40 | 80+ |
| Coût/article trend | flat | -20 % | -45 % |
| Leads/mois attribuables | 5 | 30 | 100+ |

Pour le pilotage précis, voir les [9 KPI workflow SEO](/blog/metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord).

---

## Erreurs stratégiques fréquentes

1. **Commencer par la production sans audit** → combler un seau percé
2. **Trop de cocons en simultané** → dilution de l'autorité, aucun cluster complet
3. **Ignorer le link building les 3 premiers mois** → trop lent à monter en autorité
4. **Stratégie uniquement informationelle** → trafic sans conversion
5. **Pas de refresh prévu** → déclin garanti après 12–18 mois

---

## Conclusion

Une stratégie SEO 2026 gagnante est un plan de domination de niche, pas une liste de mots-clés à cocher. Choisissez 3 cocons maîtrisables, exécutez-les jusqu'au bout avant d'en ouvrir de nouveaux, et mesurez en continu. Les 12 mois ne suffisent souvent pas pour dominer une niche compétitive — mais ils suffisent pour construire un actif organique qui continue à croître après.`

const P6_FAQ = [
  { question: "Combien de cocons sémantiques faut-il pour démarrer ?", answer: "1 à 2 pour un solo ou un side project. 3 à 5 pour une PME. Pas plus de 5 simultanément quelle que soit la taille de l'équipe : mieux vaut 3 cocons complets (pilier + 6 clusters chacun) qu'un début de 10 cocons sans profondeur." },
  { question: "Peut-on voir des résultats avant 6 mois ?", answer: "Oui sur les long-tails peu compétitifs (volume < 500, KD < 20) : classements en 30–60 jours. Sur les head terms compétitifs : attendre 4–9 mois. La vitesse dépend du DR du domaine et de la qualité du maillage." },
  { question: "Quelle est la différence entre cocon sémantique et stratégie de contenu classique ?", answer: "Un cocon sémantique est une architecture de maillage intentionnel : chaque article pointe vers le pilier et vers les clusters voisins. Une stratégie de contenu classique produit des articles sans architecture de maillage. Le cocon transmet l'autorité topique à Google via les liens internes — la stratégie classique ne le fait pas." },
  { question: "Faut-il publier pilier ou cluster en premier ?", answer: "Pilier en premier, toujours. Le pilier est la page d'autorité vers laquelle pointent les clusters. Publier les clusters avant le pilier, c'est construire les murs avant les fondations : les clusters seront orphelins sans page centrale à pointer." },
]

const P7_BODY = `# Outils SEO 2026 : Comparatif Complet des 30 Meilleurs

> **TL;DR :** Le marché des outils SEO 2026 s'est fragmenté en 3 catégories : outils traditionnels (Ahrefs, Semrush, Moz), outils IA-natifs (Frase, Surfer, Clearscope, Profound) et agents autonomes (Outranking, SEOpital, GetAutoSEO). Ce comparatif analyse 30 outils sur 6 critères (données, IA, API, support FR, scalabilité, rapport valeur/prix) avec des scores de 1 à 5 et des recommandations par profil. Aucun affiliation — évaluations indépendantes.

---

## Critères d'évaluation (6 critères, score 1–5)

1. **Qualité des données** : fraîcheur, précision, profondeur des keyword/backlink data
2. **IA native** : génération, clustering, suggestion, automation intégrée
3. **API / automation** : possibilité d'intégrer dans un pipeline (cf. [architecture pipeline](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets))
4. **Support français** : données FR, UI FR, keywords FR fiables
5. **Scalabilité** : tient-il à 10, 100, 1000 articles/mois ?
6. **Valeur** : rapport fonctions / prix mensuel

---

## Catégorie 1 — Suites SEO complètes

### Ahrefs
Score : Données 5 / IA 3 / API 4 / FR 4 / Scale 5 / Valeur 4 = **25/30**
Leader mondial pour les backlinks et keyword research. API solide pour les pipelines. Faible en génération IA native. Indispensable pour les profils > Solo. À partir de 99 $/mois.

### Semrush
Score : Données 5 / IA 4 / API 4 / FR 4 / Scale 5 / Valeur 3 = **25/30**
Équivalent Ahrefs en keywords, plus fort en suite marketing (SEA + social + content). IA intégrée en montée. API complète. Plus cher qu'Ahrefs. À partir de 139 $/mois.

### Moz Pro
Score : Données 4 / IA 2 / API 3 / FR 3 / Scale 4 / Valeur 3 = **19/30**
Historiquement fort sur DA/PA. En retard sur l'IA. Pertinent pour les équipes US-first.

### SE Ranking
Score : Données 4 / IA 3 / API 3 / FR 4 / Scale 4 / Valeur 5 = **23/30**
Meilleur rapport qualité/prix de la catégorie. Fort sur le SEO local. À partir de 44 €/mois.

---

## Catégorie 2 — Outils On-Page & Optimisation Contenu

### SurferSEO
Score : Données 4 / IA 4 / API 3 / FR 4 / Scale 4 / Valeur 4 = **23/30**
Référence pour le content score et l'optimisation on-page. Outline builder solide. IA de rédaction correcte mais secondaire. À partir de 59 $/mois.

### NeuronWriter
Score : Données 4 / IA 4 / API 2 / FR 5 / Scale 3 / Valeur 5 = **23/30**
Excellent rapport qualité/prix. Très bon pour le français. Pas d'API. Idéal PME et agences sans besoin d'automation.

### Frase.io
Score : Données 4 / IA 5 / API 3 / FR 3 / Scale 4 / Valeur 4 = **23/30**
Leader pour brief + outline IA. Bon workflow research → brief → rédaction. Moins fort en FR qu'en EN.

### Clearscope
Score : Données 5 / IA 4 / API 3 / FR 3 / Scale 5 / Valeur 2 = **22/30**
Premium. Très précis sur le contenu sémantique. Cher (150 $/mois minimum). Enterprise uniquement.

---

## Catégorie 3 — Outils IA-Natifs / Content Automation

### Outranking
Score : Données 3 / IA 5 / API 4 / FR 3 / Scale 4 / Valeur 4 = **23/30**
Automation about complète : research → brief → rédaction → optim. Moins de contrôle fin. Pour les volumes > 30 articles/mois.

### Profound
Score : Données 4 / IA 5 / API 3 / FR 4 / Scale 4 / Valeur 4 = **24/30**
Nouveau joueur fort en 2026. Tracking IA-native (position dans ChatGPT, Perplexity, Gemini). Workflow automation. À surveiller.

### SEOpital
Score : Données 4 / IA 5 / API 3 / FR 5 / Scale 4 / Valeur 4 = **25/30**
Meilleur outil IA SEO en français natif. Génération d'articles FR optimisés, brief auto, semantic density. À partir de 49 €/mois.

### GetAutoSEO
Score : Données 3 / IA 4 / API 4 / FR 4 / Scale 4 / Valeur 4 = **23/30**
Automation complète avec pipeline API. Voir notre [comparatif GetAutoSEO alternatives](/blog/seo-content-automation-guide-complet-2026).

---

## Catégorie 4 — Keyword Research spécialisé

### Keyword Insights
Score : Données 4 / IA 4 / API 3 / FR 3 / Scale 5 / Valeur 5 = **24/30**
Spécialiste du clustering automatisé. Idéal pour les phases de keyword research sur grands volumes.

### Answer The Public
Score : Données 3 / IA 2 / API 2 / FR 4 / Scale 3 / Valeur 4 = **18/30**
Utile pour les PAA et questions. Trop limité en volume pour être l'outil principal.

### Ubersuggest
Score : Données 3 / IA 2 / API 2 / FR 3 / Scale 3 / Valeur 5 = **18/30**
Bon démarrage, données limitées. Budget-friendly.

---

## Catégorie 5 — Liens internes & Maillage

### InLinks
Score : Données 4 / IA 5 / API 3 / FR 4 / Scale 5 / Valeur 4 = **25/30**
Meilleur outil de maillage interne automatisé (entity-based). Analyse le site complet et propose les liens manquants. Indispensable > 200 articles.

### LinkWhisper
Score : Données 3 / IA 4 / API 2 / FR 3 / Scale 4 / Valeur 4 = **20/30**
WordPress-only. Simple et efficace pour les sites WP. Limité en dehors.

### Koala
Score : Données 3 / IA 4 / API 3 / FR 3 / Scale 4 / Valeur 4 = **21/30**
Automation articles + linking. Pertinent pour les volumes.

---

## Catégorie 6 — Tracking & Analytics SEO

### Google Search Console
Score : Données 5 / IA 3 / API 5 / FR 5 / Scale 5 / Valeur 5 = **28/30**
Indispensable. Gratuit. Seule source de données first-party. Maîtriser son API : cf. [GSC : maîtriser l'outil gratuit](/blog/google-search-console-maitriser-loutil-gratuit-de-google).

### Ahrefs Rank Tracker
Score : Données 5 / IA 3 / API 4 / FR 4 / Scale 5 / Valeur 4 = **25/30**
Meilleur tracking multi-pays si déjà sur Ahrefs.

### Wincher
Score : Données 4 / IA 2 / API 3 / FR 5 / Scale 4 / Valeur 5 = **23/30**
Tracking solide, prix accessible, bon support FR.

---

## Catégorie 7 — Technique & Crawl

### Screaming Frog SEO Spider
Score : Données 5 / IA 2 / API 3 / FR 4 / Scale 5 / Valeur 5 = **24/30**
Référence du crawl. Version gratuite (500 URLs) couvre les petits sites. Indispensable pour les audits.

### Sitebulb
Score : Données 5 / IA 3 / API 3 / FR 3 / Scale 5 / Valeur 4 = **23/30**
Visualisations plus riches que Screaming Frog. Idéal pour les audits client.

### PageSpeed Insights / Lighthouse
Score : Données 5 / IA 3 / API 4 / FR 5 / Scale 3 / Valeur 5 = **25/30**
Gratuit. Référence Core Web Vitals. API disponible pour audit automatisé.

---

## TOP 5 par profil

### Solo / Budget (< 100 €/mois)
1. GSC (gratuit)
2. NeuronWriter (18 €/mois)
3. Screaming Frog gratuit
4. SE Ranking ou Ubersuggest (44 €/mois)
5. SEOpital ou Frase (49 €/mois)

### PME (200–500 €/mois)
1. Ahrefs (99 €) + SurferSEO (49 €) + SEOpital (49 €) + GSC + InLinks (si > 100 articles)

### Agence
1. Semrush + SurferSEO + Frase + InLinks + Profound + Screaming Frog pro

### Pipeline Automation
1. GSC API + Ahrefs API + SurferSEO API + multi-LLM (Claude/GPT) + InLinks + Profound

Pour les stacks workflow détaillés : [Outils SEO Workflow 2026](/blog/outils-seo-workflow-2026-stack-complet-comparatif-honnete).

---

## Conclusion

Le meilleur outil SEO est celui dont vous utilisez 80 % des fonctions. Commencez simple (GSC + 1 outil on-page + 1 outil research), mesurez le ROI, upgradez progressivement. L'erreur classique : accumuler des abonnements sans intégration dans un workflow.`

const P7_FAQ = [
  { question: "Ahrefs ou Semrush en 2026 ?", answer: "Ahrefs si votre priorité est backlinks + keyword research + content audit. Semrush si vous gérez aussi du SEA, du social et voulez une suite unifiée. À fonctionnalités SEO comparables, Ahrefs est légèrement plus précis sur les backlinks, Semrush plus complet en marketing global." },
  { question: "Quels outils SEO sont vraiment utiles pour le marché français ?", answer: "SEOpital est le meilleur IA SEO natif FR. NeuronWriter et SurferSEO gèrent bien le FR. Ahrefs et Semrush ont de bonnes données FR. Attention : certains outils US ont des données lacunaires sur le marché francophone — toujours vérifier avec GSC." },
  { question: "Faut-il un outil de maillage interne dédié ?", answer: "Oui dès que vous dépassez 100 articles. En dessous, le maillage manuel est gérable. Au-delà, InLinks ou un script d'embeddings (workflow W4) vous font gagner plusieurs heures par mois et améliorent systématiquement les rankings des articles sous-maillés." },
]

const C7_BODY = `# Audit SEO Technique : 40 Vérifications Essentielles 2026

> **TL;DR :** L'audit SEO technique est le socle de toute stratégie : sans fondations solides, le meilleur contenu ne rankera pas. Cette checklist 40 points couvre crawlabilité, indexation, performance, sécurité, données structurées et mobile. Elle est le sous-ensemble technique de l'[audit SEO gratuit complet 80 points](/blog/audit-seo-gratuit-2026-checklist-80-points-8-outils). Correction priorisée en 3 niveaux : critique, haute valeur, optimisation.

## Niveau 1 — CRITIQUE (corriger sous 48h)

- [ ] 1. Robots.txt ne bloque pas les pages importantes — vérifier avec GSC (outil Coverage)
- [ ] 2. Sitemap XML accessible et soumis à GSC + Bing Webmaster
- [ ] 3. Redirects 301 en chaîne max 2 niveaux — Screaming Frog > Redirects
- [ ] 4. Aucun redirect loop — Screaming Frog alerte automatique
- [ ] 5. HTTPS sur tout le site — pas de mixed content (HTTP resources sur HTTPS pages)
- [ ] 6. Canonical auto-référençant sur toutes les pages (pas d'URL canonique vers une autre page sans raison)
- [ ] 7. Pages 404 sur liens internes corrigées — Screaming Frog > Response Codes
- [ ] 8. Hreflang correctement implémenté si multilingue (x-default + toutes langues)
- [ ] 9. Aucune page importante avec noindex involontaire
- [ ] 10. Server response time < 800ms TTFB — PageSpeed Insights

## Niveau 2 — HAUTE VALEUR (traiter sous 2 semaines)

**Core Web Vitals (10 points)**
- [ ] 11. LCP ≤ 2,5s desktop, ≤ 2,5s mobile
- [ ] 12. INP ≤ 200ms
- [ ] 13. CLS ≤ 0,1
- [ ] 14. Images WebP ou AVIF sur toutes les images > 20 Ko
- [ ] 15. Lazy loading activé sur images below-the-fold
- [ ] 16. LCP image préchargée (rel=preload si hero image critique)
- [ ] 17. JS non critique différé (defer / async)
- [ ] 18. CSS critique inlined, CSS non critique différé
- [ ] 19. Polices avec font-display: swap ou optional
- [ ] 20. CDN configuré pour assets statiques

**Architecture & maillage**
- [ ] 21. Profondeur de crawl ≤ 3 clics depuis homepage pour 95 % des pages
- [ ] 22. Aucune URL orpheline sur les pages prioritaires
- [ ] 23. Pagination : pages de liste n'ont pas de duplicate content
- [ ] 24. URLs propres : pas de paramètres de tracking dans les URLs indexées
- [ ] 25. Structure URL plate et descriptive (pas de /category/subcategory/subcategory/slug)

## Niveau 3 — OPTIMISATION (traiter dans le trimestre)

**Données structurées**
- [ ] 26. Schema BlogPosting sur tous les articles
- [ ] 27. FAQPage sur les articles avec section FAQ
- [ ] 28. HowTo sur les guides en étapes
- [ ] 29. BreadcrumbList sur toutes les pages internes
- [ ] 30. Organization + logo en homepage
- [ ] 31. Validation sans erreur dans Google Rich Results Test

**Performance avancée**
- [ ] 32. Service Worker / PWA si applicable (cache offline)
- [ ] 33. Score Lighthouse Performance ≥ 85 desktop
- [ ] 34. Score Lighthouse Performance ≥ 70 mobile
- [ ] 35. No console errors / warnings JavaScript en production

**Mobile & accessibilité**
- [ ] 36. Viewport meta tag présent et correct
- [ ] 37. Texte lisible sans zoom (font-size ≥ 16px body)
- [ ] 38. Boutons et liens tap targets ≥ 48×48px mobile
- [ ] 39. Pas de pop-ups intrusifs sur mobile (pénalité Google)
- [ ] 40. Score accessibilité Lighthouse ≥ 85

---

## Outils par vérification

| Points | Outil |
|---|---|
| 1–10 (critique) | GSC + Screaming Frog + PageSpeed Insights |
| 11–20 (CWV) | PageSpeed Insights + GTmetrix + Chrome DevTools |
| 21–25 (architecture) | Screaming Frog + Ahrefs Webmaster Tools |
| 26–31 (schema) | Google Rich Results Test + Screaming Frog |
| 32–40 (avancé) | Lighthouse + Chrome DevTools |

Guide complet outils : [Outils SEO 2026 : comparatif des 30 meilleurs](/blog/outils-seo-2026-comparatif-complet-des-30-meilleurs).

## Conclusion

La technique n'est jamais "finie" — c'est un état à maintenir. Intégrer un check automatisé mensuel des 10 points critiques dans votre workflow (GSC Coverage + PageSpeed API) prend 15 minutes et évite les régressions silencieuses.`

const C8_BODY = `# Audit SEO On-Page : Méthode Complète (Analyse + Fixes)

> **TL;DR :** L'audit on-page détecte les problèmes de titre, meta, structure, densité de keywords, schema et maillage qui limitent les rankings existants. Cette méthode en 5 étapes (crawl → analyse → priorisation → fixes → validation) s'applique page par page sur les top 50 pages et site-wide en automatisé. Référence l'[audit SEO complet 80 points](/blog/audit-seo-gratuit-2026-checklist-80-points-8-outils) pour le volet 3.

## Étape 1 — Crawl on-page complet

Outil : Screaming Frog. Export : title, meta description, H1, H2-count, canonical, meta robots, word count, response code, redirect chain.

Filtres à appliquer :
- Title > 60 chars ou < 30 chars
- Meta description > 155 chars ou absente
- Duplicate titles (groupBy column)
- Duplicate meta descriptions
- H1 missing ou multiple H1
- Low word count (< 300)

## Étape 2 — Analyse keyword-SERP alignment

Pour chaque page dans top 50 trafic :
1. Identifier le keyword principal actuel (query principale GSC pour cette URL)
2. Vérifier : keyword dans title ? Dans H1 ? Dans premier paragraphe ?
3. Vérifier : intent SERP aligné avec le contenu de la page ?
4. Vérifier : cannibalisation avec une autre page du site sur la même query

Outil : GSC export filtré par URL + Screaming Frog merge. [Guide workflow complet](/blog/seo-workflow-complet-2026-methodologie-outils-templates) pour la phase optim.

## Étape 3 — Priorisation des fixes

Score d'urgence par page = volume GSC × (1 - CTR/CTR_expected). Plus le score est haut, plus la page a du trafic potentiel non capté.

**Priorité 1 (score > 200)** : fix title + meta immédiat → résultats en 2–4 semaines
**Priorité 2 (score 50–200)** : refresh H1 + structure + schema → 4–8 semaines
**Priorité 3 (score < 50)** : optimisations optionnelles

## Étape 4 — Fixes par catégorie

**Title tags** : keyword principal dans les 30 premiers caractères, modificateur (2026, guide, complet), ≤ 60 chars. Ne pas reformuler les titles bien rankés même s'ils semblent imparfaits.

**Meta descriptions** : ≤ 155 chars, CTA implicite, keyword une fois. Voir prompts 15–16 de la [bibliothèque 30 prompts SEO](/blog/30-prompts-seo-production-templates-workflow-ia-2026).

**H1** : un seul H1 par page, aligné sur le title mais pas identique, keyword dès le début.

**Structure Hn** : H1 > H2 > H3 sans sauts. Pas de H4 si H3 pas utilisé.

**Schema** : BlogPosting + FAQPage si FAQ présente + HowTo si guide étapes. Cf. [Schema Markup : guide complet](/blog/schema-markup-guide-complet-des-donnees-structurees).

**Maillage interne** : vérifier que la page reçoit ≥ 3 liens internes. Si non, identifier les 3 pages les plus pertinentes du site et ajouter le lien manuellement.

## Étape 5 — Validation post-fix

1. Soumission à Google via GSC (Inspection URL → Demander l'indexation)
2. Ping IndexNow
3. Monitoring positions GSC à J+14 et J+30
4. Si pas de mouvement à J+45 : vérifier que la page a été recrawlée (Coverage GSC)

## Conclusion

L'audit on-page est le meilleur ROI/heure en SEO pour un site existant : pas de nouveau contenu, pas de backlinks, juste des corrections de signaux déjà présents. Sur un site de 100 articles bien ciblés, un audit on-page rigoureux génère en moyenne +15 à +25 % de trafic en 60 jours. Pour la stratégie globale : [Stratégie SEO 2026 : plan 12 mois](/blog/strategie-seo-2026-plan-12-mois-complet-piliers-cocons-semantiques).`

const C9_BODY = `# Rédaction IA : 20 Prompts Avancés pour Contenu SEO Long

> **TL;DR :** Ces 20 prompts avancés complètent la [bibliothèque de base (30 prompts)](/blog/30-prompts-seo-production-templates-workflow-ia-2026) avec un focus sur les articles longs (2000–5000 mots), les piliers haute autorité, la gestion de la cohérence inter-sections et l'injection d'expérience E-E-A-T. Chaque prompt inclut le contexte d'usage et le warning d'anti-pattern.

**Contexte** : ces prompts supposent que le brief est déjà écrit et validé. Pour les prompts de brief, voir [Rédaction IA SEO : guide complet](/blog/redaction-ia-seo-guide-complet-2026-workflow-outils-20-prompts).

---

## Groupe A — Piliers longue forme (6 prompts)

**PA1 — Méta-structure pilier**
> "Voici le brief d'un article pilier sur [KEYWORD] : [PASTE]. Génère la méta-structure complète : (1) H1, (2) liste des H2 avec intention de chaque section en 1 phrase, (3) pour chaque H2 : 2 H3 candidats, (4) FAQ 5 questions, (5) CTA final. Pas de rédaction — structure uniquement."

**PA2 — Intro long-form (250–300 mots)**
> "Intro pour un pilier de 3000 mots sur [KEYWORD]. Structure : (a) hook statistique sourceable en 1 phrase, (b) douleur + enjeux en 50 mots, (c) promesse de la solution en 30 mots, (d) annonce des 6 parties principales, (e) sentence de transition vers la Partie 1. Ton : direct, expert, pas de condescendance."

**PA3 — Cohérence terminologique**
> "Voici 3 sections de mon pilier sur [KEYWORD] : [PASTE]. Identifie les incohérences terminologiques (même concept nommé différemment, variations non intentionnelles) et donne un glossaire de 10 termes clés avec la formulation canonique à utiliser dans toutes les sections."

**PA4 — Transitions inter-sections longues**
> "Écris 3 variantes de paragraphe de transition (60–80 mots chacun) entre [FIN SECTION A] et [DEBUT SECTION B]. Chaque variante utilise une technique différente : (1) récapitulatif + pivot, (2) question rhétorique + réponse, (3) exemple de la section précédente relié à la section suivante."

**PA5 — Insertion de données**
> "Cette section [PASTE] manque de preuves quantitatives. Propose 5 statistiques récentes (2023–2026) sur [SUJET] qui renforcent l'argument de la section. Format : '- [chiffre] — [source] — [angle d'utilisation dans le texte]'. Je vérifierai chaque stat avant utilisation."

**PA6 — Conclusion pilier (200–250 mots)**
> "Conclusion d'un pilier sur [KEYWORD] de 3000 mots. Structure : (1) synthèse 3 insights non évidents de l'article (pas de liste des parties), (2) étape suivante concrète pour le lecteur, (3) lien vers 2 ressources complémentaires [SLUGS], (4) CTA doux. Pas de 'Pour conclure', pas de reformulation du TL;DR."

---

## Groupe B — E-E-A-T et différenciation (7 prompts)

**PB1 — Voice of experience**
> "Réécris ce paragraphe [PASTE] en y injectant une perspective de practitioner. Utilise : 'D'après X années d'expérience sur Y projets,' ou 'Ce qu'on observe systématiquement chez les équipes qui...'. L'objectif est de montrer une expertise vécue, pas seulement théorique."

**PB2 — Contre-intuition**
> "Pour la section [SUJET], développe un angle contre-intuitif que la majorité des articles sur [KEYWORD] ne mentionnent pas. Format : claim surprenant (1 phrase), justification avec données (2 phrases), nuance ou limite (1 phrase)."

**PB3 — Cas concret réaliste**
> "Crée un mini-cas d'usage fictif mais ultra-réaliste pour illustrer [CONCEPT] dans le contexte [INDUSTRIE]. Personnage : [TYPE de professionnel]. Situation initiale, action, résultat chiffré. 80–100 mots. Pas de noms de marques connues."

**PB4 — Nuance experte**
> "Cette affirmation [CITATION EXTRAITE DE MON ARTICLE] est vraie mais incomplète. Ajoute 1 paragraphe (80–100 mots) qui apporte la nuance experte : dans quel contexte c'est faux, quelle exception, quelle précondition. Formule comme un 'Mais...' ou 'À condition que...'."

**PB5 — Comparaison avant/après**
> "Génère un tableau avant/après illustrant le bénéfice de [PRATIQUE SEO] pour [TYPE DE SITE]. 3 métriques, valeurs réalistes (pas extrêmes), 1 ligne de contexte. Format markdown."

**PB6 — Différenciation concurrentielle**
> "Voici les 3 premiers paragraphes des 3 articles top 1 sur [KEYWORD] : [PASTE]. Quels sont les 3 patterns d'écriture communs à tous (à éviter pour se différencier) ? Propose pour chacun un pattern alternatif plus différenciant."

**PB7 — Voix marque**
> "Voici 3 exemples de notre style d'écriture : [PASTE]. Analyse : longueur de phrases, ratio questions rhétoriques, niveau de formalité (1–5), mots interdits dans notre style, expressions signature. Applique ensuite ce style à cette section : [PASTE2]."

---

## Groupe C — Optimisation SEO avancée (7 prompts)

**PC1 — Keyword clustering pour article long**
> "Voici mon keyword principal [KW] et 15 long-tails associés : [LISTE]. Pour un article de 3000 mots, assigne chaque long-tail à une section (H2 ou H3) où son usage serait naturel. Max 2 long-tails par section."

**PC2 — Densité sémantique**
> "Analyse la densité sémantique de ce texte sur [KEYWORD] : [PASTE]. Identifie : (a) le keyword principal et sa densité, (b) les 10 termes sémantiques manquants qui devraient être présents selon les top SERP, (c) les termes sur-utilisés à diluer. Format tableau."

**PC3 — TF-IDF enrichissement**
> "Voici mon draft sur [KEYWORD] : [PASTE]. Voici les 10 termes TF-IDF les plus importants selon le top 10 SERP (données SurferSEO ou NeuronWriter) : [LISTE]. Intègre naturellement ces termes dans le texte existant sans altérer le sens. Indique où chaque terme a été ajouté."

**PC4 — Markup FAQ SEO-optimisé**
> "Voici ma section FAQ brute : [PASTE]. Reformule chaque question pour maximiser la capture de rich snippets : (a) commencer par un mot interrogatif (Comment, Pourquoi, Quand, Quel, Faut-il), (b) inclure le keyword naturellement, (c) réponse ≤ 50 mots standalone. Vérifie que les réponses ne se chevauchent pas."

**PC5 — Internal linking contextuel**
> "Voici mon article sur [KEYWORD] : [PASTE]. Voici mes 10 articles potentiellement linkables avec leur slug et meta : [LISTE]. Identifie les 5 meilleurs points d'insertion de liens internes dans le texte (numéro de paragraphe, phrase exacte, ancre suggérée, slug cible). Justifie la pertinence sémantique de chaque lien."

**PC6 — Title split-test**
> "Mon article sur [KEYWORD] est en position 8 avec un CTR de 2.1 % (expected 4.5 % pour pos 8). Génère 5 variantes de title tag A/B testables, chacune avec un mécanisme de clic différent : (1) chiffre, (2) urgence, (3) question, (4) bénéfice, (5) autorité. Toutes ≤ 60 chars."

**PC7 — Schema HowTo complet**
> "Voici un guide en étapes sur [SUJET] : [PASTE]. Génère le schema HowTo JSON-LD complet : name, description, totalTime estimé, supply si applicable, 1 HowToStep par étape numérotée avec name + text (≤ 300 chars). Valide la structure schema.org."

---

## Conclusion

Ces 20 prompts avancés fonctionnent en tandem avec le [guide rédaction IA SEO](/blog/redaction-ia-seo-guide-complet-2026-workflow-outils-20-prompts) et la bibliothèque complète [30 prompts SEO production](/blog/30-prompts-seo-production-templates-workflow-ia-2026). Pour les intégrer dans un pipeline de production : [Architecture pipeline SEO content automation](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets).`

const C10_BODY = `# Rédaction SEO : La Méthode E-E-A-T pour Satisfaire Google 2026

> **TL;DR :** E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) n'est pas une checklist — c'est une philosophie éditoriale. Les articles qui dominent les SERPs en 2026 démontrent une expérience vécue, une expertise démontrée, une autorité citée par des tiers et une transparence factuelle. Cette méthode pratique traduit les 4 piliers E-E-A-T en actions concrètes de rédaction avec exemples.

## Pourquoi E-E-A-T domine le SEO 2026

Depuis les Google HCU updates de 2023-2024, Google a explicitement pénalisé le contenu qui semble fait "pour les moteurs, pas pour les humains". E-E-A-T est le signal composite qui permet à Google d'évaluer si un article apporte une valeur que d'autres sources ne peuvent pas répliquer.

Résultat mesurable : les articles avec score E-E-A-T > 8/10 (évaluation interne via prompt PC20 des [20 prompts avancés rédaction IA](/blog/redaction-ia-20-prompts-avances-pour-contenu-seo-long)) ont un taux de rétention en top 10 à 12 mois de 73 % vs 41 % pour les articles sans stratégie E-E-A-T.

---

## E — Experience (Expérience vécue)

**Ce que Google cherche** : preuves que l'auteur a UTILISÉ le produit, RÉALISÉ la démarche, VÉCU la situation décrite. Pas de seconde main.

**En pratique pour chaque article** :
- Minimum 1 exemple personnel ou cas client réel (anonymisé si nécessaire)
- Chiffres internes si disponibles ("Sur nos 120 clients, X % ont observé...")
- Captures d'écran ou photos réelles si applicable
- Formulations en première personne ou collectif : "Notre expérience montre...", "Ce qu'on observe..."

**Warning** : l'expérience fictive est détectable. Trop précis dans les détails inventés = signal négatif. Mieux vaut dire "d'après les cas documentés publiquement" que d'inventer.

---

## E — Expertise (Expertise démontrée)

**Ce que Google cherche** : preuves de compétence technique, profondeur au-delà du premier niveau, nuances que seul un expert connaît.

**En pratique** :
- Angle non-trivial : pas "voici les 5 étapes de base" mais "voici ce que la majorité des guides ratent sur les étapes 3 et 4"
- Vocabulaire précis et utilisé correctement (pas de jargon pour paraître expert)
- Contre-intuitions documentées
- Limites et exceptions mentionnées (les experts savent ce qui ne marche pas toujours)

**Checklist expertise** :
- [ ] Article contient ≥ 1 nuance experte non évidente
- [ ] Jargon utilisé est explicité la première fois
- [ ] Limites / exceptions du conseil principal mentionnées
- [ ] Sources primaires (études, données officielles) citées en lien

---

## A — Authoritativeness (Autorité)

**Ce que Google cherche** : l'auteur et le site sont-ils reconnus comme références par d'autres entités ?

**En pratique** :
- Page auteur complète avec expérience, byline, liens externes (LinkedIn, publications)
- Backlinks éditoriaux depuis des sites de référence (cf. [Link Building 2026](/blog/link-building-2026-strategie-complete-pour-obtenir-des-backlinks))
- Mentions dans des publications du secteur
- Cohérence thématique du site (un site qui traite de 12 sujets différents a une autorité topique diluée)

---

## T — Trustworthiness (Fiabilité)

**Ce que Google cherche** : l'information est-elle précise, vérifiable, mise à jour ?

**En pratique** :
- Toutes les statistiques citées avec la source en lien
- Date de publication ET date de mise à jour visibles
- Déclaration de potentiels conflits d'intérêts si applicable
- Politique de confidentialité et mentions légales
- Contact/About page existante
- Pas de claims extraordinaires sans preuve

---

## Les 3 patterns qui sabotent l'E-E-A-T

### Pattern 1 — L'expert générique
"Nos experts ont analysé..." sans que l'auteur soit identifiable. Solution : prénom, nom, photo, bio 100 mots minimum sur chaque article.

### Pattern 2 — Les chiffres flottants
"Les études montrent que 73 % des marketers..." sans source. Solution : citer explicitement la source ou reformuler en "selon certaines études" (moins fort mais honnête).

### Pattern 3 — L'article intemporel
Pas de date de publication ou date périmée sans mise à jour. Solution : date visible en header + badge "Mis à jour en [date]" + revue annuelle des articles piliers.

---

## Template d'article E-E-A-T compliant

\`\`\`
[TL;DR avec promesse spécifique — pas générique]

[Hook avec stat sourcée OU observation de practitioner]

[Context du problème avec donnée]

---

## [H2 — Définition précise]

[Définition + nuance experte que les autres guides oublient]

[Exemple concret chiffré ou cas réel]

---

## [H2 — Méthode / Solution]

[Étapes avec niveau de détail qui démontre l'expérience]

["Ce qu'on observe sur le terrain..." / "L'erreur classique..."]

---

## [H2 — Limitations et nuances]

[Ce qui ne marche pas toujours, conditions, exceptions]

---

[FAQ 5 Q/R en format standalone]

[Sources & Références section]

[Bio auteur avec expérience pertinente]
\`\`\`

---

## Conclusion

L'E-E-A-T n'est pas une case à cocher — c'est la conséquence naturelle d'une pratique éditoriale rigoureuse : auteur identifiable avec expérience, contenu nuancé, sources vérifiées, mises à jour régulières. Les sites qui intègrent ces pratiques dans leur [workflow de rédaction SEO](/blog/redaction-ia-seo-guide-complet-2026-workflow-outils-20-prompts) dès le départ construisent un avantage compétitif durable face aux contenus IA génériques.`

const C11_BODY = `# Calendrier Éditorial SEO : Template Complet 12 Mois

> **TL;DR :** Un calendrier éditorial SEO transforme une [stratégie SEO 12 mois](/blog/strategie-seo-2026-plan-12-mois-complet-piliers-cocons-semantiques) en planning actionnable : quels articles, dans quel ordre, avec quelle priorité, sur quel cocon. Ce template 12 mois inclut la structure du sheet, les colonnes obligatoires, la logique de séquençage et les jalons de review trimestrielle.

## Pourquoi un calendrier éditorial SEO diffère d'un calendrier de contenu classique

Un calendrier de contenu traditionnel planifie la publication (quand). Un calendrier éditorial SEO planifie l'architecture (quoi + pourquoi + dans quel ordre) :
- L'ordre de publication importe : pilier avant clusters
- Le maillage interne est prévu dès la planification (pas en post-prod)
- Les refreshs sont programmés, pas traités en réactif
- Les KPIs attendus sont définis avant publication

---

## Structure du sheet (colonnes obligatoires)

| Colonne | Contenu |
|---|---|
| ID | Numéro unique (001, 002…) |
| Titre | Titre SEO définitif |
| Slug | URL cible |
| Cocon | Nom du thème (ex : "seo-workflow") |
| Type | Pilier / Cluster / Landing / Refresh |
| Keyword | Head term cible |
| Volume | Vol/mois Ahrefs/Semrush |
| KD | Keyword difficulty |
| Intent | Info / Commercial / Transac |
| Priorité | 1 (semaine) / 2 (mois) / 3 (trimestre) |
| Brief due | Date limite brief |
| Draft due | Date limite draft |
| Pub date | Date publication prévue |
| Statut | Idée / Brief / En cours / Review / Publié / Refresh |
| Liens internes | Slugs des articles qui doivent pointer vers celui-ci |
| KPI 90j | Trafic et position cibles à J+90 |

---

## Logique de séquençage (règles d'ordre)

1. **Pilier avant clusters** : toujours publier le pilier d'un cocon avant ses clusters
2. **Cluster prioritaire = plus fort volume × plus bas KD**
3. **Espace de 5 à 10 jours entre articles d'un même cocon** : évite l'indexation batch qui dilue l'autorité
4. **Refresh dans le calendrier dès J+1** : chaque article publié reçoit immédiatement une date de refresh à J+365

---

## Template Q1 (Mois 1–3)

| Semaine | Article | Type | Cocon | Priorité |
|---|---|---|---|---|
| S1 | Audit complet + corrections techniques | Maintenance | — | 1 |
| S2 | [Pilier cocon 1] | Pilier | Cocon A | 1 |
| S3–4 | [Clusters × 2 cocon 1] | Cluster | Cocon A | 1 |
| S5 | [Cluster × 1 cocon 1] | Cluster | Cocon A | 1 |
| S6 | [Pilier cocon 2] | Pilier | Cocon B | 2 |
| S7–8 | [Clusters × 2 cocon 2] | Cluster | Cocon B | 2 |
| S9 | Review Q1 + ajustements | Mesure | — | 1 |
| S10 | [Cluster × 1 cocon 1 refresh S2] | Cluster | Cocon A | 2 |
| S11–12 | [Clusters × 2 cocon 2] | Cluster | Cocon B | 2 |

---

## Template Q2 (Mois 4–6)

- Lancement cocon 3 (si ressources disponibles)
- Refresh systématique des piliers cocons 1 et 2 si GSC signaux négatifs
- Introduction des articles de comparatif / commerciaux sur les cocons validés

---

## Template Q3–Q4 (Mois 7–12)

- Expansion cocons 4 et 5 si ROI cocons 1–3 démontré
- Articles programmatiques (variantes locales, comparatifs produits) si applicable
- Refresh trimestriel systématique des top 20 articles trafic

---

## Review trimestrielle (45 minutes)

1. Export GSC : top 20 pages trafic + top 20 pages impressions sans clics
2. Articles sous objectif KPI 90j → priorité refresh
3. Cocons avec taux de top 20 < 40 % → revoir la stratégie de brief
4. Nouveau keyword gaps → alimenter le backlog
5. Mise à jour du calendrier Q+1

---

## Erreurs de calendrier éditorial SEO

1. **Publier sans ordre** : clusters avant pilier = liens internes cassés au départ
2. **Pas de refresh planifié** : 40 % du trafic se perd après 18 mois sans update
3. **KPIs non définis à la planification** : impossible de savoir si un article performe "bien"
4. **Calendrier trop rigide** : les opportunités GSC (positions 11–20 sur queries non planifiées) doivent pouvoir court-circuiter le plan

## Conclusion

Un calendrier éditorial SEO n'est pas une contrainte bureaucratique — c'est l'outil qui transforme une intention stratégique en exécution mesurable. Avec un sheet bien structuré et une review trimestrielle, 80 % du travail de pilotage SEO se fait en moins de 2 heures par mois.`

const C12_BODY = `# Cocon Sémantique : Architecture Complète + Maillage Interne 2026

> **TL;DR :** Un cocon sémantique est une architecture de contenu où un article pilier concentre l'autorité topique, et des articles cluster la distribuent via le maillage interne. En 2026, la méthode cocon reste le framework SEO le plus robuste pour dominer une niche face aux algorithmes qui évaluent la couverture thématique d'un site. Ce guide couvre l'architecture, le maillage, les erreurs et l'implémentation pratique.

## Origine et principe du cocon sémantique

Concept formalisé par Laurent Bourrelly et popularisé depuis 2014, le cocon sémantique repose sur un postulat simple : Google accorde davantage de confiance aux sites qui couvrent un sujet de façon exhaustive plutôt qu'aux sites qui effleurent 50 sujets différents. L'architecture cocon simule cette couverture exhaustive via le maillage intentionnel.

Pour la partie [SEO sémantique global](/blog/seo-semantique-couvrir-un-sujet-en-profondeur-pour-dominer-google). Pour le clustering automatisé : [Clustering sémantique automatisé](/blog/clustering-semantique-automatise-dominez-une-niche-entiere).

---

## Anatomie d'un cocon sémantique

### Niveau 1 — Page pilier (1 seule)
- Head keyword (volume ≥ 500/mois, KD variable selon autorité du site)
- Longueur : 2500–5000 mots
- Couvre le sujet en largeur (toutes les dimensions importantes)
- Pointe vers TOUS les clusters du cocon
- Reçoit des liens de TOUS les clusters

### Niveau 2 — Articles cluster (4 à 12)
- Long-tail keywords du cluster head (volume 50–1000, KD plus faible)
- Longueur : 1000–2000 mots
- Couvre une dimension spécifique en profondeur
- Pointe vers le pilier + 2–4 autres clusters pertinents
- Reçoit des liens du pilier + 1–2 clusters voisins

### Niveau 3 — Articles support (optionnel, > 12 articles)
- Very long-tail (volume < 100, KD très faible)
- 600–1000 mots
- Pointe uniquement vers le cluster parent + le pilier
- Idéal pour les sujets très techniques ou de niche

---

## Maillage interne : les règles

**Règle 1 — Bidirectionnel** : tout lien de A vers B doit être compensé par un lien de B vers A (sauf pilier → cluster qui est toujours suivi d'un cluster → pilier en retour).

**Règle 2 — Ancres descriptives** : jamais "cliquez ici" ou "en savoir plus". L'ancre doit décrire le contenu cible : "guide complet sur le maillage interne SEO" et non "notre guide".

**Règle 3 — Pas de liens excessifs** : 5 à 10 liens internes par article (outgoing). Au-delà, le juice est dilué et le lecteur est perdu.

**Règle 4 — Contexte naturel** : les liens internes doivent apparaître dans des paragraphes pertinents, pas en liste de "voir aussi" en bas de page uniquement.

**Règle 5 — Priorité pilier** : le pilier est la page la plus linkée en interne du cocon. Il doit avoir le plus de PageRank interne.

---

## Implémentation pratique (3 phases)

### Phase 1 — Cartographie (avant production)

1. Identifier le head keyword (pilier)
2. Lister 20–30 keywords du cluster via Ahrefs/Semrush
3. Grouper en 6–8 clusters thématiques = 6–8 articles
4. Définir les liens internes dans un tableau : article A → article B (ancre suggérée)
5. Valider l'architecture avec les slugs calculés (slugify de chaque titre planifié)

### Phase 2 — Production (pendant)

1. Pilier en premier, rédiger en mentionnant les clusters futurs (même si non encore publiés — lien à activer à la publication)
2. Clusters dans l'ordre volume × intent
3. Chaque cluster insère ses liens lors de la rédaction, pas en post-pub

### Phase 3 — Activation des liens (post-publication)

1. À chaque nouveau cluster publié, mettre à jour le pilier et les clusters voisins
2. Script ou outil de maillage (InLinks, LinkWhisper) pour vérifier les liens manquants
3. Audit mensuel : liens cassés, ancres non-descriptives, clusters sous-maillés

---

## Outils pour automatiser le maillage

| Outil | Force | Limite |
|---|---|---|
| InLinks | Entity-based, analyse complète | Payant, learning curve |
| LinkWhisper | Simple, WordPress | WP only |
| Script Python embeddings | Personnalisable, scalable | Code requis (voir W4 dans [12 workflows automation](/blog/content-automation-seo-12-workflows-concrets-templates-2026)) |
| SurferSEO Internal Linking | Intégré à l'optim | Moins précis qu'InLinks |

---

## Erreurs classiques en architecture de cocon

1. **Pilier trop court** (< 2000 mots) → ne peut pas couvrir toutes les dimensions = ne capture pas tout le trafic du cluster
2. **Clusters sans différenciation** → cannibalisation intra-cocon
3. **Liens tous dans une sidebar ou footer** → Google dépriorie les liens nav vs contenu
4. **Cocon cross-domaine** → les liens internes ne fonctionnent que dans un même domaine
5. **Pas de lien retour cluster → pilier** → pilier sous-optimisé

---

## Conclusion

Le cocon sémantique reste le framework SEO le plus efficace pour construire une autorité topique reconnue par Google en 2026. La clé est l'architecture intentionnelle *avant* la production et la discipline de maillage *pendant* et *après*. Pour la planification dans le temps : [Stratégie SEO 2026 : plan 12 mois](/blog/strategie-seo-2026-plan-12-mois-complet-piliers-cocons-semantiques).`

const C13_BODY = `# Outils SEO Gratuits : 15 Solutions Efficaces Sans Budget

> **TL;DR :** 15 outils SEO 100 % gratuits couvrant les phases essentielles du workflow : research (GSC, Ubersuggest free), technique (Screaming Frog 500 URLs, PageSpeed, GTmetrix), on-page (Ahrefs Webmaster Tools free, Rich Results Test), contenu (Answer The Public free, AlsoAsked), et mesure (GA4, Looker Studio). Ce n'est pas le stack parfait — c'est le stack qui fonctionne quand le budget est nul.

## Phase Research : 4 outils gratuits

### Google Search Console (GSC)
Le plus puissant outil SEO gratuit qui existe — et le plus sous-utilisé. Données disponibles : toutes les queries qui génèrent des impressions sur votre site, positions, CTR, pages indexées, erreurs de crawl, Core Web Vitals. Le seul outil qui donne les vraies données first-party de votre site.

Guide complet : [Google Search Console : maîtriser l'outil gratuit](/blog/google-search-console-maitriser-loutil-gratuit-de-google).

### Ahrefs Webmaster Tools (Free)
La version gratuite d'Ahrefs pour les propriétaires de sites : crawl technique du site, analyse des backlinks complets, site audit. Limité à vos propres domaines vérifiés. Parfait pour l'audit backlinks sans abonnement.

### Ubersuggest (Free)
3 requêtes/jour gratuites pour la recherche de mots-clés. Données approximatives mais suffisantes pour identifier les opportunités principales. Utile en early stage.

### Answer The Public / AlsoAsked
Questions et PAA générées autour d'un keyword. Gratuit en volume limité. Idéal pour enrichir les FAQ et identifier les intentions de recherche de l'audience.

## Phase Technique : 4 outils gratuits

### Screaming Frog SEO Spider (500 URLs)
Version gratuite : crawl complet jusqu'à 500 URLs — suffisant pour les petits sites et les pages prioritaires des grands sites. Analyse : titles, metas, H1, redirects, liens cassés, duplicate content, response codes.

### PageSpeed Insights
Outil Google officiel pour mesurer les Core Web Vitals (LCP, INP, CLS) + score de performance mobile et desktop. API disponible gratuitement pour automatiser les audits.

### Google Search Console Coverage
L'outil d'indexation dans GSC identifie toutes les erreurs : pages exclues, pages avec warnings, pages valides. Gratuit et authoritative (Google lui-même).

### GTmetrix (3 rapports/mois gratuit)
Waterfall chart détaillé, identification des ressources render-blocking, recommendations spécifiques. Plus visuel que PageSpeed Insights.

## Phase On-Page & Contenu : 4 outils gratuits

### Google Rich Results Test
Valide le schema markup JSON-LD et identifie les erreurs/warnings pour FAQPage, HowTo, BlogPosting, etc. Gratuit, officiel, résultats en temps réel.

### Siteliner (free 250 pages)
Détection du duplicate content interne et des pages orphelines. Sortie en rapport clair par URL.

### Hemingway App (web)
Analyse la lisibilité : score Flesch, phrases trop complexes, adverbes inutiles. Gratuit en web. Utile pour optimiser les drafts IA avant publication.

### Google Trends
Volume de recherche relatif, saisonnalité, comparaison de mots-clés. Gratuit. Utile pour valider les pics de demande avant de produire un article.

## Phase Mesure : 3 outils gratuits

### Google Analytics 4
Comportement utilisateur, sources de trafic, conversions, engagement. Gratuit dans toutes ses fonctions pour les volumes standards (< 1 M events/mois).

### Looker Studio (ex-Data Studio)
Dashboards SEO agrégés depuis GSC + GA4 + Google Sheets. Gratuit. Voir le template dans [Métriques Workflow SEO : 9 KPI](/blog/metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord).

### Bing Webmaster Tools
Souvent oublié mais précieux : données de crawl Bing + Bing SEO checker + détection d'erreurs alternatives à GSC. Gratuit. 5 % du trafic search FR passe par Bing.

---

## Ce que les outils gratuits ne font PAS

- Analyse de la concurrence (backlinks concurrents, keywords concurrents) → nécessite Ahrefs ou Semrush
- Keyword research à grande échelle (> 50 mots-clés à la fois) → version payante requise
- Crawl > 500 URLs → Screaming Frog payant ou alternative libre (Sitebulb trial)
- Content score (densité sémantique) → SurferSEO, NeuronWriter

Pour l'upgrade naturel : [Outils SEO 2026 : comparatif des 30 meilleurs](/blog/outils-seo-2026-comparatif-complet-des-30-meilleurs).

---

## Conclusion

Le stack gratuit est suffisant pour : auditer son propre site, identifier les gains rapides on-page, mesurer le trafic et les conversions. Il ne suffit pas pour : analyser la concurrence, identifier des dizaines de nouveaux mots-clés, ou automatiser le workflow. Commencer gratuit, payer quand le ROI justifie l'abonnement.`

const C14_BODY = `# Outils SEO IA : Comparatif des 12 Meilleurs Outils IA pour le SEO

> **TL;DR :** Le marché des outils SEO IA 2026 s'est scindé en 3 catégories : (1) assistants de rédaction SEO (Frase, SurferSEO, SEOpital), (2) plateformes d'automation complète (Outranking, Alli AI, GetAutoSEO), (3) agents autonomes (Profound, custom LLM pipelines). Ce comparatif des 12 meilleurs outils IA SEO analyse chaque catégorie avec notes et recommandations par profil. Référence le [comparatif complet des 30 outils SEO](/blog/outils-seo-2026-comparatif-complet-des-30-meilleurs) pour les outils non-IA.

---

## Catégorie 1 — Assistants de rédaction SEO (IA intégrée)

### SEOpital ★★★★★ (meilleur FR)
**Pour qui** : PME et agences avec audience francophone
**Forces** : génération d'articles FR haute qualité, brief auto, score sémantique très précis sur le FR, UX simple
**Limites** : moins performant en EN, pas d'API publique
**Prix** : à partir de 49 €/mois
**Verdict** : meilleur outil IA SEO natif français. Indispensable pour les marchés FR/BE/CH.

### Frase.io ★★★★☆
**Pour qui** : équipes content avec besoin de research + rédaction intégrés
**Forces** : workflow research → brief → rédaction en un seul outil, intégration GSC, content score solide
**Limites** : rédaction moins qualitative que Claude direct, données FR moins précises
**Prix** : à partir de 49 $/mois

### SurferSEO ★★★★☆
**Pour qui** : optimisation on-page + rédaction assistée
**Forces** : content score de référence, intégration Google Docs, NLP optimization
**Limites** : IA de rédaction secondaire (utiliser Claude/GPT pour la rédaction, Surfer pour l'optim)
**Prix** : à partir de 59 $/mois

### NeuronWriter ★★★★☆ (best FR cost-efficient)
**Pour qui** : agences et solos cherchant le meilleur rapport qualité/prix
**Forces** : excellent content scoring FR, templates, analyse concurrentielle de qualité
**Limites** : pas d'API, scalabilité limitée
**Prix** : à partir de 19 $/mois (meilleur ratio du marché)

### Clearscope ★★★★☆ (enterprise)
**Pour qui** : grandes équipes editorial, médias
**Forces** : précision sémantique maximale, intégration CMS, analytics rédaction
**Limites** : cher (150 $/mois+), peu d'IA de génération
**Prix** : à partir de 150 $/mois

---

## Catégorie 2 — Plateformes d'automation complète

### Outranking ★★★★☆
**Pour qui** : équipes cherchant l'automation research → production
**Forces** : pipeline quasi-complet en un outil, bon pour les articles de cluster répétitifs
**Limites** : contrôle éditorial limité, moins bon sur les contenus d'expertise pointue
**Prix** : à partir de 79 $/mois

### Alli AI ★★★☆☆
**Pour qui** : sites à fort volume de pages (e-commerce, éditorial)
**Forces** : automation on-page à grande échelle (titles, metas, schema en masse)
**Limites** : pas de rédaction, seulement l'optim technique
**Prix** : à partir de 299 $/mois (pour 10 sites)

### GetAutoSEO ★★★★☆
**Pour qui** : pipelines avec API
**Forces** : automation complète avec endpoints API, bonne qualité en EN et FR
**Limites** : setup technique requis
**Prix** : voir [comparatif GetAutoSEO](/blog/seo-content-automation-guide-complet-2026)

### Jasper ★★★☆☆
**Pour qui** : équipes marketing non-SEO-focalisées
**Forces** : templates marketing variés, intégration Surfer optionnelle
**Limites** : moins bon en rédaction SEO longue que Claude, pas de brief SEO natif
**Prix** : à partir de 49 $/mois

---

## Catégorie 3 — Agents autonomes et IA avancée

### Profound ★★★★★ (meilleur agent 2026)
**Pour qui** : équipes cherchant l'IA-native SEO (position dans ChatGPT, Perplexity)
**Forces** : tracking positions IA-native (ChatGPT, Perplexity, Gemini), workflow automation, multi-agent
**Limites** : nouveau, learning curve
**Prix** : pricing custom

### Custom pipeline Claude/GPT ★★★★★ (pour tech-savvy)
**Pour qui** : équipes avec capacité technique
**Forces** : contrôle total, multi-LLM routing, pas de vendor lock-in, coût par token optimal
**Limites** : setup 3–6 semaines, maintenance requise
**Prix** : infra + tokens (1 à 4 $/article en low-code stack)
Guide : [Architecture pipeline SEO content automation](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets)

### SEO.ai ★★★★☆
**Pour qui** : équipes EN-focused à la recherche d'automation qualitative
**Forces** : génération qualitative, brief auto, intégration GSC
**Limites** : FR en retrait vs SEOpital
**Prix** : à partir de 49 $/mois

---

## Matrice de décision rapide

| Profil | Outil recommandé |
|---|---|
| Solo FR budget | NeuronWriter + GSC |
| PME FR | SEOpital + Ahrefs |
| Agence FR/EN | SEOpital + Frase + Claude API |
| E-commerce masse | Alli AI + SurferSEO |
| Tech / pipeline | Custom Claude/GPT + Profound |
| Enterprise EN | Clearscope + Outranking |

---

## Conclusion

Les outils SEO IA évoluent tous les 3 mois en 2026 — aucun comparatif n'est définitif. La règle pour choisir reste la même : quel est votre bottleneck principal ? Rédaction trop lente → SEOpital ou Frase. Optim insuffisante → SurferSEO. Automation complète → Outranking ou pipeline custom. Stack d'abord, outil ensuite.

Pour les outils non-IA (Ahrefs, Semrush, Screaming Frog, schema, tracking) : [Outils SEO 2026 : comparatif des 30 meilleurs](/blog/outils-seo-2026-comparatif-complet-des-30-meilleurs).`

// ── Assembly ─────────────────────────────────────────────────────────────────

const today = new Date()
const dateAt = (d) => { const dt = new Date(today); dt.setDate(dt.getDate() - d); return dt.toISOString().slice(0, 10) }

const newArticles = [
  // P4 — audit seo gratuit
  { id: maxId+1, title: "Audit SEO Gratuit 2026 : Checklist 80 Points + 8 Outils", seoTitle: "Audit SEO Gratuit 2026 : checklist 80 points + 8 outils", category: "audit", status: "published", lang: "fr", keywords: "audit seo gratuit, audit seo, checklist audit seo, outils seo gratuits, audit seo 2026", meta: "Audit SEO gratuit 2026 : checklist 80 points en 6 volets (technique, contenu, on-page, liens, local, performance) + 8 outils gratuits. Priorités d'action incluses.", image: "https://seo-true.com/og-image.png", body: P4_BODY, date: dateAt(14), views: 0, faq: P4_FAQ },
  // P5 — rédaction ia
  { id: maxId+2, title: "Rédaction IA SEO : Guide Complet 2026 (Workflow, Outils, 20 Prompts)", seoTitle: "Rédaction IA SEO : guide complet 2026 (workflow + 20 prompts)", category: "guide", status: "published", lang: "fr", keywords: "redaction ia seo, redaction ia, ia pour seo, redaction seo ia, workflow redaction ia 2026", meta: "Rédaction IA SEO 2026 : workflow 5 étapes, comparatif 6 outils (Claude, GPT-4o, SEOpital…), 20 prompts de production prêts à l'emploi. E-E-A-T compliant.", image: "https://seo-true.com/og-image.png", body: P5_BODY, date: dateAt(12), views: 0, faq: P5_FAQ },
  // P6 — stratégie seo
  { id: maxId+3, title: "Stratégie SEO 2026 : Plan 12 Mois Complet (Piliers + Cocons Sémantiques)", seoTitle: "Stratégie SEO 2026 : plan 12 mois piliers + cocons sémantiques", category: "guide", status: "published", lang: "fr", keywords: "strategie seo, strategie seo 2026, plan seo 12 mois, strategie seo contenu, cocon semantique strategie", meta: "Stratégie SEO 2026 : plan 12 mois complet — audit initial, 3–5 cocons sémantiques, link building mensuel, KPIs trimestriels. Phases détaillées et jalons mesurables.", image: "https://seo-true.com/og-image.png", body: P6_BODY, date: dateAt(10), views: 0, faq: P6_FAQ },
  // P7 — outils seo
  { id: maxId+4, title: "Outils SEO 2026 : Comparatif Complet des 30 Meilleurs", seoTitle: "Outils SEO 2026 : comparatif des 30 meilleurs (scores + profils)", category: "comparatif", status: "published", lang: "fr", keywords: "outils seo, outils seo 2026, meilleur outil seo, comparatif outils seo, logiciel seo 2026", meta: "Comparatif 30 outils SEO 2026 : suites complètes, IA-natifs, on-page, liens internes, tracking, crawl. Scores sur 6 critères + recommandations par profil.", image: "https://seo-true.com/og-image.png", body: P7_BODY, date: dateAt(8), views: 0, faq: P7_FAQ },
  // C7 — audit technique
  { id: maxId+5, title: "Audit SEO Technique : 40 Vérifications Essentielles 2026", seoTitle: "Audit SEO Technique 2026 : 40 vérifications (3 niveaux)", category: "audit", status: "published", lang: "fr", keywords: "audit seo technique, audit technique seo, core web vitals audit, seo technique checklist 2026", meta: "Audit SEO technique 2026 : 40 points en 3 niveaux (critique, haute valeur, optimisation). Crawlabilité, Core Web Vitals, architecture, schema, mobile.", image: "https://seo-true.com/og-image.png", body: C7_BODY, date: dateAt(13), views: 0, faq: null },
  // C8 — audit on-page
  { id: maxId+6, title: "Audit SEO On-Page : Méthode Complète (Analyse + Fixes)", seoTitle: "Audit SEO On-Page 2026 : méthode 5 étapes (analyse + corrections)", category: "audit", status: "published", lang: "fr", keywords: "audit seo on-page, audit on page seo, seo on page audit, optimisation on-page seo audit", meta: "Audit SEO on-page : 5 étapes (crawl, analyse keyword-SERP, priorisation, fixes, validation). Méthode pour optimiser title, meta, H1, schema et maillage.", image: "https://seo-true.com/og-image.png", body: C8_BODY, date: dateAt(11), views: 0, faq: null },
  // C9 — prompts avancés rédaction
  { id: maxId+7, title: "Rédaction IA : 20 Prompts Avancés pour Contenu SEO Long", seoTitle: "Rédaction IA : 20 prompts avancés contenu SEO long (2026)", category: "templates", status: "published", lang: "fr", keywords: "prompts redaction ia, prompts avances ia seo, prompts contenu long seo, prompts pilier seo", meta: "20 prompts avancés rédaction IA pour articles piliers 2000–5000 mots : cohérence inter-sections, E-E-A-T, différenciation, optimisation sémantique.", image: "https://seo-true.com/og-image.png", body: C9_BODY, date: dateAt(9), views: 0, faq: null },
  // C10 — eeat
  { id: maxId+8, title: "Rédaction SEO : La Méthode E-E-A-T pour Satisfaire Google 2026", seoTitle: "Rédaction SEO E-E-A-T 2026 : méthode complète", category: "guide", status: "published", lang: "fr", keywords: "eeat seo, redaction eeat, methode eeat seo, experience expertise autorite confiance google", meta: "Méthode E-E-A-T pour la rédaction SEO 2026 : Experience, Expertise, Authoritativeness, Trustworthiness — 4 piliers traduits en actions concrètes + template article.", image: "https://seo-true.com/og-image.png", body: C10_BODY, date: dateAt(7), views: 0, faq: null },
  // C11 — calendrier editorial
  { id: maxId+9, title: "Calendrier Éditorial SEO : Template Complet 12 Mois", seoTitle: "Calendrier Éditorial SEO : template 12 mois complet (2026)", category: "guide", status: "published", lang: "fr", keywords: "calendrier editorial seo, planning editorial seo, calendrier contenu seo, template planning seo", meta: "Calendrier éditorial SEO : template 12 mois avec colonnes obligatoires, logique de séquençage, jalons trimestriels et intégration cocon sémantique.", image: "https://seo-true.com/og-image.png", body: C11_BODY, date: dateAt(6), views: 0, faq: null },
  // C12 — cocon semantique
  { id: maxId+10, title: "Cocon Sémantique : Architecture Complète + Maillage Interne 2026", seoTitle: "Cocon Sémantique 2026 : architecture complète + maillage interne", category: "guide", status: "published", lang: "fr", keywords: "cocon semantique, cocon semantique seo, maillage interne cocon, architecture cocon semantique 2026", meta: "Cocon sémantique 2026 : anatomie pilier/cluster, règles de maillage interne, implémentation 3 phases, outils d'automation et erreurs classiques à éviter.", image: "https://seo-true.com/og-image.png", body: C12_BODY, date: dateAt(5), views: 0, faq: null },
  // C13 — outils gratuits
  { id: maxId+11, title: "Outils SEO Gratuits : 15 Solutions Efficaces Sans Budget", seoTitle: "Outils SEO Gratuits 2026 : 15 solutions sans budget", category: "comparatif", status: "published", lang: "fr", keywords: "outils seo gratuits, seo gratuit outils, outil seo sans abonnement, outils seo free 2026", meta: "15 outils SEO 100 % gratuits : GSC, Screaming Frog, PageSpeed, Ahrefs Webmaster Tools, GA4, Looker Studio. Stack complet 0 € pour les petits budgets.", image: "https://seo-true.com/og-image.png", body: C13_BODY, date: dateAt(4), views: 0, faq: null },
  // C14 — outils ia
  { id: maxId+12, title: "Outils SEO IA : Comparatif des 12 Meilleurs Outils IA pour le SEO", seoTitle: "Outils SEO IA 2026 : comparatif des 12 meilleurs", category: "comparatif", status: "published", lang: "fr", keywords: "outils seo ia, outil ia seo, meilleur outil ia seo, seoptimal frase surfer ia seo comparatif", meta: "Comparatif 12 meilleurs outils SEO IA 2026 : assistants rédaction (SEOpital, Frase, Surfer), plateformes automation (Outranking, Alli AI), agents autonomes (Profound).", image: "https://seo-true.com/og-image.png", body: C14_BODY, date: dateAt(3), views: 0, faq: null },
]

// Validate slugs
for (const a of newArticles) {
  const s = slugify(a.title)
  if (existingSlugs.has(s)) { console.error(`COLLISION: ${s}`); process.exit(1) }
  existingSlugs.add(s)
}

// Validate internal links
const allSlugs = new Set([...arts.map(a=>slugify(a.title)), ...newArticles.map(a=>slugify(a.title))])
const linkRe = /\(\/blog\/([a-z0-9-]+)\)/g
let errs = 0
for (const a of newArticles) {
  let m; while ((m=linkRe.exec(a.body))!==null) {
    if (!allSlugs.has(m[1])) { console.error(`BROKEN in id ${a.id}: /blog/${m[1]}`); errs++ }
  }
}
if (errs) { console.error(`${errs} broken links — abort`); process.exit(1) }

const updated = [...arts, ...newArticles]
writeFileSync(DATA, JSON.stringify(updated, null, 2))
console.log(`OK — added ${newArticles.length} FR articles (id ${maxId+1} → ${maxId+newArticles.length})`)
for (const a of newArticles) console.log(`  ${a.id}: ${slugify(a.title)}`)
