#!/usr/bin/env python3
"""Refresh priority SEO-True articles from GSC signals without changing design."""

from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path


DATA = Path("lib/articles-data.json")
TODAY = "2026-07-10"
GOOGLE_STARTER = "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=fr"
GOOGLE_CRAWL = "https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers?hl=fr"
GOOGLE_SCHEMA = "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=fr"
GOOGLE_HREFLANG = "https://developers.google.com/search/docs/specialty/international/localized-versions?hl=fr"
WEB_VITALS = "https://web.dev/articles/vitals?hl=fr"


def slugify(value: str) -> str:
    value = unicodedata.normalize("NFD", value)
    value = "".join(char for char in value if unicodedata.category(char) != "Mn")
    value = re.sub(r"[^a-z0-9\s-]", "", value.lower())
    return re.sub(r"-+", "-", re.sub(r"\s+", "-", value)).strip("-")


PILLARS = {
    "seo-complet-2026-guide-pilier": {
        "alt": "Consultant SEO analysant des indicateurs de recherche et une strategie de contenu",
        "answer": "Le SEO complet relie l'intention de recherche, la qualite editoriale, la technique, le maillage et la mesure. Le bon ordre consiste a supprimer les blocages d'exploration, rendre chaque page utile, puis utiliser les donnees pour concentrer l'effort sur les opportunites reelles.",
        "intro": "Une strategie SEO solide ne commence pas par la publication de dizaines de pages. Elle commence par une question simple : quelle page doit resoudre quelle intention, pour quel lecteur, et avec quelle preuve ? Une fois cette reponse ecrite, la technique et le maillage servent a rendre ce travail trouvable et compréhensible.",
        "sections": [
            ("Commencer par une carte des intentions", "Listez les questions commerciales, informationnelles et de comparaison de votre marche. Pour chaque requete, choisissez une page principale et une action attendue du lecteur. Deux pages qui promettent la meme reponse se disputent les memes signaux. Une page pilier pose le cadre ; les pages satellites traitent une sous-question concrete et renvoient vers le pilier avec une ancre descriptive."),
            ("Faire passer la qualite avant le volume", "Un contenu utile donne une reponse courte avant les details, explique les conditions et cite les sources qui permettent de verifier les faits. Ajoutez les limites de la methode, les criteres de decision et des exemples de mise en oeuvre. Cette profondeur aide autant le lecteur que le moteur a identifier le sujet reel de la page."),
            ("Verifier les signaux techniques", "Une page ne peut pas progresser si elle est inaccessible, bloquee, dupliquee ou absente du parcours interne. Controlez le code HTTP, la balise canonique, la presence dans le sitemap, le rendu HTML et les liens entrants depuis des pages pertinentes. Ces controles n'ameliorent pas un texte faible, mais evitent de perdre une bonne page avant meme que Google la considere."),
            ("Piloter avec Search Console", "Suivez les impressions, le taux de clic et la position par page et par requete. Une page en positions 5 a 15 avec beaucoup d'impressions est souvent une meilleure priorite qu'un nouveau sujet sans visibilite. Comparez les periodes apres chaque mise a jour, notez le changement effectue et attendez le recrawl avant de conclure."),
        ],
        "check": ["Une intention principale par URL", "Un titre et une meta qui decrivent exactement la reponse", "Des liens internes depuis les contenus proches", "Une source primaire pour les affirmations importantes", "Un suivi GSC apres chaque mise a jour"],
        "links": ["[Audit SEO complet](/blog/audit-seo-complet-checklist)", "[SEO technique : crawl et indexation](/blog/seo-technique-complet-crawl-et-indexation)", "[Maillage interne SEO](/blog/maillage-interne-seo-cocon-semantique)"],
        "faq": [("Par quoi commencer un SEO complet ?", "Commencez par les pages deja visibles dans Search Console, puis corrigez les blocages techniques et le decalage entre intention, titre et contenu."), ("Combien de pages faut-il publier ?", "Le volume ne remplace pas la couverture utile. Une page principale et quelques satellites bien relies valent mieux qu'un ensemble de pages qui repetent la meme reponse.")],
    },
    "audit-seo-complet-checklist": {
        "alt": "Audit SEO sur ordinateur avec controle d indexation et de performances",
        "answer": "Un audit SEO complet classe les problemes selon leur impact : indexation et canonicals d'abord, intention et contenu ensuite, puis maillage, performance et mesure. Une checklist devient utile seulement si chaque ligne debouche sur une decision et un responsable.",
        "intro": "Un audit ne consiste pas a accumuler des alertes d'outils. Son resultat attendu est une feuille de route : ce qui bloque la visibilite maintenant, ce qui peut gagner des clics rapidement, et ce qui doit etre surveille apres publication.",
        "sections": [
            ("Inventorier les URL qui comptent", "Recensez les pages de service, les piliers, les contenus qui generent des impressions et les anciennes URL encore liees. Comparez cette liste au sitemap et aux rapports d'indexation. Une URL utile doit repondre en HTTP 200, etre indexable et etre joignable par au moins un lien interne pertinent."),
            ("Lire les donnees avant les scores", "Dans Search Console, segmentez par requete, page, appareil et pays. Cherchez les pages avec des impressions sans clic, les requetes proches reparties sur plusieurs URL et les pertes recentes. Les scores d'outils servent a explorer, mais ils ne remplacent pas la priorite donnee par les donnees de recherche."),
            ("Evaluer la page vue par le lecteur", "Controlez la promesse du titre, la reponse dans le premier ecran, la precision des exemples et la presence de sources. Les phrases generiques, les tableaux sans contexte et les listes qui ne donnent aucune decision sont des signaux de contenu faible. Remplacez-les par des controles, des cas limites et des actions concretes."),
            ("Traiter puis verifier", "Pour chaque correction, notez l'URL, l'hypothese, la date et le signal attendu. Verifiez ensuite le rendu, le canonical, le sitemap et la reponse serveur. Apres recrawl, comparez impressions, position et clics. Cette boucle evite de modifier plusieurs elements a la fois sans savoir ce qui a produit un effet."),
        ],
        "check": ["Pages strategiques accessibles et indexables", "Canonicals coherentes avec les redirections", "Pages avec impressions et CTR faible traitees en premier", "Contenu qui repond avant de developper", "Controle post-publication documente"],
        "links": ["[SEO complet : guide pilier](/blog/seo-complet-2026-guide-pilier)", "[Donnees structurees SEO](/blog/donnees-structurees-seo-guide-complet)", "[Core Web Vitals](/blog/core-web-vitals-seo-guide-complet)"],
        "faq": [("Quelle est la premiere priorite d'un audit SEO ?", "Les URL importantes qui ne peuvent pas etre explorees, indexees ou canonicalisees correctement passent avant les optimisations de texte."), ("A quelle frequence faire un audit ?", "Suivez les signaux critiques en continu et realisez une revue complete apres une refonte, une migration ou une baisse inhabituelle dans Search Console.")],
    },
    "seo-technique-complet-crawl-et-indexation": {
        "alt": "Specialiste SEO verifiant exploration indexation et sitemap sur un ecran",
        "answer": "Le SEO technique permet a Google de recuperer, rendre et choisir la bonne version d'une page. Les controles prioritaires sont le code HTTP, robots.txt, les canonicals, les redirections, le sitemap et les liens internes vers les URL strategiques.",
        "intro": "La technique ne remplace pas la valeur editoriale. En revanche, un bon contenu reste invisible si Google ne peut pas le trouver, le rendre ou comprendre quelle URL doit etre conservee dans l'index.",
        "sections": [
            ("Comprendre le parcours d'une URL", "Une URL doit etre decouverte, exploree, rendue et evaluee avant d'etre retenue dans l'index. Le sitemap est un indice ; les liens internes et externes sont d'autres chemins de decouverte. Verifiez que la version qui repond en 200 est aussi celle qui porte le contenu, les metadonnees et le canonical attendu."),
            ("Eliminer les signaux contradictoires", "Une page ne doit pas a la fois etre dans le sitemap, pointer vers une autre canonical et etre redirigee ailleurs. Sur les contenus proches, choisissez une URL principale et redirigez les anciennes variantes lorsqu'elles ne portent plus une intention distincte. Gardez les pages qui repondent a des requetes differentes, mais rendez leur promesse explicite."),
            ("Verifier le rendu et les ressources", "Google interprete les pages rendues. Un titre, une reponse ou un lien important qui depend d'un script defaillant peut ne pas etre exploite comme prevu. Testez les pages avec un navigateur normal, verifiez les erreurs reseau et assurez-vous que les images, CSS et JavaScript necessaires au contenu ne sont pas bloques."),
            ("Utiliser Search Console pour confirmer", "L'inspection d'URL confirme le statut connu par Google, le canonical choisi et les problemes d'exploration. Utilisez-la pour un echantillon de pages prioritaires, pas comme un bouton magique. Si une page est detectee mais non indexee, travaillez d'abord son utilite, son unicite et son acces depuis des pages fortes."),
        ],
        "check": ["HTTP 200 sur les URL canoniques", "Pas de noindex accidentel", "Sitemap sans URL redirigee ou non canonique", "Liens internes accessibles en HTML", "Inspection GSC des pages prioritaires"],
        "links": ["[Audit SEO complet](/blog/audit-seo-complet-checklist)", "[Donnees structurees SEO](/blog/donnees-structurees-seo-guide-complet)", "[SEO international et hreflang](/blog/seo-international-hreflang-complet)"],
        "faq": [("Un sitemap force-t-il l'indexation ?", "Non. Il aide Google a decouvrir les URL, mais la decision d'indexer depend notamment de l'accessibilite, de l'unicite et de l'utilite de la page."), ("Pourquoi Google choisit-il un autre canonical ?", "Cela arrive lorsque plusieurs URL portent des signaux similaires ou contradictoires. Verifiez les redirections, les liens internes et la coherence entre le canonical declare et le contenu." )],
    },
    "contenu-seo-complet-methode-utile": {
        "alt": "Redactrice SEO preparant un contenu documente avec sources fiables",
        "answer": "Un contenu SEO utile donne la reponse attendue, explique comment l'appliquer, cite ses sources et aide le lecteur a choisir la suite. Il ne se limite ni a repeter un mot-cle ni a allonger artificiellement la page.",
        "intro": "Le contenu qui progresse durablement n'essaie pas de couvrir tous les sujets avec les memes paragraphes. Il choisit une promesse precise, apporte des preuves et organise les details dans l'ordre ou le lecteur en a besoin.",
        "sections": [
            ("Definir une promesse testable", "Formulez la question a laquelle la page repond et ce que le lecteur saura faire ensuite. Une requete comme audit SEO attend une methode de priorisation, pas une definition vague. Une requete comme configuration GA4 attend des etapes, des controles et des erreurs a eviter. Cette promesse guide le titre, le premier paragraphe et les sous-titres."),
            ("Ecrire la reponse avant le contexte", "Commencez par une reponse courte de deux ou trois phrases. Developpez ensuite les conditions, les etapes et les limites. Les listes sont utiles si chaque element comporte un critere de decision. Les tableaux sont utiles s'ils permettent de comparer, pas s'ils repetent les memes adjectifs."),
            ("Ajouter des preuves et des limites", "Liezz les affirmations techniques a une documentation primaire, signalez ce qui depend du site ou du secteur, et evitez les promesses de position. Un auteur, une date de mise a jour et des sources verifiables renforcent la confiance. Pour un sujet qui evolue, gardez une routine de mise a jour plutot qu'une date decorative."),
            ("Relier la page au parcours", "Ajoutez des liens vers l'etape suivante : audit, mise en oeuvre technique, mesure ou demande de conseil. Les ancres doivent dire ce que le lecteur trouvera. Reliez aussi les contenus plus anciens vers le nouveau guide afin que le maillage ne repose pas uniquement sur l'index du blog."),
        ],
        "check": ["Reponse visible des le debut", "Exemples et limites adaptes a la question", "Sources primaires pour les faits changeants", "Liens internes explicites", "Mise a jour fondee sur les donnees GSC"],
        "links": ["[SEO complet : guide pilier](/blog/seo-complet-2026-guide-pilier)", "[Maillage interne SEO](/blog/maillage-interne-seo-cocon-semantique)", "[Audit SEO complet](/blog/audit-seo-complet-checklist)"],
        "faq": [("Quelle longueur pour un contenu SEO ?", "La longueur suit la question. Une page doit etre assez complete pour aider une decision, sans ajouter des paragraphes qui ne servent ni le lecteur ni la requete."), ("Faut-il utiliser un mot-cle partout ?", "Non. Placez naturellement la formulation principale dans les zones utiles et utilisez surtout le vocabulaire necessaire pour expliquer le sujet avec precision.")],
    },
    "maillage-interne-seo-cocon-semantique": {
        "alt": "Schema de maillage interne reliant une page pilier a des contenus specialises",
        "answer": "Le maillage interne organise les pages par intention et transmet au lecteur comme au moteur le contexte de chaque URL. Une page pilier relie les sous-sujets ; les satellites approfondissent un besoin et renvoient vers la page principale quand cela aide la suite du parcours.",
        "intro": "Un lien interne utile ne sert pas a remplir une page de liens. Il explique pourquoi la page suivante est pertinente maintenant. Cette logique reduit les contenus isoles et limite la concurrence entre articles proches.",
        "sections": [
            ("Choisir une page principale par sujet", "Pour un ensemble comme le SEO technique, la page pilier doit expliquer le cadre et orienter vers crawl, canonicals, données structurees ou performance. Les satellites doivent porter une question plus precise. Si deux pages visent le meme besoin, distinguez leur angle ou consolidez-les apres avoir verifie les impressions et les liens existants."),
            ("Ecrire des ancres qui decrivent la destination", "Une bonne ancre indique le sujet et l'action attendue : audit SEO technique, checklist d'indexation ou guide hreflang. Evitez les ancres vides et les listes automatiques. Le lien doit etre dans un passage ou le lecteur a naturellement besoin du complement."),
            ("Reparer les pages orphelines", "Comparez le sitemap, les articles publies et les liens internes. Une nouvelle page peut etre techniquement indexable mais rester faible si aucune page forte ne la recommande. Ajoutez quelques liens contextuels depuis les contenus proches et depuis le pilier, plutot que des dizaines de liens generiques."),
            ("Mesurer les effets", "Surveillez les impressions et les requetes des pages reliees. Une hausse d'impressions peut confirmer que Google comprend mieux le cluster ; un chevauchement persistant peut signaler que les pages portent encore la meme intention. Ajustez le titre, le premier paragraphe et les liens avant de creer une nouvelle variante."),
        ],
        "check": ["Une page pilier clairement identifiee", "Satellites rattaches a une sous-intention", "Ancres descriptives dans le texte", "Aucune page strategique isolee", "Revue des requetes qui se chevauchent"],
        "links": ["[SEO complet : guide pilier](/blog/seo-complet-2026-guide-pilier)", "[Contenu SEO utile](/blog/contenu-seo-complet-methode-utile)", "[SEO technique](/blog/seo-technique-complet-crawl-et-indexation)"],
        "faq": [("Combien de liens internes ajouter ?", "Ajoutez les liens necessaires au parcours et a la comprehension. La pertinence de l'ancre et de la page cible compte plus qu'un nombre fixe."), ("Un cocon semantique impose-t-il une arborescence rigide ?", "Non. Il impose surtout une relation claire entre intention principale, sous-sujets et liens contextuels.")],
    },
    "donnees-structurees-seo-guide-complet": {
        "alt": "Developpeur validant un balisage de donnees structurees pour un article",
        "answer": "Les donnees structurees decrivent explicitement certaines informations d'une page afin d'aider les moteurs a les interpreter. Elles doivent etre coherentes avec le contenu visible et les consignes de Google ; elles ne garantissent pas a elles seules un resultat enrichi.",
        "intro": "Le balisage est utile lorsqu'il clarifie une entite reelle : article, fil d'Ariane, organisation ou question reponse. Il devient risqué lorsqu'il declare des informations invisibles, exagerees ou sans rapport avec la page.",
        "sections": [
            ("Choisir le type qui correspond a la page", "Un article editorial utilise Article et peut etre accompagne d'un fil d'Ariane. Une page de questions peut utiliser FAQPage si les questions et reponses sont visibles et utiles. Ne choisissez pas un type parce qu'il semble plus attractif dans les resultats : choisissez celui qui decrit fidelement la ressource."),
            ("Aligner le JSON-LD et le HTML", "Le titre, l'auteur, la date, l'image et les questions annonces dans le balisage doivent etre retrouves sur la page. L'image doit etre accessible, pertinente et reliee a l'article. Les contradictions entre le schema et le rendu peuvent empecher Google d'utiliser le balisage ou reduire la confiance dans le contenu."),
            ("Valider avant puis apres publication", "Testez le JSON-LD avec les outils de validation, puis verifiez le HTML servi et l'inspection de l'URL. Corrigez les erreurs de syntaxe, mais aussi les erreurs de sens : champ absent, URL non canonique, date incoherente ou type de contenu inadapte. Conservez une liste des modeles de schema appliques par type de page."),
            ("Eviter les promesses artificielles", "Le balisage ne sert pas a declarer des notes, des prix, des avis ou des questions qui ne sont pas presentes et verifiables. Une page utile gagne surtout grace a son contenu, sa structure et sa pertinence ; le schema rend ces elements plus faciles a comprendre."),
        ],
        "check": ["Type de schema adapte a la page", "Informations visibles et coherentes", "URL canonique dans les identifiants", "Validation syntaxique et semantique", "Aucune donnee trompeuse ajoutee pour obtenir un extrait"],
        "links": ["[SEO technique](/blog/seo-technique-complet-crawl-et-indexation)", "[Audit SEO complet](/blog/audit-seo-complet-checklist)", "[SEO complet : guide pilier](/blog/seo-complet-2026-guide-pilier)"],
        "faq": [("Les donnees structurees font-elles monter une page ?", "Elles aident a decrire la page, mais ne remplacent ni la qualite du contenu ni les autres signaux de classement."), ("Peut-on ajouter un schema FAQ partout ?", "Seulement lorsque des questions et reponses utiles sont visibles sur la page et que le balisage correspond aux consignes de Google.")],
    },
    "core-web-vitals-seo-guide-complet": {
        "alt": "Analyse de performance web avec indicateurs LCP INP et CLS",
        "answer": "Les Core Web Vitals mesurent des aspects concrets de l'experience : vitesse de rendu principal, reactivite et stabilite visuelle. La priorite est d'identifier la ressource ou le script qui freine la page, puis de verifier l'amelioration sur des donnees de terrain.",
        "intro": "Une meilleure performance ne consiste pas a chasser un score de laboratoire. Le but est que le visiteur voie le contenu essentiel, puisse interagir et ne subisse pas de deplacement de mise en page.",
        "sections": [
            ("Lire LCP, INP et CLS ensemble", "LCP concerne le moment ou le contenu principal devient visible. INP indique le delai entre une interaction et le rendu suivant. CLS mesure les deplacements inattendus. Une image hero trop lourde peut nuire au LCP ; un script tiers peut affecter INP ; une image sans dimensions peut provoquer du CLS. Chaque symptome appelle donc une correction differente."),
            ("Prioriser les ressources du premier ecran", "Compressez les images significatives, fournissez leurs dimensions et evitez de charger des scripts non essentiels avant le contenu. Les images sous la ligne de flottaison peuvent etre chargees plus tard. Gardez le HTML critique simple afin que le navigateur puisse afficher le titre et la reponse sans attendre des dependances secondaires."),
            ("Controler les composants dynamiques", "Les bannières, embeds, polices et widgets peuvent modifier la hauteur de la page apres le premier rendu. Réservez l'espace necessaire, chargez les polices de maniere stable et testez les pages sur mobile. Une optimisation qui ameliore le score mais masque du contenu ou casse une interaction ne constitue pas une amelioration utile."),
            ("Verifier en laboratoire puis sur le terrain", "Les outils de laboratoire aident a trouver une cause, tandis que les donnees de terrain confirment l'experience des visiteurs. Mesurez avant, corrigez une cause a la fois, puis surveillez la tendance. Une page strategique merite une verification plus frequente apres une modification de template, d'image ou de script tiers."),
        ],
        "check": ["Image principale optimisee et dimensionnee", "Scripts non critiques repousses", "Espace reserve pour les elements dynamiques", "Test mobile sur les pages strategiques", "Validation avec donnees de terrain"],
        "links": ["[SEO technique](/blog/seo-technique-complet-crawl-et-indexation)", "[Audit SEO complet](/blog/audit-seo-complet-checklist)", "[Contenu SEO utile](/blog/contenu-seo-complet-methode-utile)"],
        "faq": [("Quel indicateur corriger en premier ?", "Commencez par celui qui affecte le contenu principal ou l'interaction reelle de la page strategique, puis isolez la cause technique avant de modifier plusieurs elements."), ("Un bon score garantit-il de meilleures positions ?", "Non. La performance soutient l'experience et l'exploration, mais elle ne remplace pas une reponse pertinente ni une autorite editoriale.")],
    },
    "seo-international-hreflang-complet": {
        "alt": "Equipe internationale verifiant les versions linguistiques et les balises hreflang",
        "answer": "Le SEO international requiert une URL stable par version linguistique ou regionale, un contenu localise et des signaux hreflang reciproques. Traduire une page sans adapter l'intention, la terminologie et les liens internes cree rarement une vraie version utile.",
        "intro": "Une version internationale ne doit pas etre un clone difficile a maintenir. Elle doit repondre au besoin du marche vise tout en indiquant clairement sa relation avec les autres versions de la page.",
        "sections": [
            ("Choisir la cible avant la traduction", "Distinguez la langue du pays. Une page en francais peut viser plusieurs marches, mais les attentes, les exemples et le vocabulaire peuvent differer. Definissez la version principale, les marches couverts et les requetes locales avant de produire les textes. Ne creez pas une variante simplement parce qu'une autre langue existe."),
            ("Construire un reseau hreflang complet", "Chaque variante doit declarer les autres versions equivalentes et elle-meme. Les URL doivent etre canoniques, accessibles et correspondre au contenu annonce. Ajoutez une version x-default lorsque cela represente une page de repli pertinente. Verifiez le reseau des deux cotes : une relation unilaterale est plus fragile."),
            ("Localiser le contenu et les liens", "Adaptez les titres, les exemples, les appels a l'action et les ressources internes. Gardez la meme intention fondamentale, mais n'imposez pas une expression francaise ou anglaise qui ne correspond pas a la recherche locale. Chaque version doit etre accessible depuis son marche et recevoir des liens dans sa propre langue."),
            ("Surveiller les erreurs de selection", "Dans Search Console, controlez les pages choisies par Google, les canonicals et les requetes par pays. Lorsque la mauvaise langue apparait, verifiez d'abord les tags, le contenu visible, les liens internes et les redirections. Evitez de rediriger automatiquement selon l'adresse IP lorsque cela empeche les robots ou les visiteurs d'acceder aux autres versions."),
        ],
        "check": ["Une URL unique et canonique par version", "Tags hreflang reciproques incluant la page elle-meme", "Contenu et exemples localises", "Liens internes dans la langue cible", "Verification GSC par pays et par page"],
        "links": ["[SEO complet : guide pilier](/blog/seo-complet-2026-guide-pilier)", "[Maillage interne SEO](/blog/maillage-interne-seo-cocon-semantique)", "[SEO technique](/blog/seo-technique-complet-crawl-et-indexation)"],
        "faq": [("Hreflang remplace-t-il le canonical ?", "Non. Chaque version indexable conserve son canonical propre ; hreflang indique la relation entre les versions equivalentes."), ("Peut-on traduire automatiquement sans relecture ?", "Une traduction peut accelerer un brouillon, mais une version publiee doit etre relue et localisee pour repondre au vocabulaire et a l'intention du marche cible.")],
    },
}


