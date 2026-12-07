#!/usr/bin/env python3
"""Check real indexation status of all 44 new articles via GSC URL Inspection"""
import time
from googleapiclient.discovery import build
from google.oauth2 import service_account

SA_FILE = r"C:/Users/cohen.000/Downloads/gsc-service-account.json.json"
SITE = "sc-domain:seo-true.com"
BASE = "https://seo-true.com"
SCOPES = ["https://www.googleapis.com/auth/webmasters"]

creds = service_account.Credentials.from_service_account_file(SA_FILE, scopes=SCOPES)
gsc = build("searchconsole", "v1", credentials=creds, cache_discovery=False)

ALL_SLUGS = [
    # batch3 FR (24)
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
    # batch4 FR (5)
    "referencement-local-guide-complet-seo-local-2026",
    "core-web-vitals-guide-complet-pour-ameliorer-lexperience-utilisateur-2026",
    "donnees-structurees-guide-schema-markup-seo-2026",
    "seo-mobile-guide-complet-mobile-first-indexing-2026",
    "e-e-a-t-google-comment-construire-votre-autorite-seo-en-2026",
    # batch4 EN (5)
    "local-seo-complete-guide-2026-strategy-citations-google-business",
    "core-web-vitals-complete-guide-to-optimizing-user-experience-2026",
    "structured-data-complete-schema-markup-seo-guide-2026",
    "mobile-seo-complete-guide-to-mobile-first-indexing-2026",
    "e-e-a-t-google-how-to-build-your-seo-authority-in-2026",
    # batch3 EN (8)
    "seo-complete-guide-2026-from-beginner-to-expert",
    "google-analytics-4-complete-guide-2026-setup-reports-kpis",
    "google-tag-manager-complete-guide-2026-setup-tags-triggers",
    "ai-seo-2026-how-artificial-intelligence-is-revolutionizing-search",
    "meta-description-complete-guide-2026-writing-length-examples",
    "link-building-strategy-2026-how-to-build-powerful-backlinks",
    "youtube-seo-complete-guide-to-ranking-videos-in-2026",
    "title-tag-complete-seo-guide-2026-writing-examples",
]

print(f"Checking {len(ALL_SLUGS)} URLs...\n")

counts = {"PASS": 0, "NEUTRAL": 0, "FAIL": 0, "ERROR": 0}
status_detail = {}

for slug in ALL_SLUGS:
    url = f"{BASE}/blog/{slug}"
    try:
        result = gsc.urlInspection().index().inspect(body={
            "inspectionUrl": url,
            "siteUrl": SITE,
            "languageCode": "fr"
        }).execute()
        idx = result.get("inspectionResult", {}).get("indexStatusResult", {})
        verdict = idx.get("verdict", "UNKNOWN")
        coverage = idx.get("coverageState", "?")
        crawled = idx.get("lastCrawlTime", "")
        crawled_str = crawled[:10] if crawled else "never"

        counts[verdict] = counts.get(verdict, 0) + 1
        status_detail.setdefault(coverage, []).append(slug)

        emoji = "[OK]" if verdict == "PASS" else ("[..]" if verdict == "NEUTRAL" else "[KO]")
        print(f"  {emoji} {slug[:55]:55} | {coverage[:35]:35} | {crawled_str}")
    except Exception as e:
        counts["ERROR"] += 1
        print(f"  [ER] {slug[:55]} | {str(e)[:50]}")
    time.sleep(0.4)

print(f"\n=== RESUME ===")
print(f"  INDEXEES (PASS):    {counts.get('PASS', 0)} / {len(ALL_SLUGS)}")
print(f"  EN ATTENTE (NEUTRAL): {counts.get('NEUTRAL', 0)} / {len(ALL_SLUGS)}")
print(f"  NON INDEXEES (FAIL): {counts.get('FAIL', 0)} / {len(ALL_SLUGS)}")
print(f"  ERREURS:            {counts.get('ERROR', 0)}")

print(f"\n=== DETAIL PAR COVERAGE ===")
for cov, slugs in sorted(status_detail.items(), key=lambda x: -len(x[1])):
    print(f"  {cov}: {len(slugs)}")
