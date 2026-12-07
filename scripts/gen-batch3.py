"""
Generates lib/article-batch3.json with 12 new FR articles (ids 234-245).
Using Python to avoid JS template literal / backtick conflicts.
"""
import json, datetime, os

TODAY = datetime.date.today()
def date_at(days):
    return str(TODAY - datetime.timedelta(days=days))

BASE = os.path.join(os.path.dirname(__file__), '..', 'lib')

# ── Bodies ────────────────────────────────────────────────────────────────────

P8 = """# Référencement Naturel : Guide Complet 2026 (SEO Débutant à Expert)

> **TL;DR :** Le référencement naturel (SEO) est l'ensemble des techniques permettant à un site d'apparaître en tête des résultats Google sans payer de publicité. En 2026, il repose sur 4 piliers : technique (vitesse, indexation), contenu (pertinence, E-E-A-T), autorité (backlinks) et expérience utilisateur (UX). Ce guide couvre les fondamentaux pour débutants jusqu'aux stratégies avancées.

## Qu'est-ce que le référencement naturel ?

Le **référencement naturel** — aussi appelé SEO (Search Engine Optimization) — désigne toutes les actions permettant d'améliorer la position d'un site web dans les résultats non-payants de Google et autres moteurs de recherche.

Contrairement au référencement payant (SEA / Google Ads), le SEO génère du trafic durable sans coût par clic. Une page bien référencée continue d'attirer des visiteurs des mois et des années après sa publication.

- **Trafic organique** : 53 % de tout le trafic web provient du SEO (BrightEdge, 2024)
- **ROI** : Le SEO génère un ROI moyen 5,3× supérieur au SEA sur 3 ans
- **Confiance** : 75 % des utilisateurs ignorent les publicités et cliquent sur les résultats organiques

---

## Les 4 piliers du référencement naturel en 2026

### Pilier 1 — SEO Technique

La base. Sans fondations techniques solides, les 3 autres piliers ne servent à rien.

Points critiques : vitesse de chargement (Core Web Vitals : LCP < 2,5s, CLS < 0,1, INP < 200ms), crawlabilité (robots.txt correct, sitemap XML soumis), HTTPS sur tout le site, structure URL propre et hiérarchique.

Guide complet : [SEO Technique : guide complet](/blog/seo-technique-guide-complet-pour-un-site-parfaitement-optimise). Audit pour tout vérifier : [Audit SEO Gratuit 2026](/blog/audit-seo-gratuit-2026-checklist-80-points-8-outils).

### Pilier 2 — Contenu

Google classe les pages qui répondent le mieux à l'intention de recherche de l'utilisateur.

Principes : intent matching (le contenu doit correspondre à ce que l'utilisateur cherche vraiment), E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness — démontrer l'expertise réelle), couverture sémantique exhaustive, cocon sémantique (piliers + clusters liés).

Voir [SEO Sémantique : couvrir un sujet en profondeur](/blog/seo-semantique-couvrir-un-sujet-en-profondeur-pour-dominer-google) et [Cocon Sémantique : architecture complète](/blog/cocon-semantique-architecture-complete-maillage-interne-2026).

### Pilier 3 — Autorité (Backlinks)

Les liens externes pointant vers votre site sont des "votes de confiance". Plus un site qui vous linke est autoritaire, plus votre SEO bénéficie.

Stratégies principales : guest posting sur des sites de niche, link insertion dans du contenu existant, création de contenu linkable (études, outils, données originales).

Guide complet : [Link Building 2026 : stratégie complète](/blog/link-building-2026-strategie-complete-pour-obtenir-des-backlinks) et [Netlinking : stratégie complète](/blog/netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026).

### Pilier 4 — Expérience Utilisateur

Google mesure comment les utilisateurs interagissent avec vos pages. Un site lent, mal structuré ou difficile à lire perd du terrain même avec un bon contenu.

Signaux UX : temps passé sur la page, taux de rebond, profondeur de défilement, clics sur les liens internes.

---

## Référencement naturel vs référencement payant

| Critère | SEO (naturel) | SEA (payant) |
|---|---|---|
| Coût par clic | 0 € | 0,20 à 5 €+ |
| Délai résultats | 3–9 mois | Immédiat |
| Durabilité | Long terme | S'arrête sans budget |
| Confiance utilisateurs | Élevée | Moyenne |
| Scalabilité | Fort (effet boule de neige) | Linéaire au budget |

Recommandation : combiner les deux — SEA pour le court terme pendant que le SEO monte.

---

## Comment débuter le référencement naturel (10 étapes)

1. Configurer Google Search Console → [Guide GSC gratuit](/blog/google-search-console-maitriser-loutil-gratuit-de-google)
2. Configurer Google Analytics 4 → [Guide GA4 complet](/blog/google-analytics-4-guide-complet-2026-configuration-rapports-kpis)
3. Faire un audit SEO → [Audit SEO gratuit 80 points](/blog/audit-seo-gratuit-2026-checklist-80-points-8-outils)
4. Corriger les problèmes techniques → [SEO Technique](/blog/seo-technique-guide-complet-pour-un-site-parfaitement-optimise)
5. Rechercher ses mots-clés → identifier 3–5 cocons sémantiques
6. Publier des articles optimisés → brief → production → optim on-page
7. Optimiser les titres et metas → [Balise Title](/blog/balise-title-guide-complet-seo-2026-redaction-exemples) + [Meta Description](/blog/meta-description-guide-complet-2026-redaction-longueur-exemples)
8. Construire du maillage interne → [Cocon sémantique](/blog/cocon-semantique-architecture-complete-maillage-interne-2026)
9. Obtenir des backlinks → [Netlinking](/blog/netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026)
10. Mesurer et itérer → [9 KPI workflow SEO](/blog/metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord)

Plan 12 mois : [Stratégie SEO 2026](/blog/strategie-seo-2026-plan-12-mois-complet-piliers-cocons-semantiques).

---

## Les facteurs de classement Google en 2026

Google utilise plus de 200 signaux. Les plus importants :

Signaux de contenu : pertinence query, profondeur, unicité, fraîcheur.
Signaux techniques : Core Web Vitals, mobile-first, HTTPS, indexabilité.
Signaux d'autorité : nombre et qualité des backlinks, mentions de marque.
Signaux d'engagement : CTR dans les SERPs, temps sur page.
Signaux IA (2026) : compatibilité avec les AI Overviews Google, citabilité par les LLMs → [IA SEO](/blog/ia-seo-comment-lintelligence-artificielle-revolutionne-le-referencement-2026).

---

## Référencement naturel local

Pour les entreprises avec une présence physique : le SEO local implique une fiche Google Business Profile optimisée, des pages locales ciblant "service + ville", des citations NAP cohérentes et des avis Google.

---

## Conclusion

Le référencement naturel est l'investissement marketing avec le meilleur ROI à long terme. Commencez par les fondations techniques, construisez votre stratégie de contenu, développez votre autorité. Pour aller plus loin : [SEO pour Débutants : les 10 premières actions](/blog/seo-pour-debutants-les-10-premieres-actions-a-faire)."""

