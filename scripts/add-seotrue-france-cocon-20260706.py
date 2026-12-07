#!/usr/bin/env python3
"""Add the SEO-True France/Paris cocon requested on 2026-07-06.

The script is intentionally idempotent:
- seven existing France/Paris articles are rewritten in place while preserving
  their current generated URLs;
- the 23 satellite articles are replaced as a batch on re-run.
"""

from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "lib" / "articles-data.json"
IMAGE_DIR = "/blog/seo-true-france-20260706"
DATE = "2026-07-06"
SENTINEL = "seotrue-france-cocon-20260706"


SOURCES = {
    "google_starter": (
        "Google Search Central - SEO Starter Guide",
        "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        "Google résume le SEO comme une aide pour les moteurs et les utilisateurs : « helping search engines understand your content ».",
    ),
    "google_helpful": (
        "Google Search Central - Contenu utile et fiable",
        "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        "La priorité reste le contenu utile, fiable et pensé pour les personnes, pas une mécanique de mots-clés.",
    ),
    "google_hiring": (
        "Google Search Central - Do you need an SEO?",
        "https://developers.google.com/search/docs/fundamentals/do-i-need-seo",
        "Google recommande d'évaluer la méthode, les références et les risques avant de choisir un expert SEO.",
    ),
    "google_local": (
        "Google Business Profile - Local ranking",
        "https://support.google.com/business/answer/7091?hl=en",
        "Pour le local, Google cite trois facteurs : « relevance, distance, and prominence ».",
    ),
    "google_links": (
        "Google Search Central - Liens crawlables",
        "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
        "Les ancres doivent être descriptives, concises et cohérentes avec la page de destination.",
    ),
    "google_page": (
        "Google Search Central - Page experience",
        "https://developers.google.com/search/docs/appearance/page-experience",
        "L'expérience de page se lit globalement : vitesse, stabilité, mobile, accessibilité et confort d'usage.",
    ),
    "google_genai": (
        "Google Search Central - Contenu généré avec IA",
        "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content",
        "Google demande de privilégier exactitude, qualité et pertinence, y compris dans les métadonnées.",
    ),
    "francenum_ref": (
        "France Num - Référencement",
        "https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement",
        "France Num rappelle que le référencement aide les TPE et PME à rendre leur site visible et à attirer des clients.",
    ),
    "francenum_geo": (
        "France Num - Optimisation pour les moteurs génératifs",
        "https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement/optimisation-pour-les-moteurs",
        "France Num recommande une démarche progressive pour les moteurs génératifs, sans transformer tout le dispositif d'un coup.",
    ),
    "cnil_cookies": (
        "CNIL - Cookies et autres traceurs",
        "https://www.cnil.fr/fr/cookies-et-autres-traceurs",
        "La mesure d'audience et les traceurs doivent rester compatibles avec les règles françaises de protection des données.",
    ),
}


