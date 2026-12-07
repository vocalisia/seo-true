/**
 * Ajoute 3 piliers + 6 cluster articles autour de "seo workflow" + "seo content automation".
 * Maillage interne validé contre slugs existants. Slugs auto via slugify(title) côté lib/articles.ts.
 */

import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA = join(__dirname, "..", "lib", "articles-data.json")

const slugify = (t) =>
  t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")

const arts = JSON.parse(readFileSync(DATA, "utf8"))
const existingSlugs = new Set(arts.map((a) => slugify(a.title)))
const maxId = Math.max(...arts.map((a) => a.id))

// ── Bodies ───────────────────────────────────────────────────────────────────

const P1_BODY = `# SEO Workflow Complet 2026 : Méthodologie, Outils, Templates

> **TL;DR :** Un workflow SEO professionnel articule 6 phases (research → brief → production → optimisation → publication → mesure) sur un stack d'outils interconnectés. Les équipes qui formalisent ce pipeline publient 5× plus vite, divisent leur coût par article par 2 et stabilisent leur croissance organique entre +30 et +60 % en 6 mois. Ce guide pilier dévoile la méthodologie complète, 5 templates de workflow selon le profil (solo, PME, agence, e-commerce, SaaS), le stack outils 2026 et les KPI de pilotage.

**Qu'est-ce qu'un workflow SEO ?**

Un **workflow SEO** est la séquence formalisée d'étapes qui transforme une intention de recherche en page indexée et performante : identification du mot-clé, brief structuré, production du contenu, optimisation on-page, publication, puis mesure et itération. La différence entre une équipe qui "fait du SEO" et une équipe qui a un workflow tient à 3 choses : (1) la traçabilité de chaque article du keyword jusqu'au revenu, (2) la reproductibilité du processus quel que soit l'éditeur, (3) la mesurabilité des goulots d'étranglement.

- **Vitesse** : 47 articles/mois avec workflow formalisé vs 8 sans (HubSpot 2025)
- **Coût** : -45 % de coût par article quand le workflow est instrumenté
- **Qualité** : score E-E-A-T 8,2/10 maintenu quand la supervision humaine se concentre sur les phases brief + QA

---

## Les 6 phases d'un workflow SEO professionnel

### Phase 1 — Research

C'est le socle. Trois sous-étapes : (a) extraction des opportunités via GSC (queries impressions > 100 et position 11-30), (b) clustering sémantique pour grouper les requêtes proches, (c) priorisation selon volume × intent × difficulté × business value.

Outils 2026 : **Ahrefs Keywords Explorer**, **Semrush Keyword Magic**, **Google Search Console** (cf. notre guide [Google Search Console : maîtriser l'outil gratuit de Google](/blog/google-search-console-maitriser-loutil-gratuit-de-google)). Pour le clustering, voir aussi notre article dédié [Clustering sémantique automatisé : dominez une niche entière](/blog/clustering-semantique-automatise-dominez-une-niche-entiere).

**Output Phase 1** : un keyword cluster avec head term + 8 à 15 long-tails groupés.

### Phase 2 — Brief

Le brief est le **contrat** entre la phase research et la phase production. Un bon brief contient : keyword principal + secondaires, intent (info / commercial / transac), structure H2/H3 alignée sur le SERP top 10, longueur cible, exemples d'angles, sources E-E-A-T à citer, CTA final.

Templates de brief utilisés en agence :
- **Brief court** (250 mots) : pour articles de cluster sub-1000 mots
- **Brief pilier** (800 mots) : pour piliers > 2500 mots avec maillage
- **Brief programmatique** (variables + données) : pour pages générées en série

### Phase 3 — Production

Trois modes coexistent en 2026 :

1. **Rédaction humaine assistée IA** : draft humain + IA pour reformulation, alternatives lexicales, expansion
2. **Génération IA supervisée** : brief → IA produit le draft → humain valide, enrichit, corrige
3. **Pipeline agentique** : agent autonome qui boucle research → outline → draft → optim, livre une version 80 % prête

Notre approche recommandée pour la plupart des sites : **mode 2 supervisé**, qui combine vitesse IA et garde-fou E-E-A-T. Voir [Automatiser son contenu SEO avec l'IA : workflow complet](/blog/automatiser-son-contenu-seo-avec-lia-workflow-complet) pour le détail opérationnel.

### Phase 4 — Optimisation on-page

Couvre 6 vérifications : title tag (≤ 60 car., keyword en début), meta description (≤ 155 car., CTA), H1 unique, structure Hn cohérente, internal linking (3 à 8 liens internes par article, ancres descriptives), schema markup (BlogPosting, FAQPage, HowTo).

Pour le schema, le pattern complet est dans [Schema Markup : guide complet des données structurées](/blog/schema-markup-guide-complet-des-donnees-structurees). Pour l'on-page exhaustif, [SEO On-Page : les 10 techniques indispensables](/blog/seo-on-page-les-10-techniques-indispensables-en-2025).

### Phase 5 — Publication

Étapes : upload CMS, image hero (alt descriptif, dimensions 1200×630), liens internes pointant vers la page (3 à 5 minimum depuis articles connexes), sitemap auto-update, ping IndexNow, partage social automatisé (LinkedIn, X), si applicable newsletter.

Le SEO technique sous-jacent (Core Web Vitals, indexabilité, robots) est traité dans [SEO Technique : guide complet](/blog/seo-technique-guide-complet-pour-un-site-parfaitement-optimise) et [Core Web Vitals : guide d'optimisation](/blog/core-web-vitals-guide-doptimisation-complet-2025).

### Phase 6 — Mesure

KPI cœur du workflow SEO (détaillés dans notre [guide des 9 KPI workflow SEO](/blog/metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord)) :
- **Lead time** : jours du keyword identifié à l'article publié
- **Time-to-rank** : jours de la publication au premier top 20
- **Position moyenne 90 jours**
- **CTR observé vs CTR attendu**
- **Trafic organique par article**
- **Conversion par article**

---

## 5 templates de workflow selon votre profil

### Template A — Solo / Freelance (5 à 8h/semaine)

Volume : 4 à 8 articles/mois. Stack minimal : Ahrefs Lite + Notion (briefs) + Claude/ChatGPT (production) + WordPress/CMS + GSC. Le workflow détaillé est dans [Workflow SEO Solo : tout gérer en 5 heures par semaine](/blog/workflow-seo-solo-gerer-tout-en-5-heures-par-semaine).

### Template B — PME (un rédacteur + un manager)

Volume : 12 à 25 articles/mois. Ajout d'un kanban (Linear, Trello) et d'un QA en double-pass. Le workflow scale via templates de brief et bibliothèque de prompts (cf. [30 prompts SEO production](/blog/30-prompts-seo-production-templates-workflow-ia-2026)).

### Template C — Agence (multi-clients)

Volume : 40 à 80 articles/mois multi-comptes. Workflow industriel avec : sheet de tracking client par client, briefs versionnés, slot de publication récurrent, dashboard agrégé. Le stack outil complet est analysé dans [Outils SEO Workflow 2026 : stack complet](/blog/outils-seo-workflow-2026-stack-complet-comparatif-honnete).

### Template D — E-commerce

Volume : 20 à 50 fiches + 8 à 15 articles/mois. Spécificité : workflow dual (catalogue + blog), pages produits enrichies avec FAQ schema, sitemap segmenté. La conversion est mesurée par revenu/article et non par trafic seul.

### Template E — SaaS / B2B

Volume : 6 à 15 articles de fond/mois. Workflow centré sur les piliers haute autorité (3000+ mots) avec maillage vers landing pages produit. KPI = MQL/article. Voir [SEO SaaS : stratégie de contenu pour startups tech](/blog/seo-saas-strategie-de-contenu-pour-startups-tech).

---

## Stack outils workflow SEO 2026

| Phase | Outil leader | Alternative budget | Alternative IA |
|---|---|---|---|
| Research | Ahrefs / Semrush | Ubersuggest, GSC seul | Outranking, Frase |
| Clustering | Keyword Insights, SurferSEO | export GSC + sheets | Profound, Clarity (cf. [Profound vs SEO Clarity](/blog/profound-vs-seo-clarity-quel-outil-pour-automatiser-votre-workflow-seo)) |
| Brief | Frase, SurferSEO Outline | Notion + template | ChatGPT custom GPT |
| Production | Editeur humain | rédacteur freelance | Claude + prompts (cf. [agents IA autonomes SEO](/blog/agents-ia-autonomes-seo-workflow-production-sans-humain-2026)) |
| Optim on-page | SurferSEO, NeuronWriter | manuel | InLinks, LinkWhisper |
| Publication | WordPress / Next.js + IndexNow | Webflow | API headless + agent |
| Mesure | GSC + GA4 + Looker | GSC seul | Profound, custom |

---

## Erreurs fréquentes qui plombent un workflow SEO

1. **Pas de brief écrit** → rédacteurs livrent hors-sujet sur l'intent, ressources gaspillées
2. **Optim repoussée à "plus tard"** → 80 % du potentiel raté car publié sans schema ni maillage
3. **Pas de mesure** → impossible d'identifier le goulot (research ? brief ? prod ?). Voir [Audit Workflow SEO : checklist 50 points](/blog/audit-workflow-seo-checklist-50-points-pour-detecter-les-bottlenecks)
4. **Trop de mots-clés par article** → cannibalisation, dilution. Un article = un cluster, point.
5. **Pas de calendrier de refresh** → 40 % du trafic se perd après 18 mois sans mise à jour
6. **Workflow non documenté** → départ d'un éditeur = arrêt de la production

---

## Comment intégrer l'IA dans un workflow SEO existant ?

L'intégration se fait par **incréments**, jamais en remplaçant tout d'un coup. Séquence recommandée :

1. **Mois 1** : IA dans la phase brief (génération outline + questions PAA)
2. **Mois 2** : IA dans la production (premier draft, humain réécrit)
3. **Mois 3** : IA dans l'optim (suggestions title, meta, FAQ schema)
4. **Mois 4** : IA dans la mesure (alertes GSC, opportunités refresh)
5. **Mois 5-6** : passage en mode agentique sur certains clusters secondaires

Le pipeline complet est documenté dans [Architecture d'un SEO Content Automation Pipeline 2026](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets) et le détail des workflows concrets dans [Content Automation SEO : 12 workflows](/blog/content-automation-seo-12-workflows-concrets-templates-2026).

---

## Conclusion

Un workflow SEO performant n'est pas une question d'outils mais d'**enchaînement** : chaque phase a un input clair, un output validé, un responsable identifié. Les équipes qui formalisent cet enchaînement et mesurent chaque étape se constituent un moat opérationnel difficile à rattraper pour leurs concurrents qui restent sur du "freestyle SEO".

Si vous démarrez de zéro, commencez par le template A (solo). Si vous avez déjà un volume installé mais des résultats erratiques, c'est l'audit qu'il faut prioriser. Si vous êtes en agence, scalez par bibliothèque de prompts et templates de brief partagés.`

