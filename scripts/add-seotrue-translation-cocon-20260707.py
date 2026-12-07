#!/usr/bin/env python3
"""Add the SEO-True translation and multilingual SEO cocon."""

from __future__ import annotations

import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "lib" / "articles-data.json"
SENTINEL = "seotrue-translation-cocon-20260707"
IMAGE_DIR = "/blog/seo-true-translation-20260707"
DATE = "2026-07-07"

PILLARS = [
    ("audit-seo-france-guide-complet-2026-pour-diagnostiquer-votre-site", "Audit SEO France : méthode 2026"),
    ("optimisation-site-france-guide-complet-2026", "Optimisation site France : priorités SEO"),
    ("positionnement-site-web-en-france-strategie-complete-pour-ranker-sur-google-fr-en-2026", "Positionnement site FR : gagner en visibilité"),
    ("outils-seo-france-les-15-meilleurs-en-2026", "Outils SEO France : stack utile"),
    ("referencement-local-paris-dominer-les-recherches-de-proximite-en-2026", "Référencement local Paris : méthode"),
]

SOURCES = {
    "google_localized": (
        "Google Search Central - Versions localisées",
        "https://developers.google.com/search/docs/specialty/international/localized-versions",
        "Google explique que hreflang sert à signaler les versions localisées d'une page.",
    ),
    "google_multi": (
        "Google Search Central - Sites multilingues",
        "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
        "Google distingue site multilingue et site multirégional, ce qui impose une architecture claire.",
    ),
    "google_helpful": (
        "Google Search Central - Contenu utile",
        "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        "La priorité reste un contenu utile, fiable et pensé pour les personnes.",
    ),
    "w3c_i18n": (
        "W3C Internationalization",
        "https://www.w3.org/International/i18n-drafts/nav/about",
        "Le W3C rappelle que le Web doit fonctionner pour toutes les langues, écritures et cultures.",
    ),
    "cnil": (
        "CNIL - Cookies et traceurs",
        "https://www.cnil.fr/fr/cookies-et-autres-traceurs",
        "La conformité reste importante quand une version traduite cible des visiteurs français.",
    ),
    "francenum": (
        "France Num - Référencement",
        "https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement",
        "France Num rappelle que le référencement aide les TPE et PME à rendre leur site visible.",
    ),
}

