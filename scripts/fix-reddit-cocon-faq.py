"""Re-inject FAQ arrays into the 14 Reddit cocon articles already merged.
Source of truth: lib/article-reddit-cocon.json (which has correct FAQ).
Target: lib/articles-data.json (which is missing FAQ on ids 278-291).
"""
import json, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")

with open("lib/article-reddit-cocon.json", "r", encoding="utf-8") as f:
    batch = json.load(f)

with open("lib/articles-data.json", "r", encoding="utf-8") as f:
    arts = json.load(f)

batch_by_id = {a["id"]: a for a in batch}

fixed = 0
for a in arts:
    if a["id"] in batch_by_id:
        src = batch_by_id[a["id"]]
        if "faq" in src and src["faq"]:
            a["faq"] = src["faq"]
            fixed += 1

with open("lib/articles-data.json", "w", encoding="utf-8") as f:
    json.dump(arts, f, ensure_ascii=False, indent=2)

print(f"Fixed FAQ on {fixed} articles")
# Verify
with open("lib/articles-data.json", "r", encoding="utf-8") as f:
    d = json.load(f)
for a in d[-14:]:
    print(f"  id={a['id']} lang={a.get('lang')} faq_count={len(a.get('faq',[]))}")