CORE_TOPICS = [
    {
        "rewrite_id": 307,
        "keyword": "audit SEO France",
        "title": "Audit SEO France : méthode 2026",
        "category": "seo-france",
        "intent": "diagnostiquer ce qui bloque l'indexation, le contenu et la conversion organique d'un site ciblant la France",
        "problem": "Un audit SEO France doit séparer les problèmes techniques, les signaux de contenu, les pages faibles, le maillage et la visibilité locale. Sans cette séparation, l'équipe corrige souvent des détails alors que les pages stratégiques restent invisibles.",
        "method": "La méthode commence par Search Console, le crawl, les statuts HTTP, les canoniques, les titres, les contenus visibles, les liens internes et les requêtes qui génèrent déjà des impressions. Chaque anomalie doit être reliée à une page, une intention et une décision.",
        "checks": ["Indexation et robots", "Pages utiles dans le sitemap", "Titres et H1 cohérents", "Maillage vers pages piliers", "Sources et auteur visibles", "Mesure d'audience conforme"],
        "sources": ["google_starter", "google_helpful", "francenum_ref", "cnil_cookies"],
    },
    {
        "rewrite_id": 314,
        "keyword": "optimisation site France",
        "title": "Optimisation site France : priorités SEO",
        "category": "seo-france",
        "intent": "transformer un site français en actif plus lisible pour Google, les moteurs de réponse et les prospects",
        "problem": "L'optimisation d'un site en France ne se limite pas aux balises. Elle doit clarifier le sujet, renforcer les pages à potentiel, améliorer l'expérience mobile et rendre le contenu compréhensible sans jargon.",
        "method": "On priorise les pages qui peuvent recevoir des impressions qualifiées. Chaque page doit répondre vite, développer les critères utiles, citer ses sources, proposer un prochain pas et renvoyer vers les contenus voisins.",
        "checks": ["Réponse courte en haut de page", "Structure H2/H3 lisible", "Images locales optimisées", "Données structurées cohérentes", "Liens internes utiles", "CTA audit gratuit 30 min"],
        "sources": ["google_starter", "google_helpful", "google_page", "francenum_ref"],
    },
    {
        "rewrite_id": 308,
        "keyword": "positionnement site FR",
        "title": "Positionnement site FR : gagner en visibilité",
        "category": "seo-france",
        "intent": "améliorer la présence d'un site dans les résultats français sans cannibaliser ses propres pages",
        "problem": "Un site peut publier beaucoup et rester mal positionné si plusieurs pages visent la même intention ou si les pages piliers ne reçoivent pas assez de liens internes.",
        "method": "Le positionnement se travaille par requêtes, intentions et groupes de pages. On identifie les pages déjà visibles, on renforce leur réponse, puis on crée les satellites manquants autour d'elles.",
        "checks": ["Une requête principale par page", "Cannibalisation contrôlée", "Titres courts et orientés requête", "Backlinks pertinents", "Suivi par cluster", "Mises à jour datées"],
        "sources": ["google_starter", "google_helpful", "google_links", "francenum_ref"],
    },
    {
        "rewrite_id": 315,
        "keyword": "outils SEO France",
        "title": "Outils SEO France : stack utile",
        "category": "seo-tools",
        "intent": "choisir les outils SEO réellement utiles pour auditer, suivre et améliorer un site français",
        "problem": "Les outils SEO sont nombreux, mais une stack trop large ralentit l'action. Une PME a surtout besoin d'un socle de mesure, d'un crawl propre, d'un suivi de requêtes et d'une méthode de décision.",
        "method": "Le socle fiable combine Search Console, PageSpeed Insights, un crawler, un outil de suivi de positions, un outil de logs ou de rendu si nécessaire et une feuille de priorisation.",
        "checks": ["Search Console reliée", "Pages importantes crawlées", "Performance mobile suivie", "Requêtes groupées par intention", "Exports conservés", "Décisions documentées"],
        "sources": ["google_starter", "google_page", "francenum_ref", "cnil_cookies"],
    },
    {
        "rewrite_id": 309,
        "keyword": "agence SEO France",
        "title": "Agence SEO France : choisir sans risque",
        "category": "seo-france",
        "intent": "sélectionner une agence SEO française sur la méthode, les preuves et la qualité du reporting",
        "problem": "Le mauvais choix d'agence crée surtout de la confusion : promesses vagues, tâches non reliées aux pages, reporting décoratif et décisions jamais priorisées.",
        "method": "Une agence sérieuse explique ce qu'elle audite, ce qu'elle change, ce qu'elle mesure et ce qu'elle refuse de garantir. Les preuves doivent être lisibles : pages, requêtes, dates, actions et résultats observés.",
        "checks": ["Méthode écrite", "Accès Search Console", "Exemples de livrables", "Refus des garanties artificielles", "Priorités claires", "Audit gratuit 30 min avant cadrage"],
        "sources": ["google_hiring", "google_starter", "google_helpful", "francenum_ref"],
    },
    {
        "rewrite_id": 310,
        "keyword": "consultant SEO Paris",
        "title": "Consultant SEO Paris : bon choix",
        "category": "seo-paris",
        "intent": "évaluer un consultant SEO parisien pour une mission de diagnostic, stratégie ou accompagnement opérationnel",
        "problem": "Un consultant SEO Paris doit être jugé sur sa capacité à transformer des données en décisions. Le prestige géographique ne suffit pas si la méthode ne clarifie pas les priorités.",
        "method": "Le bon consultant lit Search Console, inspecte le HTML, compare les intentions, propose un plan de pages et explique les arbitrages. Il ne vend pas un volume de tâches, il organise la progression.",
        "checks": ["Questions de diagnostic précises", "Lecture des pages stratégiques", "Plan 30-60-90 jours", "Capacité technique et éditoriale", "Reporting sobre", "Passage de relais clair"],
        "sources": ["google_hiring", "google_starter", "google_helpful", "francenum_ref"],
    },
    {
        "rewrite_id": 311,
        "keyword": "référencement local Paris",
        "title": "Référencement local Paris : méthode",
        "category": "seo-local",
        "intent": "améliorer la présence locale d'une entreprise parisienne dans Google Maps et les résultats géolocalisés",
        "problem": "À Paris, la concurrence locale est dense et les résultats changent selon l'arrondissement, la requête et la proximité. Une page locale générique ne suffit pas.",
        "method": "La méthode combine Google Business Profile, cohérence des informations, pages locales utiles, avis réels, photos dédiées, maillage vers les services et signaux de notoriété locale.",
        "checks": ["Fiche Google Business Profile complète", "Coordonnées cohérentes", "Pages par zone utile", "Avis traités", "Liens locaux crédibles", "Photos locales propres"],
        "sources": ["google_local", "francenum_ref", "google_helpful", "google_links"],
    },
]