TOPICS = [
    {
        "slug": "traduction-seo-france-guide-2026",
        "title": "Traduction SEO France : guide 2026",
        "intent": "structurer une traduction SEO française sans perdre l'intention de recherche",
        "angle": "On traduit la page, puis on adapte le mot-clé, le titre, l'exemple, la preuve et le maillage.",
        "checks": ["Intention", "Titre", "Meta", "Hreflang", "Maillage"],
        "sources": ["google_localized", "google_helpful", "francenum"],
    },
    {
        "slug": "simulateur-traduction-seo-prioriser-pages",
        "title": "Simulateur traduction SEO : prioriser les pages",
        "intent": "choisir quelles pages traduire en premier avec une méthode lisible",
        "angle": "Le simulateur classe les pages par intention, valeur éditoriale, preuve disponible et risque technique.",
        "checks": ["Page source", "Pays cible", "Requête", "Preuve", "Risque"],
        "sources": ["google_multi", "google_localized", "w3c_i18n"],
    },
    {
        "slug": "traduction-site-web-seo-fr-en",
        "title": "Traduction site web SEO FR EN",
        "intent": "adapter un site français vers l'anglais sans simple calque mot à mot",
        "angle": "Une page FR vers EN doit recréer la promesse de recherche, pas seulement changer les mots.",
        "checks": ["Recherche EN", "Slug", "Exemples", "Preuves", "CTA"],
        "sources": ["google_multi", "google_helpful", "w3c_i18n"],
    },
    {
        "slug": "localisation-seo-france-international",
        "title": "Localisation SEO France international",
        "intent": "différencier traduction et localisation pour une stratégie internationale",
        "angle": "La localisation adapte le contexte, les mots, les preuves et les liens au marché cible.",
        "checks": ["Marché", "Vocabulaire", "Sources", "Confiance", "Parcours"],
        "sources": ["google_multi", "w3c_i18n", "google_helpful"],
    },
    {
        "slug": "hreflang-fr-en-de-nl-guide",
        "title": "Hreflang FR EN DE NL : guide",
        "intent": "relier proprement les versions françaises, anglaises, allemandes et néerlandaises",
        "angle": "Chaque version doit pointer vers ses alternatives et conserver une version par défaut cohérente.",
        "checks": ["Self link", "Alternates", "x-default", "Sitemap", "Canonical"],
        "sources": ["google_localized", "google_multi", "w3c_i18n"],
    },
    {
        "slug": "traduction-meta-title-description-seo",
        "title": "Traduction meta title SEO",
        "intent": "traduire les titres et descriptions sans casser le clic ni la requête",
        "angle": "Le title traduit doit rester une réponse à la requête locale, pas une phrase copiée.",
        "checks": ["Requête", "Longueur", "Promesse", "Langue", "Cohérence"],
        "sources": ["google_helpful", "google_multi", "francenum"],
    },
    {
        "slug": "audit-traduction-seo-checklist",
        "title": "Audit traduction SEO : checklist",
        "intent": "diagnostiquer une traduction de site déjà publiée",
        "angle": "On audite l'indexation, les canonicals, hreflang, contenus dupliqués et preuves locales.",
        "checks": ["Indexation", "Canonical", "Hreflang", "Sources", "FAQ"],
        "sources": ["google_localized", "google_helpful", "cnil"],
    },
    {
        "slug": "traduction-articles-blog-seo",
        "title": "Traduction articles blog SEO",
        "intent": "transformer un article source en article localisé qui mérite son indexation",
        "angle": "Un article traduit doit répondre aux questions locales et recevoir un maillage spécifique.",
        "checks": ["Question", "Exemple", "Source", "FAQ", "Lien"],
        "sources": ["google_helpful", "google_multi", "w3c_i18n"],
    },
    {
        "slug": "traduction-pages-services-b2b",
        "title": "Traduction pages services B2B",
        "intent": "adapter les pages services B2B pour plusieurs langues",
        "angle": "La page service doit garder une preuve métier claire dans chaque langue cible.",
        "checks": ["Offre", "Cas d'usage", "Preuve", "Objection", "Contact"],
        "sources": ["google_helpful", "w3c_i18n", "francenum"],
    },
    {
        "slug": "traduction-seo-ecommerce-france",
        "title": "Traduction SEO e-commerce France",
        "intent": "localiser catégories, fiches et guides e-commerce pour le marché français",
        "angle": "Les catégories demandent une adaptation de l'intention, des attributs et des guides associés.",
        "checks": ["Catégorie", "Attribut", "Guide", "Avis", "Stock"],
        "sources": ["google_multi", "google_helpful", "cnil"],
    },
    {
        "slug": "traduction-seo-saas-france",
        "title": "Traduction SEO SaaS France",
        "intent": "adapter un SaaS anglophone au marché français sans perdre les requêtes métiers",
        "angle": "Le SaaS doit traduire l'usage, le problème, l'intégration et les preuves de confiance.",
        "checks": ["Persona", "Usage", "Intégration", "Sécurité", "Démo"],
        "sources": ["google_helpful", "google_multi", "w3c_i18n"],
    },
    {
        "slug": "traduction-seo-local-paris",
        "title": "Traduction SEO local Paris",
        "intent": "adapter une présence locale parisienne pour des visiteurs non francophones",
        "angle": "Le local multilingue doit garder adresse, zone, avis, services et contexte de proximité.",
        "checks": ["Zone", "Fiche locale", "Services", "Avis", "Langue"],
        "sources": ["google_localized", "google_multi", "francenum"],
    },
    {
        "slug": "outils-traduction-seo-ia",
        "title": "Outils traduction SEO IA",
        "intent": "choisir une pile d'outils IA sans oublier la validation humaine",
        "angle": "L'IA accélère le brouillon, mais l'éditeur garde la responsabilité du sens et des preuves.",
        "checks": ["Brief", "Glossaire", "Brouillon", "Relecture", "Publication"],
        "sources": ["google_helpful", "w3c_i18n", "cnil"],
    },
    {
        "slug": "workflow-traduction-seo-humaine-ia",
        "title": "Workflow traduction SEO IA humaine",
        "intent": "organiser un flux entre IA, rédacteur et contrôle SEO",
        "angle": "Le bon workflow sépare production, adaptation, contrôle et mesure après publication.",
        "checks": ["Source", "Brief", "Adaptation", "QA", "Mesure"],
        "sources": ["google_helpful", "google_multi", "w3c_i18n"],
    },
    {
        "slug": "controle-qualite-traduction-seo",
        "title": "Contrôle qualité traduction SEO",
        "intent": "vérifier une traduction avant indexation",
        "angle": "Le contrôle qualité doit couvrir lisibilité, intention, liens, sources et signaux techniques.",
        "checks": ["Lisibilité", "Intent", "Liens", "Schema", "Images"],
        "sources": ["google_localized", "google_helpful", "w3c_i18n"],
    },
    {
        "slug": "mots-cles-localises-traduction-seo",
        "title": "Mots-clés localisés traduction SEO",
        "intent": "éviter les traductions littérales de mots-clés",
        "angle": "Un mot-clé traduit doit être validé par l'usage local et la SERP cible.",
        "checks": ["SERP", "Synonyme", "Volume", "Intention", "Titre"],
        "sources": ["google_multi", "google_helpful", "francenum"],
    },
    {
        "slug": "canonical-hreflang-traduction-seo",
        "title": "Canonical hreflang traduction SEO",
        "intent": "éviter les conflits entre canonical et hreflang",
        "angle": "Chaque version indexable doit avoir son canonical propre et ses alternatives réciproques.",
        "checks": ["Canonical", "Self hreflang", "Retour", "Sitemap", "HTTP"],
        "sources": ["google_localized", "google_multi", "google_helpful"],
    },
    {
        "slug": "plan-editorial-multilingue-france",
        "title": "Plan éditorial multilingue France",
        "intent": "organiser une production multilingue sans cannibalisation",
        "angle": "Le plan part des intentions, puis crée des versions localisées seulement quand elles servent une requête.",
        "checks": ["Cluster", "Langue", "Pays", "Lien", "Refresh"],
        "sources": ["google_multi", "google_helpful", "w3c_i18n"],
    },
    {
        "slug": "traduction-seo-anglais-francais",
        "title": "Traduction SEO anglais français",
        "intent": "adapter une page anglaise au marché français",
        "angle": "L'anglais vers français demande une réécriture des preuves, du ton et des attentes de recherche.",
        "checks": ["Source EN", "Requête FR", "Preuve FR", "FAQ", "CTA"],
        "sources": ["google_multi", "google_helpful", "francenum"],
    },
    {
        "slug": "traduction-seo-francais-allemand",
        "title": "Traduction SEO français allemand",
        "intent": "préparer une version allemande lisible et crédible",
        "angle": "La version allemande doit clarifier les termes, les bénéfices et les sources sans calque français.",
        "checks": ["Terme", "Ton", "Exemple", "Source", "Hreflang"],
        "sources": ["google_localized", "google_multi", "w3c_i18n"],
    },
    {
        "slug": "traduction-seo-francais-neerlandais",
        "title": "Traduction SEO français néerlandais",
        "intent": "adapter un contenu français vers le néerlandais",
        "angle": "Le néerlandais demande des requêtes propres, des exemples locaux et un maillage cohérent.",
        "checks": ["Requête NL", "Expression", "Preuve", "Lien", "Meta"],
        "sources": ["google_multi", "google_helpful", "w3c_i18n"],
    },
    {
        "slug": "traduction-seo-suisse-fr-de",
        "title": "Traduction SEO Suisse FR DE",
        "intent": "gérer les versions françaises et allemandes pour la Suisse",
        "angle": "La Suisse demande souvent deux langues, mais aussi des variantes régionales et institutionnelles.",
        "checks": ["Canton", "Langue", "Source", "Hreflang", "Maillage"],
        "sources": ["google_multi", "w3c_i18n", "google_localized"],
    },
    {
        "slug": "traduction-seo-belgique-fr-nl",
        "title": "Traduction SEO Belgique FR NL",
        "intent": "adapter une stratégie FR/NL pour la Belgique",
        "angle": "Les pages FR et NL doivent cibler leurs propres usages, pas une simple symétrie.",
        "checks": ["FR", "NL", "Région", "Source", "Navigation"],
        "sources": ["google_multi", "google_localized", "w3c_i18n"],
    },
    {
        "slug": "traduction-seo-canada-fr-en",
        "title": "Traduction SEO Canada FR EN",
        "intent": "préparer une architecture français anglais pour le Canada",
        "angle": "Le Canada combine langue, région et variation d'intention selon la province ciblée.",
        "checks": ["Province", "Langue", "Mot-clé", "Preuve", "x-default"],
        "sources": ["google_multi", "google_localized", "w3c_i18n"],
    },
    {
        "slug": "traduction-seo-ia-risques",
        "title": "Traduction SEO IA : risques",
        "intent": "identifier les limites de la traduction automatique pour le SEO",
        "angle": "Le risque principal n'est pas l'outil, mais une page qui semble correcte sans répondre à la recherche.",
        "checks": ["Sens", "Faits", "Ton", "Source", "Validation"],
        "sources": ["google_helpful", "w3c_i18n", "cnil"],
    },
    {
        "slug": "glossaire-seo-multilingue",
        "title": "Glossaire SEO multilingue",
        "intent": "stabiliser les termes avant de traduire un site",
        "angle": "Le glossaire évite les variations incohérentes dans les titres, CTA, catégories et articles.",
        "checks": ["Terme", "Contexte", "Interdit", "Exemple", "Owner"],
        "sources": ["w3c_i18n", "google_helpful", "google_multi"],
    },
    {
        "slug": "traduction-seo-b2b-industrie",
        "title": "Traduction SEO B2B industrie",
        "intent": "traduire les pages industrielles sans perdre la précision métier",
        "angle": "L'industrie demande une terminologie stable, des cas d'usage et des preuves techniques.",
        "checks": ["Terme métier", "Cas", "Preuve", "Fiche", "Contact"],
        "sources": ["google_helpful", "w3c_i18n", "francenum"],
    },
    {
        "slug": "traduction-seo-juridique-rgpd",
        "title": "Traduction SEO juridique RGPD",
        "intent": "traduire des contenus sensibles en gardant prudence et conformité",
        "angle": "Le juridique impose un niveau de relecture plus strict et des sources à jour.",
        "checks": ["Source", "Portée", "Avertissement", "Données", "Relecture"],
        "sources": ["cnil", "google_helpful", "w3c_i18n"],
    },
    {
        "slug": "traduction-seo-sante-ymyl",
        "title": "Traduction SEO santé YMYL",
        "intent": "adapter un contenu santé avec prudence éditoriale",
        "angle": "La santé nécessite un contrôle de factualité, d'auteur et de limites dans chaque langue.",
        "checks": ["Auteur", "Source", "Limite", "Date", "FAQ"],
        "sources": ["google_helpful", "w3c_i18n", "cnil"],
    },
    {
        "slug": "simulation-impact-traduction-seo",
        "title": "Simulation impact traduction SEO",
        "intent": "estimer l'impact éditorial d'une traduction SEO avant lancement",
        "angle": "La simulation compare effort, couverture, intention et capacité de mesure, sans promesse artificielle.",
        "checks": ["Pages", "Langues", "Intentions", "QA", "Mesure"],
        "sources": ["google_multi", "google_helpful", "google_localized"],
    },
]


