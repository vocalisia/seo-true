#!/usr/bin/env python3
"""
Maillage interne : ajoute section 'Articles liés' aux anciens articles
pointant vers les nouveaux piliers batch3 + batch4 (IDs 234-267).
Évite duplicate links + slug-aware.
"""
import json
import os
import re
import unicodedata

DATA = os.path.join(os.path.dirname(__file__), "..", "lib", "articles-data.json")


def slugify(t: str) -> str:
    t = unicodedata.normalize("NFD", t)
    t = "".join(c for c in t if not unicodedata.combining(c))
    t = t.lower()
    t = re.sub(r"[^a-z0-9\s-]", "", t)
    t = re.sub(r"\s+", "-", t)
    t = re.sub(r"-+", "-", t)
    return t.strip("-")


# New pillar articles by topic
PILLARS = {
    "seo-general": {"id": 234, "title": "Référencement Naturel : Guide Complet (SEO du Débutant à l'Expert) 2026", "label": "Référencement Naturel : Guide Complet 2026"},
    "ga4": {"id": 235, "title": "Google Analytics 4 : Guide Complet 2026 (Configuration, Rapports, KPIs)", "label": "Google Analytics 4 : Guide Complet 2026"},
    "gtm": {"id": 236, "title": "Google Tag Manager : Guide Complet 2026 (Installation, Balises, Triggers)", "label": "Google Tag Manager : Guide Complet 2026"},
    "ia-seo": {"id": 237, "title": "IA SEO : Comment l'Intelligence Artificielle Révolutionne le Référencement 2026", "label": "IA SEO : Guide 2026"},
    "meta": {"id": 246, "title": "Meta Description : Guide Complet 2026 (Rédaction, Longueur, Exemples)", "label": "Meta Description : Guide Complet 2026"},
    "netlinking": {"id": 247, "title": "Netlinking : Stratégie Complète pour Obtenir des Backlinks Puissants 2026", "label": "Netlinking : Stratégie Complète 2026"},
    "youtube": {"id": 248, "title": "SEO YouTube : Guide Complet pour Référencer ses Vidéos 2026", "label": "SEO YouTube : Guide Complet 2026"},
    "title": {"id": 249, "title": "Balise Title : Guide Complet SEO 2026 (Rédaction + Exemples)", "label": "Balise Title : Guide SEO 2026"},
    "local": {"id": 258, "title": "Référencement Local : Guide Complet SEO Local 2026", "label": "Référencement Local : Guide Complet 2026"},
    "cwv": {"id": 259, "title": "Core Web Vitals : Guide Complet pour Améliorer l'Expérience Utilisateur 2026", "label": "Core Web Vitals : Guide Complet 2026"},
    "schema": {"id": 260, "title": "Données Structurées : Guide Schema Markup SEO 2026", "label": "Données Structurées Schema Markup 2026"},
    "mobile": {"id": 261, "title": "SEO Mobile : Guide Complet Mobile-First Indexing 2026", "label": "SEO Mobile : Guide Mobile-First 2026"},
    "eeat": {"id": 262, "title": "E-E-A-T Google : Comment Construire votre Autorité SEO en 2026", "label": "E-E-A-T Google : Autorité SEO 2026"},
}

# Compute slug for each pillar
for k, p in PILLARS.items():
    p["slug"] = slugify(p["title"])

# Keyword → pillar topic mapping
TOPIC_MAP = {
    "seo-general": ["référencement naturel", "seo guide", "référencement", "seo basics"],
    "ga4": ["google analytics", "ga4", "analytics"],
    "gtm": ["tag manager", "gtm", "google tag", "tracking"],
    "ia-seo": ["ia seo", "intelligence artificielle", "chatgpt", "ia"],
    "meta": ["meta description", "meta tag", "balise meta"],
    "netlinking": ["netlinking", "backlinks", "link building", "linkbuilding", "lien externe"],
    "youtube": ["youtube", "video seo", "vidéo"],
    "title": ["balise title", "title tag", "titre page"],
    "local": ["seo local", "référencement local", "google business", "local pack"],
    "cwv": ["core web vitals", "vitesse", "performance web", "lcp", "page speed"],
    "schema": ["schema", "données structurées", "structured data", "rich snippets"],
    "mobile": ["mobile", "mobile-first", "responsive"],
    "eeat": ["e-e-a-t", "eat", "expertise", "autorité"],
}


def find_relevant_topics(article: dict) -> list:
    """Return list of topic keys most relevant to this old article."""
    kw = (article.get("keywords", "") or "").lower()
    title = article.get("title", "").lower()
    cat = (article.get("category", "") or "").lower()
    text = f"{title} {kw} {cat}"

    scores = {}
    for topic, terms in TOPIC_MAP.items():
        score = sum(1 for term in terms if term in text)
        if score > 0:
            scores[topic] = score

    return [t for t, _ in sorted(scores.items(), key=lambda x: -x[1])][:4]


def build_section(topics: list) -> str:
    """Build the 'Articles liés' markdown section."""
    if not topics:
        return ""
    lines = ["\n\n## Articles liés sur ce thème\n"]
    for t in topics:
        p = PILLARS[t]
        lines.append(f"- [{p['label']}](/blog/{p['slug']})")
    return "\n".join(lines) + "\n"


def main():
    with open(DATA, "r", encoding="utf-8") as f:
        articles = json.load(f)

    # New article IDs (don't add maillage to them)
    NEW_IDS = set(range(234, 268))

    # Skip if article already has this section
    MARKER = "## Articles liés sur ce thème"

    # Skip articles too short (<500 chars) or already updated
    updated = 0
    skipped_short = 0
    skipped_existing = 0
    skipped_new = 0
    skipped_no_topic = 0

    for art in articles:
        aid = art.get("id")
        if aid in NEW_IDS:
            skipped_new += 1
            continue

        body = art.get("body", "")
        if not body or len(body) < 500:
            skipped_short += 1
            continue

        if MARKER in body:
            skipped_existing += 1
            continue

        topics = find_relevant_topics(art)
        # Filter: don't link to self
        my_slug = slugify(art.get("title", ""))
        topics = [t for t in topics if PILLARS[t]["slug"] != my_slug]

        if not topics:
            skipped_no_topic += 1
            continue

        section = build_section(topics[:4])
        art["body"] = body.rstrip() + section
        updated += 1

    with open(DATA, "w", encoding="utf-8") as f:
        json.dump(articles, f, ensure_ascii=False, indent=2)

    print(f"Articles updated:      {updated}")
    print(f"Skipped (new batch):   {skipped_new}")
    print(f"Skipped (already done): {skipped_existing}")
    print(f"Skipped (too short):   {skipped_short}")
    print(f"Skipped (no topic):    {skipped_no_topic}")
    print(f"Total articles:        {len(articles)}")


if __name__ == "__main__":
    main()
