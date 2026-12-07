#!/usr/bin/env python3
"""Force Google crawl via Indexing API for all new articles (IDs 234-267)"""
import json, time
import requests
from google.oauth2 import service_account
from googleapiclient.discovery import build
from google.auth.transport.requests import Request as GoogleRequest

SA_FILE = r"C:/Users/cohen.000/Downloads/gsc-service-account.json.json"
SITE = "sc-domain:seo-true.com"
BASE = "https://seo-true.com"

SCOPES = [
    "https://www.googleapis.com/auth/webmasters",
    "https://www.googleapis.com/auth/indexing",
]

creds = service_account.Credentials.from_service_account_file(SA_FILE, scopes=SCOPES)

# All 34 new slugs (batch3a + batch3b + batch4)
NEW_SLUGS = [
    # batch3a (FR piliers + clusters)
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
    # batch3b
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
    # batch4 FR
    "referencement-local-guide-complet-seo-local-2026",
    "core-web-vitals-guide-complet-pour-ameliorer-lexperience-utilisateur-2026",
    "donnees-structurees-guide-schema-markup-seo-2026",
    "seo-mobile-guide-complet-mobile-first-indexing-2026",
    "e-e-a-t-google-comment-construire-votre-autorite-seo-en-2026",
    # batch4 EN
    "local-seo-complete-guide-2026-strategy-citations-google-business",
    "core-web-vitals-complete-guide-to-optimizing-user-experience-2026",
    "structured-data-complete-schema-markup-seo-guide-2026",
    "mobile-seo-complete-guide-to-mobile-first-indexing-2026",
    "e-e-a-t-google-how-to-build-your-seo-authority-in-2026",
]

# ── 1. Indexing API (force crawl) ─────────────────────────────────────────────
print(f"=== Indexing API — {len(NEW_SLUGS)} URLs ===")
# Refresh token
creds.refresh(GoogleRequest())
token = creds.token

ok = 0
errors = 0
for slug in NEW_SLUGS:
    url = f"{BASE}/blog/{slug}"
    try:
        resp = requests.post(
            "https://indexing.googleapis.com/v3/urlNotifications:publish",
            headers={
                "Content-Type": "application/json",
                "Authorization": f"Bearer {token}",
            },
            json={"url": url, "type": "URL_UPDATED"},
            timeout=10,
        )
        if resp.status_code == 200:
            ok += 1
            print(f"  OK {slug[:60]}")
        else:
            errors += 1
            detail = resp.json().get("error", {}).get("message", resp.text[:80])
            print(f"  ERR {resp.status_code} {slug[:50]} - {detail}")
    except Exception as e:
        errors += 1
        print(f"  ERR {slug[:50]}: {e}")
    time.sleep(0.3)

print(f"\n  Total: {ok} OK / {errors} erreurs")

# ── 2. Re-submit sitemaps ─────────────────────────────────────────────────────
print("\n=== Re-submit sitemaps ===")
gsc = build("searchconsole", "v1", credentials=creds, cache_discovery=False)
for sitemap in ["/sitemap.xml", "/sitemap-images.xml"]:
    try:
        gsc.sitemaps().submit(siteUrl=SITE, feedpath=f"{BASE}{sitemap}").execute()
        print(f"  OK {sitemap}")
    except Exception as e:
        print(f"  ERR {sitemap}: {e}")

# ── 3. Sitemap status ─────────────────────────────────────────────────────────
print("\n=== Sitemap status ===")
try:
    sitemaps = gsc.sitemaps().list(siteUrl=SITE).execute()
    for sm in sitemaps.get("sitemap", []):
        contents = sm.get("contents", [{}])
        submitted = contents[0].get("submitted", "?") if contents else "?"
        indexed = contents[0].get("indexed", "?") if contents else "?"
        errors_count = sm.get("errors", "0")
        pending = sm.get("isPending", False)
        print(f"  {sm['path'].split('/')[-1]:25} submitted={submitted:4} indexed={indexed:4} errors={errors_count} pending={pending}")
except Exception as e:
    print(f"  {e}")

print("\nDone — Google Indexing API notified + sitemaps refreshed.")