def internal_links(index: int) -> str:
    next_topic = TOPICS[(index + 1) % len(TOPICS)]
    previous_topic = TOPICS[(index - 1) % len(TOPICS)]
    links = [
        f"- [Simulateur traduction SEO](/simulateur-traduction)",
        *[f"- [{title}](/blog/{slug})" for slug, title in PILLARS[:4]],
        f"- [À lire ensuite : {next_topic['title']}](/blog/{next_topic['slug']})",
        f"- [À comparer : {previous_topic['title']}](/blog/{previous_topic['slug']})",
    ]
    return "\n".join(links)


def source_block(keys: list[str]) -> str:
    lines = []
    for key in keys:
        label, url, note = SOURCES[key]
        lines.append(f"- [{label}]({url}) : {note}")
    return "\n".join(lines)


def body(topic: dict[str, object], index: int) -> str:
    checks = "\n".join(f"- {item}" for item in topic["checks"])
    sources = source_block(topic["sources"])
    links = internal_links(index)
    title = topic["title"]
    intent = topic["intent"]
    angle = topic["angle"]
    return f"""# {title}

> **Réponse courte :** {title} sert à {intent}. La bonne méthode consiste à adapter l'intention, les mots-clés, les preuves, les liens internes et les signaux techniques, puis à vérifier le rendu dans Search Console.

## Pourquoi cette page mérite une vraie stratégie

Une traduction SEO n'est pas une opération de surface. Une page peut être grammaticalement correcte et pourtant inutile pour Google si elle ne répond pas à la requête locale, si ses sources restent trop génériques ou si ses balises internationales se contredisent.

{angle}

Le bon réflexe consiste à partir de la page source, puis à décider si elle mérite une version localisée. Certaines pages doivent être traduites. D'autres doivent être réécrites. D'autres encore doivent rester dans la langue d'origine si la demande locale est trop faible ou si l'intention n'existe pas vraiment.

## Méthode recommandée

### 1. Vérifier l'intention locale

Avant de traduire, comparez la requête source et la requête cible. Le vocabulaire, les exemples et les attentes peuvent changer. Une page française sur un service B2B ne devient pas automatiquement pertinente en anglais, allemand ou néerlandais.

### 2. Adapter les preuves

Les sources, cas d'usage, objections et exemples doivent parler au lecteur cible. Une preuve institutionnelle française peut aider une page française, mais une version internationale peut demander une autre source, une autre réglementation ou une formulation plus neutre.

### 3. Refaire les métadonnées

Le title, la meta description, le H1 et les intertitres doivent être écrits pour la SERP locale. La traduction littérale produit souvent des titres trop longs, flous ou moins naturels que la requête réelle.

### 4. Relier les versions

Une version traduite doit être reliée aux autres versions par hreflang quand plusieurs langues existent. Le canonical doit rester cohérent : une page française indexable ne doit pas canonicaliser vers sa version anglaise si elle vise une intention française.

### 5. Mesurer après publication

Après publication, suivez les impressions, les requêtes, les clics, les pages découvertes, les éventuels doublons et les erreurs d'alternates. Si une version attire les mauvaises requêtes, corrigez la page au lieu de multiplier les traductions.

## Points à contrôler

{checks}

## Simulation rapide

Utilisez le [simulateur traduction SEO](/simulateur-traduction) pour classer vos pages avant production. L'objectif n'est pas de produire plus, mais de choisir les pages qui ont une vraie intention, une preuve disponible et un maillage logique.

## Sources utiles

{sources}

## Maillage interne

{links}

## Questions fréquentes

### Faut-il traduire toutes les pages ?

Non. Il vaut mieux traduire les pages qui ont une intention claire, une valeur éditoriale et une vraie capacité à être maintenues.

### Une traduction automatique suffit-elle ?

Elle peut aider au brouillon, mais la page finale doit être relue pour l'intention, les sources, les titres, les liens et les contraintes techniques.

### Hreflang suffit-il à classer une page ?

Non. Hreflang aide Google à comprendre les versions localisées, mais la page doit rester utile, indexable et adaptée à sa propre requête.

## À retenir

{title} doit être traité comme une page SEO à part entière. Une traduction réussie garde le sens, adapte l'intention et rend la version locale facile à comprendre pour l'utilisateur comme pour Google. Pour cadrer vos priorités, réservez un [audit gratuit 30 min](/contact).
"""


