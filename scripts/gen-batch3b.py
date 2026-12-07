"""
Batch 3 Part 2 — ids 246-257
P12: meta description (3600), P13: netlinking (2900), P14: SEO YouTube (2900), P15: balise title (2400)
+ 8 clusters
"""
import json, datetime, os

TODAY = datetime.date.today()
def date_at(days): return str(TODAY - datetime.timedelta(days=days))
BASE = os.path.join(os.path.dirname(__file__), '..', 'lib')

P12 = """# Meta Description : Guide Complet 2026 (Rédaction, Longueur, Exemples)

> **TL;DR :** La meta description est le texte affiché sous le titre dans les SERPs. Elle n'influence pas directement le ranking mais impacte fortement le CTR (taux de clic). Une meta bien rédigée peut augmenter le CTR de 20 à 40 %. Ce guide couvre la longueur optimale, la structure, les erreurs fréquentes et 20 exemples sectoriels.

## Qu'est-ce qu'une meta description ?

La **meta description** est une balise HTML dans le head d'une page web qui fournit un résumé court du contenu de la page. Elle apparaît généralement sous le titre bleu dans les résultats Google — mais pas toujours : Google peut choisir d'afficher un extrait de votre contenu à la place.

```html
<meta name="description" content="Votre description ici — 120 à 155 caractères idéalement.">
```

## Pourquoi la meta description compte

Elle ne fait pas partie des critères de classement directs de Google. Son impact est indirect :
- **CTR** : une meta attrayante augmente le taux de clic → plus de trafic sur la même position
- **Signaux comportementaux** : un CTR élevé est un signal positif pour Google
- **Réseaux sociaux** : la meta est souvent utilisée comme description par défaut lors d'un partage

CTR benchmark par position (Backlinko 2024) : pos 1 = 27 %, pos 5 = 9 %, pos 10 = 3 %. Améliorer le CTR de 2 points sur une page en pos 5 peut équivaloir à passer en pos 3 en termes de trafic.

---

## Longueur optimale en 2026

Google affiche en général entre 120 et 155 caractères avant de tronquer. En pratique :
- Desktop : jusqu'à ~155 caractères
- Mobile : jusqu'à ~120 caractères

Recommandation : **cible 130–145 caractères** pour être sûr de ne pas être tronqué sur mobile. Toujours vérifier avec la Search Console (rapport Performance → URL → Extraits de la description).

## Structure d'une meta description efficace

Un framework en 3 composantes :

**[Bénéfice principal] + [preuve/chiffre] + [CTA implicite]**

Exemple :
> "Apprenez le SEO technique en 30 min : Core Web Vitals, indexation, sitemap — guide 2026 par un expert. 15 000 lecteurs mensuels."

Composantes :
- Bénéfice : "Apprenez le SEO technique en 30 min"
- Preuve : "15 000 lecteurs mensuels"
- Intent match : "guide 2026 par un expert"

---

## 5 erreurs fréquentes

1. **Trop longue** (> 160 caractères) → tronquée par Google, message incomplet
2. **Dupliquée** sur plusieurs pages → Google génère ses propres extraits, souvent moins bons
3. **Sans keyword** → Google peut ne pas la booster dans les SERPs pour des queries spécifiques
4. **Trop générique** ("Bienvenue sur notre site") → aucune valeur pour le clic
5. **Identique au titre** → information redondante, 0 valeur ajoutée

Vérifier les doublons : [Audit SEO On-Page](/blog/audit-seo-on-page-methode-complete-analyse-fixes).

---

## 20 exemples par secteur

**E-commerce** : "Livraison 24h gratuite dès 49 €. Plus de 10 000 produits en stock. Commandez avant 14h, livré demain. Retours gratuits 30 jours."

**Blog SEO** : "Stratégie SEO 2026 en 12 étapes : technique, contenu, backlinks. Guide complet avec templates et exemples concrets. +47 % de trafic."

**SaaS** : "Automatisez votre SEO avec l'IA. Publiez 5× plus d'articles. 14 jours d'essai gratuit. +500 équipes marketing nous font confiance."

**Agence** : "Audit SEO gratuit 30 min avec un expert. 8 ans d'expérience, 150 clients, +180 % de trafic moyen en 12 mois. Réservez maintenant."

**Formation** : "Apprenez le SEO de 0 à expert en 8 semaines. Certificat inclus. 4,8/5 sur 1200 avis. Accès illimité à vie. Formation 100 % en ligne."

**Local (restaurant)** : "Restaurant bistronomique Paris 11e. Menu déjeuner dès 18 €, carte du marché. Ouvert midi et soir, 7j/7. Réservation en ligne."

Pour les balises title associées, voir [Balise Title : guide complet SEO 2026](/blog/balise-title-guide-complet-seo-2026-redaction-exemples).

---

## Outils pour écrire et vérifier les meta descriptions

- **Yoast SEO / RankMath** (WordPress) : compteur temps réel + preview SERP
- **Screaming Frog** : audit des descriptions manquantes/dupliquées/trop courtes
- **GSC → Performance** : voir les descriptions que Google affiche réellement
- **Claude / ChatGPT** : [prompt meta description](/blog/30-prompts-seo-production-templates-workflow-ia-2026) (prompt 20 de la bibliothèque)

---

## Conclusion

La meta description est l'une des optimisations à plus fort ROI immédiat en SEO on-page : elle ne prend que quelques minutes à améliorer et peut augmenter le CTR significativement sans changement de contenu. Priorité : corriger d'abord les pages qui ont déjà des impressions dans GSC mais un CTR inférieur au benchmark de leur position."""