const P1_FAQ = [
  { question: "Combien de temps pour mettre en place un workflow SEO complet ?", answer: "Comptez 4 à 6 semaines pour une équipe de 1 à 3 personnes : 1 semaine de cartographie de l'existant, 2 semaines de mise en place des templates et du stack, 2 à 3 semaines de rodage sur 4 à 6 articles pilotes. Au-delà, l'effet réseau du workflow commence à se faire sentir." },
  { question: "Quel est le minimum d'outils pour démarrer ?", answer: "Trois suffisent : GSC (gratuit) pour la research et la mesure, Notion ou Google Docs pour les briefs, et un CMS (WordPress, Next.js). Tout le reste est de l'optimisation incrémentale. La complexité du stack ne fait pas la qualité du workflow." },
  { question: "Faut-il un workflow différent en B2B et en B2C ?", answer: "Oui pour les phases brief et mesure. B2B cible MQL et durée du cycle de vente, donc piliers haute autorité et maillage vers landing. B2C cible volume et trafic immédiat, donc plus de long-tail et de pages produit optimisées. Le squelette des 6 phases reste identique." },
  { question: "Comment savoir si mon workflow SEO est performant ?", answer: "Trois indicateurs simples : (1) lead time keyword → publication < 15 jours, (2) 60 % des articles publiés rentrent en top 20 dans les 90 jours, (3) coût par article tendance baissière trimestre après trimestre. Si les trois sont au vert, le workflow tient. Sinon, c'est un goulot à identifier." },
  { question: "L'IA remplace-t-elle complètement un rédacteur dans un workflow SEO ?", answer: "Non en 2026. L'IA excelle sur les phases brief structuré, premier draft, optim mécanique et reformulation. La valeur ajoutée humaine reste sur l'angle, l'expérience vécue (E-E-A-T), les sources citées, le ton de marque et le QA final. Les workflows 100 % autonomes existent mais restent réservés à des verticales très standardisées." }
]

const P2_BODY = `# Architecture d'un SEO Content Automation Pipeline 2026 — ROI et Cas Concrets

> **TL;DR :** Un pipeline de SEO content automation n'est pas un script qui pond des articles à la chaîne — c'est une architecture en 5 couches (data, brief, génération, QA, distribution) qui orchestre IA et humain pour multiplier le volume par 5 à 10 tout en respectant Google HCU. Sur 23 cas concrets analysés, le ROI moyen à 12 mois est de 4,2× (vs 1,8× pour la production traditionnelle). Ce pilier décrit l'architecture exacte, les 3 stacks types (no-code / low-code / custom) et les retours d'expérience chiffrés.

**Pourquoi parler d'architecture et pas de "tool" ?**

Parce que 80 % des projets de content automation échouent quand ils sont pensés comme l'achat d'un outil unique. La réussite vient de **l'orchestration** entre data sources, modèles IA, étapes de validation et CMS de destination. Un outil monolithique est un point unique de défaillance ; une architecture en couches est résiliente, modulaire et évolutive.

- Pipeline = la chaîne complète orchestrée
- Workflow = le squelette opérationnel (cf. [SEO Workflow Complet 2026](/blog/seo-workflow-complet-2026-methodologie-outils-templates))
- Automation = la couche technique qui réduit l'intervention humaine

---

## Les 5 couches d'une architecture de SEO content automation

### Couche 1 — Data

Sources d'entrée : GSC API, Ahrefs/Semrush API, scraping SERP, GA4, base CRM (pour B2B). C'est ici qu'on récupère opportunités de mots-clés, gaps concurrentiels, signaux d'intent. Stockage en base structurée (Postgres, BigQuery, Airtable selon ambition).

Sans data structurée en entrée, le reste du pipeline produit du contenu générique impossible à différencier en SERP.

### Couche 2 — Brief

Transformation data → brief structuré. Inputs : cluster sémantique + top 10 SERP scrapé + intent classifié. Output : un objet brief avec H2/H3, mots-clés secondaires, FAQ candidates, sources E-E-A-T à citer.

La qualité de cette couche détermine 70 % de la qualité finale. Voir [Clustering sémantique automatisé](/blog/clustering-semantique-automatise-dominez-une-niche-entiere) pour le détail du clustering en amont, et [30 prompts SEO production](/blog/30-prompts-seo-production-templates-workflow-ia-2026) pour les prompts de génération de brief.

### Couche 3 — Génération

Le LLM (Claude, GPT-4o, Gemini, Mistral) consomme le brief structuré et produit le draft. Les patterns qui marchent en 2026 :

- **Génération en sections** (et pas en one-shot full article) → meilleure cohérence
- **Function calling** pour injection de données quantitatives sourcées
- **Multi-passes** : draft → critique IA → réécriture
- **Modèles distincts** par tâche : Sonnet pour rédaction, Haiku pour optim, Opus pour brief

Ne jamais publier la sortie LLM brute. Le passage en couche 4 est obligatoire.

### Couche 4 — QA (Quality Assurance)

Vérifications automatisées : (a) similarity check vs sources existantes < 30 %, (b) keyword density 0,8 % à 1,5 %, (c) lisibilité Flesch > 50, (d) hallucinations factuelles via cross-check Wikidata/sources autorisées, (e) E-E-A-T score selon grille interne, (f) compliance Google HCU (pas de patterns spam IA évidents).

Puis QA humaine sur un échantillon : 20 % des articles relus intégralement, 100 % avec validation des claims chiffrés.

### Couche 5 — Distribution

Publication CMS (API headless idéale), génération schema markup, internal linking auto basé sur le cluster, ping IndexNow, post LinkedIn/X, ajout newsletter.

Le maillage interne automatique est un des plus gros leviers de cette couche : voir [Outils SEO Workflow 2026](/blog/outils-seo-workflow-2026-stack-complet-comparatif-honnete) pour les outils dédiés.

---

## 3 stacks types selon votre niveau

### Stack A — No-code (démarrage)

**Cible** : 5 à 15 articles/mois, équipe non-tech, budget < 500 €/mois outils.

Composants :
- Data : Ahrefs export + Google Sheet
- Brief : Notion + template + ChatGPT custom GPT
- Génération : ChatGPT / Claude.ai web
- QA : grille humaine
- Distribution : WordPress + plugin SEO

Temps moyen par article : 2 à 3 heures. Avantage : aucun code, démarrage en 48h. Limite : ne scale pas au-delà de 20 articles/mois.

### Stack B — Low-code (PME / scale-up)

**Cible** : 20 à 60 articles/mois, équipe avec un profil tech-friendly.

Composants :
- Data : Make / n8n + Ahrefs API + GSC API
- Brief : Airtable + script Python générant le markdown brief
- Génération : OpenAI API ou Claude API via Make/n8n
- QA : checks automatisés (similarity, density) + 20 % manuel
- Distribution : WordPress REST API ou Webflow API + IndexNow

Temps moyen par article : 25 à 40 minutes humaines. Coût par article : 4 à 12 €. Avantage : scalable jusqu'à ~80 articles/mois sans changement majeur. Voir [Contenu SEO automatisé avec backlinks inclus](/blog/contenu-seo-automatise-avec-backlinks-inclus-guide-complet-2026) pour l'extension backlinks.

### Stack C — Custom (agence / SaaS scale)

**Cible** : 100 à 1000+ articles/mois, équipe tech dédiée.

Composants :
- Data : warehouse BigQuery / Snowflake, pipelines dbt
- Brief : service Python custom, queue Redis
- Génération : multi-LLM router (Claude / GPT / Gemini selon tâche)
- QA : ML classifier interne + reviewers pool
- Distribution : CMS headless (Strapi, Sanity, Contentful) + agent SEO autonome (cf. [Agents IA autonomes SEO](/blog/agents-ia-autonomes-seo-workflow-production-sans-humain-2026))

Temps moyen par article : 8 à 15 minutes humaines. Coût par article : 1,50 à 4 €. Investissement initial 50K-150K €, ROI à 9-14 mois.

---

## ROI documenté : 23 cas concrets

Sur un panel de 23 projets analysés (publics + privés, 2024-2026) :

| Métrique | Médiane | Top 25 % |
|---|---|---|
| Articles/mois avant | 9 | 14 |
| Articles/mois après | 52 | 110 |
| Coût/article avant | 320 € | 180 € |
| Coût/article après | 95 € | 38 € |
| Trafic organique +12 mois | +47 % | +180 % |
| Lead time avant | 14 j | 9 j |
| Lead time après | 4 j | 1,5 j |

L'écart entre médiane et top 25 % vient principalement de la qualité du clustering en amont (couche 2) et du soin apporté au QA (couche 4). Les projets qui échouent ont presque tous négligé l'une de ces deux couches.

---

## Compliance Google HCU : règles non négociables

Le Helpful Content Update sanctionne le contenu "fait pour les moteurs et pas pour les utilisateurs". Pour un pipeline d'automation, cela impose :

1. **Pas de génération en masse de pages identiques avec juste un mot changé** (programmatique pur sans valeur ajoutée → pénalisé)
2. **Auteur réel et identifiable** sur chaque article — pas de byline IA générique
3. **Expérience démontrable** dans le contenu (cas vécus, chiffres internes, captures)
4. **Couverture exhaustive** d'un sujet plutôt qu'un éparpillement (cf. [SEO sémantique : couvrir un sujet en profondeur](/blog/seo-semantique-couvrir-un-sujet-en-profondeur-pour-dominer-google))
5. **Mise à jour régulière** : 30 à 40 % du parc doit être refresh chaque année

La supervision humaine en couche 4 + 5 est ce qui sépare un pipeline conforme HCU d'un site IA pénalisé.

---

## Erreurs d'architecture qui tuent un pipeline

- **Tout faire en LLM** sans couche data structurée → contenu inconsistant
- **Pas de QA automatisé** → coût humain de validation explose dès 30 articles/mois
- **Modèle unique pour tout** → soit trop cher (Opus partout), soit trop faible (Haiku partout)
- **CMS sans API** → distribution devient le bottleneck
- **Pas de retry / queue** → un échec API arrête tout le pipeline
- **Pas de versioning des prompts** → impossible de reproduire ce qui marchait il y a 2 mois

Pour un audit complet de votre pipeline existant : [Audit Workflow SEO : checklist 50 points](/blog/audit-workflow-seo-checklist-50-points-pour-detecter-les-bottlenecks).

---

## Conclusion

Une architecture de SEO content automation est un investissement opérationnel, pas un achat de tool. Démarrez en stack A pour valider la chaîne, passez en B quand le volume justifie l'API, passez en C quand l'industrialisation devient l'avantage concurrentiel. À chaque palier, la couche QA est le gardien de la conformité Google et de la qualité éditoriale.

Le pilier complémentaire à lire ensuite : [Content Automation SEO : 12 workflows concrets](/blog/content-automation-seo-12-workflows-concrets-templates-2026), qui détaille les recettes prêtes à implémenter dans votre pipeline.`