P9 = """# Google Analytics 4 : Guide Complet 2026 (Configuration, Rapports, KPIs)

> **TL;DR :** Google Analytics 4 (GA4) remplace Universal Analytics depuis juillet 2023. Il utilise un modèle événementiel et est conçu pour le multi-device et le cookie-less tracking. Ce guide couvre la configuration complète, les 8 rapports essentiels pour le SEO, le paramétrage des conversions et les KPIs à monitorer.

## Pourquoi GA4 change tout par rapport à UA

Google Analytics 4 repense fondamentalement la mesure du trafic :

- **Modèle événementiel** : chaque interaction (page vue, clic, scroll, vidéo) est un "event"
- **Cross-device** : suit un utilisateur sur mobile, desktop et tablette via le Google Signal
- **Cookie-less ready** : modélisation des données quand les cookies sont refusés (Consent Mode v2)
- **Machine learning** : prédictions d'achat, de désabonnement, audiences prédictives

GA4 est gratuit pour les volumes standards (moins de 1 million d'events/mois).

---

## Configuration initiale GA4 (étapes)

### Étape 1 — Créer la propriété GA4

1. Google Analytics → Admin → Créer une propriété
2. Choisir le fuseau horaire et la devise
3. Récupérer l'ID de mesure (G-XXXXXXXXXX)

### Étape 2 — Installer le tag GA4

Via Google Tag Manager (recommandé) : nouveau tag → Google Analytics : balise GA4 → déclencheur All Pages → ID de mesure G-XXXXXXXXXX.

Guide GTM complet : [Google Tag Manager : guide complet](/blog/google-tag-manager-guide-complet-2026-installation-balises-triggers) et tutoriel spécifique [GTM + GA4 : installation 10 min](/blog/google-tag-manager-installer-le-tag-google-analytics-4-tutoriel).

### Étape 3 — Relier GSC à GA4

Admin → Liens → Search Console → Associer votre propriété GSC. Cela active le rapport "Acquisition → Search Console" qui croise données GA4 et GSC.

Guide GSC : [Google Search Console : maîtriser l'outil gratuit](/blog/google-search-console-maitriser-loutil-gratuit-de-google).

### Étape 4 — Configurer les conversions

Dans GA4, une conversion = un événement marqué comme conversion. Événements à marquer :
- form_submit (lead / contact)
- purchase (e-commerce)
- sign_up (création de compte)
- file_download (lead magnet)

Admin → Événements → Marquer comme conversion.

### Étape 5 — Consent Mode v2

Obligatoire en EU depuis mars 2024. Installer une CMP (Axeptio, Cookiebot, OneTrust), configurer les signaux analytics_storage et ad_storage en mode denied par défaut, granted si accepté.

---

## Les 8 rapports GA4 essentiels pour le SEO

**1. Acquisition → Vue d'ensemble** : répartition trafic par canal. SEO = "Organic Search".

**2. Acquisition → Search Console** : queries GSC croisées avec sessions GA4. Plus utile que GSC seul car on voit la conversion par query.

**3. Engagement → Pages et écrans** : pages les plus visitées, temps d'engagement, scrolls.

**4. Acquisition → Source/Support** : google / organic vs bing / organic vs direct.

**5. Conversions** : quelles pages génèrent le plus de conversions ? Quel parcours mène à une conversion ?

**6. Entonnoirs d'exploration** : entonnoirs personnalisés article → landing → formulaire → merci.

**7. Audiences** : segments comportementaux (visiteurs 3+ articles, page tarifs, etc.)

**8. Rapports en temps réel** : valider l'installation après des changements.

Voir le guide détaillé : [Rapports GA4 : 8 rapports essentiels](/blog/rapports-ga4-8-rapports-essentiels-pour-piloter-votre-seo).

---

## KPIs GA4 pour le SEO

| KPI | Benchmark |
|---|---|
| Sessions organiques | Croissance MoM |
| Taux d'engagement | > 50 % |
| Durée d'engagement moy | > 90 sec |
| Scroll depth 90 % | > 30 % des sessions |
| Pages/session | > 1,5 |

Intégrer dans le dashboard KPI SEO : [Métriques Workflow SEO : 9 KPI](/blog/metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord).

---

## Conclusion

GA4 est l'outil de mesure indispensable pour tout site sérieux. Sa configuration complète prend 2h. Pour aller plus loin : [Configuration GA4 e-commerce](/blog/google-analytics-4-configuration-e-commerce-guide-pas-a-pas)."""

