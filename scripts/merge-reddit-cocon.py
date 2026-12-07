"""Merge 14 Reddit cocon articles (bodies in _reddit_cocon_part1.json + part2.json)
into articles-data.json with proper structure."""
import json, re, unicodedata

def slugify(t):
    t = unicodedata.normalize('NFD', t).encode('ascii', 'ignore').decode().lower()
    t = re.sub(r'[^a-z0-9\s-]', '', t)
    t = re.sub(r'\s+', '-', t).strip('-')
    return re.sub(r'-+', '-', t)

p1 = json.load(open('lib/_reddit_cocon_part1.json', encoding='utf-8'))
p2 = json.load(open('lib/_reddit_cocon_part2.json', encoding='utf-8'))
bodies = {**p1, **p2}

# Article meta per slot
articles_meta = {
    'A1_FR': {'title': 'Reddit Karma Threshold 2026 : Combien Faut-il pour Poster des Liens DoFollow', 'lang': 'fr', 'category': 'backlinks',
        'keywords': 'reddit karma, reddit karma threshold, karma seuil reddit, dofollow reddit links',
        'meta': "Reddit karma threshold 2026 : minimum exact pour poster des liens dofollow par subreddit. Tableau par niche + techniques pour gagner karma rapidement."},
    'A1_EN': {'title': 'Reddit Karma Threshold 2026: How Much Do You Need to Post DoFollow Links', 'lang': 'en', 'category': 'backlinks',
        'keywords': 'reddit karma threshold, reddit karma requirement, post reddit links, dofollow reddit',
        'meta': "Reddit karma threshold 2026: exact karma minimums to post links per subreddit. Niche table + fast karma-gain techniques. White-hat 2026 guide."},
    'A2_FR': {'title': 'AutoModerator Reddit : Comment Éviter les Bans Automatiques en 2026', 'lang': 'fr', 'category': 'backlinks',
        'keywords': 'automoderator reddit, reddit ban shadow, eviter ban reddit, mods reddit',
        'meta': "AutoModerator Reddit 2026 : règles cachées, shadow bans, comment poster sans déclencher les filtres. Guide complet pour SEO white-hat."},
    'A2_EN': {'title': 'AutoModerator Reddit: How to Avoid Automatic Bans in 2026', 'lang': 'en', 'category': 'backlinks',
        'keywords': 'automoderator reddit, reddit shadow ban, avoid reddit ban, reddit moderation',
        'meta': "AutoModerator Reddit 2026: hidden rules, shadow bans, how to post without triggering filters. Complete white-hat SEO guide."},
    'A3_FR': {'title': 'Top 50 Subreddits SEO Value 2026 : Notre Classement par Niche', 'lang': 'fr', 'category': 'backlinks',
        'keywords': 'meilleurs subreddits seo, top subreddits 2026, subreddit backlinks, reddit seo communautes',
        'meta': "Top 50 subreddits par valeur SEO en 2026 : DR, traffic, modération, ratio dofollow. Classement par niche pour ton stratégie backlinks Reddit."},
    'A3_EN': {'title': 'Top 50 SEO Value Subreddits 2026: Our Ranking by Niche', 'lang': 'en', 'category': 'backlinks',
        'keywords': 'best subreddits seo, top subreddits 2026, subreddit backlinks, reddit seo communities',
        'meta': "Top 50 subreddits by SEO value in 2026: DR, traffic, moderation, dofollow ratio. Niche-ranked for your Reddit backlinks strategy."},
    'A4_FR': {'title': 'Reddit AMA Marketing : Stratégie Complète pour Backlinks Autoritaires', 'lang': 'fr', 'category': 'backlinks',
        'keywords': 'reddit ama marketing, ama reddit strategie, backlinks ama, host ama reddit',
        'meta': "Reddit AMA marketing 2026 : comment organiser un AMA qui génère des backlinks autoritaires + cas concrets de marques. Guide pas-à-pas."},
    'A4_EN': {'title': 'Reddit AMA Marketing: Complete Strategy for Authoritative Backlinks', 'lang': 'en', 'category': 'backlinks',
        'keywords': 'reddit ama marketing, ama strategy, ama backlinks, host reddit ama',
        'meta': "Reddit AMA marketing 2026: how to host an AMA that earns authoritative backlinks + brand case studies. Step-by-step guide."},
    'A5_FR': {'title': 'Reddit vs Quora Backlinks : Comparatif Complet 2026', 'lang': 'fr', 'category': 'backlinks',
        'keywords': 'reddit vs quora, quora backlinks, reddit backlinks vs quora, q&a backlinks',
        'meta': "Reddit vs Quora backlinks 2026 : DR, traffic, dofollow ratio, modération, ROI. Lequel choisir pour ton SEO ? Comparatif honnête."},
    'A5_EN': {'title': 'Reddit vs Quora Backlinks: Complete Comparison 2026', 'lang': 'en', 'category': 'backlinks',
        'keywords': 'reddit vs quora, quora backlinks, reddit vs quora seo, q&a backlinks',
        'meta': "Reddit vs Quora backlinks 2026: DR, traffic, dofollow ratio, moderation, ROI. Which one for your SEO? Honest comparison."},
    'A6_FR': {'title': 'Reddit Comment Marketing : 7 Templates DoFollow Approuvés par les Mods', 'lang': 'fr', 'category': 'backlinks',
        'keywords': 'reddit comment marketing, templates reddit, commentaires reddit seo, dofollow comments',
        'meta': "Reddit comment marketing 2026 : 7 templates DoFollow testés, approuvés par les mods. Sans spam, sans ban. Guide white-hat."},
    'A6_EN': {'title': 'Reddit Comment Marketing: 7 DoFollow Templates Approved by Mods', 'lang': 'en', 'category': 'backlinks',
        'keywords': 'reddit comment marketing, reddit templates, reddit comments seo, dofollow comments',
        'meta': "Reddit comment marketing 2026: 7 tested DoFollow templates, mod-approved. No spam, no ban. White-hat guide."},
    'A7_FR': {'title': 'Subreddit Niche Research : Trouver les Communautés à Fort SEO Impact', 'lang': 'fr', 'category': 'backlinks',
        'keywords': 'subreddit research, niche subreddit, trouver subreddits seo, reddit niche communities',
        'meta': "Subreddit niche research 2026 : méthodologie pour identifier les communautés à fort SEO impact. Outils + critères + cas pratiques."},
    'A7_EN': {'title': 'Subreddit Niche Research: Finding Communities with High SEO Impact', 'lang': 'en', 'category': 'backlinks',
        'keywords': 'subreddit research, niche subreddits, find subreddits seo, reddit niche communities',
        'meta': "Subreddit niche research 2026: methodology to identify high-SEO-impact communities. Tools + criteria + practical cases."},
}

arts = json.load(open('lib/articles-data.json', encoding='utf-8'))
existing = {slugify(a['title']) for a in arts}
max_id = max(a['id'] for a in arts if isinstance(a.get('id'), int))

new = []
for slot, meta in articles_meta.items():
    body_key = f"{slot}_BODY"
    if body_key not in bodies:
        print(f'SKIP {slot}: no body')
        continue
    s = slugify(meta['title'])
    if s in existing:
        print(f'SKIP {slot}: slug exists {s}')
        continue
    max_id += 1
    art = {
        'id': max_id,
        'title': meta['title'],
        'slug': s,
        'category': meta['category'],
        'status': 'published',
        'lang': meta['lang'],
        'keywords': meta['keywords'],
        'meta': meta['meta'],
        'image': 'https://seo-true.com/og-image.jpg',
        'body': bodies[body_key],
        'date': '2026-05-23',
        'views': 0,
    }
    new.append(art)
    existing.add(s)
    print(f'ADD {slot}: id={max_id} | {s[:70]}')

arts_out = arts + new
json.dump(arts_out, open('lib/articles-data.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print(f'\nMerged {len(new)} articles. Total now: {len(arts_out)}')