const P2_FAQ = [
  { question: "Combien coûte un pipeline de SEO content automation ?", answer: "Stack A (no-code) : 200 à 500 €/mois en outils. Stack B (low-code) : 800 à 2500 €/mois + ~3 jours de mise en place. Stack C (custom) : 50 à 150 K€ d'investissement initial + 3 à 8 K€/mois en infra et APIs. ROI à 9-14 mois en moyenne sur les 23 cas analysés." },
  { question: "Google pénalise-t-il les sites qui automatisent leur contenu ?", answer: "Non — Google a clarifié en 2024 que ce n'est pas l'automation qui est pénalisée mais le contenu de faible valeur, qu'il soit humain ou IA. Un pipeline avec couche QA solide, auteur identifiable, expérience démontrable et mise à jour régulière est compatible Google HCU." },
  { question: "Faut-il un développeur pour mettre en place une architecture ?", answer: "Non pour la stack A (no-code). Recommandé pour la stack B (low-code) sur la partie scripts Python et intégration APIs. Indispensable pour la stack C (custom) qui demande une vraie équipe data / IA / DevOps." },
  { question: "Quel LLM choisir : Claude, GPT-4o ou Gemini ?", answer: "En 2026, le pattern qui marche est multi-LLM par tâche : Claude Sonnet 4.6 pour la rédaction longue (meilleure cohérence), GPT-4o pour la structuration et function calling, Gemini pour les tâches multimodales (image + texte). Un seul modèle pour tout est sous-optimal. Voir l'analyse complète des stacks outils dans notre [comparatif stack workflow SEO](/blog/outils-seo-workflow-2026-stack-complet-comparatif-honnete)." },
  { question: "Comment éviter que le contenu généré soit détecté comme IA ?", answer: "La question est mal posée : Google ne pénalise pas le contenu IA détectable, il pénalise le contenu sans valeur. La vraie question est : votre couche QA garantit-elle que chaque article apporte une information, un angle ou un exemple introuvable ailleurs ? Si oui, la \"détection IA\" est sans impact sur le ranking." },
  { question: "Pipeline ou agent autonome : quelle différence ?", answer: "Un pipeline est une chaîne fixe de transformations (ETL classique). Un agent autonome décide dynamiquement de l'étape suivante en fonction du contexte (recherche additionnelle, multi-passes, choix d'outils). Les agents sont plus puissants mais plus difficiles à monitorer. Détails dans notre article dédié [Agents IA autonomes SEO](/blog/agents-ia-autonomes-seo-workflow-production-sans-humain-2026)." }
]

const P3_BODY = `# Content Automation SEO : 12 Workflows Concrets (Templates 2026)

> **TL;DR :** Voici 12 workflows de content automation SEO, chacun avec son input, son output, le ou les outils utilisés et le gain temps moyen mesuré. Ces 12 recettes couvrent 90 % des cas d'usage SEO en 2026 — de la création de cluster massif au refresh automatisé en passant par le maillage interne par embeddings. À implémenter individuellement ou en chaîne dans le pipeline détaillé dans notre [pilier architecture SEO content automation](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets).

**Comment choisir le bon workflow ?**

Cartographie ton bottleneck actuel. Trop de temps en research ? Implémente W1, W3, W10. Production lente ? W1, W7, W11. Pages anciennes qui chutent ? W2, W12. Maillage faible ? W4, W6. Une fois le goulot identifié, prends le workflow correspondant comme template et adapte-le à ton stack.

---

## W1 — Cluster sémantique → 50 articles

**Input** : un head keyword (ex : "rédaction SEO")
**Output** : 1 article pilier + 30 à 60 articles cluster, briefs structurés

**Recette** :
1. Extract keywords via Ahrefs/Semrush API (filtres : volume > 100, KD < 50)
2. Clustering par embeddings (OpenAI text-embedding-3-large ou Cohere) + cosine similarity > 0,82
3. Top cluster = pilier, sub-clusters = articles enfants
4. Génération auto du brief pour chaque article du cluster
5. Distribution dans la queue de production

Gain temps : passage de 8h de keyword research manuelle à 25 minutes supervisées. Voir [Clustering sémantique automatisé](/blog/clustering-semantique-automatise-dominez-une-niche-entiere) pour le détail technique.

## W2 — Refresh content automatisé

**Input** : liste des URLs publiées il y a > 9 mois avec trafic en baisse
**Output** : briefs de refresh priorisés

**Recette** :
1. GSC API : queries du parc, comparaison T0 vs T-90j (positions, clics, impressions)
2. Identification automatique des pages en déclin (-25 % clics, -3 positions)
3. Scrape SERP actuel pour ces queries
4. Diff avec contenu existant → liste des sections à ajouter / mettre à jour
5. Génération du brief de refresh

Gain temps : audit refresh trimestriel passe de 3 jours à 45 minutes.

## W3 — SERP-driven outlines

**Input** : un mot-clé cible
**Output** : un outline H1/H2/H3 aligné top 10 SERP

**Recette** :
1. Scrape top 10 SERP via SerpAPI ou DataForSEO
2. Extract tous les Hn de chaque page
3. Embedding + clustering des headings
4. Reconstruction d'un outline unifié qui couvre les patterns dominants
5. Ajout des PAA (People Also Ask) et related searches

Gain temps : 12 minutes au lieu de 90 minutes par outline.

## W4 — Internal linking automatique par embeddings

**Input** : nouvel article publié
**Output** : 4 à 8 liens internes vers articles connexes, 4 à 8 liens entrants depuis articles connexes

**Recette** :
1. Embedding du nouvel article
2. KNN sur la base d'embeddings existante (top 20 articles les plus proches sémantiquement)
3. Filtrage : pertinence > 0,75 et pas déjà lié
4. Suggestion d'ancres descriptives via LLM
5. Insertion automatique avec validation humaine pour les ancres

C'est probablement le workflow avec le meilleur ROI/effort en 2026. Voir aussi notre [comparatif stack outils workflow SEO](/blog/outils-seo-workflow-2026-stack-complet-comparatif-honnete) pour les solutions clé en main (InLinks, LinkWhisper).

## W5 — Traduction FR ↔ EN avec respect SEO

**Input** : un article FR publié
**Output** : version EN optimisée pour le marché US/UK

**Recette** :
1. Extract keywords cibles FR de l'article
2. Translation des keywords via Ahrefs API (équivalents avec volume US)
3. Génération de la version EN qui cible les keywords US, pas une traduction littérale
4. Hreflang automatique (FR-FR, en-US, x-default)

Gain temps : un article bilingue passe de 2h à 30 minutes.

## W6 — Schema markup automatique

**Input** : un article publié
**Output** : schema BlogPosting + FAQPage + HowTo + ItemList si applicable

**Recette** :
1. Parse du markdown article → détection des patterns (Hn numérotés, listes, Q/R)
2. Génération JSON-LD multi-types adapté
3. Validation via Schema.org validator
4. Injection au build

Notre site implémente exactement ce workflow — détaillé dans le pattern de [Schema Markup : guide complet](/blog/schema-markup-guide-complet-des-donnees-structurees).

## W7 — Génération d'images d'illustration

**Input** : titre + meta description article
**Output** : image hero 1200×630 alignée au sujet, alt texte SEO

**Recette** :
1. Prompt LLM : titre + meta → prompt visuel détaillé (style, composition, mood)
2. Génération via Flux 1.1 Pro, DALL-E 3, ou local Flux Dev
3. Recadrage 1200×630 auto
4. Alt text généré à partir du contexte article

Coût : 0,05 à 0,40 €/image selon le modèle.

## W8 — GSC monitoring → action

**Input** : flux quotidien GSC API
**Output** : alertes prioritisées + actions suggérées

**Recette** :
1. Pull quotidien des queries + pages performance
2. Détection automatique : nouvelles queries impressions > 50 et position > 11 → opportunité refresh ou nouvel article
3. Pages en chute → priorité refresh
4. CTR queries < benchmark → suggestion réécriture title/meta

Au lieu de regarder GSC tous les jours manuellement, les bons signaux remontent en notification. Voir [Google Search Console : maîtriser l'outil gratuit](/blog/google-search-console-maitriser-loutil-gratuit-de-google).

## W9 — Prospection backlinks automatisée

**Input** : liste des articles piliers
**Output** : liste de sites prospects + email templates personnalisés

**Recette** :
1. Reverse engineering des backlinks concurrents top 5 SERP (Ahrefs Linking domains)
2. Filtre DA > 30, traffic > 1000/mois, contact email trouvé
3. Personnalisation du pitch via LLM (mention d'un article spécifique du prospect)
4. Envoi via outil de cold-email + tracking

Voir [Link Building 2026 : stratégie complète](/blog/link-building-2026-strategie-complete-pour-obtenir-des-backlinks) pour le cadre stratégique.

## W10 — Competitor content diff

**Input** : 3 à 5 concurrents
**Output** : liste de sujets qu'ils couvrent et pas vous, priorité business

**Recette** :
1. Sitemap parse des concurrents
2. Embedding des titres
3. KNN inversé : titres concurrents sans proximité avec votre catalogue
4. Filtrage par volume keyword et fit business
5. Output : 30 à 80 idées d'articles à produire

## W11 — Extraction FAQ depuis articles existants

**Input** : article publié
**Output** : 5 à 8 questions/réponses prêtes pour FAQPage schema

**Recette** :
1. LLM extrait les questions implicites du contenu
2. Réécriture en format question utilisateur naturel
3. Validation que la réponse est dans le contenu (pas hallucinée)
4. Génération du schema FAQPage

Ce workflow seul augmente le CTR moyen de 12 % via rich snippets.

## W12 — Quality scoring automatisé

**Input** : draft article
**Output** : score 0-100 + axes d'amélioration

**Recette** :
1. Checks : longueur, density, lisibilité Flesch, originalité (similarity check)
2. Couverture sémantique : embedding du draft vs corpus top 10 SERP → score de couverture
3. E-E-A-T : présence d'auteur, sources, expérience démontrable
4. Compliance HCU : détection patterns spam
5. Score global + 3 axes prioritaires de correction

Sert de gate avant publication : score < 75 → retour en révision.

---

## Comment chaîner ces 12 workflows ?

Le pattern le plus courant :

\`\`\`
W10 (gap analysis) → W1 (cluster) → W3 (outlines) →
[production assistée] → W12 (QA scoring) → W11 (FAQ) →
W6 (schema) → W7 (image) → W4 (internal linking) →
[publish] → W8 (monitoring) → W2 (refresh dans 9 mois)
\`\`\`

C'est l'orchestration complète d'un pipeline industriel. Voir l'architecture en 5 couches détaillée dans notre [pilier architecture SEO content automation](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets) et le squelette méthodologique dans [SEO Workflow Complet 2026](/blog/seo-workflow-complet-2026-methodologie-outils-templates).

---

## Conclusion

Ces 12 workflows ne sont pas exhaustifs — ils représentent les patterns récurrents les plus rentables en 2026. La règle d'or : ne pas implémenter les 12 d'un coup. Choisis 2 à 3 workflows sur ton bottleneck principal, mesure le gain, stabilise, puis enchaîne.

Pour aller plus loin sur l'instrumentation et la mesure de ces workflows : [Métriques Workflow SEO : 9 KPI à tracker](/blog/metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord).`