P10 = """# Google Tag Manager : Guide Complet 2026 (Installation, Balises, Triggers)

> **TL;DR :** Google Tag Manager (GTM) est un système de gestion de balises permettant d'installer et gérer tous les scripts de tracking sans toucher au code. Ce guide couvre l'installation, la structure container/tag/trigger/variable, les 12 tags les plus utiles et le mode Aperçu de débogage.

## Pourquoi utiliser GTM ?

Sans GTM, chaque nouvel outil de tracking nécessite une intervention développeur. Avec GTM : ajout de tags en quelques clics, tests avant déploiement via le mode Aperçu, versioning, un seul snippet à installer sur le site.

---

## Installation (5 minutes)

**Étape 1** : tagmanager.google.com → Créer un compte → Créer un conteneur Web → Récupérer l'ID (GTM-XXXXXXX).

**Étape 2** : Installer le snippet dans le head (balise script) et dans le body (noscript iframe). Instructions exactes dans votre compte GTM.

---

## Structure GTM : les 4 concepts clés

**Balises (Tags)** : ce qui s'exécute (GA4, Meta Pixel, heatmap...). Chaque balise a un type et un déclencheur.

**Déclencheurs (Triggers)** : quand la balise s'exécute (toutes les pages, clic sur bouton, soumission de formulaire, scroll 50 %...).

**Variables** : valeurs dynamiques utilisées par les balises (URL de la page, texte du clic, valeur de formulaire).

**DataLayer** : objet JavaScript window.dataLayer qui permet à votre site d'envoyer des données à GTM (prix produit, ID utilisateur, événement e-commerce).

---

## Les 12 tags GTM essentiels

Voir le guide détaillé : [Balises GTM : 12 tags essentiels](/blog/balises-gtm-12-tags-essentiels-pour-le-tracking-marketing).

Pour le SEO : GA4 Configuration, GA4 Event scroll, GA4 Event form_submit, GA4 Event file_download.
Pour le marketing : Meta Pixel, LinkedIn Insight Tag, Google Ads Conversion, heatmaps.
Pour la technique : Consent Mode v2, schema markup dynamique, IndexNow ping, custom events.

---

## Le mode Aperçu (débogage)

Avant de publier : cliquer sur Aperçu en haut à droite. GTM ouvre votre site en mode debug avec chaque balise déclenchée visible en temps réel. Vérifier les variables et le dataLayer. Tester sans impact sur les vrais utilisateurs.

Règle d'or : tester en Aperçu avant chaque publication.

---

## GTM et Consent Mode v2

Depuis mars 2024, le Consent Mode v2 est obligatoire en UE pour les sites qui utilisent Google Analytics et Google Ads. Dans GTM : installer une CMP compatible (Axeptio, Cookiebot, OneTrust), configurer le tag Consent Initialization avec les états par défaut denied, laisser la CMP mettre à jour les consentements.

Intégrer avec GA4 : [Guide Google Analytics 4](/blog/google-analytics-4-guide-complet-2026-configuration-rapports-kpis).

---

## Erreurs GTM classiques

1. Tag sans trigger → ne se déclenche jamais
2. Trigger "All Pages" sur un tag e-commerce → events dupliqués
3. Oublier de publier → les changements en Aperçu ne sont pas live
4. Pas de versioning → impossible de revenir en arrière
5. DataLayer mal formé → variables undefined dans les tags

---

## Conclusion

GTM est l'infrastructure de tracking de tout site sérieux. Une fois installé, ajouter un nouvel outil de mesure prend 5 minutes. La configuration complète (GTM + GA4 + Consent Mode) tient en une matinée."""

P11 = """# IA SEO : Comment l'Intelligence Artificielle Révolutionne le Référencement 2026

> **TL;DR :** L'IA bouleverse le SEO sur 3 niveaux : les moteurs de recherche (Google AI Overviews), les outils SEO (brief, rédaction, audit automatisés), et les stratégies de contenu (GEO — Generative Engine Optimization). En 2026, les sites qui intègrent l'IA intelligemment publient 5× plus vite sans perdre en qualité E-E-A-T.

## L'IA côté moteurs de recherche : ce qui change

### Google AI Overviews

Depuis 2024, Google affiche des réponses générées par IA en tête de certaines SERPs. Impact : réduction du CTR sur les résultats organiques pour certaines queries (-15 à -35 %), mais les sources citées dans les AI Overviews reçoivent un trafic qualifié supplémentaire. Nouveaux objectifs : être cité dans les AI Overviews, pas seulement ranker en position 1.

### Perplexity, ChatGPT Search, Gemini

Ces LLMs sont devenus des moteurs de recherche à part entière. Ils citent des sources — votre site peut apparaître comme référence si son contenu est structuré et autoritaire. C'est le domaine du GEO (Generative Engine Optimization). Voir [GEO — Generative Engine Optimization](/blog/geo-generative-engine-optimization-etre-cite-par-les-ia-en-2026).

---

## L'IA côté outils SEO : le nouveau stack

En 2026, l'IA est intégrée dans presque tous les outils SEO :

- **Research** : clustering automatique de mots-clés par embeddings
- **Brief** : génération d'outline SERP-driven en 30 secondes
- **Rédaction** : draft de 2000 mots en 3 minutes (Claude Sonnet 4.6, GPT-4o)
- **Optimisation** : content score sémantique, suggestions de maillage
- **Audit** : détection automatique de cannibalisation, thin content
- **Mesure** : alertes prédictives sur les pages en déclin

Guide outils IA : [Outils SEO IA : comparatif des 12 meilleurs](/blog/outils-seo-ia-comparatif-des-12-meilleurs-outils-ia-pour-le-seo).

---

## L'IA côté stratégie de contenu

Volume × 5, coût ÷ 3, lead time 3 jours vs 15. Architecture pipeline : [SEO Content Automation Pipeline 2026](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets).

Ce que l'IA ne remplace PAS : l'angle éditorial unique, les données propriétaires, la relation E-E-A-T, le jugement stratégique.

---

## ChatGPT et le SEO : utilisation pratique

Usages validés : génération de briefs, rédaction de sections, reformulation, FAQ et schema, analyse de SERP.

Guide spécifique : [ChatGPT et SEO : comment utiliser l'IA](/blog/chatgpt-et-seo-comment-utiliser-lia-pour-le-referencement).

---

## Les 5 règles IA SEO en 2026

1. Brief toujours — pas de génération sans brief structuré
2. Supervision E-E-A-T — vérifier chaque chiffre, injecter l'expérience humaine
3. Auteur identifiable — byline réel sur chaque article
4. Quality gate — score QA < 75 → pas de publication
5. Refresh systématique — articles IA vieillissent plus vite → refresh à 9 mois

---

## Comment intégrer l'IA dans votre workflow SEO existant

Mois 1 : IA dans les briefs. Mois 2 : IA dans la production. Mois 3 : IA dans l'optimisation. Mois 4 : IA dans la mesure. Mois 5–6 : agents IA autonomes sur les clusters secondaires.

Guide d'intégration : [Rédaction IA SEO : guide complet](/blog/redaction-ia-seo-guide-complet-2026-workflow-outils-20-prompts).

---

## Conclusion

L'IA n'est pas une menace pour le SEO — c'est un levier. Les sites qui l'intègrent intelligemment dominent leurs concurrents. Ceux qui publient de l'IA brute sans valeur ajoutée continuent d'être pénalisés."""