P13 = """# Netlinking : Stratégie Complète pour Obtenir des Backlinks Puissants 2026

> **TL;DR :** Le netlinking (ou link building) est l'acquisition de liens externes pointant vers votre site. C'est le 3ème pilier du SEO après la technique et le contenu. En 2026, un backlink de qualité depuis un site DA 40+ vaut plus que 100 backlinks depuis des sites spam. Ce guide couvre les 7 techniques de netlinking les plus efficaces, les métriques à surveiller et les erreurs à éviter.

## Pourquoi le netlinking reste incontournable en 2026

Google a mis à jour son algorithme de détection des liens artificiels plus de 20 fois depuis 2012 (Penguin, SpamBrain). Pourtant, les backlinks restent l'un des 3 signaux de ranking les plus importants. Pourquoi ?

Parce qu'un lien éditorial depuis un site autoritaire est un signal de confiance difficile à falsifier. Google sait que les bons liens sont rares et coûteux à obtenir — donc ils valent encore beaucoup.

- Un site avec 50 backlinks de qualité (DA 40+) battra presque toujours un site avec 1000 backlinks de sites spam
- Le "Link Velocity" normal pour un nouveau site : 2 à 10 backlinks de qualité par mois
- L'anchor text reste un signal fort — mais la sur-optimisation (100 % anchor exact match) déclenche des pénalités

---

## Les 7 techniques de netlinking en 2026

### 1. Guest posting (contribution éditoriale)

Écrire un article pour un autre site de votre niche en échange d'un lien. C'est la technique la plus scalable sur des sites DA 30–60.

Processus : identifier les sites qui acceptent les contributions → qualifier (trafic, thématique) → proposer un sujet pertinent pour leur audience → livrer un article de qualité → recevoir le lien.

Voir le guide dédié : [Guest Posting : guide complet pour obtenir des backlinks DA40+](/blog/guest-posting-guide-complet-pour-obtenir-des-backlinks-da40-en-2026).

### 2. Link insertion (lien dans contenu existant)

Approcher les auteurs d'articles existants qui traitent d'un sujet connexe et proposer d'ajouter votre URL comme ressource complémentaire. Moins invasif que le guest post car l'article existe déjà.

Taux de succès : 5 à 15 % sur les cold emails bien ciblés.

### 3. Broken link building

Trouver des liens cassés sur des sites autoritaires et proposer votre contenu comme remplacement. Outil : Ahrefs Site Explorer → Liens sortants cassés. Le propriétaire du site a intérêt à corriger → taux de succès plus élevé.

### 4. Digital PR et contenu linkable

Créer du contenu naturellement "linkable" : études originales avec data propriétaire, infographies, outils gratuits, ressources interactives. Les journalistes et blogueurs linkent naturellement vers ces ressources.

Exemple : publier une étude "État du SEO en France 2026" avec des données collectées = ressource que d'autres citeront.

### 5. Récupération de mentions non linkées

Identifier les mentions de votre marque sans lien (via Ahrefs Alerts ou Google Alerts) et demander la conversion en lien. Taux de succès élevé car le journaliste vous connaît déjà.

### 6. Partenariats éditoriaux sectoriels

Établir des relations long terme avec 5 à 10 sites complémentaires (pas concurrents directs). Échanges de contenus, co-publications, citations croisées. Plus qualitatif et durable que l'outreach cold.

### 7. Témoignages et case studies clients

Fournir des témoignages aux outils SaaS que vous utilisez → backlink sur leur page témoignages. Participer aux études de cas clients d'agences ou outils. Lien simple à obtenir, DA souvent 40+.

---

## Métriques netlinking à surveiller

| Métrique | Outil | Benchmark |
|---|---|---|
| Domain Rating (DR) | Ahrefs | Croissance de 3–5 pts/trimestre |
| Referring Domains | Ahrefs / Semrush | +5–15 nouveaux/mois |
| Anchor text distribution | Ahrefs | < 20 % anchor exact match |
| Toxic Score | Semrush | < 30 % domaines toxiques |
| Link Velocity | Majestic | Croissance régulière, pas de pic |

Intégrer dans le workflow SEO : [Métriques Workflow SEO : 9 KPI](/blog/metriques-workflow-seo-9-kpi-a-tracker-tableau-de-bord).

---

## Erreurs à éviter

1. **Acheter des liens en masse** → risque de pénalité manuelle (Google le détecte)
2. **Liens depuis des sites hors thématique** → peu de valeur, parfois néfastes
3. **100 % anchor text exact match** → sur-optimisation flagrante, signal spam
4. **Ignorer les liens toxiques** → désavouer les liens spammy dans GSC
5. **Pas de diversité** → 50 liens depuis le même domaine ne valent pas 50 domaines distincts

---

## Conclusion

Le netlinking en 2026 récompense la qualité sur la quantité. 10 liens depuis des DA 40+ valent plus que 1000 liens depuis des sites spam. Construire un profil de liens sain demande du temps (6 à 12 mois pour voir l'impact) mais génère une autorité durable.

Pour la stratégie globale : [Stratégie SEO 2026 : plan 12 mois](/blog/strategie-seo-2026-plan-12-mois-complet-piliers-cocons-semantiques). Pour optimiser les ancres de vos liens : [Anchor Text : guide complet](/blog/anchor-text-guide-complet-pour-optimiser-vos-ancres-de-liens-2026)."""

P14 = """# SEO YouTube : Guide Complet pour Référencer ses Vidéos 2026

> **TL;DR :** YouTube est le 2ème moteur de recherche mondial avec 2,7 milliards d'utilisateurs. Le SEO YouTube repose sur 5 facteurs : titre optimisé, description enrichie, tags pertinents, thumbnails CTR et engagement (watch time, likes, commentaires). Ce guide couvre la méthode complète pour rankner ses vidéos dans YouTube ET dans Google.

## Pourquoi le SEO YouTube en 2026 ?

- YouTube = 2ème moteur de recherche mondial (après Google)
- Les vidéos YouTube apparaissent dans les SERPs Google pour de nombreuses queries
- 65 % des recherches de type "comment faire" affichent des vidéos YouTube en tête
- Un canal YouTube renforce la notoriété et les backlinks naturels vers votre site

---

## Les 5 facteurs de ranking YouTube

### Facteur 1 — Titre optimisé

Le titre est le signal de ranking numéro 1 dans YouTube. Règles :
- Keyword principal dans les 5 premiers mots
- Longueur : 50–70 caractères (tronqué au-delà dans les résultats)
- Lisible pour l'humain ET optimisé pour la recherche
- Pas de keyword stuffing

Voir le guide templates : [Titre de Vidéo YouTube SEO : méthode + 15 templates](/blog/titre-de-video-youtube-seo-methode-15-templates-2026).

### Facteur 2 — Description enrichie

La description YouTube est le seul endroit où vous pouvez insérer du texte long (5000 caractères). YouTube indexe ce texte.

Structure optimale :
- Lignes 1–3 : résumé avec keyword principal (affiché avant "afficher plus")
- Lignes 4–30 : contenu complet, keywords secondaires, timestamps
- Lignes 31+ : liens, mentions, CTA vers votre site

Guide détaillé : [Description YouTube Optimisée : guide SEO complet](/blog/description-youtube-optimisee-guide-seo-complet-2026).

### Facteur 3 — Tags

Les tags sont moins importants qu'en 2020 mais aident YouTube à comprendre le contexte. Méthode :
- Tag 1 : keyword exact (ex : "seo youtube")
- Tags 2–5 : variations proches
- Tags 6–10 : thématiques larges de la vidéo
- Max 15 tags, ≤ 500 caractères au total

### Facteur 4 — Thumbnail (miniature)

Le thumbnail n'est pas un signal de ranking direct, mais impacte le CTR → qui impacte le ranking.
- Format : 1280 × 720 px (ratio 16:9)
- Texte lisible en miniature (mobiles)
- Visage humain + expression → CTR +35 % en moyenne
- Contraste élevé, couleur distinctive par rapport aux concurrents dans les résultats

### Facteur 5 — Engagement (Watch Time, CTR, Likes)

Les signaux que YouTube pondère le plus en 2026 :
- **Watch Time** : temps total regardé (pas juste le pourcentage de visionnage)
- **CTR** : ratio impressions → clics dans les résultats YouTube
- **Velocity** : vitesse des vues et engagements dans les 24 premières heures
- **Commentaires** et réponses
- **Partages** hors YouTube (embeds, liens depuis des sites)

---

## SEO YouTube pour apparaître dans Google

YouTube + Google = même ecosystème. Pour qu'une vidéo ranke dans Google :

1. **Query type** : Google montre les vidéos principalement pour les queries "comment faire", tutoriels, avis, recettes, actualités
2. **Schema VideoObject** : sur votre propre site si vous embedez la vidéo
3. **Transcript** : YouTube génère automatiquement les sous-titres — les corriger améliore l'indexation du contenu oral
4. **Embed sur votre blog** : une vidéo YouTube embeddée sur un article de blog fort accélère le ranking YouTube + renforce le blog

---

## Keyword research YouTube

Le keyword research YouTube diffère du SEO web classique :

- **YouTube Suggest** : taper votre mot-clé dans la barre YouTube → voir les suggestions (ce que les gens cherchent vraiment)
- **TubeBuddy / VidIQ** : extension Chrome pour voir les volumes de recherche YouTube
- **Google Keyword Planner** : identifier les queries où Google montre des vidéos (video pack)
- **GSC** : si votre vidéo ranke dans Google, GSC affiche les impressions

---

## Les 10 erreurs SEO YouTube classiques

1. Titre générique sans keyword (ex : "Mon vlog #12")
2. Description vide ou copiée depuis la vidéo précédente
3. Pas de chapitres (timestamps) → mauvais watch time
4. Tags non pertinents ou keyword stuffing
5. Thumbnail peu visible en petit format mobile
6. Pas de call to action clair en fin de vidéo
7. Vidéo trop longue pour le sujet (watch time % s'effondre)
8. Publier puis ignorer → répondre aux commentaires booste l'algorithme
9. Pas de lien vers le site dans les premières lignes de description
10. Pas de captions/sous-titres corrigés

---

## Conclusion

Le SEO YouTube suit les mêmes principes que le SEO classique : comprendre ce que cherche l'utilisateur, créer le meilleur contenu pour cette query, optimiser les signaux techniques. L'avantage : la concurrence est encore moins mature que sur le SEO web — une vraie opportunité en 2026."""