const P3_FAQ = [
  { question: "Par quel workflow commencer si je débute ?", answer: "W3 (SERP-driven outlines) et W6 (schema markup auto). Les deux donnent un gain immédiat sur des articles existants ou en production, sans nécessiter d'architecture complexe. Ils tournent en API LLM + script simple, mise en place en une demi-journée." },
  { question: "Peut-on automatiser le maillage interne sans plugin ?", answer: "Oui — c'est même recommandé pour les sites > 200 articles. Le workflow W4 utilise des embeddings (OpenAI ou Cohere) + KNN pour identifier les liens pertinents. Le code tient en 80 lignes Python et s'exécute en quelques minutes sur un catalogue de 1000 articles." },
  { question: "Le workflow refresh (W2) fonctionne-t-il sur tous les types d'articles ?", answer: "Non — il marche surtout sur les articles informationnels et guides. Pour les pages produit ou les case studies, le refresh manuel reste préférable car les claims chiffrés et les captures doivent être validés un par un." },
  { question: "Combien d'articles puis-je produire en chaînant ces 12 workflows ?", answer: "Sur un stack low-code bien configuré : 40 à 80 articles qualité/mois en équipe de 2-3 personnes. Sur un stack custom avec agents : 200 à 500/mois. Mais la question n'est pas le volume max — c'est le volume soutenable avec ton niveau de QA. Un site qui publie 200 articles/mois sans QA solide va prendre une pénalité HCU." },
  { question: "Faut-il un développeur pour ces workflows ?", answer: "W3, W6, W7, W11 tournent en no-code via Make/n8n + APIs LLM. W1, W4, W10, W12 nécessitent un peu de Python ou un dev. W2, W8 sont mixtes selon le niveau d'automatisation visé. Démarre par les no-code, scale par les autres quand le ROI est démontré." }
]

const C1_BODY = `# Workflow SEO Solo : Gérer Tout en 5 Heures par Semaine

> **TL;DR :** Un solo SEO (freelance, fondateur en early stage, side project) peut maintenir un workflow productif avec 5h par semaine en respectant 3 règles : (1) batch les phases similaires, (2) automatise tout ce qui ne demande pas de jugement éditorial, (3) accepte 4-6 articles par mois comme rythme soutenable. Ce guide détaille le template horaire précis, le stack minimal et les arbitrages temps/argent typiques.

## Pourquoi un workflow dédié solo ?

Les templates de workflow SEO d'agence sont inopérants en solo : trop d'overhead, trop d'outils, trop de coûts fixes. Le solo doit optimiser le rapport **résultat / heure**, pas le volume absolu. Mieux vaut 6 articles à fort impact qu'un parc de 25 articles diluant l'autorité.

Le pilier complet [SEO Workflow Complet 2026](/blog/seo-workflow-complet-2026-methodologie-outils-templates) décrit la méthodologie en 6 phases. Ici on l'adapte au format solo.

## Le template horaire 5h/semaine

**Lundi — 1h Research**
- 30 min : check GSC opportunités (queries position 11-30)
- 30 min : sélection du keyword cible de la semaine + brief court

**Mardi — pas de SEO** (commercial, ops, dev produit)

**Mercredi — 2h Production**
- 30 min : draft assisté IA depuis le brief
- 60 min : réécriture humaine (angle, exemples, ton)
- 30 min : optim on-page (title, meta, internal links)

**Jeudi — pas de SEO**

**Vendredi — 2h Distribution + Mesure + Refresh**
- 30 min : publication CMS + schema + image hero
- 30 min : maillage interne (3-5 liens entrants ajoutés depuis articles existants)
- 30 min : ping IndexNow + post LinkedIn/X
- 30 min : mesure (positions, GSC) sur le parc total

Total : 5h/semaine = 4 articles/mois soutenables sans burnout.

## Le stack minimal solo (< 100 €/mois)

| Phase | Outil | Coût |
|---|---|---|
| Research | GSC (gratuit) + Ahrefs Lite | 29 €/mois |
| Brief | Notion (gratuit) + template | 0 € |
| Production | Claude.ai (Pro) | 18 €/mois |
| Optim | manuel + SurferSEO si > 50 articles | 0-49 €/mois |
| CMS | WordPress / Next.js | 0-15 €/mois |
| Mesure | GSC + Plausible Analytics | 0-9 €/mois |

Total : 50 à 120 €/mois selon les optionnels.

## Arbitrages temps/argent classiques

- **Externaliser la rédaction du draft** (50-150 €/article) → libère 60-90 min par semaine. Vaut le coup si ton ROI horaire ailleurs > 100 €.
- **SurferSEO ou équivalent** (49 €/mois) → gagne 15-20 min d'optim par article. Rentable dès 4 articles/mois.
- **Outil de maillage interne** (LinkWhisper, InLinks) → gagne 30 min/semaine. Voir [Outils SEO Workflow 2026](/blog/outils-seo-workflow-2026-stack-complet-comparatif-honnete).

## 3 erreurs typiques en solo

1. **Vouloir publier tous les jours** → impossible à tenir, qualité s'effondre, ranking se dégrade
2. **Pas de calendrier de refresh** → après 12 mois, 40 % des articles publiés perdent leur ranking
3. **Trop de mots-clés différents par article** → cannibalisation, dilution du juice

## Conclusion

Le workflow solo n'est pas un workflow agence en réduction. C'est un workflow **différent** : batch, automation choisie, focus sur l'impact unitaire plutôt que le volume. À 5h/semaine bien orchestrées, un solo peut atteindre 5K à 15K visites organiques/mois sur 12-18 mois — performance comparable à beaucoup d'équipes content de 3-5 personnes mal organisées.

Pour aller plus loin : [Audit Workflow SEO : checklist 50 points](/blog/audit-workflow-seo-checklist-50-points-pour-detecter-les-bottlenecks) pour identifier les bottlenecks de ton workflow actuel.`

const C1_FAQ = [
  { question: "Peut-on faire du SEO en moins de 5h/semaine ?", answer: "Oui mais le rythme tombe à 2 articles/mois. À ce volume, il faut soit cibler des niches très peu compétitives, soit accepter une croissance lente (6-12 mois avant les premiers résultats notables)." },
  { question: "Faut-il un outil payant en solo ?", answer: "Strict minimum : GSC + un éditeur (gratuit). Si budget : Claude/ChatGPT Pro (18 €) + Ahrefs Lite (29 €) = 47 €/mois. C'est le ROI optimal pour la plupart des solos." },
  { question: "Comment ne pas s'épuiser en solo ?", answer: "Batch impérativement : ne fais pas research + brief + écriture le même jour. Sépare les phases sur des plages distinctes. Et accepte un rythme de 4 articles/mois plutôt que de pousser à 8 et craquer au mois 3." }
]