C15 = """# SEO pour Débutants : Les 10 Premières Actions à Faire

> **TL;DR :** Si vous démarrez en SEO, ces 10 actions dans cet ordre donnent les meilleurs résultats dans les 90 premiers jours : GSC + GA4, correction technique, 1 cocon sémantique, 4–6 articles, title/meta optimisés, maillage interne, 3 premiers backlinks. Pas besoin d'être expert — juste méthodique.

## Pourquoi l'ordre compte

Beaucoup de débutants commencent à publier du contenu sans avoir corrigé les problèmes techniques. Résultat : les articles s'indexent mal ou pas du tout. L'ordre ci-dessous respecte la logique : fondations → contenu → autorité. Guide de référence : [Référencement Naturel : guide complet](/blog/referencement-naturel-guide-complet-2026-seo-debutant-a-expert).

## Les 10 actions (dans l'ordre)

**Action 1 — Configurer GSC** : Gratuit, indispensable. Vérifier l'indexation, les mots-clés, les erreurs de crawl. → [Guide GSC](/blog/google-search-console-maitriser-loutil-gratuit-de-google)

**Action 2 — Configurer GA4** : Mesurer le trafic et les conversions dès le début. → [Guide GA4](/blog/google-analytics-4-guide-complet-2026-configuration-rapports-kpis)

**Action 3 — Audit technique rapide** : HTTPS, robots.txt, sitemap, pages non bloquées. → [Audit SEO Gratuit](/blog/audit-seo-gratuit-2026-checklist-80-points-8-outils). Maximum 1h pour un petit site.

**Action 4 — Choisir 1 cocon sémantique** : Pas 10 sujets. Un cocon, 1 pilier + 4–6 clusters. → [Cocon Sémantique](/blog/cocon-semantique-architecture-complete-maillage-interne-2026).

**Action 5 — Trouver les mots-clés** : GSC + Ahrefs Lite ou Ubersuggest. 1 head term (500–5000 vol, KD < 40) + 4–6 long-tails (100–1000 vol, KD < 25).

**Action 6 — Publier le pilier** : 2000–3000 mots, H1/H2/H3 structurés, FAQ, schema BlogPosting. → [Rédaction IA SEO](/blog/redaction-ia-seo-guide-complet-2026-workflow-outils-20-prompts)

**Action 7 — Publier 4–6 clusters** : 1000–1500 mots chacun, tous linkant vers le pilier. Espacer de 5–7 jours.

**Action 8 — Optimiser title + meta** : → [Balise Title](/blog/balise-title-guide-complet-seo-2026-redaction-exemples) + [Meta Description](/blog/meta-description-guide-complet-2026-redaction-longueur-exemples)

**Action 9 — Maillage interne** : 3–5 liens internes par article, ancres descriptives.

**Action 10 — Premiers backlinks** : annuaires sectoriels, mentions auprès des sites cités, guest post. → [Netlinking](/blog/netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026)

## À J+90 : vérifier dans GSC

Impressions sur vos mots-clés cibles = site indexé. Positions 11–50 = normal à ce stade. Erreurs de crawl = corriger immédiatement.

Plan 12 mois complet : [Stratégie SEO 2026](/blog/strategie-seo-2026-plan-12-mois-complet-piliers-cocons-semantiques)."""

C16 = """# Référencement Google Gratuit : 7 Techniques Sans Budget

> **TL;DR :** 7 techniques de référencement Google gratuit utilisant uniquement des outils offerts : GSC, optimisation title/meta, schema markup, maillage interne, Google Business Profile, Bing Webmaster Tools et IndexNow. Guide parent : [Référencement Naturel : guide complet](/blog/referencement-naturel-guide-complet-2026-seo-debutant-a-expert).

## Technique 1 — Google Search Console (0 €)

Le plus puissant outil SEO gratuit qui existe. Données : impressions, clics, positions, erreurs, Core Web Vitals. Le seul outil qui vous dit exactement comment Google voit votre site. → [Guide complet GSC](/blog/google-search-console-maitriser-loutil-gratuit-de-google)

## Technique 2 — Optimisation des titles et metas (0 €)

80 % des sites ont des titles trop longs, génériques ou dupliqués. Corriger ça coûte 0 € et peut augmenter le CTR de 20–40 %. → [Balise Title](/blog/balise-title-guide-complet-seo-2026-redaction-exemples) + [Meta Description](/blog/meta-description-guide-complet-2026-redaction-longueur-exemples)

## Technique 3 — Schema Markup (0 €)

Données structurées JSON-LD = rich snippets dans les SERPs (FAQ, HowTo, rating). Google Rich Results Test = gratuit. → [Schema Markup](/blog/schema-markup-guide-complet-des-donnees-structurees)

## Technique 4 — Maillage interne (0 €)

3 à 5 liens internes par article, ancres descriptives. Résultat : transfert d'autorité vers les pages prioritaires, amélioration de l'indexation. → [Architecture cocon sémantique](/blog/cocon-semantique-architecture-complete-maillage-interne-2026)

## Technique 5 — Google Business Profile (0 €)

Pour toute entreprise avec une adresse ou une zone géographique : GBP est gratuit et le principal levier de SEO local. Fiche complète, photos, réponses aux avis = top 3 Google Maps accessible.

## Technique 6 — Bing Webmaster Tools (0 €)

Bing = 5 % du trafic search FR, souvent moins concurrentiel. Soumettre le sitemap, utiliser l'outil de suggestions SEO gratuit.

## Technique 7 — IndexNow (0 €)

Ping les moteurs (Bing, Yandex, Seznam) dès qu'une page est publiée. Indexation en quelques heures au lieu de plusieurs jours. Une ligne de code, 100 % gratuit.

## Ce qui ne remplace pas le budget

Keyword research précis, backlinks de qualité et analyse concurrentielle complète nécessitent des outils payants. → [Outils SEO Gratuits : 15 solutions](/blog/outils-seo-gratuits-15-solutions-efficaces-sans-budget) pour le stack gratuit complet."""

