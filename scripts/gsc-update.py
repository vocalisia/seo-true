#!/usr/bin/env python3
"""
GSC update: submit sitemap + request indexation for new articles (IDs 234-267)
"""
import json
import time
from googleapiclient.discovery import build
from google.oauth2 import service_account

SA_FILE = r"C:/Users/cohen.000/Downloads/gsc-service-account.json.json"
SITE = "sc-domain:seo-true.com"
SITE_URL = "https://seo-true.com"

SCOPES = [
    "https://www.googleapis.com/auth/webmasters",
    "https://www.googleapis.com/auth/indexing",
]

creds = service_account.Credentials.from_service_account_file(SA_FILE, scopes=SCOPES)
gsc = build("searchconsole", "v1", credentials=creds, cache_discovery=False)

# 1. Submit / refresh sitemap
print("=== Submitting sitemap ===")
sitemap_url = f"{SITE_URL}/sitemap.xml"
try:
    gsc.sitemaps().submit(siteUrl=SITE, feedpath=sitemap_url).execute()
    print(f"  OK: {sitemap_url}")
except Exception as e:
    print(f"  sitemap submit: {e}")

# 2. Check sitemap status
try:
    info = gsc.sitemaps().get(siteUrl=SITE, feedpath=sitemap_url).execute()
    print(f"  Submitted: {info.get('lastSubmitted','?')}")
    print(f"  Indexed URLs: {info.get('contents', [{}])[0].get('indexed','?')}")
    print(f"  Submitted URLs: {info.get('contents', [{}])[0].get('submitted','?')}")
except Exception as e:
    print(f"  sitemap status: {e}")

# 3. List all sitemaps for the site
print("\n=== All sitemaps ===")
try:
    sitemaps = gsc.sitemaps().list(siteUrl=SITE).execute()
    for sm in sitemaps.get("sitemap", []):
        pending = sm.get("isPending", False)
        errors = sm.get("errors", "0")
        warnings = sm.get("warnings", "0")
        contents = sm.get("contents", [{}])
        submitted = contents[0].get("submitted", "?") if contents else "?"
        indexed = contents[0].get("indexed", "?") if contents else "?"
        print(f"  {sm['path']} | submitted={submitted} indexed={indexed} errors={errors} pending={pending}")
except Exception as e:
    print(f"  list sitemaps: {e}")

# 4. URL Inspection for new articles (sample of 10)
print("\n=== URL Inspection (10 new articles) ===")
new_slugs = [
    "referencement-naturel-guide-complet-2026-seo-debutant-a-expert",
    "google-analytics-4-guide-complet-2026-configuration-rapports-kpis",
    "google-tag-manager-guide-complet-2026-installation-balises-triggers",
    "meta-description-guide-complet-2026-redaction-longueur-exemples",
    "netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026",
    "referencement-local-guide-complet-seo-local-2026",
    "core-web-vitals-guide-complet-pour-ameliorer-lexperience-utilisateur-2026",
    "donnees-structurees-guide-schema-markup-seo-2026",
    "seo-mobile-guide-complet-mobile-first-indexing-2026",
    "e-e-a-t-google-comment-construire-votre-autorite-seo-en-2026",
]

for slug in new_slugs:
    url = f"{SITE_URL}/blog/{slug}"
    try:
        result = gsc.urlInspection().index().inspect(body={
            "inspectionUrl": url,
            "siteUrl": SITE,
            "languageCode": "fr"
        }).execute()
        idx = result.get("inspectionResult", {}).get("indexStatusResult", {})
        verdict = idx.get("verdict", "?")
        coverage = idx.get("coverageState", "?")
        crawled = idx.get("lastCrawlTime", "never crawled")[:10] if idx.get("lastCrawlTime") else "never"
        print(f"  [{verdict}] {slug[:55]} | {coverage} | crawled: {crawled}")
    except Exception as e:
        print(f"  ERROR {slug[:40]}: {e}")
    time.sleep(0.5)  # respect API rate limit

print("\nDone.")