def render_pillar(title: str, spec: dict) -> str:
    sections = "\n\n".join(f"## {heading}\n\n{paragraph}" for heading, paragraph in spec["sections"])
    checks = "\n".join(f"- {item}" for item in spec["check"])
    links = "\n".join(f"- {item}" for item in spec["links"])
    faq = "\n\n".join(f"### {question}\n\n{answer}" for question, answer in spec["faq"])
    source_links = [f"[Guide SEO de Google]({GOOGLE_STARTER})", f"[Exploration et indexation Google]({GOOGLE_CRAWL})"]
    if "Données structurées" in title:
        source_links.append(f"[Documentation des données structurées]({GOOGLE_SCHEMA})")
    if "Core Web Vitals" in title:
        source_links.append(f"[Web Vitals]({WEB_VITALS})")
    if "international" in title.lower():
        source_links.append(f"[Versions localisées et hreflang]({GOOGLE_HREFLANG})")
    sources = "\n".join(f"- {item}" for item in source_links)
    return f"""# {title}

> **Réponse courte :** {spec['answer']}

{spec['intro']}

{sections}

## Contrôles à effectuer

{checks}

## Séquence recommandée

Travaillez par hypothèse plutôt que par accumulation de changements. Relevez d'abord les données disponibles : pages qui reçoivent des impressions, requêtes qui progressent, URL qui ne sont pas indexées et parcours interne actuel. Choisissez ensuite un problème principal, modifiez la page ou le signal concerné, puis vérifiez le rendu et l'URL canonique avant publication.

Après le recrawl, comparez la même période dans Search Console. Une hausse d'impressions peut signaler une meilleure compréhension du sujet ; une hausse de clics avec une position stable peut indiquer que la promesse du titre répond mieux à la requête. Si rien ne bouge, ne dupliquez pas la page : relisez l'intention, les preuves et les liens qui y mènent.

## Ce qui doit rester cohérent

Le titre, le premier paragraphe, les sous-titres, les liens internes et les données structurées doivent raconter la même chose. Gardez une date de mise à jour réelle, un auteur identifiable et des sources qui permettent de vérifier les éléments techniques. Cette cohérence réduit les ambiguïtés pour les lecteurs comme pour les moteurs de recherche et aide l'équipe à maintenir la page dans le temps.

## Pour aller plus loin

{links}

## Sources

{sources}

## Questions fréquentes

{faq}
"""