C17 = """# Google Analytics 4 : Configuration E-Commerce (Guide Pas à Pas)

> **TL;DR :** La configuration e-commerce GA4 demande 3 étapes : activer le tracking enhanced, pousser les événements produits via dataLayer, et configurer les rapports de monétisation. Ce guide couvre GTM pour Shopify, WooCommerce et sites custom. Guide parent : [Google Analytics 4 : guide complet](/blog/google-analytics-4-guide-complet-2026-configuration-rapports-kpis).

## Les événements e-commerce GA4 (enhanced)

GA4 suit le parcours d'achat via des événements standardisés : view_item (fiche produit), add_to_cart, begin_checkout, purchase (confirmation commande), view_cart, remove_from_cart.

Chaque événement contient les items array avec item_id, item_name, price, quantity et currency.

## Implémentation via GTM (recommandé)

**Étape 1 — Pousser les données dans le dataLayer** sur chaque fiche produit :

Le code pousse un objet ecommerce avec currency, value et items array dans window.dataLayer avec l'event "view_item".

**Étape 2 — Tag GTM : GA4 Event** : nouveau tag → GA4 Event → nom de l'événement "view_item" → paramètre ecommerce = variable de couche de données → déclencheur : événement personnalisé "view_item".

**Étape 3 — Activer les rapports de monétisation** : GA4 Admin → Paramètres des données → Activer le suivi des achats.

## Shopify : implémentation native

Shopify génère nativement les événements GA4 e-commerce via sa balise GTM intégrée ou le pixel Shopify. Vérifier que les événements purchase passent avec transaction_id unique.

## WooCommerce

Plugin "WooCommerce Google Analytics Integration" (officiel) ou GTM avec un data layer WooCommerce (plusieurs plugins gratuits).

## Validation

Utiliser le mode Aperçu GTM et filtrer "ecommerce" dans les événements. Vérifier que purchase contient transaction_id, value et items. Le rapport Monétisation dans GA4 doit afficher les transactions dans les 24h."""

C18 = """# Rapports GA4 : 8 Rapports Essentiels pour Piloter votre SEO

> **TL;DR :** GA4 a des dizaines de rapports — 8 suffisent pour piloter un SEO efficacement. Ce guide décrit où trouver chaque rapport, comment le configurer et quoi surveiller. Guide parent : [Google Analytics 4 : guide complet](/blog/google-analytics-4-guide-complet-2026-configuration-rapports-kpis).

## Rapport 1 — Acquisition → Vue d'ensemble
Où : Acquisition → Vue d'ensemble. Montre la répartition trafic par canal. KPI SEO : sessions "Organic Search" en tendance mensuelle.

## Rapport 2 — Search Console croisé
Où : Acquisition → Search Console → Requêtes. Montre les queries GSC + données d'engagement GA4. KPI SEO : quelles queries génèrent des conversions, pas juste du trafic.
Configuration prérequise : lier GSC à GA4 dans Admin → Liens → Search Console.

## Rapport 3 — Pages et Écrans
Où : Engagement → Pages et écrans. Montre les pages les plus visitées, durée d'engagement, vues. KPI SEO : taux d'engagement par article (> 50 % = bon). Filtrer par source "google / organic".

## Rapport 4 — Événements
Où : Engagement → Événements. KPI SEO : événement scroll avec threshold 90 % mesure la lecture complète.

## Rapport 5 — Conversions
Où : Engagement → Conversions. KPI SEO : conversions attribuées à "Organic Search".

## Rapport 6 — Exploration → Entonnoir
Où : Explorer → Entonnoir. Créer des entonnoirs : article → page produit → checkout → achat. KPI SEO : où les visiteurs organiques abandonnent.

## Rapport 7 — Exploration → Chemin
Où : Explorer → Exploration de chemin. Montre les pages visitées avant/après une page. KPI SEO : quel contenu envoie le plus vers les pages commerciales.

## Rapport 8 — Comparaison de dates
Où : n'importe quel rapport → icône calendrier → Comparer. KPI SEO : croissance MoM trafic organique.

## Dashboard recommandé

Rapport personnalisé dans "Bibliothèque" avec sessions organic, durée engagement, conversions organic, top 10 pages. Export Looker Studio pour partage client. Voir [Métriques Workflow SEO : 9 KPI](/blog/metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord) pour le template complet."""

C19 = """# Google Tag Manager : Installer le Tag Google Analytics 4 (Tutoriel)

> **TL;DR :** Installer GA4 via GTM prend 10 minutes et est plus propre qu'une installation en dur. Ce tutoriel couvre la création du tag GA4, le déclencheur "All Pages" et la validation en mode Aperçu. Guide parent : [Google Tag Manager : guide complet](/blog/google-tag-manager-guide-complet-2026-installation-balises-triggers).

## Prérequis

Compte GTM avec container installé sur votre site + ID de mesure GA4 (G-XXXXXXXXXX) récupéré dans Google Analytics → Admin → Flux de données.

## Étape 1 — Créer le tag GA4 Configuration

GTM → Balises → Nouvelle → Configuration de la balise → Google Analytics : balise GA4 → ID de mesure : votre G-XXXXXXXXXX.

Ne PAS activer "Envoyer un événement de vue de page" (GA4 le fait automatiquement).

## Étape 2 — Configurer le déclencheur

Déclenchement → Nouveau déclencheur → Type : Toutes les pages (Page View) → Nommer "All Pages" → Enregistrer.

## Étape 3 — Nommer et enregistrer le tag

Nom suggéré : "GA4 - Configuration - All Pages".

## Étape 4 — Valider en mode Aperçu

GTM → Aperçu → Entrer l'URL du site → Naviguer sur 2–3 pages → Vérifier dans le panneau debug que le tag est dans "Tags Fired" → Vérifier dans GA4 → Temps réel que les page_view apparaissent.

## Étape 5 — Publier

GTM → Envoyer → Créer une version (nommer : "GA4 initial setup") → Publier. Sans "Envoyer", les changements ne sont pas en production.

## Paramètres avancés (optionnels)

Dans "Paramètres de configuration" du tag GA4, ajouter : user_id (tracking connecté/déconnecté), content_group (catégoriser les articles), page_author (auteur pour custom dimensions GA4)."""