P15 = """# Balise Title : Guide Complet SEO 2026 (Rédaction + Exemples)

> **TL;DR :** La balise title (title tag) est le texte affiché en bleu dans les SERPs — c'est le facteur on-page le plus important pour le ranking. Une title bien rédigée impacte à la fois le classement ET le CTR. Longueur optimale 2026 : 50–60 caractères. Ce guide couvre la méthode complète, les patterns qui convertissent et les erreurs à éviter.

## Qu'est-ce que la balise title ?

La **balise title** est un élément HTML dans le head de chaque page web qui définit le titre de la page pour les navigateurs et les moteurs de recherche :

```html
<title>Balise Title : Guide Complet SEO 2026 | SEO-True</title>
```

Google affiche ce texte en bleu dans les SERPs. C'est souvent la première chose qu'un utilisateur lit. Son impact :
- **Ranking** : présence du keyword principal dans la title = signal fort pour Google
- **CTR** : une title attrayante augmente le taux de clic
- **Bookmarks** : la title s'affiche dans les onglets et favoris du navigateur

---

## Longueur optimale en 2026

Google tronque les titles trop longues dans les SERPs. La limite en pixels varie selon l'appareil :
- Desktop : environ 580 px → ~60 caractères
- Mobile : environ 500 px → ~50–55 caractères

**Règle pratique** : viser **50–58 caractères**. Jamais au-delà de 60.

Outils de prévisualisation : Yoast SEO plugin, Screaming Frog, ou tools en ligne.

---

## Structure d'une title performante

### Pattern 1 — Keyword + Modificateur + Marque
> "Guide SEO 2026 Complet (Débutant à Expert) | SEO-True"

Keyword en début → le plus efficace pour le ranking. Modificateur (2026, guide, complet) → améliore le CTR. Marque en fin → optionnel, renforce la reconnaissance.

### Pattern 2 — Chiffre + Keyword + Promesse
> "15 Techniques SEO Avancées pour 2× votre Trafic Organique"

Les chiffres dans les titles augmentent le CTR de 15 % en moyenne.

### Pattern 3 — Question
> "Comment Faire du SEO : Guide Complet 2026 ?"

Idéal pour les queries de type "how to". Résonne avec l'intent de recherche de l'utilisateur.

### Pattern 4 — Comparatif
> "Ahrefs vs Semrush 2026 : Lequel Choisir pour Votre SEO ?"

CTR très élevé car l'utilisateur est exactement dans le mode décisionnel.

---

## Où placer le keyword dans la title

**Début de title** = meilleur pour le ranking et le CTR. Google accorde plus de poids aux mots en début de title. L'utilisateur lit aussi de gauche à droite — le keyword en premier capte l'attention.

Exemple :
- OPTIMAL : "SEO Technique : guide complet 2026"
- SOUS-OPTIMAL : "Guide complet 2026 sur le SEO technique"

---

## Balise title vs H1 : quelle différence ?

Beaucoup confondent les deux. Ce sont deux éléments distincts :

| | Balise Title | H1 |
|---|---|---|
| Visible dans les SERPs | Oui | Non |
| Visible sur la page | Non | Oui |
| Caractères max | 60 | Illimité |
| Impact ranking | Fort | Moyen |
| Doivent être identiques ? | Non (peuvent différer) | — |

Recommandation : title et H1 doivent être proches mais pas forcément identiques. La title peut être plus courte et plus orientée CTR. Pour les balises de structure : [Balises Hn SEO](/blog/balises-hn-seo-h1-h2-h3-comment-structurer-ses-titres).

---

## Les 6 erreurs de balise title les plus fréquentes

1. **Title trop longue** (> 65 caractères) → tronquée, message perdu
2. **Title dupliquée** sur plusieurs pages → dilution du signal keyword + confusion Google
3. **Keyword absent** → opportunité manquée sur le signal de ranking principal
4. **Sur-optimisation** ("SEO SEO guide SEO 2026 SEO") → pénalité potentielle
5. **Idem sur toutes les pages** du site → cas fréquent sur WordPress avec titres auto-générés
6. **Pas de différenciation CTR** (title = meta description tronquée) → 0 valeur ajoutée

Corriger via un audit : [Audit SEO On-Page](/blog/audit-seo-on-page-methode-complete-analyse-fixes).

---

## Title tag et IA : Google réécrira-t-il votre title ?

Depuis 2021, Google réécrit parfois les title tags dans les SERPs si il estime que la vôtre est trop optimisée ou ne correspond pas bien au contenu. Pour éviter la réécriture :
- La title doit être cohérente avec le contenu de la page
- Pas de keyword stuffing
- Pas de contenu trompeur (title qui promet ce que la page ne tient pas)

---

## Conclusion

La balise title est la première optimisation on-page à maîtriser — son impact sur le ranking ET le CTR est direct et mesurable. Règle de base : keyword principal en début, ≤ 58 caractères, lisible pour l'humain.

Pour les metas associées : [Meta Description : guide complet 2026](/blog/meta-description-guide-complet-2026-redaction-longueur-exemples)."""