def update_priority_articles(by_slug: dict[str, dict]) -> None:
    ga4 = by_slug["google-analytics-4-configuration-e-commerce-guide-pas-a-pas"]
    ga4["title"] = "GA4 e-commerce : configuration complète"
    ga4["seoTitle"] = "GA4 e-commerce : configuration complète"
    ga4["meta"] = "GA4 e-commerce : configurer les événements, GTM et la validation pour Shopify, WooCommerce ou un site sur mesure."
    ga4["updatedDate"] = TODAY
    ga4["body"] = f"""# GA4 e-commerce : configuration complète

> **Réponse courte :** Une configuration GA4 e-commerce fiable repose sur trois éléments : les événements produits envoyés avec des données cohérentes, une vérification dans DebugView, puis un contrôle des rapports après de vraies visites.

## Définir les événements utiles

Pour un catalogue, les événements les plus utiles suivent le parcours réel : `view_item_list`, `view_item`, `add_to_cart`, `begin_checkout` et `purchase`. Chaque événement doit transmettre les mêmes identifiants produit, le nom, la catégorie et la valeur lorsque celle-ci existe. Le point essentiel est la cohérence : un même produit ne doit pas changer d'identifiant entre la page, le panier et l'achat.

## Installer la couche de données

Avec Google Tag Manager, poussez les informations produit dans `dataLayer` au moment où l'action se produit. Shopify et WooCommerce disposent souvent d'intégrations, mais vérifiez les champs reçus au lieu de supposer qu'ils sont complets. Pour un site sur mesure, documentez le format des objets produits avec l'équipe technique avant d'ajouter les balises.

## Tester avant de lire les rapports

Utilisez le mode aperçu de Tag Manager et DebugView dans GA4. Testez au minimum une fiche produit, un ajout au panier, le début du paiement et une commande de test. Vérifiez que les événements ne sont pas dupliqués et que le montant n'est pas multiplié par erreur. Ensuite seulement, contrôlez les rapports de monétisation après la collecte des données.

## Relier la mesure au SEO

Search Console indique les requêtes et les pages qui attirent les visiteurs ; GA4 aide à comprendre ce qu'ils font ensuite. Analysez les pages d'entrée organiques, l'engagement, les étapes du panier et les conversions. Une page qui attire des clics mais ne fait jamais avancer le parcours mérite une vérification de l'intention, de la vitesse et du contenu proposé.

## Checklist de validation

- Les identifiants produit sont stables sur toutes les étapes.
- Un achat est envoyé une seule fois par commande.
- Les montants et les devises sont cohérents avec le système de paiement.
- DebugView montre les événements dans le bon ordre.
- Les rapports sont comparés aux commandes réelles avant toute décision.

## Sources

- [Documentation Google Analytics pour les événements e-commerce](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?hl=fr)
- [Guide Google Tag Manager](https://support.google.com/tagmanager/answer/6103696?hl=fr)

## Questions fréquentes

### Faut-il tout mesurer ?

Non. Commencez par les étapes qui expliquent une vente ou un abandon, puis ajoutez les événements utiles à vos décisions.

### Pourquoi les revenus GA4 ne correspondent-ils pas exactement au paiement ?

Les règles de consentement, les bloqueurs, les délais et le déclenchement des événements peuvent créer des écarts. Utilisez le système de paiement comme référence transactionnelle et GA4 pour analyser les parcours.
"""

    ai = by_slug["contenu-ia-et-google-penalite-ou-opportunite-en-2025"]
    ai["title"] = "Contenu IA et Google : ce qui compte en 2026"
    ai["seoTitle"] = "Contenu IA et Google : ce qui compte en 2026"
    ai["meta"] = "Contenu IA et Google en 2026 : qualite, utilite, controle editorial et regles anti-spam pour publier sans contenu faible."
    ai["updatedDate"] = TODAY
    ai["body"] = ai["body"].replace("# Contenu IA et Google : Pénalité ou Opportunité en 2025 ?", "# Contenu IA et Google : ce qui compte en 2026", 1)
    ai["body"] = ai["body"].replace("En 2025, l'impact", "En 2026, l'impact", 1)
    ai["body"] += f"""

## Mise à jour 2026 : la question utile

La bonne question n'est pas de savoir si un texte a été assisté par une IA, mais si la page apporte une réponse fiable, originale et adaptée à la requête. Une production assistée peut servir à organiser un brief ou à accélérer un brouillon. Elle devient faible lorsqu'elle répète des formulations génériques, invente des faits ou publie sans contrôle éditorial.

Avant publication, vérifiez les sources, ajoutez l'expérience propre au sujet, retirez les affirmations non vérifiables et relisez la page comme le ferait le lecteur qui doit agir. Mesurez ensuite les impressions, les clics et l'engagement plutôt que de produire de nouvelles variantes du même contenu.

## Sources

- [Conseils Google sur l'utilisation de l'IA générative dans la recherche]({GOOGLE_STARTER})
- [Règles Google concernant le spam](https://developers.google.com/search/docs/essentials/spam-policies?hl=fr)
"""

    review = by_slug["getautoseo-review-2026-honest-alternatives-and-limits"]
    review["seoTitle"] = "GetAutoSEO Review 2026: Alternatives and Proof"
    review["meta"] = "GetAutoSEO review: assess editorial control, proof, Search Console follow-up and alternatives with a practical evaluation checklist."
    review["updatedDate"] = TODAY
    review["body"] = review["body"].replace("## July 2026 Update", "## What to verify before choosing a platform", 1)

    oliverlist = by_slug["oliverlist-avis-2026-test-et-alternatives"]
    oliverlist["seoTitle"] = "Oliverlist avis 2026 : test et alternatives"
    oliverlist["meta"] = "Oliverlist avis 2026 : comprendre le positionnement, les limites pour une PME et les alternatives inbound a evaluer."
    oliverlist["updatedDate"] = TODAY