C20 = """# Balises GTM : 12 Tags Essentiels pour le Tracking Marketing

> **TL;DR :** Ces 12 tags GTM couvrent 95 % des besoins de tracking marketing : GA4, Meta Pixel, Google Ads, LinkedIn, scroll, formulaires, téléchargements, e-commerce, Consent Mode, schema markup et IndexNow. Guide parent : [Google Tag Manager : guide complet](/blog/google-tag-manager-guide-complet-2026-installation-balises-triggers).

## Tag 1 — GA4 Configuration (base)
Type : Google Analytics : balise GA4. Déclencheur : All Pages. → [Tutoriel installation GA4](/blog/google-tag-manager-installer-le-tag-google-analytics-4-tutoriel)

## Tag 2 — GA4 Scroll Depth
Type : GA4 Event. Nom événement : scroll. Déclencheur : Scroll Depth à 25, 50, 75, 90 %. Paramètre : percent_scrolled = variable Scroll Depth Threshold.

## Tag 3 — GA4 Form Submit
Type : GA4 Event. Nom : form_submit. Déclencheur : Soumission de formulaire → Tous les formulaires. Paramètres : form_id et form_destination.

## Tag 4 — GA4 File Download
Type : GA4 Event. Nom : file_download. Déclencheur : clic → lien contenant .pdf ou .zip. Paramètre : file_name = variable Click URL.

## Tag 5 — Meta Pixel
Type : HTML personnalisé. Coller le code Meta Pixel avec fbq init et fbq track PageView. Déclencheur : All Pages.

## Tag 6 — LinkedIn Insight Tag
Type : HTML personnalisé. Code LinkedIn Insight Tag. Déclencheur : All Pages.

## Tag 7 — Google Ads Conversion
Type : Google Ads : suivi des conversions. ID conversion + étiquette Google Ads. Déclencheur : événement form_submit ou purchase.

## Tag 8 — Heatmap (Hotjar / Clarity)
Type : HTML personnalisé. Script Hotjar ou Microsoft Clarity. Déclencheur : All Pages.

## Tag 9 — Consent Mode v2 Initialization
Via votre CMP (Axeptio, Cookiebot) → leur tag GTM dédié. Déclencheur : Consent Initialization - All Pages.

## Tag 10 — Schema Markup dynamique
Type : HTML personnalisé. Injecter un JSON-LD basé sur le type de page depuis le dataLayer. Voir [Schema Markup : guide complet](/blog/schema-markup-guide-complet-des-donnees-structurees).

## Tag 11 — IndexNow Ping
Type : HTML personnalisé. Appel fetch vers api.indexnow.org avec l'URL courante et votre clé IndexNow. Déclenché sur publication (dataLayer event new_article).

## Tag 12 — Push Notification Opt-in
Type : HTML personnalisé. Script de votre outil push (OneSignal, PushEngage).

## Bonnes pratiques

Nommer clairement ("GA4 - Event - Form Submit"), versionner après chaque changement, tester en Aperçu avant chaque publication, audit trimestriel pour supprimer les tags inutilisés."""

C21 = """# ChatGPT et SEO : Comment Utiliser l'IA pour le Référencement

> **TL;DR :** ChatGPT et Claude s'intègrent dans le workflow SEO sur 6 phases : research (clustering, PAA), brief (outline), production (rédaction), optim (title, meta, schema), mesure (interprétation GSC) et refresh (diagnostic contenu). Ce guide détaille les usages concrets validés et les pièges. Guide parent : [IA SEO](/blog/ia-seo-comment-lintelligence-artificielle-revolutionne-le-referencement-2026).

## Phase Research : ce que ChatGPT fait bien

Clustering de mots-clés : donnez une liste de 50 mots-clés, ChatGPT les regroupe par intent sémantique en 2 minutes. Validez avec Ahrefs pour les volumes réels.

Extraction de PAA : "Donne-moi 15 questions People Also Ask probables pour la query [KEYWORD]". Utile pour enrichir les FAQ.

Analyse de SERP : coller les titres du top 10 → "Identifie les patterns dominants et les angles manquants". Fonctionne bien.

Limites : pas d'accès aux vraies données de volume. Ne remplace pas Ahrefs pour le keyword research réel.

## Phase Brief : génération d'outline

Prompt efficace : "Voici le top 5 SERP pour [KEYWORD] : [liste]. Génère un outline H1/H2/H3 couvrant 90 % des patterns + 2 sections différenciantes." Résultat en 30 secondes.

Bibliothèque complète : [30 Prompts SEO Production](/blog/30-prompts-seo-production-templates-workflow-ia-2026).

## Phase Production : rédaction assistée

Pattern qui marche : section par section, pas en one-shot full article.
1. Envoyer le brief + la section H2 cible
2. Demander 250–300 mots pour cette section uniquement
3. Relire, vérifier les faits, enrichir avec expérience vécue
4. Passer à la section suivante

Claude Sonnet 4.6 supérieur à ChatGPT pour la rédaction longue en français. GPT-4o supérieur pour la structuration et les tableaux.

## Phase Optim : title, meta, schema

ChatGPT génère des variantes de title en 10 secondes. Toujours donner la contrainte exacte : moins de 60 caractères, keyword en début, 5 variantes. Voir [Balise Title](/blog/balise-title-guide-complet-seo-2026-redaction-exemples).

Pour le schema FAQ, passer vos Q/R et demander le JSON-LD : fiable si validé avec Google Rich Results Test.

## Phase Mesure : interprétation GSC

Donnez un export GSC d'une page → "Identifie les 3 opportunités d'optimisation prioritaires". Utile pour les non-experts GSC.

## Les 5 pièges à éviter

1. Publier le draft brut sans vérifier les chiffres → hallucinations fréquentes sur les stats
2. Confier le keyword research sans outils de volume réels
3. Utiliser ChatGPT comme stratège → il optimise pour la plausibilité, pas la performance SEO
4. Oublier l'angle humain → sans expérience vécue, ne passe pas HCU
5. One-shot d'un article pilier → incohérence garantie au-delà de 1500 mots"""