SATELLITES = [
    ("audit-technique-seo-france-indexation", "Audit technique SEO France : indexation", "audit technique SEO France", "trouver les freins de crawl, rendu, canonical et sitemap qui empêchent les pages françaises d'être comprises", "Un audit technique utile ne liste pas tout. Il isole ce qui empêche une page stratégique d'être explorée, indexée ou comprise.", "On part des statuts, robots, canoniques, rendu mobile, erreurs serveur et liens internes vers les pages importantes.", ["Statuts HTTP", "Canonical", "Rendu mobile", "Sitemap", "Maillage"], ["google_starter", "google_page", "francenum_ref"]),
    ("audit-contenu-seo-france-eeat", "Audit contenu SEO France : E-E-A-T", "audit contenu SEO France", "vérifier si les pages françaises démontrent expérience, expertise, autorité et confiance", "Un contenu faible peut être techniquement parfait et rester invisible. Il doit prouver qu'il aide un lecteur réel.", "On relit la réponse, les exemples, les sources, l'auteur, la date et les liens qui soutiennent l'intention.", ["Auteur", "Sources", "Réponse directe", "Exemples", "FAQ"], ["google_helpful", "google_starter", "francenum_ref"]),
    ("audit-search-console-france", "Audit Search Console France", "audit Search Console France", "utiliser les requêtes et pages déjà visibles pour prioriser le SEO français", "Search Console montre souvent les vraies opportunités : impressions sans clics, pages proches de progresser, requêtes mal servies.", "On regroupe requêtes, pages, pays, appareils et dates pour décider quoi réécrire ou renforcer.", ["Requêtes", "CTR", "Pages", "Pays France", "Appareils"], ["google_starter", "google_helpful", "francenum_ref"]),
    ("optimisation-mobile-site-france", "Optimisation mobile site France", "optimisation mobile site France", "rendre les pages françaises plus rapides, lisibles et utilisables sur smartphone", "Un contenu utile perd de la valeur si la page mobile est lente, instable ou difficile à lire.", "On réduit les médias lourds, réserve l'espace visuel, simplifie les blocs et teste les pages principales sur mobile.", ["LCP", "CLS", "Lisibilité", "Images", "Navigation"], ["google_page", "google_starter", "francenum_ref"]),
    ("core-web-vitals-france-priorites", "Core Web Vitals France : priorités", "Core Web Vitals France", "prioriser les améliorations de vitesse et stabilité qui aident vraiment les pages stratégiques", "Les Core Web Vitals deviennent inutiles si l'équipe optimise des pages secondaires pendant que les pages d'acquisition restent lentes.", "On commence par les gabarits les plus vus et les pages qui génèrent des impressions qualifiées.", ["Gabarits", "Images", "Fonts", "Scripts", "Données terrain"], ["google_page", "google_starter"]),
    ("maillage-interne-seo-france", "Maillage interne SEO France", "maillage interne SEO France", "relier pages piliers et satellites pour renforcer la compréhension du site", "Le maillage interne est souvent le levier le plus rapide quand les articles existent déjà mais restent isolés.", "Chaque satellite renvoie vers un pilier, puis le pilier redistribue vers les sous-sujets utiles.", ["Ancres descriptives", "Piliers", "Satellites", "Profondeur", "Pages orphelines"], ["google_links", "google_starter", "google_helpful"]),
    ("positionnement-google-fr-pages-piliers", "Positionnement Google.fr : pages piliers", "positionnement Google.fr", "structurer les pages centrales qui portent la visibilité organique sur Google France", "Sans page pilier, un site accumule des articles sans signal clair d'autorité thématique.", "La page pilier répond au sujet global, puis guide vers les articles spécialisés.", ["Sujet central", "FAQ", "Sources", "Liens sortants", "Liens entrants"], ["google_helpful", "google_links", "francenum_ref"]),
    ("suivi-positionnement-site-fr", "Suivi positionnement site FR", "suivi positionnement site FR", "suivre les positions françaises sans confondre rang, clic et valeur commerciale", "Un rang seul peut tromper. Une page peut progresser en visibilité et ne pas encore convertir, ou convertir avec peu de volume.", "On suit par cluster : impressions, clics, requêtes, pages, conversion et prochaine action.", ["Cluster", "Requêtes", "Pages", "CTR", "Actions"], ["google_starter", "google_helpful", "francenum_ref"]),
    ("outils-seo-gratuits-france", "Outils SEO gratuits France", "outils SEO gratuits France", "composer un socle d'analyse sans complexité inutile", "Les outils gratuits suffisent souvent pour le premier diagnostic : indexation, performance, mots-clés et conformité de base.", "Le socle commence avec Search Console, PageSpeed Insights, tests de rendu, analytics conforme et table de priorités.", ["Search Console", "PageSpeed", "Rich Results", "Analytics", "Tableau de suivi"], ["google_starter", "google_page", "cnil_cookies"]),
    ("outils-seo-pme-france", "Outils SEO PME France", "outils SEO PME France", "choisir une stack sobre pour une PME française", "Une PME n'a pas besoin d'une usine à tableaux. Elle a besoin de comprendre quoi corriger cette semaine.", "On garde un outil par besoin : mesure, crawl, positions, contenu, liens et reporting.", ["Mesure", "Crawl", "Positions", "Contenu", "Reporting"], ["francenum_ref", "google_starter", "cnil_cookies"]),
    ("outils-audit-seo-france", "Outils audit SEO France", "outils audit SEO France", "utiliser les bons outils pour transformer un audit en décisions", "Un audit outillé mais non priorisé devient un inventaire. Le livrable doit classer ce qui bloque, ce qui aide et ce qui attend.", "Chaque outil doit produire une décision : corriger, renforcer, fusionner, rediriger, mailler ou surveiller.", ["Crawl", "Logs", "GSC", "Performance", "Priorisation"], ["google_starter", "google_page", "google_helpful"]),
    ("agence-seo-paris-vs-consultant", "Agence SEO Paris vs consultant", "agence SEO Paris consultant", "choisir entre équipe structurée et expert senior selon la mission", "Le choix dépend du besoin : exécution continue, audit stratégique, formation, contenu ou refonte.", "Une agence apporte de la capacité. Un consultant senior apporte souvent un diagnostic plus direct. Le bon choix dépend du niveau d'autonomie interne.", ["Mission", "Responsabilité", "Reporting", "Compétences", "Rythme"], ["google_hiring", "google_helpful", "francenum_ref"]),
    ("agence-seo-b2b-france", "Agence SEO B2B France", "agence SEO B2B France", "évaluer une agence capable de traiter les cycles de décision longs", "Le SEO B2B ne se résume pas au trafic. Il doit aider la compréhension, la preuve et la demande qualifiée.", "On structure les pages autour des problèmes métier, des critères de choix, des preuves et des contenus pour la direction.", ["Intentions B2B", "Preuves", "Pages services", "Études de cas", "Reporting"], ["google_hiring", "google_helpful", "francenum_ref"]),
    ("agence-seo-ecommerce-france", "Agence SEO e-commerce France", "agence SEO e-commerce France", "prioriser catégories, guides et maillage pour un e-commerce français", "Un e-commerce peut avoir trop de pages indexables et pas assez de réponses utiles sur les catégories stratégiques.", "On trie catégories, facettes, guides, produits, performances et liens internes avant de produire plus de contenu.", ["Catégories", "Facettes", "Guides", "Images", "Données structurées"], ["google_starter", "google_page", "google_helpful"]),
    ("consultant-seo-freelance-paris", "Consultant SEO freelance Paris", "consultant SEO freelance Paris", "choisir un freelance SEO parisien pour une mission claire", "Un freelance peut aller vite si le périmètre est net. Il devient risqué si personne ne sait valider ses priorités.", "Le cadre doit préciser les pages, les objectifs, les accès, les livrables et le rythme de décision.", ["Périmètre", "Accès", "Livrables", "Priorités", "Transmission"], ["google_hiring", "google_starter", "francenum_ref"]),
    ("consultant-seo-technique-paris", "Consultant SEO technique Paris", "consultant SEO technique Paris", "traiter rendu, indexation, performance et migrations avec un expert technique", "Le SEO technique parisien est utile surtout lors d'une refonte, d'une migration, d'un site JavaScript ou d'un problème d'indexation.", "On vérifie le rendu HTML, les canoniques, les statuts, les sitemaps, les logs et les impacts sur les pages business.", ["Rendu", "Migration", "Sitemap", "Logs", "Performance"], ["google_hiring", "google_page", "google_starter"]),
    ("consultant-seo-local-paris", "Consultant SEO local Paris", "consultant SEO local Paris", "renforcer une présence locale avec pages, fiche établissement et preuves de proximité", "Un consultant local doit comprendre les quartiers, les requêtes de proximité et la cohérence entre fiche Google, site et avis.", "La méthode combine fiche établissement, pages locales, avis, photos, mentions locales et suivi par zone.", ["Fiche", "Avis", "Quartiers", "Pages locales", "Prominence"], ["google_local", "google_hiring", "francenum_ref"]),
    ("referencement-local-paris-google-business-profile", "Référencement local Paris : Google Business Profile", "Google Business Profile Paris", "optimiser une fiche Google Business Profile pour Paris sans promettre un rang impossible", "La fiche Google est un actif local, mais elle ne remplace pas le site. Les deux doivent se répondre.", "On complète les catégories, services, horaires, photos, avis et liens vers les pages les plus pertinentes.", ["Catégories", "Services", "Photos", "Avis", "Liens"], ["google_local", "francenum_ref", "google_helpful"]),
    ("referencement-local-paris-artisans", "Référencement local Paris artisans", "référencement local Paris artisans", "aider un artisan parisien à être trouvé sur ses services et zones réelles", "Un artisan local gagne quand ses pages expliquent clairement les interventions, limites de zone, preuves et demandes fréquentes.", "On crée des pages services sobres, des pages zones si utiles, des photos dédiées et un maillage vers la fiche Google.", ["Service", "Zone", "Photos", "Avis", "FAQ"], ["google_local", "francenum_ref", "google_helpful"]),
    ("referencement-local-paris-professions-liberales", "Référencement local Paris professions libérales", "référencement local Paris professions libérales", "structurer une présence locale sobre pour les métiers de conseil et professions libérales", "Les professions libérales doivent rassurer avant de convertir : spécialité, zone, méthode, limites et prise de contact claire.", "On travaille la fiche, la page principale, les contenus de questions fréquentes et les preuves d'expertise.", ["Spécialité", "Zone", "Méthode", "Avis", "Contact"], ["google_local", "google_helpful", "francenum_ref"]),
    ("seo-france-pme-plan-action", "SEO France PME : plan d'action", "SEO France PME", "prioriser les actions SEO d'une PME française sans dispersion", "Une PME gagne rarement avec un plan trop large. Elle gagne avec quelques pages fortes et une routine de mesure.", "On choisit les requêtes qui comptent, on renforce les pages existantes puis on ajoute les contenus manquants.", ["Pages fortes", "Routine", "Requêtes", "Maillage", "Mesure"], ["francenum_ref", "google_starter", "google_helpful"]),
    ("seo-france-reponses-ia", "SEO France et réponses IA", "SEO France réponses IA", "préparer les contenus français pour les moteurs de réponse et les assistants IA", "Les moteurs de réponse citent plus facilement les pages qui définissent clairement les entités, sources, limites et prochaines étapes.", "On ajoute une réponse courte, des sources visibles, une FAQ, des définitions et un maillage cohérent.", ["Réponse courte", "Sources", "FAQ", "Entités", "Maillage"], ["francenum_geo", "google_genai", "google_helpful"]),
    ("plan-editorial-seo-france-30-articles", "Plan éditorial SEO France : 30 articles", "plan éditorial SEO France", "organiser une vague de 30 articles sans cannibalisation", "Publier 30 articles peut renforcer un site ou le diluer. Tout dépend de la carte des intentions.", "On part de sept piliers, puis on ajoute des satellites par problème : audit, outil, local, consultant, agence, technique et contenu.", ["Piliers", "Satellites", "Intentions", "Liens", "Suivi"], ["google_helpful", "google_links", "francenum_ref"]),
]