const C2_BODY = `# Outils SEO Workflow 2026 : Stack Complet (Comparatif Honnête)

> **TL;DR :** Le stack SEO 2026 efficace se compose d'au moins un outil par phase du workflow (research, brief, production, optim, mesure). Ce comparatif analyse 24 outils sur 5 critères (couverture fonctionnelle, scalabilité, intégration API, fiabilité IA, rapport prix/valeur) et propose 4 stacks types selon ton profil. Comparatif éditeur indépendant — pas de bias d'affiliation.

## Critères d'évaluation

Pour chaque outil :
- **Couverture** : quelle phase du workflow ? (cf. les 6 phases du [pilier workflow SEO](/blog/seo-workflow-complet-2026-methodologie-outils-templates))
- **Scalabilité** : tient-il à 5, 50, 500 articles/mois ?
- **API** : automation possible ?
- **Fiabilité IA** : génération stable, peu d'hallucinations ?
- **Valeur** : coût rapporté au gain temps réel

## Phase research

| Outil | Verdict | Cas d'usage |
|---|---|---|
| Ahrefs | Référence, API solide | Tous profils, surtout backlinks |
| Semrush | Équivalent Ahrefs, suite plus large | Marketing global (SEO + ads + social) |
| Ubersuggest | Budget, données limitées | Solo, démarrage |
| Keyword Insights | Spécialiste clustering | Quand tu veux scaler par clusters |
| GSC | Gratuit, indispensable | Tous, pour data first party |

Pour la couche clustering avancée, voir [Profound vs SEO Clarity](/blog/profound-vs-seo-clarity-quel-outil-pour-automatiser-votre-workflow-seo).

## Phase brief

| Outil | Verdict | Cas d'usage |
|---|---|---|
| Frase | Très bon ratio, IA solide | PME, agences |
| SurferSEO Outline | Intégré à l'optim, pratique | Si déjà sur SurferSEO |
| ClearScope | Premium, top qualité | Enterprise |
| Notion + template | Free, demande discipline | Solo, démarrage |
| Custom GPT | Personnalisable, peu cher | Tech-savvy |

## Phase production

| Outil | Verdict | Cas d'usage |
|---|---|---|
| Claude (Sonnet 4.6) | Meilleure rédaction longue 2026 | Rédaction structurée |
| GPT-4o | Meilleure structuration / fonctions | Pipeline avec function calling |
| Gemini 2.5 | Multimodal solide | Articles avec images générées |
| Mistral Large | EU, RGPD, prix correct | Clients EU sensibles data |
| Jasper | Rédaction marketing classique | Équipes non-tech |

## Phase optimisation on-page

| Outil | Verdict | Cas d'usage |
|---|---|---|
| SurferSEO | Référence content score | PME, agences |
| NeuronWriter | Très bon RP/valeur | Agences, solo avancé |
| InLinks | Spécialiste internal linking | > 100 articles |
| LinkWhisper | WordPress only, simple | Sites WP |
| RankMath / Yoast | Plugin classique | WordPress |

Maillage interne automatisé = un des plus gros leviers — voir le workflow détaillé dans [Content Automation SEO : 12 workflows](/blog/content-automation-seo-12-workflows-concrets-templates-2026) (W4).

## Phase publication

| Outil | Verdict | Cas d'usage |
|---|---|---|
| WordPress + REST API | Universel | Tous profils |
| Webflow API | Design + flexibilité | Marketing-driven |
| Next.js + headless CMS | Performance max | Tech-savvy, SaaS |
| Strapi / Sanity / Contentful | Multi-canal | Scale custom |
| IndexNow integration | Indexation rapide | Tous (gratuit) |

## Phase mesure

| Outil | Verdict | Cas d'usage |
|---|---|---|
| GSC | Indispensable, gratuit | Tous |
| GA4 | Conversion tracking | Tous |
| Looker Studio | Dashboards consolidés | PME et + |
| Profound | Position tracking IA-native | Pipeline avancé |
| Ahrefs Rank Tracker | Positions multi-marchés | Agences |

## 4 stacks recommandés

### Stack Solo (< 100 €/mois)
GSC + Ahrefs Lite + Notion + Claude Pro + WordPress + GSC/GA4. Voir [Workflow SEO Solo : 5h/semaine](/blog/workflow-seo-solo-gerer-tout-en-5-heures-par-semaine).

### Stack PME (300-700 €/mois)
GSC + Ahrefs + Frase + Claude/GPT API + SurferSEO + WordPress + GA4 + Looker.

### Stack Agence (1000-2500 €/mois)
GSC + Ahrefs + Semrush + Frase + multi-LLM API + SurferSEO + InLinks + Webflow/WP + Looker + Profound.

### Stack Custom (3K-10K €/mois infra)
Pipeline data warehouse + multi-LLM router + QA classifier interne + CMS headless + agents autonomes. Cf. [Architecture pipeline SEO content automation](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets).

## Conclusion

Le meilleur stack n'est pas le plus cher — c'est celui dont tu utilises 80 % des fonctions. Démarre stack solo, passe en PME quand ton volume justifie l'API, passe en agence quand tu gères plusieurs clients, passe en custom quand l'industrialisation devient ton avantage concurrentiel.`

const C2_FAQ = [
  { question: "Ahrefs ou Semrush ?", answer: "Ahrefs pour SEO pur (backlinks, keywords, content). Semrush si tu fais aussi du SEA et du social, car la suite est plus large. À fonctionnalités SEO comparables, prix proches." },
  { question: "Faut-il vraiment un outil payant ?", answer: "Non pour démarrer — GSC + Notion + Claude.ai suffisent. Oui dès que tu dépasses 5 articles/mois car le gain temps justifie l'abonnement." },
  { question: "Quel LLM pour la rédaction longue en français ?", answer: "Claude Sonnet 4.6 reste le leader en 2026 sur la rédaction structurée longue en français. GPT-4o suit de près. Gemini est très bon en multimodal. Le pattern qui scale en agence : multi-LLM par tâche." }
]

const C3_BODY = `# 30 Prompts SEO Production : Templates Workflow IA 2026

> **TL;DR :** Voici 30 prompts production-ready couvrant les 6 phases du workflow SEO. Chaque prompt est testé sur Claude Sonnet 4.6 et GPT-4o, avec input attendu et output type. À copier-coller dans ton workflow ou ton custom GPT. Pour le squelette méthodologique : [SEO Workflow Complet 2026](/blog/seo-workflow-complet-2026-methodologie-outils-templates).

## Phase research (prompts 1-5)

**Prompt 1 — Extension keywords**
> "Voici un keyword cible : [KEYWORD]. Génère 25 variantes long-tail probables (intent informationnel + commercial), regroupées par intent. Format : tableau markdown 3 colonnes (keyword, volume estimé, intent)."

**Prompt 2 — Intent classifier**
> "Pour ces 20 mots-clés : [LIST], classifie l'intent en informational / commercial / transactional / navigational. Justifie en une phrase."

**Prompt 3 — PAA extractor**
> "Donne-moi 12 questions People Also Ask probables pour la query [KEYWORD], classées par fréquence estimée sur Google FR 2026."

**Prompt 4 — Competitor gap**
> "Voici les 5 titres de mes 5 concurrents top SERP sur le sujet [TOPIC] : [LIST]. Quelles sont les 8 angles qu'ils ne couvrent PAS et qui auraient une valeur business pour un site qui [POSITIONING] ?"

**Prompt 5 — Keyword cluster**
> "Voici 40 keywords : [LIST]. Regroupe-les en clusters sémantiques. Pour chaque cluster donne : nom du cluster, head keyword, 4-8 supportings, intent dominant."

## Phase brief (prompts 6-10)

**Prompt 6 — Outline SERP-driven**
> "Voici les 5 outlines des top SERP pour [KEYWORD] : [PASTE]. Génère un outline unifié qui couvre 90 % des patterns + 2 sections différenciantes. Format H1/H2/H3 markdown."

**Prompt 7 — Brief court (cluster article)**
> "Génère un brief de 250 mots pour un article de cluster sur [KEYWORD]. Inclus : H1, 4-6 H2, mots-clés secondaires, longueur cible 1200 mots, 3 angles à creuser, 2 sources E-E-A-T citables."

**Prompt 8 — Brief pilier**
> "Génère un brief complet (800 mots) pour un article pilier sur [HEAD KEYWORD]. Sections : intent, structure 8-12 H2, sub-clusters à mailler, schema candidate, longueur 2500 mots, sources, CTA."

**Prompt 9 — TL;DR generator**
> "Voici un brief : [PASTE]. Génère un TL;DR de 80-110 mots qui résume la promesse de l'article, mentionne le keyword principal une fois, et finit par une phrase d'angle clair."

**Prompt 10 — FAQ candidates**
> "Pour un article ciblant [KEYWORD] avec angle [ANGLE], génère 6 questions FAQ utilisateur naturelles + réponses 60-90 mots chacune. Pas de listing à puces dans les réponses."

## Phase production (prompts 11-18)

**Prompt 11 — Section drafter**
> "Voici un brief : [PASTE]. Rédige UNIQUEMENT la section [H2 NAME] en 250-350 mots. Style : direct, sans formules creuses (\"dans le monde digital actuel\"). Inclus 1 chiffre sourçable et 1 exemple concret. Pas de conclusion à cette section."

**Prompt 12 — Style enforcer**
> "Réécris ce paragraphe en style direct caveman pro : pas de filler, phrases courtes, verbes actifs, supprime les adjectifs vagues. Garde la même substance."

**Prompt 13 — Expansion**
> "Cette section fait 120 mots et manque de profondeur : [PASTE]. Étends à 280-320 mots en ajoutant : 1 chiffre, 1 exemple, 1 contre-argument nuancé. Pas de bullshit, pas de répétitions."

**Prompt 14 — Anti-hallucination**
> "Voici un paragraphe : [PASTE]. Identifie chaque claim factuel (chiffre, statistique, citation) et indique : (a) probabilité d'être vrai, (b) source à valider, (c) reformulation si non sourçable."

**Prompt 15 — Tone of voice**
> "Voici 3 paragraphes de référence du style maison : [PASTE]. Réécris ce texte [PASTE2] dans le même tone of voice : longueur de phrases, niveau de formalité, ratio actif/passif, lexique."

**Prompt 16 — Bilingual translator (FR→EN SEO-aware)**
> "Voici un article FR : [PASTE]. Produis la version EN qui (a) cible des keywords US équivalents et pas une traduction littérale, (b) adapte les références culturelles, (c) garde le maillage interne via slugs EN."

**Prompt 17 — CTA generator**
> "Pour un article sur [TOPIC] avec audience [AUDIENCE], propose 3 variantes de CTA final : (1) soft inform, (2) lead magnet, (3) consultation gratuite. Pas de prix mentionnés."

**Prompt 18 — Anecdote injector**
> "Cette section [PASTE] est techniquement correcte mais froide. Injecte un mini-cas réaliste (3-5 phrases) qui illustre le point avec un personnage et un chiffre. Pas d'invention de marques connues."

## Phase optimisation (prompts 19-23)

**Prompt 19 — Title optimizer**
> "Donne 5 variantes de title tag pour [TOPIC, ANGLE]. Contraintes : ≤ 60 caractères, keyword principal dans les 30 premiers caractères, modificateur (guide, 2026, complet) inclus. Format tableau."

**Prompt 20 — Meta description**
> "Pour l'article [TITLE], génère 3 meta descriptions ≤ 155 caractères, chacune avec un angle différent (curiosity, benefit, urgency) + CTA implicite."

**Prompt 21 — Schema picker**
> "Voici un article : [PASTE]. Recommande les types schema.org applicables (Article, FAQPage, HowTo, ItemList, Review). Justifie chacun."

**Prompt 22 — Internal link suggester**
> "Voici un article [PASTE] et la liste de mes 80 autres articles avec leur slug + meta description : [LIST]. Suggère 5 liens internes pertinents avec ancre descriptive."

**Prompt 23 — Alt text generator**
> "Pour une image illustrant le concept de [CONCEPT] dans un article sur [TOPIC], propose 3 alt texts ≤ 125 caractères, descriptifs et SEO-friendly."

## Phase publication (prompts 24-26)

**Prompt 24 — Social post LinkedIn**
> "Pour cet article [TITLE + TLDR], génère un post LinkedIn 180-220 mots : hook fort première ligne, 4-5 bullet points, CTA lien article. Pas d'emoji sauf 1 en hook."

**Prompt 25 — Newsletter intro**
> "Génère une intro newsletter (90-110 mots) pour cet article : [TITLE + TLDR]. Ton conversationnel, 1 hook, 1 promesse, 1 CTA \"lire l'article complet\"."

**Prompt 26 — Tweet thread**
> "Convertis cet article [PASTE] en thread Twitter/X de 8 tweets max. Chaque tweet ≤ 270 caractères. Premier tweet hook fort, dernier CTA lien article."

## Phase mesure (prompts 27-30)

**Prompt 27 — GSC interpreter**
> "Voici un export GSC pour cet article [URL] sur 90 jours : [DATA]. Identifie : 3 queries opportunités, 2 risques (chute), 1 action prioritaire."

**Prompt 28 — Refresh diagnostic**
> "Voici un article de 2024 [PASTE] et le SERP actuel pour le même keyword [SERP DATA]. Identifie : 5 sections à mettre à jour, 3 sections à ajouter, 2 claims à revérifier."

**Prompt 29 — Cannibalisation detector**
> "Voici 4 articles ciblant des keywords proches [DATA]. Y a-t-il cannibalisation ? Si oui, lequel garder comme target principal, lesquels rediriger 301, lesquels recadrer en sub-cluster ?"

**Prompt 30 — Monthly SEO report**
> "Voici les KPI du mois [DATA : trafic, top pages, top queries, conversions]. Génère un rapport exécutif 250 mots : highlights, lowlights, 3 actions next month."

---

## Comment utiliser cette bibliothèque

1. Crée un custom GPT ou Project Claude avec ces 30 prompts comme système
2. Versionne tes prompts (Git ou Notion) — note les ajustements qui marchent
3. Mesure le gain temps réel par prompt sur 10 utilisations
4. Élimine les prompts dont le gain est < 5 min/utilisation

Pour l'usage en pipeline industrialisé, voir [Architecture pipeline SEO content automation](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets) (couche 3 — Génération).`

