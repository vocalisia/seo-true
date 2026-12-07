import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "lib" / "articles-data.json"
SENTINEL = "seotrue-complete-seo-pillar-20260707"
IMAGE_DIR = "/blog/seo-true-complete-seo-20260707"
DATE = "2026-07-09"


def slugify(value: str) -> str:
    replacements = str.maketrans(
        "àáâäãåçèéêëìíîïñòóôöõùúûüýÿÀÁÂÄÃÅÇÈÉÊËÌÍÎÏÑÒÓÔÖÕÙÚÛÜÝ",
        "aaaaaaceeeeiiiinooooouuuuyyAAAAAACEEEEIIIINOOOOOUUUUY",
    )
    value = value.translate(replacements).lower()
    value = re.sub(r"[^a-z0-9\s-]", "", value)
    value = re.sub(r"\s+", "-", value.strip())
    value = re.sub(r"-+", "-", value)
    return value.strip("-")


SOURCES = [
    (
        "Google Search Central - SEO Starter Guide",
        "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    ),
    (
        "Google Search Central - Search Essentials",
        "https://developers.google.com/search/docs/essentials",
    ),
    (
        "Google Search Central - Helpful content",
        "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
    ),
    (
        "Google Search Central - Crawling and indexing",
        "https://developers.google.com/search/docs/crawling-indexing",
    ),
    (
        "Google Search Central - Canonical URLs",
        "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
    ),
    (
        "Google Search Central - Structured data gallery",
        "https://developers.google.com/search/docs/appearance/structured-data/search-gallery",
    ),
    (
        "web.dev - Core Web Vitals",
        "https://web.dev/explore/learn-core-web-vitals",
    ),
    (
        "Google Search Central - Localized versions",
        "https://developers.google.com/search/docs/specialty/international/localized-versions",
    ),
    (
        "Google Search Central - Link best practices",
        "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
    ),
    (
        "Google Search Central - Build and submit a sitemap",
        "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap",
    ),
]


TEXT = {
    "fr": {
        "short": "Réponse courte",
        "method": "Méthode complète",
        "checklist": "Checklist de publication",
        "mesh": "Pour aller plus loin",
        "sources": "Sources utiles",
        "faq": "Questions fréquentes",
        "cta": "Pour cadrer vos priorités, réservez un [audit gratuit 30 min](/contact).",
        "faq_q1": "Faut-il traiter cette page comme une page pilier ?",
        "faq_a1": "Oui si elle couvre une intention large, relie des contenus satellites et donne un cadre actionnable. Une page trop courte ne joue pas le rôle de pilier.",
        "faq_q2": "Combien de liens internes faut-il prévoir ?",
        "faq_a2": "Il faut surtout des liens utiles : vers les pages mères, les articles satellites, les preuves et les prochaines étapes. La pertinence compte plus que le volume.",
        "link_sim": "Simulateur traduction SEO",
    },
    "en": {
        "short": "Short answer",
        "method": "Complete method",
        "checklist": "Publishing checklist",
        "mesh": "Next reading",
        "sources": "Useful sources",
        "faq": "Frequently asked questions",
        "cta": "To frame your priorities, book a [free 30 min audit](/contact).",
        "faq_q1": "Should this be treated as a pillar page?",
        "faq_a1": "Yes when it covers a broad intent, connects supporting articles, and gives readers a practical operating model.",
        "faq_q2": "How many internal links should be planned?",
        "faq_a2": "Plan useful links first: parent pages, supporting articles, proofs, and next actions. Relevance matters more than raw volume.",
        "link_sim": "SEO translation simulator",
    },
    "de": {
        "short": "Kurzantwort",
        "method": "Vollständige Methode",
        "checklist": "Checkliste vor Veröffentlichung",
        "mesh": "Weiterlesen",
        "sources": "Nützliche Quellen",
        "faq": "Häufige Fragen",
        "cta": "Um Prioritäten zu klären, buchen Sie ein [kostenloses 30-Minuten-Audit](/contact).",
        "faq_q1": "Sollte diese Seite als Pillar Page behandelt werden?",
        "faq_a1": "Ja, wenn sie eine breite Suchintention abdeckt, unterstützende Inhalte verbindet und ein umsetzbares Modell liefert.",
        "faq_q2": "Wie viele interne Links sind sinnvoll?",
        "faq_a2": "Wichtig sind relevante Links zu Mutterseiten, unterstützenden Artikeln, Belegen und nächsten Schritten. Qualität zählt mehr als Menge.",
        "link_sim": "SEO-Übersetzungssimulator",
    },
    "nl": {
        "short": "Kort antwoord",
        "method": "Volledige methode",
        "checklist": "Publicatiechecklist",
        "mesh": "Verder lezen",
        "sources": "Nuttige bronnen",
        "faq": "Veelgestelde vragen",
        "cta": "Om prioriteiten scherp te krijgen, plan een [gratis audit van 30 min](/contact).",
        "faq_q1": "Moet deze pagina als pijlerpagina worden behandeld?",
        "faq_a1": "Ja, wanneer de pagina een brede zoekintentie afdekt, ondersteunende artikelen verbindt en een praktisch werkmodel geeft.",
        "faq_q2": "Hoeveel interne links zijn nodig?",
        "faq_a2": "Begin met nuttige links naar hoofdpagina's, ondersteunende artikelen, bewijzen en vervolgstappen. Relevantie telt meer dan volume.",
        "link_sim": "SEO-vertaalsimulator",
    },
}


TOPICS = [
    {
        "key": "complete-guide",
        "sources": [0, 1, 2, 8],
        "titles": {
            "fr": "SEO complet 2026 : guide pilier",
            "en": "Complete SEO 2026: Pillar Guide",
            "de": "SEO komplett 2026: Leitfaden",
            "nl": "SEO compleet 2026: pijlergids",
        },
        "metas": {
            "fr": "Guide pilier SEO complet : technique, contenu, maillage, performance, sources et mesure pour structurer une stratégie durable.",
            "en": "A complete SEO pillar guide covering technical foundations, content, internal linking, performance, sources and measurement.",
            "de": "Ein vollständiger SEO-Leitfaden zu Technik, Content, interner Verlinkung, Performance, Quellen und Messung.",
            "nl": "Complete SEO-pijlergids over techniek, content, interne links, performance, bronnen en meting.",
        },
        "angle": {
            "fr": "Le SEO complet relie compréhension, qualité, crawl, maillage, expérience et mesure.",
            "en": "Complete SEO connects understanding, quality, crawlability, internal links, experience and measurement.",
            "de": "Vollständiges SEO verbindet Verständnis, Qualität, Crawlbarkeit, interne Links, Nutzererlebnis und Messung.",
            "nl": "Complete SEO verbindt begrip, kwaliteit, crawlbaarheid, interne links, ervaring en meting.",
        },
        "steps": {
            "fr": ["Définir l'intention", "Structurer le cocon", "Vérifier l'indexabilité", "Renforcer les preuves", "Mesurer les requêtes"],
            "en": ["Define intent", "Structure the cluster", "Check indexability", "Strengthen proof", "Measure queries"],
            "de": ["Intention definieren", "Cluster strukturieren", "Indexierbarkeit prüfen", "Belege stärken", "Suchanfragen messen"],
            "nl": ["Intentie bepalen", "Cluster structureren", "Indexeerbaarheid controleren", "Bewijs versterken", "Zoekopdrachten meten"],
        },
    },
    {
        "key": "audit-checklist",
        "sources": [1, 3, 4, 9],
        "titles": {
            "fr": "Audit SEO complet : checklist",
            "en": "Complete SEO Audit: Checklist",
            "de": "SEO Audit komplett: Checkliste",
            "nl": "SEO audit compleet: checklist",
        },
        "metas": {
            "fr": "Checklist d'audit SEO complet pour prioriser indexation, contenu, liens internes, performance et conformité technique.",
            "en": "A complete SEO audit checklist to prioritize indexing, content, internal links, performance and technical compliance.",
            "de": "SEO-Audit-Checkliste für Indexierung, Content, interne Links, Performance und technische Qualität.",
            "nl": "SEO-auditchecklist voor indexering, content, interne links, performance en technische kwaliteit.",
        },
        "angle": {
            "fr": "Un bon audit ne liste pas tout : il classe les blocages par impact sur la visibilité.",
            "en": "A good audit does not list everything; it ranks blockers by visibility impact.",
            "de": "Ein gutes Audit listet nicht alles auf, sondern priorisiert Hindernisse nach Sichtbarkeit.",
            "nl": "Een goede audit somt niet alles op, maar prioriteert blokkades op zichtbaarheid.",
        },
        "steps": {
            "fr": ["Crawler le site", "Comparer sitemap et pages publiées", "Identifier les doublons", "Tester les modèles", "Transformer en plan"],
            "en": ["Crawl the site", "Compare sitemap and published pages", "Find duplicates", "Test templates", "Turn findings into a plan"],
            "de": ["Website crawlen", "Sitemap und Seiten vergleichen", "Duplikate finden", "Templates prüfen", "Plan erstellen"],
            "nl": ["Site crawlen", "Sitemap en pagina's vergelijken", "Duplicaten vinden", "Templates testen", "Omzetten naar plan"],
        },
    },
    {
        "key": "technical-seo",
        "sources": [3, 4, 9, 1],
        "titles": {
            "fr": "SEO technique complet : crawl et indexation",
            "en": "Technical SEO Complete: Crawl and Index",
            "de": "Technisches SEO: Crawling und Indexierung",
            "nl": "Technische SEO: crawlen en indexeren",
        },
        "metas": {
            "fr": "Guide SEO technique complet pour clarifier crawl, indexation, canonicals, robots, sitemap et rendu HTML.",
            "en": "A complete technical SEO guide to clarify crawling, indexing, canonicals, robots, sitemaps and rendered HTML.",
            "de": "Technischer SEO-Leitfaden zu Crawling, Indexierung, Canonicals, Robots, Sitemaps und HTML-Rendering.",
            "nl": "Technische SEO-gids over crawlen, indexeren, canonicals, robots, sitemaps en HTML-rendering.",
        },
        "angle": {
            "fr": "Une page ne peut performer que si elle est trouvable, rendue, comprise et consolidée correctement.",
            "en": "A page can perform only when it is discoverable, rendered, understood and consolidated correctly.",
            "de": "Eine Seite kann nur performen, wenn sie auffindbar, gerendert, verstanden und sauber konsolidiert ist.",
            "nl": "Een pagina kan pas presteren als zij vindbaar, gerenderd, begrepen en goed geconsolideerd is.",
        },
        "steps": {
            "fr": ["Valider robots", "Lire les canonicals", "Contrôler les statuts HTTP", "Comparer HTML et rendu", "Surveiller Search Console"],
            "en": ["Validate robots", "Read canonicals", "Check HTTP status", "Compare HTML and rendering", "Monitor Search Console"],
            "de": ["Robots prüfen", "Canonicals lesen", "HTTP-Status prüfen", "HTML und Rendering vergleichen", "Search Console beobachten"],
            "nl": ["Robots controleren", "Canonicals lezen", "HTTP-status testen", "HTML en rendering vergelijken", "Search Console volgen"],
        },
    },
    {
        "key": "helpful-content",
        "sources": [2, 0, 1, 8],
        "titles": {
            "fr": "Contenu SEO complet : méthode utile",
            "en": "SEO Content Strategy: Helpful Content",
            "de": "SEO Content Strategie: hilfreiche Inhalte",
            "nl": "SEO contentstrategie: nuttige content",
        },
        "metas": {
            "fr": "Méthode de contenu SEO complet pour répondre à l'intention, citer des sources fiables et construire une page vraiment utile.",
            "en": "A complete SEO content method for intent, reliable sources, useful structure and durable page quality.",
            "de": "SEO-Content-Methode für Suchintention, verlässliche Quellen, nützliche Struktur und dauerhafte Qualität.",
            "nl": "SEO-contentmethode voor intentie, betrouwbare bronnen, nuttige structuur en duurzame kwaliteit.",
        },
        "angle": {
            "fr": "Le contenu utile répond plus vite, prouve mieux et évite les remplissages qui diluent l'intention.",
            "en": "Helpful content answers faster, proves better and avoids filler that weakens the intent.",
            "de": "Hilfreicher Content antwortet schneller, belegt besser und vermeidet Fülltext.",
            "nl": "Nuttige content antwoordt sneller, bewijst beter en vermijdt opvulling.",
        },
        "steps": {
            "fr": ["Répondre d'abord", "Définir les entités", "Ajouter preuves et limites", "Inclure une FAQ", "Mettre à jour"],
            "en": ["Answer first", "Define entities", "Add proof and limits", "Include an FAQ", "Update regularly"],
            "de": ["Zuerst antworten", "Entitäten definieren", "Belege und Grenzen nennen", "FAQ ergänzen", "Regelmäßig aktualisieren"],
            "nl": ["Eerst antwoorden", "Entiteiten definiëren", "Bewijs en grenzen toevoegen", "FAQ opnemen", "Regelmatig bijwerken"],
        },
    },
    {
        "key": "internal-linking",
        "sources": [8, 0, 1, 3],
        "titles": {
            "fr": "Maillage interne SEO : cocon sémantique",
            "en": "Internal Linking SEO: Topic Clusters",
            "de": "Interne Verlinkung SEO: Themencluster",
            "nl": "Interne links SEO: topicclusters",
        },
        "metas": {
            "fr": "Guide de maillage interne SEO pour relier pages piliers, articles satellites, ancres descriptives et parcours de décision.",
            "en": "Internal linking SEO guide for pillar pages, supporting articles, descriptive anchors and decision paths.",
            "de": "Interne-Verlinkung-Leitfaden für Pillar Pages, unterstützende Artikel, Ankertexte und Entscheidungswege.",
            "nl": "Gids voor interne links tussen pijlerpagina's, ondersteunende artikelen, ankerteksten en beslispaden.",
        },
        "angle": {
            "fr": "Le maillage interne donne un chemin aux lecteurs et un contexte aux moteurs.",
            "en": "Internal links give readers a path and search engines context.",
            "de": "Interne Links geben Lesern Wege und Suchmaschinen Kontext.",
            "nl": "Interne links geven lezers een pad en zoekmachines context.",
        },
        "steps": {
            "fr": ["Choisir la page pilier", "Lister les satellites", "Écrire des ancres claires", "Éviter les liens décoratifs", "Mesurer les pages orphelines"],
            "en": ["Choose the pillar", "List supporting articles", "Write clear anchors", "Avoid decorative links", "Measure orphan pages"],
            "de": ["Pillar wählen", "Stützartikel listen", "Klare Anker schreiben", "Dekorative Links vermeiden", "Verwaiste Seiten messen"],
            "nl": ["Pijler kiezen", "Ondersteunende artikelen bepalen", "Heldere ankers schrijven", "Decoratieve links vermijden", "Weespagina's meten"],
        },
    },
    {
        "key": "structured-data",
        "sources": [5, 1, 0, 2],
        "titles": {
            "fr": "Données structurées SEO : guide complet",
            "en": "Structured Data SEO: Complete Guide",
            "de": "Strukturierte Daten SEO: Leitfaden",
            "nl": "Gestructureerde data SEO: gids",
        },
        "metas": {
            "fr": "Guide SEO des données structurées pour choisir les schémas utiles, éviter les promesses invisibles et tester le balisage.",
            "en": "Structured data SEO guide to choose useful schemas, avoid invisible promises and test markup.",
            "de": "SEO-Leitfaden für strukturierte Daten: passende Schemas wählen, Versprechen vermeiden, Markup testen.",
            "nl": "SEO-gids voor gestructureerde data: schema's kiezen, claims vermijden en markup testen.",
        },
        "angle": {
            "fr": "Les données structurées aident à clarifier la page, mais elles ne compensent pas un contenu faible.",
            "en": "Structured data clarifies the page, but it does not compensate for weak content.",
            "de": "Strukturierte Daten klären die Seite, ersetzen aber keinen schwachen Inhalt.",
            "nl": "Gestructureerde data verduidelijkt de pagina, maar compenseert geen zwakke content.",
        },
        "steps": {
            "fr": ["Choisir le bon type", "Aligner balisage et contenu visible", "Tester le JSON-LD", "Éviter les champs non pertinents", "Surveiller les erreurs"],
            "en": ["Choose the right type", "Match markup to visible content", "Test JSON-LD", "Avoid irrelevant fields", "Monitor errors"],
            "de": ["Passenden Typ wählen", "Markup und sichtbaren Inhalt abgleichen", "JSON-LD testen", "Irrelevante Felder vermeiden", "Fehler beobachten"],
            "nl": ["Juiste type kiezen", "Markup koppelen aan zichtbare content", "JSON-LD testen", "Irrelevante velden vermijden", "Fouten volgen"],
        },
    },
    {
        "key": "core-web-vitals",
        "sources": [6, 1, 0, 3],
        "titles": {
            "fr": "Core Web Vitals SEO : guide complet",
            "en": "Core Web Vitals SEO: Complete Guide",
            "de": "Core Web Vitals SEO: Leitfaden",
            "nl": "Core Web Vitals SEO: gids",
        },
        "metas": {
            "fr": "Guide Core Web Vitals SEO pour relier LCP, INP, CLS, expérience utilisateur et priorités de correction.",
            "en": "Core Web Vitals SEO guide connecting LCP, INP, CLS, user experience and correction priorities.",
            "de": "Core-Web-Vitals-Leitfaden zu LCP, INP, CLS, Nutzererlebnis und Korrekturprioritäten.",
            "nl": "Core Web Vitals-gids over LCP, INP, CLS, gebruikerservaring en correctieprioriteiten.",
        },
        "angle": {
            "fr": "La performance SEO n'est pas seulement une note : c'est la vitesse à laquelle le lecteur peut agir.",
            "en": "SEO performance is not just a score; it is how quickly the reader can act.",
            "de": "SEO-Performance ist nicht nur ein Score, sondern wie schnell der Leser handeln kann.",
            "nl": "SEO-performance is niet alleen een score, maar hoe snel de lezer kan handelen.",
        },
        "steps": {
            "fr": ["Mesurer terrain et labo", "Prioriser LCP", "Réduire les tâches longues", "Stabiliser le layout", "Tester les modèles"],
            "en": ["Measure field and lab data", "Prioritize LCP", "Reduce long tasks", "Stabilize layout", "Test templates"],
            "de": ["Feld- und Labordaten messen", "LCP priorisieren", "Lange Tasks reduzieren", "Layout stabilisieren", "Templates testen"],
            "nl": ["Field- en labdata meten", "LCP prioriteren", "Lange taken verminderen", "Layout stabiliseren", "Templates testen"],
        },
    },
    {
        "key": "international-hreflang",
        "sources": [7, 0, 1, 8],
        "titles": {
            "fr": "SEO international : hreflang complet",
            "en": "International SEO: Complete Hreflang",
            "de": "Internationales SEO: Hreflang Leitfaden",
            "nl": "Internationale SEO: hreflang gids",
        },
        "metas": {
            "fr": "Guide SEO international pour structurer hreflang, langues, versions localisées et maillage entre marchés.",
            "en": "International SEO guide for hreflang, languages, localized versions and cross-market internal links.",
            "de": "Internationaler SEO-Leitfaden für Hreflang, Sprachen, lokalisierte Versionen und Marktverlinkung.",
            "nl": "Internationale SEO-gids voor hreflang, talen, gelokaliseerde versies en marktlinks.",
        },
        "angle": {
            "fr": "Une traduction indexable doit être une vraie version locale, reliée aux variantes par un signal cohérent.",
            "en": "An indexable translation must be a real localized version connected to variants by a coherent signal.",
            "de": "Eine indexierbare Übersetzung muss eine echte lokale Version mit konsistentem Signal sein.",
            "nl": "Een indexeerbare vertaling moet een echte lokale versie zijn met een consistent signaal.",
        },
        "steps": {
            "fr": ["Créer une URL par langue", "Traduire l'intention", "Relier les variantes", "Tester les réciprocités", "Suivre les impressions par pays"],
            "en": ["Create one URL per language", "Translate intent", "Connect variants", "Test reciprocity", "Track impressions by country"],
            "de": ["Eine URL pro Sprache erstellen", "Intention übersetzen", "Varianten verbinden", "Rückverweise testen", "Impressionen nach Land verfolgen"],
            "nl": ["Eén URL per taal maken", "Intentie vertalen", "Varianten verbinden", "Wederkerigheid testen", "Impressies per land volgen"],
        },
    },
]


def build_body(topic: dict, lang: str, topic_slugs: dict[str, dict[str, str]]) -> str:
    t = TEXT[lang]
    title = topic["titles"][lang]
    angle = topic["angle"][lang]
    intro = {
        "fr": "Cette page sert de pilier : elle donne le cadre, les contrôles et les liens qui évitent de traiter le SEO comme une suite d'actions isolées.",
        "en": "This page works as a pillar: it gives the framework, checks and links that keep SEO from becoming a set of isolated actions.",
        "de": "Diese Seite dient als Pillar Page: Sie liefert Rahmen, Prüfungen und Links, damit SEO nicht zu isolierten Einzelaktionen wird.",
        "nl": "Deze pagina werkt als pijler: ze geeft het kader, de controles en de links waardoor SEO geen losse reeks acties wordt.",
    }[lang]
    steps = topic["steps"][lang]
    all_links = []
    for other in TOPICS:
        if other["key"] == topic["key"]:
            continue
        all_links.append((other["titles"][lang], topic_slugs[other["key"]][lang]))
    link_lines = "\n".join(f"- [{label}](/blog/{slug})" for label, slug in all_links[:4])
    source_lines = "\n".join(f"- [{SOURCES[i][0]}]({SOURCES[i][1]})" for i in topic["sources"])
    step_blocks = "\n\n".join(
        f"### {idx}. {step}\n\n{paragraph_for_step(lang, step, angle)}"
        for idx, step in enumerate(steps, 1)
    )
    checklist = checklist_for_lang(lang)
    return f"""# {title}

> **{t["short"]} :** {angle} {intro}

## {t["method"]}

{step_blocks}

## {t["checklist"]}

{checklist}

## {t["mesh"]}

{link_lines}
- [{t["link_sim"]}](/simulateur-traduction)

## {t["sources"]}

{source_lines}

## {t["faq"]}

### {t["faq_q1"]}

{t["faq_a1"]}

### {t["faq_q2"]}

{t["faq_a2"]}

{t["cta"]}
"""


def paragraph_for_step(lang: str, step: str, angle: str) -> str:
    if lang == "fr":
        return (
            f"{step} ne doit pas rester une ligne dans un tableur. Il faut relier ce point à l'intention de recherche, "
            f"au contenu visible, au maillage interne et à la capacité de la page à être comprise par Google. {angle}"
        )
    if lang == "en":
        return (
            f"{step} should not stay as a spreadsheet item. Connect it to search intent, visible content, internal links "
            f"and the page's ability to be understood by Google. {angle}"
        )
    if lang == "de":
        return (
            f"{step} darf nicht nur ein Punkt in einer Liste bleiben. Verbinden Sie ihn mit Suchintention, sichtbarem Inhalt, "
            f"interner Verlinkung und der Verständlichkeit der Seite für Google. {angle}"
        )
    return (
        f"{step} mag geen los lijstpunt blijven. Koppel het aan zoekintentie, zichtbare content, interne links "
        f"en de mate waarin Google de pagina kan begrijpen. {angle}"
    )


def checklist_for_lang(lang: str) -> str:
    items = {
        "fr": [
            "Le titre commence par la requête principale.",
            "La réponse courte est visible dès le début.",
            "Les sources sont fiables, récentes et directement liées au sujet.",
            "Les liens internes utilisent des ancres descriptives.",
            "La page a une image locale dédiée et une FAQ utile.",
        ],
        "en": [
            "The title starts with the main query.",
            "The short answer appears near the top.",
            "Sources are reliable, recent and directly tied to the topic.",
            "Internal links use descriptive anchors.",
            "The page has a dedicated local image and a useful FAQ.",
        ],
        "de": [
            "Der Titel beginnt mit der Hauptanfrage.",
            "Die Kurzantwort steht am Anfang.",
            "Quellen sind verlässlich, aktuell und thematisch passend.",
            "Interne Links nutzen klare Ankertexte.",
            "Die Seite hat ein eigenes lokales Bild und eine nützliche FAQ.",
        ],
        "nl": [
            "De titel begint met de hoofdzoekvraag.",
            "Het korte antwoord staat bovenaan.",
            "Bronnen zijn betrouwbaar, actueel en direct relevant.",
            "Interne links gebruiken beschrijvende ankers.",
            "De pagina heeft een eigen lokale afbeelding en een nuttige FAQ.",
        ],
    }[lang]
    return "\n".join(f"- {item}" for item in items)


def main() -> None:
    articles = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    articles = [a for a in articles if SENTINEL not in (a.get("keywords") or "")]
    existing_slugs = {a.get("slug") for a in articles}
    max_id = max(int(a["id"]) for a in articles)

    topic_slugs = {
        topic["key"]: {lang: slugify(topic["titles"][lang]) for lang in ("fr", "en", "de", "nl")}
        for topic in TOPICS
    }

    new_articles = []
    for topic in TOPICS:
        for lang in ("fr", "en", "de", "nl"):
            title = topic["titles"][lang]
            slug = topic_slugs[topic["key"]][lang]
            if slug in existing_slugs:
                raise SystemExit(f"Slug collision: {slug}")
            max_id += 1
            new_articles.append(
                {
                    "id": max_id,
                    "title": title,
                    "seoTitle": title,
                    "translationKey": f"{SENTINEL}-{topic['key']}",
                    "slug": slug,
                    "category": "seo-complet",
                    "status": "published",
                    "lang": lang,
                    "keywords": f"{SENTINEL}, seo complet, complete seo, seo technique, contenu seo, maillage interne, {topic['key']}",
                    "meta": topic["metas"][lang],
                    "image": f"{IMAGE_DIR}/{slug}.webp",
                    "body": build_body(topic, lang, topic_slugs),
                    "date": DATE,
                    "updatedDate": DATE,
                    "views": 0,
                    "faq": [
                        {"question": TEXT[lang]["faq_q1"], "answer": TEXT[lang]["faq_a1"]},
                        {"question": TEXT[lang]["faq_q2"], "answer": TEXT[lang]["faq_a2"]},
                    ],
                }
            )

    articles.extend(new_articles)
    DATA_PATH.write_text(json.dumps(articles, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(
        json.dumps(
            {
                "added": len(new_articles),
                "firstId": new_articles[0]["id"],
                "lastId": new_articles[-1]["id"],
                "imageDir": IMAGE_DIR,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