def make_article(topic: dict[str, object], index: int, article_id: int) -> dict[str, object]:
    slug = str(topic["slug"])
    title = str(topic["title"])
    keywords = f"{title.lower()}, traduction SEO, SEO multilingue France, hreflang, localisation SEO, {SENTINEL}"
    return {
        "id": article_id,
        "title": title,
        "seoTitle": title,
        "slug": slug,
        "category": "seo-multilingue",
        "status": "published",
        "lang": "fr",
        "keywords": keywords,
        "meta": f"{title} : méthode claire pour adapter une page, contrôler hreflang, éviter la cannibalisation et mesurer les résultats.",
        "image": f"{IMAGE_DIR}/{slug}.webp",
        "body": body(topic, index),
        "date": DATE,
        "updatedDate": DATE,
        "views": 0,
        "faq": [
            {
                "question": f"Quand utiliser {title} ?",
                "answer": "Utilisez cette méthode quand une page mérite une version localisée et que l'intention de recherche existe dans la langue cible.",
            },
            {
                "question": "Que faut-il vérifier avant publication ?",
                "answer": "Vérifiez l'intention, les métadonnées, le canonical, hreflang, les sources, les liens internes et le rendu mobile.",
            },
        ],
    }


def main() -> None:
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    data = [a for a in data if SENTINEL not in str(a.get("keywords", ""))]

    existing_slugs = {a.get("slug") for a in data}
    collisions = [t["slug"] for t in TOPICS if t["slug"] in existing_slugs]
    if collisions:
        raise SystemExit(f"Slug collisions: {collisions}")

    next_id = max(int(a["id"]) for a in data) + 1
    new_articles = [make_article(topic, idx, next_id + idx) for idx, topic in enumerate(TOPICS)]
    data.extend(new_articles)

    DATA_PATH.write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(json.dumps({
        "added": len(new_articles),
        "firstId": new_articles[0]["id"],
        "lastId": new_articles[-1]["id"],
        "imageDir": IMAGE_DIR,
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