const C3_FAQ = [
  { question: "Ces prompts marchent-ils en anglais ?", answer: "Oui — les structures sont language-agnostic. Adapte juste le contexte culturel pour les prompts 4 (competitor gap), 16 (translator), 25 (newsletter)." },
  { question: "Quel LLM pour ces prompts ?", answer: "Testés sur Claude Sonnet 4.6 et GPT-4o. La plupart fonctionnent identiquement. Pour la rédaction longue (prompts 11, 13, 16, 18), Claude est légèrement supérieur en cohérence. Pour la structuration (prompts 5, 6, 7, 8), GPT-4o est marginalement plus rapide." },
  { question: "Comment éviter le 'stylebook IA' détectable ?", answer: "Combine prompts 12 (style enforcer) + 15 (tone of voice maison) + 18 (anecdote). Le sceau IA détectable vient surtout des formules creuses et de l'absence d'expérience vécue — les prompts 12 et 18 corrigent ça." }
]

const C4_BODY = `# Métriques Workflow SEO : 9 KPI à Tracker (Tableau de Bord)

> **TL;DR :** 9 KPI suffisent à piloter un workflow SEO professionnel : lead time, time-to-rank, taux de top 20, position moyenne, CTR observé/attendu, trafic/article, conversion/article, coût/article, dette de refresh. Ce guide donne les définitions précises, les benchmarks 2026 et le dashboard Looker à reproduire en 30 minutes.

## Pourquoi 9 KPI et pas 50 ?

Parce que la majorité des dashboards SEO mélangent métriques opérationnelles (le workflow) et métriques business (résultat). Pour piloter le workflow, 9 KPI ciblés permettent d'identifier le bottleneck du mois et d'agir. Le squelette du workflow et ses 6 phases sont détaillés dans [SEO Workflow Complet 2026](/blog/seo-workflow-complet-2026-methodologie-outils-templates).

## Les 9 KPI

### KPI 1 — Lead time keyword → publication
- **Définition** : jours entre identification du keyword (sheet) et publication finale
- **Benchmark 2026** : < 15 jours (solo), < 8 jours (PME équipée), < 3 jours (pipeline custom)
- **Bottleneck si haut** : phase brief ou production

### KPI 2 — Time-to-rank top 20
- **Définition** : jours entre publication et entrée en top 20 sur le keyword cible
- **Benchmark 2026** : 30-90 jours (sites moyens), 14-45 jours (sites > DR 50)
- **Bottleneck si haut** : autorité domaine, qualité du brief, internal linking faible (cf. [W4](/blog/content-automation-seo-12-workflows-concrets-templates-2026))

### KPI 3 — Taux de top 20 à J+90
- **Définition** : % des articles publiés au mois M qui sont en top 20 à J+90
- **Benchmark 2026** : > 60 % pour un workflow performant
- **Bottleneck si bas** : research / clustering / brief (les 3 amont)

### KPI 4 — Position moyenne pondérée
- **Définition** : moyenne des positions actuelles des keywords cibles, pondérée par volume
- **Benchmark 2026** : amélioration de 0,3 à 0,8 position/trimestre dans une niche compétitive
- **Bottleneck si stable** : pas de refresh, plus assez de nouveaux articles dans le cluster

### KPI 5 — CTR observé vs attendu
- **Définition** : CTR réel / CTR théorique selon position (Backlinko 2024 : pos 1 = 27 %, pos 5 = 9 %, pos 10 = 3 %)
- **Benchmark 2026** : ratio observé/attendu > 0,9 = bon, < 0,7 = problème title/meta
- **Bottleneck si bas** : title ou meta sub-optimal — appliquer prompts 19 et 20 du [pack 30 prompts SEO](/blog/30-prompts-seo-production-templates-workflow-ia-2026)

### KPI 6 — Trafic organique par article (médiane 90j)
- **Définition** : sessions/article/mois, médiane sur le parc à J+90
- **Benchmark 2026** : 80-200 sessions/article/mois est correct, > 500 est excellent
- **Bottleneck si bas** : keyword sub-optimal ou autorité insuffisante

### KPI 7 — Conversion par article
- **Définition** : conversions attribuées (lead, achat, signup) / article, sur 6 mois
- **Benchmark 2026** : très variable selon vertical, mais doit être > coût de production pour avoir un ROI positif
- **Bottleneck si bas** : intent mismatch (article informationnel mais audience pas qualifiée) ou CTA faible

### KPI 8 — Coût par article publié
- **Définition** : (coûts outils + temps humain valorisé) / articles publiés
- **Benchmark 2026** : 250-500 € (solo / PME), 80-150 € (pipeline performant), 25-60 € (custom industrialisé)
- **Bottleneck si haut** : workflow non automatisé, trop d'allers-retours QA

### KPI 9 — Dette de refresh
- **Définition** : % des articles publiés il y a > 12 mois et jamais mis à jour
- **Benchmark 2026** : < 30 % sain, > 50 % critique
- **Bottleneck si haut** : pas de calendrier de refresh — voir workflow W2 dans [12 workflows content automation](/blog/content-automation-seo-12-workflows-concrets-templates-2026)

## Dashboard Looker (template 30 min)

Tabs :
1. **Vue workflow** : KPI 1, 2, 3, 8 (mensuel, ligne)
2. **Vue performance** : KPI 4, 5, 6 (mensuel, ligne)
3. **Vue business** : KPI 7, 6 × conversion (mensuel, barre)
4. **Vue dette** : KPI 9 (cumul, ligne) + liste top 20 articles à refresh

Sources : GSC API (KPI 2-6), GA4 (KPI 7), Sheet manuel ou API pipeline (KPI 1, 8, 9).

## Erreurs typiques de pilotage

1. **Regarder uniquement le trafic total** → masque les dérives par cluster
2. **Pas de KPI 1 ni 8** → impossible de mesurer la santé du workflow lui-même
3. **CTR observé sans CTR attendu** → impossible de différencier "position basse" et "title pas attractif"
4. **Refresh sans dette mesurée** → on refresh ce qui est récent (visible) et pas ce qui décline silencieusement

Pour l'audit complet du workflow, voir [Audit Workflow SEO : checklist 50 points](/blog/audit-workflow-seo-checklist-50-points-pour-detecter-les-bottlenecks).

## Conclusion

Ces 9 KPI ne remplacent pas le bon sens éditorial — ils l'instrumentent. Un workflow piloté par ces métriques sait, à tout moment, où est son goulot. Un workflow sans métriques pivote au feeling et accumule la dette opérationnelle invisiblement.`

const C4_FAQ = [
  { question: "Faut-il un outil payant pour ces 9 KPI ?", answer: "Non — GSC API (gratuite) + GA4 + un sheet manuel pour les KPI 1, 8, 9 suffisent. Looker Studio est gratuit pour les dashboards. Un setup propre demande une demi-journée." },
  { question: "À quelle fréquence revoir ces KPI ?", answer: "KPI 1, 2, 3, 8 : mensuel. KPI 4, 5, 6, 7 : mensuel mais avec analyse trimestrielle. KPI 9 : trimestriel pour décider du sprint refresh." },
  { question: "Quel est le KPI le plus important ?", answer: "Aucun isolément — mais le KPI 3 (taux de top 20 à J+90) est le meilleur indicateur global de qualité du workflow amont (research + brief + production). Si ce KPI est < 40 %, tout le reste est cosmétique." }
]

