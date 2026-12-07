"""
index-new-articles.py — IndexNow + GSC sitemap ping for 15 new EN articles on seo-true.com
Run: python scripts/index-new-articles.py
"""
import json, requests, time, sys
from pathlib import Path

DOMAIN = "seo-true.com"
INDEXNOW_KEY = "89f9b9d9a0705ed4f1b6fd2ae04d0f1d"
SITEMAP_URL = f"https://{DOMAIN}/sitemap.xml"
SA_PATH = Path(r"C:/Users/cohen.000/Downloads/gsc-service-account.json.json")

URLS = [
    "https://seo-true.com/blog/seo-tools-2026-complete-guide-to-every-tool-you-need",
    "https://seo-true.com/blog/keyword-research-complete-2026-step-by-step-guide",
    "https://seo-true.com/blog/competitor-analysis-for-seo-how-to-outrank-any-website-in-2026",
    "https://seo-true.com/blog/backlink-checker-10-best-tools-to-analyze-your-link-profile-2026",
    "https://seo-true.com/blog/seo-audit-complete-checklist-to-fix-your-website-in-2026",
    "https://seo-true.com/blog/best-seo-tools-2026-25-platforms-ranked-by-category",
    "https://seo-true.com/blog/site-audit-how-to-find-and-fix-every-technical-issue-2026",
    "https://seo-true.com/blog/rank-tracker-how-to-monitor-seo-rankings-and-win-more-traffic-2026",
    "https://seo-true.com/blog/seo-keywords-how-to-find-prioritize-and-target-the-right-terms-2026",
    "https://seo-true.com/blog/seo-competitor-analysis-full-2026-methodology-to-steal-market-share",
    "https://seo-true.com/blog/keyword-research-tool-8-best-platforms-compared-for-2026",
    "https://seo-true.com/blog/competitor-keyword-research-how-to-steal-your-rivals-best-keywords",
    "https://seo-true.com/blog/how-to-find-competitors-in-your-niche-complete-seo-guide-2026",
    "https://seo-true.com/blog/organic-competitors-how-to-identify-and-outrank-them-in-2026",
    "https://seo-true.com/blog/ppc-competitor-analysis-how-to-spy-on-rival-ad-strategies-in-2026",
]

def ping_indexnow():
    """Batch ping IndexNow (Bing + Microsoft endpoints)"""
    payload = {
        "host": DOMAIN,
        "key": INDEXNOW_KEY,
        "keyLocation": f"https://{DOMAIN}/{INDEXNOW_KEY}.txt",
        "urlList": URLS,
    }
    endpoints = [
        "https://api.indexnow.org/indexnow",
        "https://www.bing.com/indexnow",
    ]
    for ep in endpoints:
        try:
            r = requests.post(ep, json=payload, timeout=15)
            print(f"IndexNow [{ep.split('/')[2]}]: HTTP {r.status_code}")
        except Exception as e:
            print(f"IndexNow [{ep}] error: {e}")

def submit_sitemap_gsc():
    """Submit sitemap refresh via GSC API using service account"""
    try:
        from google.oauth2 import service_account
        from googleapiclient.discovery import build

        creds = service_account.Credentials.from_service_account_file(
            str(SA_PATH),
            scopes=["https://www.googleapis.com/auth/webmasters"]
        )
        svc = build("searchconsole", "v1", credentials=creds, cache_discovery=False)
        site = f"sc-domain:{DOMAIN}"

        # Submit/refresh sitemap
        svc.sitemaps().submit(siteUrl=site, feedpath=SITEMAP_URL).execute()
        print(f"GSC sitemap submitted: {SITEMAP_URL} → OK")

        # Also delete + resubmit to force re-crawl
        time.sleep(2)
        svc.sitemaps().submit(siteUrl=site, feedpath=SITEMAP_URL).execute()
        print("GSC sitemap re-pinged.")

    except ImportError:
        print("google-api-python-client not installed — skipping GSC step")
        print("Install: pip install google-api-python-client google-auth")
    except Exception as e:
        print(f"GSC sitemap error: {e}")

if __name__ == "__main__":
    print(f"=== Indexation ping — {DOMAIN} — {len(URLS)} URLs ===\n")

    print("1. IndexNow batch ping...")
    ping_indexnow()

    print("\n2. GSC sitemap submission...")
    submit_sitemap_gsc()

    print("\n=== Done. Check GSC Coverage in 24-72h. ===")