C23 = """# Meta Description Exemples : 20 Templates par Secteur

> **TL;DR :** 20 templates de meta descriptions prêts à l'emploi couvrant les principaux secteurs : e-commerce, SaaS, agence, blog, local, formation, santé, immobilier, tourisme, B2B. Chaque template explique la structure utilisée et les éléments qui boostent le CTR. Guide parent : [Meta Description : guide complet](/blog/meta-description-guide-complet-2026-redaction-longueur-exemples).

## Structure universelle

Tous les templates suivent le framework : Bénéfice + Preuve/Chiffre + CTA implicite. Chaque description : 130–145 caractères.

---

**E-commerce produit** : "Livraison gratuite 24h. [Produit] disponible en 12 coloris. Retours 30j. Plus de 50 000 clients satisfaits. Commander maintenant."

**E-commerce catégorie** : "Découvrez nos [X] modèles de [catégorie] à partir de [19]€. Filtres qualité, avis clients vérifiés. Livraison France sous 48h."

**SaaS (essai gratuit)** : "Automatisez [tâche] en 5 minutes. Aucune carte requise. 14 jours gratuits. [X] équipes utilisent déjà [Nom] — rejoignez-les."

**SaaS (B2B)** : "Augmentez [métrique] de [X]% en [Y] semaines. Intégration [outil] native. Support 24h. Démo gratuite en 15 min."

**Agence SEO** : "Audit SEO gratuit 30 min. +180 % de trafic moyen en 12 mois. 8 ans d'expérience, 150 clients. Résultats garantis ou remboursé."

**Blog article** : "[Sujet] en [X] étapes simples : méthode 2026 testée sur [N] sites. Template inclus. Temps de lecture : [X] min."

**Local — Restaurant** : "[Nom]. [Cuisine] [Ville]. Menu dès [X]€. Terrasse. Ouvert 7j/7 midi et soir. Réservation en ligne immédiate."

**Local — Artisan/Commerce** : "[Métier] à [Ville]. Devis gratuit sous 24h. Certification [label]. Avis clients 4,9/5. Intervention rapide dans toute [région]."

**Formation** : "Maîtrisez [compétence] en [X] semaines. Formation [certifiée/CPF]. [Y] apprenants. 4,8/5 sur [Z] avis. Accès à vie."

**Santé/Médical** : "Dr [Nom], [spécialité] à [Ville]. Prise en charge [mutuelle]. RDV en ligne 24h/24. Téléconsultation disponible."

**Immobilier — Agence** : "Estimez votre bien gratuitement en 2 min. [X] biens vendus en [Y] ans à [Ville]. Accompagnement de A à Z. Contacter un expert."

**Immobilier — Annonce** : "[Type de bien] [X] pièces [Ville]. [Surf] m², [N] chambres, [balcon/parking]. [X] € FAI. Visite virtuelle disponible."

**Tourisme — Hôtel** : "[Nom Hôtel] [Ville] [étoiles]. Petit-déjeuner inclus. À [X] min du centre. Annulation gratuite. Réservez au meilleur prix."

**Tourisme — Location** : "Location [type] [Ville]. [X] nuits min. Wifi, linge inclus. [Capacité] personnes. Disponibilités en temps réel. Réserver."

**B2B — Conseil** : "Cabinet [Nom]. [Spécialité] pour [cible]. Clients : [logos ou secteurs]. Premier entretien gratuit. [X] projets livrés."

**B2B — Logiciel** : "[Logiciel] pour [secteur]. Intégrations [outils courants]. RGPD. Support FR inclus. Essai gratuit 30j sans engagement."

**Association** : "[Nom asso] — [mission]. [X] membres actifs. Rejoignez-nous. Don déductible à 66 %. Bénévoles bienvenus."

**Presse/Média** : "[Titre article] : les faits essentiels en [X] min. Source vérifiée. Analyse exclusive. Abonnement gratuit à notre newsletter."

**Service professionnel (avocat, comptable)** : "[Profession] spécialisé [domaine] à [Ville]. Première consultation [gratuite/X€]. Disponible sous 48h. Devis personnalisé."

**Recrutement/Offre d'emploi** : "[Poste] chez [Entreprise] — [Ville] ou Remote. [Salaire] + avantages. Équipe de [X]. Candidature en 2 min."
"""

C24 = """# Balise Alt : Guide Complet pour l'Optimisation des Images SEO

> **TL;DR :** La balise alt (attribut alt d'une image HTML) remplit 3 fonctions : accessibilité (lecteurs d'écran), SEO (signal de contexte pour Google Images) et fallback si l'image ne charge pas. Une balise alt bien rédigée peut générer du trafic depuis Google Images et renforcer les signaux thématiques d'une page. Guide lié : [Audit SEO Technique](/blog/audit-seo-technique-40-verifications-essentielles-2026).

## Qu'est-ce que la balise alt ?

La balise alt est un attribut HTML de la balise img :

```html
<img src="guide-seo-2026.jpg" alt="Guide SEO 2026 : schéma des 4 piliers du référencement naturel">
```

Ses 3 fonctions :
1. **Accessibilité** : les lecteurs d'écran lisent l'alt aux utilisateurs malvoyants
2. **SEO** : Google utilise l'alt pour comprendre le contenu de l'image et la classer dans Google Images
3. **Fallback** : si l'image ne charge pas, le texte alt s'affiche à la place

## Règles pour rédiger une balise alt efficace

### Ce qu'il faut faire

- Décrire ce que l'image montre (pas ce qu'elle est)
- Inclure le keyword de la page si c'est pertinent et naturel
- Être précis mais concis (5 à 15 mots idéalement)
- Être unique pour chaque image de la page

### Ce qu'il ne faut pas faire

- Keyword stuffing : "seo seo guide seo 2026 seo référencement" → spam
- Alt identique sur toutes les images de la page
- Commencer par "image de" ou "photo de" (redondant, screen readers l'indiquent déjà)
- Laisser l'alt vide sur les images informatives (OK seulement pour les images purement décoratives)

## Images décoratives : alt vide

Pour les images purement décoratives (séparateur, background, icône générique), utiliser alt="" — cela indique aux screen readers de l'ignorer et à Google qu'elle n'a pas de valeur informative.

## Google Images : opportunité SEO sous-estimée

Google Images génère du trafic significatif pour certaines niches (recettes, mode, décoration, tutoriels). Pour ranker dans Google Images :
- Alt descriptif avec keyword
- Nom de fichier descriptif (guide-seo-2026.jpg, pas IMG_4521.jpg)
- Images originales (pas de stock générique)
- Schema ImageObject avec description

## Audit balises alt

Screaming Frog → Images → Filtrer "Missing Alt Text" → exporter les images sans alt.

Sur un site de 100 articles, corriger les alt manquants prend généralement 2 à 3 heures et améliore les signaux thématiques de chaque page. Voir [Audit SEO Gratuit 80 points](/blog/audit-seo-gratuit-2026-checklist-80-points-8-outils) pour le point 30 de la checklist."""