def main() -> None:
    articles = json.loads(DATA.read_text(encoding="utf-8"))
    by_slug = {str(article.get("slug") or slugify(article["title"])): article for article in articles}
    required = set(PILLARS) | {
        "google-analytics-4-configuration-e-commerce-guide-pas-a-pas",
        "contenu-ia-et-google-penalite-ou-opportunite-en-2025",
        "getautoseo-review-2026-honest-alternatives-and-limits",
        "oliverlist-avis-2026-test-et-alternatives",
    }
    missing = sorted(required - set(by_slug))
    if missing:
        raise SystemExit(f"Missing articles: {', '.join(missing)}")

    for slug, spec in PILLARS.items():
        article = by_slug[slug]
        article["body"] = render_pillar(article["title"], spec)
        article["meta"] = spec["answer"][:155].rstrip(".") + "."
        article["imageAlt"] = spec["alt"]
        article["updatedDate"] = TODAY

    update_priority_articles(by_slug)

    forbidden = ("AIO", "LLM SEO", "SEO principal", "Ancrage SEO", "optimise pour IA")
    for slug in PILLARS:
        article = by_slug[slug]
        if len(article["body"].split()) < 600:
            raise SystemExit(f"Pillar too short: {slug}")
        if any(label.lower() in article["body"].lower() for label in forbidden):
            raise SystemExit(f"Internal label found: {slug}")

    DATA.write_text(json.dumps(articles, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Updated {len(PILLARS)} pillars and 4 GSC-priority articles.")


if __name__ == "__main__":
    main()