C22 = """# GEO — Generative Engine Optimization : Être Cité par les IA en 2026

> **TL;DR :** Le GEO (Generative Engine Optimization) est l'optimisation pour apparaître comme source dans les réponses de ChatGPT, Perplexity, Google AI Overviews, Gemini et Claude. En 2026, ces moteurs IA génèrent 8–15 % du trafic de référence sur certains sites B2B. 7 facteurs de citabilité et actions concrètes. Guide parent : [IA SEO](/blog/ia-seo-comment-lintelligence-artificielle-revolutionne-le-referencement-2026).

## Pourquoi le GEO est devenu critique

ChatGPT Search (100M+ users) cite des sources dans ses réponses web. Perplexity (30M+ users) construit ses réponses depuis des sources crawlées. Google AI Overviews cite 3–5 sources en tête des SERPs. Gemini répond aux queries et linke les sources.

Si votre site n'apparaît pas dans ces réponses → vous perdez une part croissante du trafic de référence.

## Les 7 facteurs de citabilité IA

**1. Autorité topique** : les LLMs privilégient les spécialistes d'un domaine. 50 articles SEO > 2 articles SEO sur un site généraliste. → Construire votre cocon sémantique.

**2. Données structurées (Schema)** : FAQPage, HowTo, Article avec auteur identifiable → signaux de qualité forts pour les AI crawlers. → [Schema Markup](/blog/schema-markup-guide-complet-des-donnees-structurees)

**3. Citations et sources primaires** : les contenus qui citent des études, des statistiques sourcées sont plus souvent repris.

**4. Auteur identifiable avec expertise** : les LLMs biaisent vers les contenus avec auteur E-E-A-T clair (nom, titre, liens LinkedIn). Page auteur complète obligatoire.

**5. Format de réponse directe** : les LLMs adorent les réponses directes en première phrase. Format : définition claire en 1 phrase après le titre de la question. Ce format correspond aussi aux featured snippets Google.

**6. Fraîcheur du contenu** : les LLMs avec accès web (Perplexity, ChatGPT Search) privilégient les contenus récents. Mettre à jour les piliers tous les 6–12 mois avec la mention "Mis à jour en [date]".

**7. Accessibilité du crawl** : robots.txt doit autoriser GPTBot, PerplexityBot, ClaudeBot, anthropic-ai. → [Audit SEO Technique](/blog/audit-seo-technique-40-verifications-essentielles-2026)

## llms.txt : le nouveau standard

Un fichier /llms.txt à la racine décrit votre contenu aux LLMs dans un format optimisé pour leur ingestion — l'équivalent du sitemap.xml pour les moteurs IA.

## Mesurer la citabilité IA

Proxy : trafic referral depuis perplexity.ai, chat.openai.com. Mentions en cherchant votre domaine dans Perplexity. Outil Profound pour tracking positions dans les LLMs.

## Conclusion

Le GEO n'est pas séparé du SEO — c'est son extension naturelle. Un contenu E-E-A-T, bien structuré, avec auteur identifiable et schema markup performera en SEO ET en GEO."""

# ── Assemble articles ─────────────────────────────────────────────────────────