C25 = """# Guest Posting : Guide Complet pour Obtenir des Backlinks DA40+ en 2026

> **TL;DR :** Le guest posting (contribution éditoriale) est la technique de netlinking la plus scalable pour obtenir des backlinks de qualité depuis des sites DA 30–60. Ce guide couvre l'identification des opportunités, la qualification des sites, la rédaction du pitch et la livraison de l'article. Guide parent : [Netlinking : stratégie complète](/blog/netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026).

## Qu'est-ce que le guest posting ?

Le guest posting consiste à écrire un article pour un autre site web dans votre niche ou un domaine complémentaire, en échange d'un lien contextuel vers votre site. C'est win-win : le site hôte obtient du contenu, vous obtenez un backlink de qualité.

## Étape 1 — Identifier les opportunités

Méthodes de prospection :
- Google : "votre niche" + "écrire pour nous" / "write for us" / "submit a guest post"
- Ahrefs / Semrush : analyser les backlinks de vos concurrents → identifier leurs sources de guest posts
- Opérateur Twitter/LinkedIn : chercher les sites qui publient des contributors externes
- Répertoires de guest posting : MyBlogGuest, PostJoint

Objectif : 30–50 sites prospects par campagne.

## Étape 2 — Qualifier les sites

Critères de qualification :
- DA (Domain Authority) ou DR (Domain Rating) ≥ 30
- Trafic organique > 1 000 visites/mois (vérifier avec SimilarWeb ou Ahrefs)
- Thématique proche de la vôtre
- Site actif (publications récentes, < 3 mois)
- Pas dans une PBN évidente (trop de liens sortants commerciaux)
- Vraie audience : commentaires, partages, engagement

Disqualifier : sites avec trop de liens sortants vers des niches sans rapport, sites avec un trafic artificiel.

## Étape 3 — Rédiger le pitch

Le pitch par email : 5 lignes maximum, personnalisé.

Structure :
1. Accroche : mentionner un article spécifique du site que vous avez apprécié (prouve que vous l'avez lu)
2. Qui vous êtes : 1 phrase, votre expertise
3. L'offre : 2–3 idées de sujets adaptés à leur audience (pas à vous)
4. Valeur ajoutée : pourquoi votre article leur sera utile
5. CTA simple : "Seriez-vous intéressé par l'un de ces sujets ?"

Taux de réponse attendu : 5–15 % pour un pitch personnalisé de qualité.

## Étape 4 — Livrer un article de qualité

L'article doit être excellent — c'est votre "carte de visite" éditoriale. Règles :
- Adapter au ton et au style du site hôte
- Proposer du contenu original (pas publié ailleurs)
- 800 à 1500 mots (plus si la niche l'exige)
- 1 lien vers votre site en contexte naturel (éviter 3+ liens)
- Inclure des liens internes vers le site hôte (facilite l'acceptation)

## Erreurs classiques en guest posting

1. **Pitcher des sujets qui n'intéressent que vous** → penser à l'audience du site hôte
2. **Envoyer le même email à 100 sites** → taux de réponse < 1 %, risque de spam
3. **Livrer un article mediocre** → relation terminée, lien potentiellement retiré
4. **Lien commercial sur anchor exact match** → risque de pénalité
5. **Ignorer les directives éditoriales** du site hôte

## Scalabilité et outreach automatisé

Pour les agences avec volumes > 20 guest posts/mois : utiliser des outils d'outreach (Pitchbox, Hunter.io pour les emails, Mailshake pour les sequences). Toujours personnaliser les premières lignes — les templates purs ont un taux de réponse proche de 0."""

C26 = """# Anchor Text : Guide Complet pour Optimiser vos Ancres de Liens 2026

> **TL;DR :** L'anchor text (texte d'ancre) est le texte cliquable d'un lien. Pour les backlinks, il envoie un signal fort à Google sur le sujet de la page cible. Pour le maillage interne, il guide l'utilisateur et renforce la pertinence thématique. Ce guide couvre les types d'ancres, la distribution optimale et les erreurs qui déclenchent des pénalités. Guide parent : [Netlinking : stratégie complète](/blog/netlinking-strategie-complete-pour-obtenir-des-backlinks-puissants-2026).

## Les 6 types d'anchor text

**1. Exact match** : l'ancre = le keyword exact de la page cible (ex : "référencement naturel" → /blog/referencement-naturel). Signal très fort, mais sur-utilisation = pénalité.

**2. Partial match** : l'ancre contient le keyword avec des mots en plus (ex : "guide référencement naturel 2026"). Signal fort, moins risqué qu'exact match.

**3. LSI / Sémantique** : l'ancre est un synonyme ou terme relié (ex : "optimisation pour Google"). Signal modéré, très naturel.

**4. Marque** : nom de votre marque ou domaine (ex : "SEO-True"). Très naturel, indispensable dans le profil.

**5. URL** : l'URL complète en ancre (ex : "https://seo-true.com"). Naturel, souvent dans les citations en texte brut.

**6. Générique** : "cliquez ici", "en savoir plus", "source". Aucune valeur SEO mais 100 % naturel.

---

## Distribution optimale des ancres (backlinks)

Selon les analyses de profils de liens naturels, la distribution saine ressemble à :

| Type | % recommandé |
|---|---|
| Marque | 30–40 % |
| URL | 10–20 % |
| Générique | 10–15 % |
| LSI / Sémantique | 15–25 % |
| Partial match | 10–15 % |
| Exact match | 1–5 % maximum |

Un profil avec > 30 % d'exact match = signe de manipulation → risque pénalité algorithme ou manuelle.

---

## Anchor text et maillage interne

Pour les liens internes, les règles sont différentes et plus flexibles :
- Les ancres descriptives sont recommandées (signal de pertinence)
- L'exact match sur les liens internes est acceptable (pas de risque de pénalité)
- Éviter "cliquez ici" et "en savoir plus" sur les liens internes qui ont une vraie valeur sémantique

Règle pratique : l'ancre doit décrire ce que l'utilisateur va trouver en cliquant. → [Cocon Sémantique : architecture complète](/blog/cocon-semantique-architecture-complete-maillage-interne-2026).

---

## Comment surveiller vos ancres

- **Ahrefs** : Site Explorer → Backlinks → Ancre → Export et analyse distribution
- **Semrush** : Backlink Analytics → Ancres
- **GSC** : ne montre pas les ancres directement

Si vous identifiez un excès d'exact match dans votre profil : diversifier les nouvelles acquisitions et désavouer les liens spam via Google Search Console.

---

## Conclusion

L'anchor text est un levier puissant mais à double tranchant. Sur-optimisé, il déclenche des pénalités. Bien diversifié, il renforce vos signaux thématiques sans risque. La clé : profil naturel en apparence, orienté marque et sémantique, avec parcimonie sur l'exact match."""