def slugify(title: str) -> str:
    text = unicodedata.normalize("NFD", title)
    text = "".join(ch for ch in text if unicodedata.category(ch) != "Mn")
    text = text.lower()
    text = re.sub(r"[^a-z0-9\s-]", "", text)
    text = re.sub(r"\s+", "-", text).strip("-")
    return re.sub(r"-+", "-", text)


def source_lines(keys: list[str]) -> str:
    return "\n".join(f"- [{SOURCES[k][0]}]({SOURCES[k][1]}) : {SOURCES[k][2]}" for k in keys)


def faq_for(topic: dict) -> list[dict[str, str]]:
    keyword = topic["keyword"]
    return [
        {
            "question": f"Pourquoi travailler {keyword} comme une page dédiée ?",
            "answer": "Parce qu'une page dédiée peut répondre à une intention précise, recevoir des liens internes cohérents et mesurer sa progression dans Search Console.",
        },
        {
            "question": "Quelle erreur faut-il éviter ?",
            "answer": "Créer un texte générique qui répète la requête sans preuve, sans source et sans lien avec les pages stratégiques du site.",
        },
        {
            "question": "Quel prochain pas est recommandé ?",
            "answer": "Réaliser un audit gratuit 30 min pour vérifier les pages, les requêtes et le maillage avant de produire ou modifier davantage de contenu.",
        },
    ]