articles = [
    {
        "id": 234, "title": "Référencement Naturel : Guide Complet 2026 (SEO Débutant à Expert)",
        "seoTitle": "Référencement Naturel 2026 : guide complet débutant à expert",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "referencement naturel, seo referencement naturel, guide referencement naturel 2026",
        "meta": "Référencement naturel 2026 : guide complet des 4 piliers (technique, contenu, autorité, UX), 10 étapes débutant, facteurs de classement Google et SEO local.",
        "image": "https://seo-true.com/og-image.png", "body": P8, "date": date_at(7), "views": 0,
        "faq": [
            {"question": "Combien de temps pour voir les résultats du référencement naturel ?", "answer": "3 à 6 mois pour les premiers classements sur des mots-clés peu compétitifs, 6 à 12 mois pour des résultats significatifs. La vitesse dépend de l'autorité du domaine, de la qualité du contenu et de la concurrence."},
            {"question": "Le référencement naturel est-il gratuit ?", "answer": "Le trafic organique ne coûte rien par clic. Mais le SEO demande du temps, des outils (50 à 300 €/mois) et/ou une agence. 'Gratuit' signifie sans coût par clic — pas sans investissement."},
            {"question": "Peut-on faire du référencement naturel soi-même ?", "answer": "Oui — un solo peut gérer son SEO avec GSC (gratuit), un outil de rédaction IA et 5h/semaine. Les résultats sont plus lents mais réels."}
        ]
    },
    {
        "id": 235, "title": "Google Analytics 4 : Guide Complet 2026 (Configuration, Rapports, KPIs)",
        "seoTitle": "Google Analytics 4 Guide Complet 2026 : configuration + KPIs",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "google analytics 4, ga4 configuration, google analytics 4 guide, ga4 2026",
        "meta": "Google Analytics 4 2026 : installation, configuration e-commerce, 8 rapports essentiels SEO, KPIs, liaison GSC et Consent Mode v2.",
        "image": "https://seo-true.com/og-image.png", "body": P9, "date": date_at(5), "views": 0,
        "faq": [
            {"question": "GA4 est-il gratuit ?", "answer": "Oui, totalement gratuit pour les volumes standards (moins de 1 million d'événements par mois). GA4 360 (version enterprise payante) existe pour les très grands volumes."},
            {"question": "Comment connecter GA4 à Google Search Console ?", "answer": "Admin GA4 → Liens → Search Console → Associer propriété → Choisir votre site GSC. L'association active le rapport Search Console dans GA4 sous Acquisition."}
        ]
    },
    {
        "id": 236, "title": "Google Tag Manager : Guide Complet 2026 (Installation, Balises, Triggers)",
        "seoTitle": "Google Tag Manager Guide Complet 2026 : installation + balises",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "google tag manager, gtm guide, google tag manager installation, balises gtm, gtm 2026",
        "meta": "Google Tag Manager 2026 : installation en 5 min, 4 concepts clés (tag/trigger/variable/dataLayer), 12 tags essentiels, mode Aperçu et Consent Mode v2.",
        "image": "https://seo-true.com/og-image.png", "body": P10, "date": date_at(4), "views": 0,
        "faq": [
            {"question": "GTM ralentit-il le site ?", "answer": "Marginalement — le snippet GTM est asynchrone et ne bloque pas le rendu. L'impact sur le LCP est inférieur à 50ms dans la plupart des configurations."},
            {"question": "Faut-il GTM si on utilise WordPress avec des plugins de tracking ?", "answer": "GTM est recommandé même sur WordPress. Il centralise tous les scripts, permet le versioning, et donne le Consent Mode en un seul endroit."}
        ]
    },
    {
        "id": 237, "title": "IA SEO : Comment l'Intelligence Artificielle Révolutionne le Référencement 2026",
        "seoTitle": "IA SEO 2026 : comment l'IA révolutionne le référencement",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "ia seo, intelligence artificielle seo, seo ia 2026, chatgpt seo, ia pour le referencement",
        "meta": "IA SEO 2026 : Google AI Overviews, outils IA (brief, rédaction, audit), GEO, agents autonomes et 5 règles pour éviter la pénalité HCU.",
        "image": "https://seo-true.com/og-image.png", "body": P11, "date": date_at(3), "views": 0,
        "faq": [
            {"question": "Google pénalise-t-il le contenu IA ?", "answer": "Non — Google pénalise le contenu sans valeur, qu'il soit humain ou IA. Un article IA avec E-E-A-T, auteur identifiable, sources vérifiées et expérience démontrée passe HCU sans problème."},
            {"question": "ChatGPT peut-il faire du keyword research ?", "answer": "Partiellement — pour générer des idées et les regrouper sémantiquement, oui. Pour les volumes et la difficulté réels, non : toujours valider avec Ahrefs ou Semrush."}
        ]
    },
    {
        "id": 238, "title": "SEO pour Débutants : Les 10 Premières Actions à Faire",
        "seoTitle": "SEO pour Débutants : 10 premières actions (guide 2026)",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "seo debutant, apprendre seo, debuter seo, seo pour les nuls, premiers pas seo",
        "meta": "SEO pour débutants : les 10 premières actions dans le bon ordre — GSC, audit, cocon sémantique, pilier, clusters, title/meta, maillage et premiers backlinks.",
        "image": "https://seo-true.com/og-image.png", "body": C15, "date": date_at(8), "views": 0, "faq": None
    },
    {
        "id": 239, "title": "Référencement Google Gratuit : 7 Techniques Sans Budget",
        "seoTitle": "Référencement Google Gratuit 2026 : 7 techniques sans budget",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "referencement google gratuit, seo gratuit, referencement naturel gratuit, techniques seo gratuites",
        "meta": "7 techniques de référencement Google gratuit : GSC, title/meta, schema markup, maillage interne, GBP, Bing WMT et IndexNow. 0 € d'abonnement requis.",
        "image": "https://seo-true.com/og-image.png", "body": C16, "date": date_at(9), "views": 0, "faq": None
    },
    {
        "id": 240, "title": "Google Analytics 4 : Configuration E-Commerce (Guide Pas à Pas)",
        "seoTitle": "GA4 E-Commerce : configuration pas à pas (GTM + Shopify)",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "google analytics 4 ecommerce, ga4 ecommerce configuration, enhanced ecommerce ga4",
        "meta": "Configuration GA4 e-commerce : événements enhanced (view_item, add_to_cart, purchase), implémentation GTM, Shopify, WooCommerce et validation.",
        "image": "https://seo-true.com/og-image.png", "body": C17, "date": date_at(6), "views": 0, "faq": None
    },
    {
        "id": 241, "title": "Rapports GA4 : 8 Rapports Essentiels pour Piloter votre SEO",
        "seoTitle": "Rapports GA4 2026 : 8 rapports essentiels pour le SEO",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "rapports ga4, ga4 rapports seo, google analytics 4 rapports, tableau bord ga4",
        "meta": "8 rapports GA4 essentiels pour le SEO : acquisition organique, Search Console croisé, pages engagement, conversions, entonnoirs et comparaison de dates.",
        "image": "https://seo-true.com/og-image.png", "body": C18, "date": date_at(5), "views": 0, "faq": None
    },
    {
        "id": 242, "title": "Google Tag Manager : Installer le Tag Google Analytics 4 (Tutoriel)",
        "seoTitle": "GTM + GA4 : tutoriel installation complet (10 min)",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "google tag manager google analytics 4, gtm ga4 installation, installer ga4 gtm",
        "meta": "Tutoriel : installer GA4 via GTM en 10 min — création du tag, déclencheur All Pages, validation Aperçu, publication et paramètres avancés.",
        "image": "https://seo-true.com/og-image.png", "body": C19, "date": date_at(4), "views": 0, "faq": None
    },
    {
        "id": 243, "title": "Balises GTM : 12 Tags Essentiels pour le Tracking Marketing",
        "seoTitle": "Balises GTM 2026 : 12 tags essentiels (configuration exacte)",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "balises gtm, tags gtm, google tag manager balises, tracking marketing gtm",
        "meta": "12 balises GTM essentielles : GA4, Meta Pixel, Google Ads, scroll depth, formulaires, heatmaps, Consent Mode v2, schema et IndexNow.",
        "image": "https://seo-true.com/og-image.png", "body": C20, "date": date_at(3), "views": 0, "faq": None
    },
    {
        "id": 244, "title": "ChatGPT et SEO : Comment Utiliser l'IA pour le Référencement",
        "seoTitle": "ChatGPT SEO 2026 : comment utiliser l'IA pour le référencement",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "chatgpt seo, chatgpt referencement, ia pour seo, utiliser chatgpt seo",
        "meta": "ChatGPT et SEO 2026 : usages validés (clustering, brief, rédaction, title, meta, schema) et 5 pièges à éviter. Comparatif Claude vs GPT pour la rédaction FR.",
        "image": "https://seo-true.com/og-image.png", "body": C21, "date": date_at(2), "views": 0, "faq": None
    },
    {
        "id": 245, "title": "GEO — Generative Engine Optimization : Être Cité par les IA en 2026",
        "seoTitle": "GEO Generative Engine Optimization 2026 : être cité par les IA",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "geo seo, generative engine optimization, optimisation ia seo, etre cite ia, perplexity chatgpt seo",
        "meta": "GEO 2026 : 7 facteurs de citabilité IA, llms.txt, schema markup, autorité topique pour ChatGPT, Perplexity et Google AI Overviews.",
        "image": "https://seo-true.com/og-image.png", "body": C22, "date": date_at(1), "views": 0, "faq": None
    },
]

out_path = os.path.join(BASE, "article-batch3a.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(articles, f, ensure_ascii=False, indent=2)

print(f"Written {len(articles)} articles to {out_path}")
for a in articles:
    print(f"  {a['id']}: {a['title'][:60]}")