C27 = """# Titre de Vidéo YouTube SEO : Méthode + 15 Templates 2026

> **TL;DR :** Le titre YouTube est le facteur de ranking numéro 1. Un bon titre place le keyword dans les 5 premiers mots, contient un hook de CTR (chiffre, promesse, question) et fait ≤ 70 caractères. Ce guide donne la méthode et 15 templates prêts à l'emploi. Guide parent : [SEO YouTube : guide complet](/blog/seo-youtube-guide-complet-pour-referencer-ses-videos-2026).

## Méthode : structure d'un titre YouTube qui ranke ET convertit

**Formule** : [Keyword] + [Modificateur] + [Hook CTR]

Exemples :
- "SEO YouTube 2026 : 10 Techniques pour [X]× Plus de Vues"
- "Comment Faire du SEO : Guide Complet Débutants (Résultats en 90 Jours)"
- "Ahrefs vs Semrush : Lequel Choisir en 2026 ?"

Les 3 composantes :
- **Keyword en début** : signal principal pour l'algorithme YouTube
- **Modificateur temporel** (2026, cette semaine, en direct) : fraîcheur
- **Hook** (chiffre précis, promesse de résultat, tension/question) : CTR

## 15 Templates par type de contenu

**Tutoriels/Comment faire** :
1. "Comment [Résultat] en [Temps] (Sans [Obstacle Courant])"
2. "Comment [Verbe] [Sujet] : Guide Étape par Étape 2026"
3. "[X] Étapes pour [Résultat] — Méthode Complète"

**Listes** :
4. "[X] [Sujet] que [Audience] Utilise en 2026"
5. "[X] Erreurs à Éviter avec [Sujet] (+ Solutions)"
6. "[X] Outils [Sujet] Gratuits en 2026 — Comparatif Honnête"

**Comparatifs/Reviews** :
7. "[Outil A] vs [Outil B] : Lequel Est le Meilleur en 2026 ?"
8. "[Sujet] Review 2026 : Mon Avis Honnête Après [X] Mois"
9. "[X] Alternatives à [Outil Connu] (Moins Cher et Plus Puissant)"

**Cas concrets/Résultats** :
10. "J'ai Testé [Méthode] Pendant [X] Mois — Voici les Résultats"
11. "De 0 à [Résultat] en [Temps] — Mon Parcours Complet"
12. "Comment J'ai [Résultat] Avec [Sujet] (Stratégie Révélée)"

**Questions/Réponses** :
13. "Est-ce que [Méthode/Outil] Fonctionne Vraiment en 2026 ?"
14. "Pourquoi [Problème Courant] et Comment le Corriger"
15. "[X] Questions sur [Sujet] — Réponses d'Expert"

## Optimisation finale

- Tester 2 variantes de titre via A/B sur les premières 48h (utiliser les analytics YouTube)
- Vérifier le titre en recherche YouTube incognito : apparaît-il dans les suggestions ?
- Titre ≤ 70 caractères pour éviter la troncature sur mobile"""

C28 = """# Description YouTube Optimisée : Guide SEO Complet 2026

> **TL;DR :** La description YouTube peut contenir jusqu'à 5000 caractères — YouTube l'indexe pour le ranking. Structure optimale : résumé avec keyword (lignes 1–3 visibles avant "afficher plus"), contenu enrichi avec timestamps (lignes 4–30), et zone de liens/CTA (fin). Guide parent : [SEO YouTube : guide complet](/blog/seo-youtube-guide-complet-pour-referencer-ses-videos-2026).

## Pourquoi la description YouTube compte

YouTube indexe le texte complet de la description pour la recherche. Mais la description a aussi un impact CTR : les 2–3 premières lignes sont visibles dans les résultats de recherche YouTube (avant "afficher plus").

Impact double :
- Lignes 1–3 : influencent le CTR (visibles en résultats et suggestions)
- Lignes 4–5000 : influencent le ranking (indexées par YouTube)

## Structure optimale en 5 parties

**Partie 1 — Résumé (lignes 1–3, ~250 caractères)**
Inclure le keyword principal naturellement. Résumer la promesse de la vidéo. C'est ce qui s'affiche dans les SERPs YouTube.

**Partie 2 — Description enrichie (lignes 4–20, ~500 mots)**
Développer le contenu : keywords secondaires en contexte naturel, questions que la vidéo répond, points clés couverts. YouTube indexe tout ce texte.

**Partie 3 — Timestamps / Chapitres**
Structurer la vidéo en chapitres avec timestamps. Format : "0:00 Introduction", "2:34 Étape 1", etc. Avantages : apparaissent dans Google (rich snippet), améliorent le watch time, permettent à YouTube de comprendre les sujets couverts.

**Partie 4 — Ressources et liens**
Lien vers votre article de blog sur le même sujet, autres vidéos de la chaîne liées, outils mentionnés, sources citées. Le lien vers votre site génère du trafic et des signaux de cross-promotion.

**Partie 5 — Appel à l'action + abonnement**
"Abonnez-vous pour plus de [contenu]", liens réseaux sociaux, newsletter. En bas car le moins important pour le SEO.

## Templates de description par type

**Tutoriel** :
"Dans cette vidéo, vous allez apprendre [résultat] en [temps]. [Keyword] expliqué étape par étape avec des exemples concrets. [Benefit 2]. [Benefit 3].

Chapitres :
0:00 Introduction
1:30 [Étape 1]
4:20 [Étape 2]...

Ressources mentionnées : [lien article blog], [outil 1], [outil 2]"

## Erreurs fréquentes

1. Description vide ou copiée de la vidéo précédente
2. Pas de keywords dans les 3 premières lignes
3. Pas de timestamps → mauvais watch time, no rich snippets Google
4. Aucun lien vers le site → opportunité trafic perdue
5. Même description pour toutes les vidéos d'une série"""

C29 = """# Balise H1 : Guide Complet SEO 2026 (Rédaction + Exemples)

> **TL;DR :** La balise H1 est le titre principal visible sur la page web. Elle joue un rôle modéré dans le ranking (signal de pertinence thématique) et un rôle fort pour l'UX (orientation de l'utilisateur). Règle d'or : une seule H1 par page, alignée au keyword principal de la page, cohérente avec la balise title. Ce guide couvre la rédaction, les erreurs et les cas particuliers. Guide parent : [Balise Title : guide complet SEO](/blog/balise-title-guide-complet-seo-2026-redaction-exemples).

## Balise H1 vs Balise Title : différences clés

| | H1 | Title |
|---|---|---|
| Visible | Sur la page | Dans les SERPs |
| Limite caractères | Illimité | ~60 chars |
| Impact ranking | Moyen | Fort |
| Peut différer ? | Oui | — |

La H1 et la title peuvent être différentes — et c'est souvent souhaitable : la title est optimisée pour le CTR en SERP, la H1 pour l'engagement sur la page.

## Règles de la H1 efficace

**1 seule H1 par page** : avoir plusieurs H1 crée de la confusion pour Google et les lecteurs d'écran.

**Keyword principal présent** : pas besoin d'être en début exact, mais le keyword doit être dans la H1.

**Lisible pour l'humain** : la H1 est lue en premier par vos visiteurs. Elle doit confirmer qu'ils sont au bon endroit.

**Cohérence avec la title** : title et H1 doivent être proches. Si la title est "SEO Technique 2026 : guide complet", la H1 peut être "Le Guide Complet du SEO Technique en 2026".

## La hiérarchie des titres (H1 → H6)

La structure Hn organise la page comme un plan :

- H1 : titre principal, 1 seule fois
- H2 : sections principales
- H3 : sous-sections dans une H2
- H4+ : rarement nécessaires

Erreurs fréquentes : sauter de H1 à H3 sans H2, utiliser H2 comme simple stylisation, trop de niveaux (H5, H6 inutiles dans la plupart des cas).

Guide complet des titres : [Balises Hn SEO : H1, H2, H3](/blog/balises-hn-seo-h1-h2-h3-comment-structurer-ses-titres).

## Cas particuliers

**E-commerce** : sur une page catégorie, la H1 = nom de la catégorie + modificateur ("Chaussures de Running Homme 2026"). Sur une fiche produit : nom complet du produit.

**Blog** : la H1 = titre de l'article. En général identique ou très proche de la title.

**Homepage** : la H1 de la page d'accueil doit refléter le positionnement principal du site, pas simplement le nom de la marque."""