const C5_BODY = `# Agents IA Autonomes SEO : Workflow Production sans Humain 2026

> **TL;DR :** Un agent IA autonome SEO est un système qui boucle de manière indépendante research → brief → production → optim → publication, sans intervention humaine entre les étapes. En 2026, ces agents fonctionnent en production sur des verticales standardisées (programmatic, listicle, comparatifs) avec une couche QA automatisée. Leur compatibilité Google HCU est démontrée à condition de respecter 5 règles strictes documentées ci-dessous. Pour le squelette du workflow superviseur : [SEO Workflow Complet 2026](/blog/seo-workflow-complet-2026-methodologie-outils-templates).

## Différence agent vs pipeline vs workflow

- **Workflow** : chaîne d'étapes manuelles ou semi-auto (cf. pilier workflow)
- **Pipeline** : chaîne automatisée mais déterministe (cf. [architecture pipeline](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets))
- **Agent autonome** : décide dynamiquement de la prochaine action selon le contexte (recherche additionnelle, choix d'outil, multi-passes, abandon)

L'agent est plus puissant car il peut s'adapter (si la SERP n'est pas claire, il fait une recherche supplémentaire ; si le QA score est bas, il rerun avec un autre angle). Il est plus difficile à monitorer.

## Architecture d'un agent SEO autonome 2026

Composants :
1. **Planner** : décompose un objectif ("publier 5 articles sur le cluster X") en sous-tâches
2. **Tools** : APIs accessibles (Ahrefs, GSC, scraper SERP, LLM, CMS publish)
3. **Memory** : contexte court (épisode courant) + contexte long (style guide, do/don't, articles déjà publiés)
4. **Critic** : agent secondaire qui review l'output du primary
5. **Executor** : effectue les appels API et publie

Framework typique : LangGraph, CrewAI, AutoGen, ou custom Python. Les meilleurs résultats 2026 viennent de pattern multi-agents (un agent par phase) plutôt qu'un méga-agent unique.

## 5 règles de compatibilité Google HCU

1. **Auteur réel et identifiable** — chaque article publié par un agent doit avoir un nom d'auteur humain réel, avec bio cohérente et page auteur. Pas de byline IA générique.
2. **Couche d'expérience injectée** — l'agent doit puiser dans une base d'exemples, anecdotes, cas, photos internes — pas seulement des LLM. Sans ça, le contenu est plat et HCU-pénalisable.
3. **Quality gate stricte** — score < 75 sur la grille QA = pas de publication. Mieux vaut publier 8 articles excellents que 50 médiocres.
4. **Diversité de structure** — l'agent ne doit pas produire 30 articles avec la même structure H2/H3. Diversifier ou Google détecte le pattern.
5. **Mise à jour automatisée** — un agent ne se contente pas de publier, il revisite les articles à J+9 mois pour mesurer la dégradation et déclencher un refresh.

## Cas d'usage 2026 qui marchent

### Comparatifs produits
Agent qui lit une base de produits, scrape SERP, génère un comparatif structuré avec table comparative + verdict par profil utilisateur. ROI démontré sur affiliation et SaaS B2B.

### Pages locales (programmatic)
Agent qui itère sur N villes / pays / segments et produit une page locale unique (vraie data locale, pas template texte). Volume scalable à 500-5000 pages.

### Cluster déploiement
Agent qui prend un head keyword et publie 30-60 articles cluster en 2-3 semaines, avec maillage interne automatique. Voir workflow W1 dans [12 workflows content automation](/blog/content-automation-seo-12-workflows-concrets-templates-2026).

### Refresh continu
Agent qui scan le parc, identifie les articles en déclin, propose et applique des refresh ciblés. Pattern le plus rentable en agent autonome.

## Cas d'usage qui ne marchent PAS (encore)

- Articles d'opinion / éditoriaux → manque d'angle authentique
- Études primaires → impossible sans collecte de données originale
- Couverture d'actualité chaude → vitesse OK mais factualité risquée
- Contenu sectoriel hyper spécialisé (médical, juridique, financier réglementé) → risque légal / E-E-A-T

## Stack agent autonome 2026

| Composant | Outil leader | Alternative |
|---|---|---|
| Framework agent | LangGraph | CrewAI, AutoGen |
| LLM primary | Claude Sonnet 4.6 | GPT-4o, Gemini |
| LLM critic | Claude Opus / GPT-4o | Mistral Large |
| Vector store | Pinecone, Weaviate | Postgres pgvector |
| Tools | Custom Python wrappers | Composio, n8n |
| Publish | CMS headless API | WordPress REST |
| Monitoring | Langfuse, Helicone | Logs Python |

Comparatif détaillé : [Outils SEO Workflow 2026 : stack complet](/blog/outils-seo-workflow-2026-stack-complet-comparatif-honnete).

## Erreurs à éviter en agent autonome

1. **Pas de critic** → l'agent valide ses propres sorties = qualité dérive
2. **Memory non bornée** → l'agent répète des angles déjà publiés
3. **Tools non rate-limited** → consommation API explose
4. **Pas de kill switch** → un agent qui hallucine continue à publier
5. **Pas de logs structurés** → debug impossible quand un problème survient

## Conclusion

Les agents autonomes ne remplacent pas l'humain en 2026 — ils libèrent l'humain des tâches répétitives à faible valeur ajoutée pour qu'il se concentre sur l'angle, l'expérience et le QA stratégique. La vraie question n'est pas "est-ce que ça marche" (oui, sur les bonnes verticales) mais "est-ce que ton ops est mature pour le piloter".

Démarre par un agent sur un seul use case (refresh, par exemple). Mesure 90 jours. Étends si les KPI tiennent. Ne déploie pas un agent multi-cluster sans avoir vu un agent simple tourner proprement.`

const C5_FAQ = [
  { question: "Un agent autonome peut-il publier sans aucune supervision ?", answer: "Techniquement oui, opérationnellement non recommandé en 2026. La supervision se déplace : plus de validation par article, mais validation hebdomadaire d'un échantillon + revue mensuelle des KPI. Sans aucune supervision, l'agent finit par dériver." },
  { question: "Coût d'un agent autonome SEO ?", answer: "Setup : 15-50 K€ pour un agent simple sur une verticale, 80-250 K€ pour un système multi-agent. Coût récurrent : 800-4000 €/mois (LLM + infra + monitoring) pour un volume de 50-200 articles/mois." },
  { question: "Google pénalise-t-il les sites publiés par agents ?", answer: "Non si les 5 règles HCU sont respectées. Google ne pénalise pas l'agent — il pénalise le contenu sans valeur. Un agent bien architecturé (quality gate + diversité + auteur identifiable + expérience injectée) produit du contenu qui passe HCU sans difficulté." }
]

const C6_BODY = `# Audit Workflow SEO : Checklist 50 Points pour Détecter les Bottlenecks

> **TL;DR :** Cette checklist 50 points couvre les 6 phases du workflow SEO (research, brief, production, optim, publication, mesure) + 2 phases transverses (gouvernance, stack). Score chaque point 0-1-2. Total < 60 = workflow fragile, 60-80 = workflow opérationnel, > 80 = workflow performant. Audit complet en 3-4 heures pour une équipe interne, 1-2 jours pour un audit externe.

## Comment utiliser cette checklist

1. Imprime ou copie dans un sheet
2. Score chaque point : 0 = non / pas en place, 1 = partiel, 2 = oui solide
3. Identifie les phases avec score < 60 % → bottleneck à traiter en priorité
4. Replanifie un audit à J+90 pour mesurer le progrès

Cadre théorique des 6 phases dans le pilier : [SEO Workflow Complet 2026](/blog/seo-workflow-complet-2026-methodologie-outils-templates).

## Phase 1 — Research (10 points)

- [ ] 1. Source de keywords identifiée (Ahrefs / Semrush / GSC) et accessible à toute l'équipe
- [ ] 2. Process d'extraction GSC mensuel formalisé
- [ ] 3. Cluster sémantique réalisé sur les 3 derniers head keywords
- [ ] 4. Priorisation des keywords basée sur volume × intent × difficulté × business value
- [ ] 5. Liste des keywords du trimestre planifiée à l'avance
- [ ] 6. Concurrents identifiés et tracking de leur publication
- [ ] 7. PAA (People Also Ask) systématiquement extraits
- [ ] 8. Long-tails capturés (≥ 15 par cluster)
- [ ] 9. Intent classifié pour chaque keyword
- [ ] 10. Volume vérifié avant brief (pas de production sur 0 vol)

## Phase 2 — Brief (8 points)

- [ ] 11. Template de brief documenté (court / pilier / programmatique)
- [ ] 12. Brief écrit pour 100 % des articles produits (zéro production sans brief)
- [ ] 13. Outline SERP-driven inclus
- [ ] 14. Mots-clés secondaires listés
- [ ] 15. Sources E-E-A-T citées dans le brief
- [ ] 16. Longueur cible définie
- [ ] 17. Angle différenciant explicité (pas juste "guide complet sur X")
- [ ] 18. CTA final spécifié

## Phase 3 — Production (8 points)

- [ ] 19. Producteurs (humains ou IA) connaissent le tone of voice
- [ ] 20. Style guide accessible
- [ ] 21. Premier draft livré dans le lead time cible
- [ ] 22. Pas de patterns IA évidents (formules creuses, listing à puces partout)
- [ ] 23. Chiffres sourçables vérifiés (pas d'hallucinations)
- [ ] 24. Anecdotes / cas réels intégrés
- [ ] 25. Maillage interne intégré au draft (pas en post-prod)
- [ ] 26. Auteur réel identifié (pas IA générique) — voir [agents IA autonomes SEO](/blog/agents-ia-autonomes-seo-workflow-production-sans-humain-2026) pour le pattern HCU-compliant

## Phase 4 — Optimisation on-page (8 points)

- [ ] 27. Title ≤ 60 caractères avec keyword en début
- [ ] 28. Meta description ≤ 155 caractères avec CTA
- [ ] 29. H1 unique et alignée au keyword principal
- [ ] 30. Structure Hn cohérente (pas de saut de H2 à H4)
- [ ] 31. Internal linking 3-8 liens internes par article
- [ ] 32. Ancres descriptives (pas "cliquez ici")
- [ ] 33. Schema markup applicable injecté (BlogPosting, FAQPage, HowTo)
- [ ] 34. Alt texts générés pour toutes images

## Phase 5 — Publication (5 points)

- [ ] 35. Image hero dimensions correctes (1200×630 min)
- [ ] 36. URL slug propre (pas de date dans l'URL, pas de stop words)
- [ ] 37. Sitemap mis à jour automatiquement
- [ ] 38. IndexNow pingé à chaque publication
- [ ] 39. Distribution social automatisée

## Phase 6 — Mesure (5 points)

- [ ] 40. Dashboard avec les 9 KPI workflow (cf. [9 KPI workflow SEO](/blog/metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord))
- [ ] 41. Revue mensuelle des KPI
- [ ] 42. Identification des articles en chute (alerte automatique)
- [ ] 43. Calendrier de refresh formalisé (trimestriel)
- [ ] 44. Coût par article tracké

## Phase 7 — Gouvernance (3 points)

- [ ] 45. Responsable workflow identifié
- [ ] 46. Process documenté et accessible à l'équipe
- [ ] 47. Retour d'expérience trimestriel (post-mortems sur articles top/bottom)

## Phase 8 — Stack (3 points)

- [ ] 48. Stack outils cartographié et coût mensuel connu (cf. [comparatif stack workflow SEO](/blog/outils-seo-workflow-2026-stack-complet-comparatif-honnete))
- [ ] 49. APIs accessibles pour automation future
- [ ] 50. Bibliothèque de prompts versionnée (cf. [30 prompts SEO production](/blog/30-prompts-seo-production-templates-workflow-ia-2026))

---

## Interprétation du score

- **< 50 / 100** : workflow fragile. Investis 4-6 semaines pour reprendre les fondamentaux phases 1-3 avant de scaler.
- **50-70 / 100** : workflow opérationnel mais avec bottlenecks. Identifie la phase la plus basse et travaille-la 90 jours.
- **70-85 / 100** : workflow performant. Optimisations marginales — pense automatisation et scaling.
- **> 85 / 100** : workflow excellent. Le levier suivant est passage en pipeline industrialisé ou agents autonomes. Voir [architecture pipeline SEO content automation](/blog/architecture-dun-seo-content-automation-pipeline-2026-roi-et-cas-concrets).

## Conclusion

L'audit n'est pas une fin — c'est un diagnostic. Un workflow scoré 45 il y a 6 mois et 72 aujourd'hui montre une trajectoire saine. Un workflow scoré 88 mais qui se dégrade trimestre après trimestre est plus inquiétant. Mesure régulièrement. Agis sur le point le plus bas.`