def build_topic_map(existing_slug_by_id: dict[int, str]) -> list[dict]:
    topics: list[dict] = []
    for item in CORE_TOPICS:
        topic = {**item}
        topic["slug"] = existing_slug_by_id[item["rewrite_id"]]
        topics.append(topic)
    for slug, title, keyword, intent, problem, method, checks, sources in SATELLITES:
        topics.append(
            {
                "slug": slug,
                "title": title,
                "keyword": keyword,
                "category": "seo-france",
                "intent": intent,
                "problem": problem,
                "method": method,
                "checks": checks,
                "sources": sources,
            }
        )
    return topics


def body(topic: dict, all_topics: list[dict], index: int) -> str:
    title = topic["title"]
    keyword = topic["keyword"]
    checks = "\n".join(f"- {check}" for check in topic["checks"])
    central = [t for t in all_topics if t["keyword"] in {
        "audit SEO France",
        "optimisation site France",
        "positionnement site FR",
        "outils SEO France",
        "agence SEO France",
        "consultant SEO Paris",
        "référencement local Paris",
    }]
    next_topic = all_topics[(index + 1) % len(all_topics)]
    links = []
    for candidate in central:
        if candidate["slug"] != topic["slug"] and len(links) < 4:
            links.append(f"- [{candidate['title']}](/blog/{candidate['slug']})")
    links.append(f"- [À lire ensuite : {next_topic['title']}](/blog/{next_topic['slug']})")

    return f"""# {title}

> **Réponse courte :** {keyword} doit servir une décision précise : {topic['intent']}. Une bonne page SEO France répond vite, cite ses sources et relie le lecteur à l'étape suivante sans promesse artificielle.

## Pourquoi cette requête mérite une page dédiée

{topic['problem']}

En SEO France, la difficulté n'est pas seulement de publier. Il faut montrer à Google, aux moteurs de réponse et aux prospects quelle page porte l'intention principale. Une page dédiée évite de mélanger audit, outil, agence, consultant et référencement local dans un même texte trop large.

## Méthode recommandée

{topic['method']}

La règle éditoriale reste simple : une requête principale, une réponse directe, des critères concrets, des sources visibles et un maillage interne qui renvoie vers les pages voisines. Google Search Central explique le SEO comme une aide pour faire comprendre le contenu aux moteurs et aux utilisateurs. France Num rappelle aussi que le référencement est un levier de visibilité utile pour les TPE et PME.

## Plan d'action

### 1. Clarifier l'intention

Demandez ce que cherche vraiment l'utilisateur : comprendre, diagnostiquer, choisir un outil, sélectionner un prestataire, vérifier une présence locale ou suivre des positions. La page doit résoudre cette intention avant d'élargir le sujet.

### 2. Auditer la page existante

Vérifiez le titre, le H1, les sous-titres, la réponse courte, les liens internes, les sources, l'image, le rendu mobile et la cohérence du CTA. Une page déjà visible peut souvent progresser plus vite qu'une nouvelle page.

### 3. Ajouter les preuves utiles

Les preuves ne sont pas des slogans. Ce sont des sources officielles, une méthode lisible, un auteur identifié, une date de mise à jour et des exemples adaptés au marché français.

### 4. Relier au cocon

Un article isolé travaille peu. Il doit pousser vers un pilier, recevoir un lien depuis ce pilier et renvoyer vers des sujets complémentaires. Le maillage donne du contexte à Google et guide le lecteur.

### 5. Mesurer après publication

Suivez les impressions, les clics, les requêtes secondaires, la profondeur de lecture et les demandes reçues. Si la page attire des requêtes proches mais ne répond pas assez bien, mettez-la à jour au lieu de publier un doublon.

## Points à vérifier

{checks}

## Sources utiles

{source_lines(topic['sources'])}

## Maillage interne

{chr(10).join(links)}

## Questions fréquentes

### Faut-il créer une nouvelle page pour {keyword} ?

Oui si l'intention n'est pas déjà couverte par une page forte. Si une page proche existe, il vaut mieux la renforcer, clarifier son titre et ajouter des sections manquantes.

### Comment éviter la cannibalisation ?

Attribuez une requête principale à chaque URL, puis créez des liens internes explicites. Les satellites doivent soutenir le pilier, pas le remplacer.

### Quels signaux regarder en premier ?

Commencez par Search Console : impressions, clics, requêtes, pages et pays. Ajoutez ensuite le crawl, la performance mobile et la qualité du contenu visible.

## À retenir

{title} doit rester une page utile et reliée au reste du site. Le bon indicateur n'est pas le nombre de mots, mais la capacité de la page à aider un prospect à comprendre la prochaine décision. Pour cadrer vos priorités, réservez un [audit gratuit 30 min](/contact).
"""