C30 = """# Balises Hn SEO : H1, H2, H3 — Comment Structurer ses Titres

> **TL;DR :** Les balises de titres Hn (H1 à H6) structurent votre contenu pour l'utilisateur ET pour les moteurs de recherche. Une hiérarchie cohérente (H1 → H2 → H3 sans sauts) améliore la crawlabilité, la compréhension sémantique et l'accessibilité. Ce guide détaille les règles d'utilisation, les erreurs fréquentes et des exemples. Guide lié : [Balise H1 : guide complet](/blog/balise-h1-guide-complet-seo-2026-redaction-exemples) et [Balise Title](/blog/balise-title-guide-complet-seo-2026-redaction-exemples).

## Rôle SEO des balises Hn

Les balises de titre servent à Google pour :
- Comprendre la structure et la hiérarchie du contenu
- Identifier les thèmes couverts par la page (chaque H2 = un sous-thème)
- Identifier les featured snippets potentiels (une H2 + son premier paragraphe est souvent la source)
- Générer la table des matières dans les réponses IA

Leur poids en ranking est modéré (moins que la title et le corps du texte) mais leur impact sur la structure sémantique est réel.

## La hiérarchie correcte

```
H1 — Titre principal (1 seule fois)
  H2 — Section principale A
    H3 — Sous-section A1
    H3 — Sous-section A2
  H2 — Section principale B
    H3 — Sous-section B1
  H2 — Section principale C
```

Règle : jamais sauter un niveau (H1 → H3 sans H2, H2 → H4 sans H3). Jamais utiliser H2 ou H3 uniquement pour leur style visuel — utiliser CSS pour ça.

## H2 : les sections principales

Chaque H2 = un aspect important du sujet. Les H2 doivent :
- Couvrir les dimensions que les utilisateurs attendent sur ce sujet
- Contenir des keywords secondaires naturellement
- Former une table des matières logique si extraites

Un pilier de 2500 mots a généralement 6 à 10 H2.

## H3 : les sous-sections

Les H3 approfondissent un aspect d'une H2. Elles sont particulièrement utiles pour :
- Les guides étape par étape (chaque étape = une H3)
- Les comparatifs (chaque outil/option = une H3)
- Les listes structurées avec explications

## Optimisation sémantique des titres

Chaque H2 et H3 peut contenir un keyword secondaire ou un terme LSI de la page. Pas besoin de keyword stuffing — inclure naturellement les termes que les utilisateurs et Google associent au sujet.

Exemple pour une page sur le "référencement naturel" :
- H2 : "Les facteurs de classement Google" (terme LSI)
- H2 : "Référencement naturel vs référencement payant" (comparatif attendu)
- H2 : "Comment débuter le SEO en 2026" (requête long-tail)

## Erreurs fréquentes

1. **Plusieurs H1 sur une page** → confusion hiérarchique
2. **Titres H2 tous identiques** → "Étape 1", "Étape 2" sans keyword
3. **Saut de niveaux** → H1 directement suivi de H3
4. **Utilisation de Hn pour le style** → utiliser du CSS à la place
5. **H2 trop longues** (> 80 caractères) → difficile à lire et à extraire

Corriger via l'audit on-page : [Audit SEO On-Page : méthode complète](/blog/audit-seo-on-page-methode-complete-analyse-fixes)."""