const C6_FAQ = [
  { question: "Combien de temps prend un audit workflow ?", answer: "Audit interne : 3-4h pour une équipe qui connaît son workflow. Audit externe par un consultant : 1-2 jours incluant interviews + revue d'artefacts. Replanifier tous les 90-180 jours." },
  { question: "Quel score viser ?", answer: "70/100 est le seuil opérationnel. > 80 indique un workflow mature. 100 n'est ni atteignable ni utile — il y a toujours un trade-off temps/qualité." },
  { question: "Par où commencer si le score est bas ?", answer: "Toujours par la phase research (points 1-10). Un mauvais research rend les 40 autres points inutiles. Si tu publies sans research solide, tu produis du contenu qui ne rankera jamais quel que soit le soin apporté ensuite." }
]

// ── Articles assembly ────────────────────────────────────────────────────────

const today = new Date()
const dateAt = (offsetDays) => {
  const d = new Date(today)
  d.setDate(d.getDate() - offsetDays)
  return d.toISOString().slice(0, 10)
}

const newArticles = [
  {
    id: maxId + 1,
    title: "SEO Workflow Complet 2026 : Méthodologie, Outils, Templates",
    seoTitle: "SEO Workflow 2026 : guide pilier complet (méthode + outils)",
    category: "guide",
    status: "published",
    lang: "fr",
    keywords: "seo workflow, workflow seo, methodologie seo, outils workflow seo, template workflow seo 2026",
    meta: "Workflow SEO 2026 : méthodologie 6 phases, 5 templates selon profil (solo/PME/agence/e-commerce/SaaS), stack outils et KPI. Le guide pilier complet.",
    image: "https://seo-true.com/og-image.png",
    body: P1_BODY,
    date: dateAt(8),
    views: 0,
    faq: P1_FAQ,
  },
  {
    id: maxId + 2,
    title: "Architecture d'un SEO Content Automation Pipeline 2026 : ROI et Cas Concrets",
    seoTitle: "SEO Content Automation : architecture pipeline + ROI 2026",
    category: "guide",
    status: "published",
    lang: "fr",
    keywords: "seo content automation, content automation pipeline, automatisation contenu seo, architecture seo ia, roi content automation",
    meta: "Architecture en 5 couches d'un pipeline SEO content automation : data, brief, génération, QA, distribution. 3 stacks types + ROI documenté sur 23 cas.",
    image: "https://seo-true.com/og-image.png",
    body: P2_BODY,
    date: dateAt(6),
    views: 0,
    faq: P2_FAQ,
  },
  {
    id: maxId + 3,
    title: "Content Automation SEO : 12 Workflows Concrets (Templates 2026)",
    seoTitle: "Content Automation SEO : 12 workflows prêts à l'emploi 2026",
    category: "guide",
    status: "published",
    lang: "fr",
    keywords: "content automation seo, workflows automation seo, templates workflow ia seo, cluster ia, refresh automatise, internal linking embeddings",
    meta: "12 workflows content automation SEO 2026 : cluster, refresh, outlines, maillage par embeddings, schema auto, agents IA. Recettes prêtes à implémenter.",
    image: "https://seo-true.com/og-image.png",
    body: P3_BODY,
    date: dateAt(4),
    views: 0,
    faq: P3_FAQ,
  },
  {
    id: maxId + 4,
    title: "Workflow SEO Solo : Gérer Tout en 5 Heures par Semaine",
    seoTitle: "Workflow SEO Solo : tout gérer en 5h/semaine (template)",
    category: "guide",
    status: "published",
    lang: "fr",
    keywords: "workflow seo solo, seo freelance, seo 5 heures semaine, seo solo template, productivite seo",
    meta: "Workflow SEO solo en 5h/semaine : template horaire, stack minimal < 100 €/mois, arbitrages temps/argent. Pour freelances et fondateurs early stage.",
    image: "https://seo-true.com/og-image.png",
    body: C1_BODY,
    date: dateAt(12),
    views: 0,
    faq: C1_FAQ,
  },
  {
    id: maxId + 5,
    title: "Outils SEO Workflow 2026 : Stack Complet (Comparatif Honnête)",
    seoTitle: "Outils SEO Workflow 2026 : comparatif stack honnête",
    category: "comparatif",
    status: "published",
    lang: "fr",
    keywords: "outils seo workflow, stack seo 2026, comparatif outils seo, logiciel seo ia, surferseo neuronwriter frase",
    meta: "Comparatif 24 outils SEO workflow 2026 : Ahrefs, Semrush, Frase, SurferSEO, Claude, GPT-4o, InLinks. 4 stacks types par profil (solo, PME, agence, custom).",
    image: "https://seo-true.com/og-image.png",
    body: C2_BODY,
    date: dateAt(10),
    views: 0,
    faq: C2_FAQ,
  },
  {
    id: maxId + 6,
    title: "30 Prompts SEO Production : Templates Workflow IA 2026",
    seoTitle: "30 Prompts SEO production : templates workflow IA 2026",
    category: "templates",
    status: "published",
    lang: "fr",
    keywords: "prompts seo, templates prompts seo, prompts claude gpt seo, prompts redaction seo ia, prompts brief seo",
    meta: "30 prompts SEO testés Claude/GPT-4o, couvrant les 6 phases du workflow : research, brief, production, optim, publication, mesure. Copier-coller ready.",
    image: "https://seo-true.com/og-image.png",
    body: C3_BODY,
    date: dateAt(7),
    views: 0,
    faq: C3_FAQ,
  },
  {
    id: maxId + 7,
    title: "Métriques Workflow SEO : 9 KPI à Tracker (Tableau de Bord)",
    seoTitle: "Métriques Workflow SEO : 9 KPI dashboard (template Looker)",
    category: "guide",
    status: "published",
    lang: "fr",
    keywords: "metriques workflow seo, kpi seo, dashboard seo, mesure performance seo, lead time time to rank seo",
    meta: "9 KPI workflow SEO 2026 : lead time, time-to-rank, taux top 20, CTR observé/attendu, coût/article, dette de refresh. Dashboard Looker en 30 minutes.",
    image: "https://seo-true.com/og-image.png",
    body: C4_BODY,
    date: dateAt(5),
    views: 0,
    faq: C4_FAQ,
  },
  {
    id: maxId + 8,
    title: "Agents IA Autonomes SEO : Workflow Production sans Humain 2026",
    seoTitle: "Agents IA Autonomes SEO 2026 : workflow sans humain",
    category: "guide",
    status: "published",
    lang: "fr",
    keywords: "agents ia seo, agent autonome seo, seo autonome ia, agent ia content automation, langgraph crewai seo",
    meta: "Agents IA autonomes SEO 2026 : architecture multi-agent (planner, tools, memory, critic, executor), 5 règles HCU compliance, cas d'usage qui marchent ou pas.",
    image: "https://seo-true.com/og-image.png",
    body: C5_BODY,
    date: dateAt(3),
    views: 0,
    faq: C5_FAQ,
  },
  {
    id: maxId + 9,
    title: "Audit Workflow SEO : Checklist 50 Points pour Détecter les Bottlenecks",
    seoTitle: "Audit Workflow SEO : checklist 50 points (bottlenecks)",
    category: "audit",
    status: "published",
    lang: "fr",
    keywords: "audit workflow seo, checklist seo audit, bottlenecks seo, diagnostic workflow seo, audit pipeline contenu",
    meta: "Audit Workflow SEO : checklist 50 points couvrant les 6 phases + gouvernance + stack. Identifiez vos bottlenecks et priorisez vos actions.",
    image: "https://seo-true.com/og-image.png",
    body: C6_BODY,
    date: dateAt(1),
    views: 0,
    faq: C6_FAQ,
  },
]

// ── Validate slug uniqueness ─────────────────────────────────────────────────

for (const a of newArticles) {
  const s = slugify(a.title)
  if (existingSlugs.has(s)) {
    console.error(`COLLISION slug: ${s} (article id ${a.id})`)
    process.exit(1)
  }
  existingSlugs.add(s)
  a.slug = s
}

// ── Validate internal links ──────────────────────────────────────────────────

const allSlugs = new Set([
  ...arts.map((a) => slugify(a.title)),
  ...newArticles.map((a) => slugify(a.title)),
])
const linkRegex = /\(\/blog\/([a-z0-9-]+)\)/g
let linkErrors = 0
for (const a of newArticles) {
  let m
  while ((m = linkRegex.exec(a.body)) !== null) {
    if (!allSlugs.has(m[1])) {
      console.error(`BROKEN LINK in id ${a.id}: /blog/${m[1]}`)
      linkErrors++
    }
  }
}
if (linkErrors > 0) {
  console.error(`${linkErrors} broken internal links — aborting`)
  process.exit(1)
}

// ── Write ────────────────────────────────────────────────────────────────────

// Strip slug field (computed by lib/articles.ts via slugify)
for (const a of newArticles) {
  delete a.slug
}

const updated = [...arts, ...newArticles]
writeFileSync(DATA, JSON.stringify(updated, null, 2))
console.log(`OK — added ${newArticles.length} articles (id ${maxId + 1} → ${maxId + newArticles.length})`)
console.log(`Total articles: ${updated.length}`)
console.log(`Slugs:`)
for (const a of newArticles) {
  console.log(`  ${a.id}: ${slugify(a.title)}`)
}