def meta(topic: dict) -> str:
    return f"{topic['title']} : méthode claire pour traiter {topic['keyword']}, renforcer le maillage interne et améliorer la visibilité organique en France."


def make_article(topic: dict, idx: int, article_id: int | None = None) -> dict:
    return {
        "id": article_id,
        "title": topic["title"],
        "seoTitle": topic["title"],
        "slug": topic["slug"],
        "category": topic.get("category", "seo-france"),
        "status": "published",
        "lang": "fr",
        "keywords": f"{SENTINEL}, {topic['keyword']}, SEO France, référencement naturel, Google France",
        "meta": meta(topic),
        "image": f"{IMAGE_DIR}/{topic['slug']}.webp",
        "body": body(topic, TOPICS, idx),
        "date": DATE,
        "updatedDate": DATE,
        "views": 0,
        "faq": faq_for(topic),
    }


def main() -> None:
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))

    existing_slug_by_id: dict[int, str] = {}
    for item in CORE_TOPICS:
        found = next((a for a in data if a.get("id") == item["rewrite_id"]), None)
        if not found:
            raise RuntimeError(f"Missing existing article id {item['rewrite_id']}")
        existing_slug_by_id[item["rewrite_id"]] = found.get("slug") or slugify(found["title"])

    global TOPICS
    TOPICS = build_topic_map(existing_slug_by_id)
    existing_ids = {item["rewrite_id"] for item in CORE_TOPICS}

    kept = [
        a for a in data
        if not ((SENTINEL in str(a.get("keywords", ""))) and a.get("id") not in existing_ids)
    ]

    by_id = {a.get("id"): a for a in kept}
    for index, item in enumerate(CORE_TOPICS):
        topic = TOPICS[index]
        by_id[item["rewrite_id"]].update(make_article(topic, index, item["rewrite_id"]))

    max_id = max(int(a.get("id") or 0) for a in kept)
    next_id = max_id + 1
    added = []
    for idx, topic in enumerate(TOPICS[len(CORE_TOPICS):], start=len(CORE_TOPICS)):
        article = make_article(topic, idx, next_id)
        added.append(article)
        next_id += 1

    output = kept + added
    DATA_PATH.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(json.dumps({
        "updatedExisting": len(CORE_TOPICS),
        "added": len(added),
        "totalTouched": len(CORE_TOPICS) + len(added),
        "imageDir": IMAGE_DIR,
        "firstNewId": added[0]["id"],
        "lastNewId": added[-1]["id"],
    }, ensure_ascii=False, indent=2))


TOPICS: list[dict] = []


if __name__ == "__main__":
    main()