articles = [
    {
        "id": 246, "title": "Meta Description : Guide Complet 2026 (Rédaction, Longueur, Exemples)",
        "seoTitle": "Meta Description 2026 : guide complet (rédaction + longueur)",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "meta description, balise meta description, optimiser meta description, meta description seo 2026",
        "meta": "Meta description 2026 : longueur optimale (130–145 chars), structure bénéfice + preuve + CTA, 5 erreurs fréquentes et 20 exemples par secteur pour booster le CTR.",
        "image": "https://seo-true.com/og-image.png", "body": P12, "date": date_at(11), "views": 0,
        "faq": [
            {"question": "La meta description influence-t-elle le ranking Google ?", "answer": "Pas directement. Elle influence le CTR (taux de clic) qui est un signal indirect. Un CTR élevé peut améliorer votre position sur le long terme."},
            {"question": "Google peut-il réécrire ma meta description ?", "answer": "Oui — Google affiche souvent un extrait de votre contenu à la place de la meta si il la juge non pertinente pour la query. Pour éviter ça : aligner la meta avec le contenu réel de la page et inclure les keywords courants."}
        ]
    },
    {
        "id": 247, "title": "Netlinking : Stratégie Complète pour Obtenir des Backlinks Puissants 2026",
        "seoTitle": "Netlinking 2026 : stratégie complète backlinks puissants",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "netlinking, strategie netlinking, backlinks seo, link building francais, obtenir backlinks da40",
        "meta": "Netlinking 2026 : 7 techniques (guest posting, link insertion, broken link building, PR, mentions), métriques à surveiller et erreurs qui déclenchent les pénalités Google.",
        "image": "https://seo-true.com/og-image.png", "body": P13, "date": date_at(13), "views": 0,
        "faq": [
            {"question": "Quelle différence entre netlinking et link building ?", "answer": "Aucune sur le fond — netlinking est le terme français, link building l'anglicisme. Les deux désignent l'acquisition de backlinks externes vers votre site dans un but SEO."},
            {"question": "Combien de backlinks faut-il pour ranker ?", "answer": "Ça dépend de la concurrence. Sur des requêtes peu compétitives (KD < 20) : 5 à 20 backlinks de qualité suffisent. Sur des requêtes compétitives (KD 50+) : 100+ domaines référents sont souvent nécessaires. La qualité prime toujours sur la quantité."}
        ]
    },
    {
        "id": 248, "title": "SEO YouTube : Guide Complet pour Référencer ses Vidéos 2026",
        "seoTitle": "SEO YouTube 2026 : guide complet pour référencer ses vidéos",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "seo youtube, referencement youtube, optimiser video youtube, seo video 2026",
        "meta": "SEO YouTube 2026 : 5 facteurs de ranking (titre, description, tags, thumbnail, watch time), keyword research YouTube et optimisation pour apparaître dans Google.",
        "image": "https://seo-true.com/og-image.png", "body": P14, "date": date_at(9), "views": 0,
        "faq": [
            {"question": "Le SEO YouTube aide-t-il à ranker dans Google ?", "answer": "Oui — les vidéos YouTube apparaissent dans les SERPs Google pour les queries de type 'comment faire', tutoriels, recettes, avis produits. Un bon SEO YouTube permet de capter du trafic Google en plus du trafic YouTube interne."},
            {"question": "Quelle est la longueur optimale d'une vidéo YouTube pour le SEO ?", "answer": "Il n'y a pas de longueur universelle — YouTube optimise pour le Watch Time total (pas le pourcentage regardé). Une vidéo de 10 min bien structurée avec 70 % de watch time bat une vidéo de 3 min avec 90 %. Adapter la longueur au sujet : tutoriels = 8–15 min, shorts = < 60 sec."}
        ]
    },
    {
        "id": 249, "title": "Balise Title : Guide Complet SEO 2026 (Rédaction + Exemples)",
        "seoTitle": "Balise Title SEO 2026 : guide complet (rédaction + exemples)",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "balise title, title tag seo, optimiser balise title, balise title longueur, title tag guide",
        "meta": "Balise title SEO 2026 : longueur optimale (50–58 chars), 4 patterns qui convertissent, différence avec H1, erreurs fréquentes et exemples par secteur.",
        "image": "https://seo-true.com/og-image.png", "body": P15, "date": date_at(10), "views": 0,
        "faq": [
            {"question": "Balise title et H1 doivent-elles être identiques ?", "answer": "Non — elles peuvent différer. La title est optimisée pour le CTR dans les SERPs (courte, accrocheur), la H1 pour l'engagement sur la page (peut être plus longue et descriptive). La cohérence thématique est importante mais l'identité exacte n'est pas requise."},
            {"question": "Google réécrira-t-il ma balise title ?", "answer": "Oui, Google réécrit la title d'environ 60 % des pages selon les études récentes. Pour limiter la réécriture : aligner title et contenu de la page, éviter le keyword stuffing, ne pas être trompeur. La réécriture n'est pas toujours négative — parfois Google choisit une meilleure formulation."}
        ]
    },
    {
        "id": 250, "title": "Meta Description Exemples : 20 Templates par Secteur",
        "seoTitle": "Meta Description Exemples : 20 templates sectoriels (copier-coller)",
        "category": "templates", "status": "published", "lang": "fr",
        "keywords": "meta description exemples, exemples meta description, templates meta description, meta description modele",
        "meta": "20 templates de meta description prêts à copier-coller : e-commerce, SaaS, agence, blog, local, formation, santé, immobilier, tourisme, B2B. Structure + explication.",
        "image": "https://seo-true.com/og-image.png", "body": C23, "date": date_at(10), "views": 0, "faq": None
    },
    {
        "id": 251, "title": "Balise Alt : Guide Complet pour l'Optimisation des Images SEO",
        "seoTitle": "Balise Alt SEO 2026 : guide complet (rédaction + audit)",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "balise alt, alt text seo, optimiser images seo, attribut alt, seo images",
        "meta": "Balise alt SEO 2026 : règles de rédaction, images décoratives (alt vide), Google Images, audit Screaming Frog et impact sur l'accessibilité WCAG.",
        "image": "https://seo-true.com/og-image.png", "body": C24, "date": date_at(12), "views": 0, "faq": None
    },
    {
        "id": 252, "title": "Guest Posting : Guide Complet pour Obtenir des Backlinks DA40+ en 2026",
        "seoTitle": "Guest Posting 2026 : guide complet backlinks DA40+",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "guest posting, guest post seo, obtenir backlinks guest post, contribution editoriale seo",
        "meta": "Guest posting 2026 : identification des opportunités DA30+, qualification, pitch en 5 lignes, livraison article + erreurs classiques. Taux de succès 5–15 %.",
        "image": "https://seo-true.com/og-image.png", "body": C25, "date": date_at(14), "views": 0, "faq": None
    },
    {
        "id": 253, "title": "Anchor Text : Guide Complet pour Optimiser vos Ancres de Liens 2026",
        "seoTitle": "Anchor Text SEO 2026 : guide complet (types + distribution)",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "anchor text, texte ancre seo, ancre de lien seo, optimiser anchor text, distribution ancres backlinks",
        "meta": "Anchor text SEO 2026 : 6 types d'ancres (exact match, partial, LSI, marque, URL, générique), distribution optimale des backlinks et maillage interne.",
        "image": "https://seo-true.com/og-image.png", "body": C26, "date": date_at(13), "views": 0, "faq": None
    },
    {
        "id": 254, "title": "Titre de Vidéo YouTube SEO : Méthode + 15 Templates 2026",
        "seoTitle": "Titre YouTube SEO 2026 : méthode + 15 templates",
        "category": "templates", "status": "published", "lang": "fr",
        "keywords": "titre video youtube seo, optimiser titre youtube, titre youtube clics, templates titre youtube",
        "meta": "Méthode pour rédiger un titre YouTube qui ranke ET convertit : keyword en début, hook CTR, 15 templates par type (tutoriel, liste, comparatif, cas concret).",
        "image": "https://seo-true.com/og-image.png", "body": C27, "date": date_at(8), "views": 0, "faq": None
    },
    {
        "id": 255, "title": "Description YouTube Optimisée : Guide SEO Complet 2026",
        "seoTitle": "Description YouTube SEO 2026 : guide complet (structure + templates)",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "description youtube seo, optimiser description youtube, description video youtube, seo description youtube 2026",
        "meta": "Description YouTube optimisée : structure en 5 parties (résumé, enrichi, timestamps, liens, CTA), templates par type de contenu et erreurs fréquentes.",
        "image": "https://seo-true.com/og-image.png", "body": C28, "date": date_at(7), "views": 0, "faq": None
    },
    {
        "id": 256, "title": "Balise H1 : Guide Complet SEO 2026 (Rédaction + Exemples)",
        "seoTitle": "Balise H1 SEO 2026 : guide complet (rédaction + exemples)",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "balise h1, h1 seo, optimiser balise h1, h1 guide seo 2026",
        "meta": "Balise H1 SEO 2026 : différence avec la title, règles de rédaction (keyword, unicité, cohérence), cas e-commerce/blog/homepage et erreurs à éviter.",
        "image": "https://seo-true.com/og-image.png", "body": C29, "date": date_at(6), "views": 0, "faq": None
    },
    {
        "id": 257, "title": "Balises Hn SEO : H1, H2, H3 — Comment Structurer ses Titres",
        "seoTitle": "Balises Hn SEO 2026 : H1 H2 H3 structurer ses titres",
        "category": "guide", "status": "published", "lang": "fr",
        "keywords": "balises hn seo, h1 h2 h3 seo, structure titres seo, hierarchie titres html seo",
        "meta": "Balises Hn SEO : hiérarchie H1→H2→H3, rôle dans le ranking, optimisation sémantique, erreurs fréquentes et exemples pour piliers + e-commerce.",
        "image": "https://seo-true.com/og-image.png", "body": C30, "date": date_at(5), "views": 0, "faq": None
    },
]

out_path = os.path.join(BASE, "article-batch3b.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(articles, f, ensure_ascii=False, indent=2)

print(f"Written {len(articles)} articles to {out_path}")
for a in articles:
    print(f"  {a['id']}: {a['title'][:65]}")
