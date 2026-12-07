import type { Article } from "./articles"

const google = {
  essentials: "https://developers.google.com/search/docs/essentials",
  links: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
  sitemap: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview",
  canonical: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
  structuredData: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
  crawl: "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl",
}

type Seed = Pick<Article, "id" | "title" | "slug" | "keywords" | "meta" | "body" | "faq">

const seed: Seed[] = [
  {
    id: 737, title: "CTR Search Console : diagnostiquer avant d'optimiser", slug: "ctr-search-console-diagnostiquer-avant-optimiser",
    keywords: "CTR Search Console, améliorer taux de clic SEO, analyse CTR Google", meta: "Analysez le CTR dans Search Console sans modifier les titres au hasard : requête, position, intention et test mesurable.",
    body: `> **Réponse courte :** un CTR bas est un signal à interpréter avec la requête, la position et la page affichée. Il ne justifie pas une réécriture automatique du titre.

## Partir des requêtes qui comptent

Exportez une période homogène et regroupez les requêtes par page. Une page en position cinq ne se lit pas comme une page en position vingt : l'espace dans le résultat, la concurrence et l'intention sont différents. Conservez les requêtes avec suffisamment d'impressions, puis relisez le titre, la description et les premières lignes de la page.

## Vérifier l'intention avant le snippet

Si la requête cherche une comparaison, un guide très général ou une prestation locale, le résultat doit l'annoncer clairement. Ajouter des mots-clés sans modifier la promesse ne résout pas cet écart. La bonne modification rend la réponse plus précise et reste fidèle au contenu réellement livré.

## Tester une hypothèse à la fois

Documentez l'URL, les requêtes, la période de référence, le changement et le contrôle prévu. Ne modifiez pas simultanément le title, le H1, le maillage et le contenu : il deviendrait impossible de comprendre ce qui a évolué après recrawl.

## Contrôles

- title et H1 portent la même intention ;
- la page répond à la promesse dès l'introduction ;
- la comparaison utilise des périodes comparables ;
- le résultat est lu après de nouvelles données, pas le lendemain.

## Pour aller plus loin

- [Stratégie SEO data-driven](/blog/strategie-seo-data-driven-gsc-ga4)
- [Positionnement site internet France](/blog/positionnement-site-web-en-france-strategie-complete-pour-ranker-sur-google-fr-en-2026)

## Source

Google rappelle dans ses [Search Essentials](${google.essentials}) que respecter les prérequis ne garantit ni l'affichage ni une position donnée.`,
    faq: [{ question: "Faut-il changer un title dès que le CTR baisse ?", answer: "Non. Vérifiez d'abord la position, le volume d'impressions, les requêtes et l'intention." }],
  },
  {
    id: 738, title: "Crawl budget : prioriser les URLs utiles", slug: "crawl-budget-prioriser-urls-utiles",
    keywords: "crawl budget, budget crawl Google, URLs inutiles SEO", meta: "Réduisez les URLs inutiles et aidez Google à découvrir vos pages importantes avec une méthode de priorisation vérifiable.",
    body: `> **Réponse courte :** le budget de crawl se travaille en donnant des chemins simples vers les pages utiles, pas en supprimant des URLs sans comprendre leur rôle.

## Cartographier les familles d'URLs

Séparez les pages de contenu, filtres, paramètres, résultats internes, versions de test et redirections. Une famille ne doit pas être bloquée au hasard : elle peut contenir une URL stratégique, des liens internes ou une règle de canonicalisation déjà volontaire.

## Réduire les contradictions

Une URL importante doit rester accessible, indexable et liée depuis une page utile. Retirez du sitemap les URL non canoniques. Corrigez les liens qui traversent plusieurs redirections et évitez de faire générer des milliers de combinaisons sans valeur de recherche.

## Contrôler après modification

Testez le code HTTP, les directives robots, le canonical et les liens HTML de plusieurs exemples. Le but est de faciliter la découverte des pages importantes, pas de promettre une fréquence d'exploration.

## Pour aller plus loin

- [SEO technique : crawl et indexation](/blog/seo-technique-complet-crawl-et-indexation)
- [Sitemap SEO France](/blog/sitemap-seo-france-pages-medias)

## Source

La documentation Google sur les [sitemaps](${google.sitemap}) explique qu'ils servent à signaler les URL que vous souhaitez voir explorer, sans garantir leur indexation.`,
    faq: [{ question: "Faut-il bloquer les paramètres dans robots.txt ?", answer: "Seulement après avoir compris leur usage, leur canonical et les liens qui les génèrent." }],
  },
  {
    id: 739, title: "Liens internes : corriger les pages orphelines", slug: "liens-internes-corriger-pages-orphelines",
    keywords: "pages orphelines SEO, liens internes, maillage interne", meta: "Détectez et reliez les pages orphelines sans ajouter des liens mécaniques : source, ancre, intention et contrôle.",
    body: `> **Réponse courte :** une page orpheline devient plus robuste lorsqu'un lien éditorial depuis une page réellement pertinente explique pourquoi elle mérite d'être consultée.

## Définir l'orphelinat

Une page dans le sitemap n'est pas forcément bien reliée. Recherchez les URL sans lien interne entrant depuis les hubs, catégories, articles associés ou navigation utile. Distinguez les pages volontairement isolées, comme certaines confirmations, des ressources qui doivent être découvertes.

## Choisir une source crédible

Ajoutez le lien là où le lecteur a besoin de l'étape suivante. Une ancre descriptive vaut mieux qu'une répétition exacte du mot-clé. Le lien doit mener vers une page qui prolonge la décision, pas vers une ressource seulement parce qu'elle est nouvelle.

## Vérifier le parcours

Après l'ajout, contrôlez l'URL source, l'URL cible, le statut et la cohérence du texte entourant le lien. Un lien n'est pas un acquis de popularité externe : c'est un élément de navigation et de découverte interne.

## Pour aller plus loin

- [Maillage interne SEO France](/blog/maillage-interne-seo-france)
- [Pages orphelines SEO](/blog/pages-orphelines-seo-detecter-relier)

## Source

Google décrit les [liens crawlables](${google.links}) comme une condition utile pour que ses systèmes découvrent les autres pages d'un site.`,
    faq: [{ question: "Combien de liens faut-il ajouter ?", answer: "Le nombre dépend du besoin du lecteur. Ajoutez des liens utiles, pas une quota uniforme." }],
  },
  {
    id: 740, title: "Intentions B2B : choisir les pages SEO qui génèrent des leads", slug: "intentions-b2b-pages-seo-generer-leads",
    keywords: "SEO B2B leads, intention de recherche B2B, contenu SEO B2B", meta: "Structurez des contenus B2B autour d'intentions réellement distinctes et d'une prochaine action utile, sans créer de doublons.",
    body: `> **Réponse courte :** une page B2B doit répondre à une étape identifiable : comprendre un problème, comparer une méthode ou cadrer une décision. Mélanger les trois dilue la demande.

## Nommer la décision du lecteur

Une direction peut chercher un diagnostic, un responsable acquisition une méthode et une équipe technique un contrôle précis. Avant d'écrire, formulez ce que la personne doit pouvoir décider après lecture. Cette phrase permet de séparer un guide, une comparaison et une page de contact.

## Construire une preuve utilisable

Expliquez la méthode, les limites, les données nécessaires et la manière de vérifier le résultat. N'inventez ni résultat client ni position garantie. Une illustration de processus doit être explicitement présentée comme telle.

## Relier le contenu au parcours

Un guide peut mener vers un audit ou vers un article plus technique selon la maturité du lecteur. Mesurez ensuite les pages d'entrée et les actions utiles, sans confondre une visite avec une opportunité qualifiée.

## Pour aller plus loin

- [SEO et CRM](/blog/seo-et-crm-relier-trafic-organique-et-pipeline)
- [Maillage interne B2B](/blog/maillage-interne-b2b-prioriser-les-pages-rentables)

## Source

Les [Search Essentials](${google.essentials}) placent l'utilité et la fiabilité avant les techniques destinées à manipuler les classements.`,
    faq: [{ question: "Une page B2B doit-elle toujours pousser vers un formulaire ?", answer: "Non. La prochaine action dépend de la maturité et de l'intention de la personne." }],
  },
  {
    id: 741, title: "Canonical et pagination : éviter les signaux contradictoires", slug: "canonical-pagination-eviter-signaux-contradictoires",
    keywords: "canonical pagination SEO, balise canonique pagination, URLs dupliquées", meta: "Contrôlez canonicals et pagination sans envoyer toutes les pages vers une URL arbitraire.",
    body: `> **Réponse courte :** une balise canonique indique la version préférée d'un contenu similaire ; elle ne remplace pas une architecture de pagination cohérente.

## Identifier le contenu réellement similaire

Comparez le contenu principal, les produits ou les articles affichés, les filtres et les paramètres. Deux pages paginées ne sont pas automatiquement des doublons : elles peuvent aider à découvrir des éléments distincts. La canonical doit correspondre à l'intention de la page servie.

## Éviter les raccourcis

Ne canonicalisez pas systématiquement chaque page vers l'accueil ou la première page. Conservez des liens de navigation accessibles et vérifiez que les URL destinées à l'indexation ont des titres, contenus et canonicals cohérents.

## Tester le rendu final

Contrôlez la balise rendue, les liens précédents/suivants et l'absence d'instructions opposées entre sitemap, robots et canonical. Une correction doit s'observer sur l'URL réelle.

## Pour aller plus loin

- [Canonical SEO France](/blog/canonical-seo-france-parametres-url)
- [SEO technique : crawl et indexation](/blog/seo-technique-complet-crawl-et-indexation)

## Source

Google explique comment [consolider les URL dupliquées](${google.canonical}) et rappelle qu'il évalue plusieurs signaux pour choisir une URL canonique.`,
    faq: [{ question: "Une canonical garantit-elle l'URL choisie par Google ?", answer: "Non. C'est un signal fort, mais Google peut retenir une autre URL selon l'ensemble des signaux." }],
  },
  {
    id: 742, title: "Données structurées : valider avant de les déployer", slug: "donnees-structurees-valider-avant-deployer",
    keywords: "données structurées SEO, schema markup validation, JSON-LD", meta: "Ajoutez des données structurées cohérentes avec la page réelle, puis validez-les avant déploiement.",
    body: `> **Réponse courte :** les données structurées doivent décrire ce qui est visible et vérifiable sur la page ; elles ne créent pas un enrichissement garanti.

## Choisir le type utile

Un article peut justifier Article et BreadcrumbList ; une FAQ visible peut justifier FAQPage lorsque les questions et réponses existent réellement. Évitez les types qui embellissent artificiellement une page sans relation avec son contenu.

## Aligner données et HTML

Comparez nom, URL canonique, image, auteur, date et fil d'Ariane au rendu final. N'ajoutez pas d'avis, prix, disponibilité ou résultat chiffré qui n'est pas publié et démontrable.

## Contrôler le cycle de vie

Validez le JSON-LD, testez l'HTML public et gardez la même génération dans les composants concernés. Après publication, surveillez les rapports sans promettre l'obtention d'un résultat enrichi.

## Pour aller plus loin

- [Schema markup : guide complet](/blog/schema-markup-guide-complet-des-donnees-structurees)
- [Audit technique SEO France](/blog/audit-technique-seo-france-indexation)

## Source

Google présente les [données structurées](${google.structuredData}) comme un moyen de comprendre le contenu, sous réserve de respecter les règles propres à chaque type.`,
    faq: [{ question: "Le JSON-LD améliore-t-il automatiquement le classement ?", answer: "Non. Il aide à comprendre le contenu lorsqu'il est exact ; il ne garantit aucun affichage enrichi." }],
  },
  {
    id: 743, title: "SEO local multi-sites : répartir les intentions sans doublons", slug: "seo-local-multi-sites-repartir-intentions-sans-doublons",
    keywords: "SEO local multi-sites, pages locales SEO, éviter contenu dupliqué local", meta: "Créez des pages locales utiles pour plusieurs établissements en répartissant les preuves et intentions, pas les noms de villes.",
    body: `> **Réponse courte :** une page locale est utile lorsqu'elle répond à une réalité de zone, de service ou d'établissement ; remplacer seulement la ville produit rarement une ressource distincte.

## Partir de l'organisation réelle

Listez les établissements, zones desservies, services, responsables et éléments vérifiables. Une page locale ne doit pas créer une présence fictive ni promettre un service non disponible à l'endroit indiqué.

## Différencier les pages

Chaque page doit avoir sa question principale, des exemples propres, des détails opérationnels et des liens vers l'établissement ou le service concerné. Si les différences ne dépassent pas le nom de la ville, une seule page plus forte est souvent préférable.

## Mesurer par zone et page

Analysez les requêtes et pages d'entrée, puis vérifiez que les données d'établissement restent exactes. La croissance se mesure sur des signaux réels, pas sur le nombre de pages créées.

## Pour aller plus loin

- [SEO local multi-villes](/blog/seo-local-multi-villes-eviter-les-pages-dupliquees)
- [Référencement local Paris](/blog/referencement-local-paris-multi-etablissements)

## Source

Les [Search Essentials](${google.essentials}) demandent un contenu utile et conçu pour les personnes, principe qui exclut les séries locales interchangeables.`,
    faq: [{ question: "Faut-il une page par ville ?", answer: "Seulement si la page apporte une réponse réellement spécifique à cette ville ou à cet établissement." }],
  },
  {
    id: 744, title: "Refonte SEO : recette de mise en ligne", slug: "refonte-seo-recette-mise-en-ligne",
    keywords: "recette refonte SEO, checklist mise en ligne SEO, migration site", meta: "Préparez la recette SEO d'une refonte : URLs, redirections, contenu rendu, analytics et contrôles post-bascule.",
    body: `> **Réponse courte :** une recette SEO de refonte protège les pages qui comptent avant la bascule et vérifie le résultat public après, plutôt que de se limiter au build local.

## Préparer un échantillon de protection

Incluez les URLs qui reçoivent des impressions, clics, liens, conversions ou qui portent des fonctions de navigation. Pour chacune, notez l'ancienne destination, la nouvelle, le canonical attendu et le propriétaire de la validation.

## Tester les redirections et le rendu

Une redirection permanente doit atteindre une page de même intention en un saut. Ouvrez aussi les pages directement : le code 200, le title, le H1, le contenu principal et les liens doivent correspondre à ce qui a été prévu.

## Séparer publication et indexation

Après la bascule, vérifiez sitemaps, robots et analyse d'audience. Une demande de recrawl peut signaler un changement, mais ne remplace pas le contrôle de l'indexation ou de la performance dans le temps.

## Pour aller plus loin

- [Migration SEO France](/blog/migration-seo-france-proteger-pages-cles)
- [Erreurs 404 SEO France](/blog/erreurs-404-seo-france-redirections-utiles)

## Source

Google explique que demander une [nouvelle exploration](${google.crawl}) ne garantit pas l'indexation : la recette doit donc être complète avant la demande.`,
    faq: [{ question: "Un build réussi suffit-il ?", answer: "Non. Il faut aussi vérifier les URL publiques, les redirections, le rendu et les signaux techniques." }],
  },
  {
    id: 745, title: "Brief SEO : transformer une requête en page utile", slug: "brief-seo-transformer-requete-page-utile",
    keywords: "brief SEO, intention de recherche, brief article SEO", meta: "Créez un brief SEO qui lie requête, lecteur, preuve, structure et maillage sans produire de pages interchangeables.",
    body: `> **Réponse courte :** un brief SEO utile définit une décision du lecteur et les preuves nécessaires avant de demander un plan ou un texte.

## Écrire la réponse avant le plan

Formulez la réponse en quelques lignes. Si elle reste vague, la requête est probablement trop large ou mélangée à une autre intention. Cette réponse devient le filtre des sections à conserver.

## Encadrer les preuves

Listez les faits sensibles, les sources primaires, les dates et les éléments qui ne peuvent pas être inventés. Ajoutez l'apport original : checklist, méthode, exemple explicitement fictif ou retour d'expérience vérifiable.

## Définir le maillage

Le brief désigne une page parent, deux contenus complémentaires et au moins une source interne depuis laquelle le nouveau guide sera découvert. Les ancres doivent exprimer l'étape suivante pour le lecteur.

## Pour aller plus loin

- [Contenu SEO par IA : brief solide](/blog/contenu-seo-ia-brief-solide)
- [Automatiser un calendrier éditorial](/blog/automatiser-calendrier-editorial-sans-doublons)

## Source

Google recommande un contenu fiable et utile dans ses [Search Essentials](${google.essentials}) ; un brief permet de rendre ce contrôle reproductible.`,
    faq: [{ question: "Un brief doit-il contenir une longueur cible ?", answer: "Oui si elle sert la profondeur nécessaire, mais elle ne remplace pas une intention claire et des preuves." }],
  },
  {
    id: 746, title: "Contenu SEO à mettre à jour : méthode de décision", slug: "contenu-seo-mettre-a-jour-methode-decision",
    keywords: "mettre à jour contenu SEO, refresh SEO, audit contenu", meta: "Décidez quand mettre à jour, consolider ou laisser un article SEO en observant son intention, ses données et ses liens.",
    body: `> **Réponse courte :** mettez à jour une page lorsqu'un fait a changé, qu'une intention est mal couverte ou que les données révèlent une ambiguïté ; ne la réécrivez pas simplement parce qu'elle est ancienne.

## Établir un diagnostic par page

Relevez la requête principale, les impressions, les clics, l'état d'indexation, les liens entrants, la fraîcheur des sources et le rôle dans le cocon. Une page peut être peu visible mais importante pour guider le lecteur vers une ressource plus décisive.

## Choisir l'action adaptée

Complétez une information manquante, corrigez un fait, améliorez une réponse ou consolidez des pages qui se concurrencent. La création d'une nouvelle URL n'est justifiée que si la question ou le format est réellement distinct.

## Vérifier l'effet

Conservez la date, le changement et la période de comparaison. Attendez des données suffisantes avant de conclure. Un sitemap ou une demande d'exploration ne prouve pas qu'une amélioration a produit un résultat.

## Pour aller plus loin

- [Mesurer un contenu SEO](/blog/mesurer-contenu-seo-apres-publication)
- [Audit de contenu IA](/blog/audit-contenu-ia-search-console)

## Source

Les [Search Essentials](${google.essentials}) privilégient le contenu utile et fiable, pas le volume de modifications.`,
    faq: [{ question: "Faut-il modifier tous les anciens articles ?", answer: "Non. Priorisez les pages avec un problème identifié, une demande visible ou un rôle stratégique." }],
  },
  {
    id: 747, title: "SEO international : valider les versions localisées", slug: "seo-international-valider-versions-localisees",
    keywords: "SEO international, versions localisées, hreflang SEO", meta: "Validez les versions localisées d'un contenu : marché, intention, canonical, liens réciproques et suivi par pays.",
    body: `> **Réponse courte :** une version localisée doit répondre à une demande de marché distincte, pas seulement traduire les mots d'une page source.

## Distinguer langue et marché

Une même langue peut répondre à des attentes différentes selon le pays. Documentez le public, la terminologie, les exemples, les obligations et les prochaines actions avant de créer une version. Une traduction littérale peut conserver des preuves ou des offres inadaptées.

## Aligner les signaux techniques

Chaque version doit avoir son URL, son canonical auto-référent et des liens hreflang réciproques lorsque les équivalences existent. Vérifiez que le sitemap et les liens internes présentent les pages attendues aux robots.

## Observer les données séparément

Lisez les requêtes et pages par pays, appareil et langue lorsque les données le permettent. Ne transférez pas mécaniquement les conclusions d'un marché à l'autre.

## Pour aller plus loin

- [Stratégie SEO multilingue](/blog/strategie-seo-multilingue-adapter-contenu-ton-et-expressions-par-marche)
- [Indexation Next.js](/blog/indexation-nextjs-checklist-avant-mise-en-ligne)

## Source

Google décrit les [canonicals](${google.canonical}) comme des signaux de consolidation ; chaque version localisée doit donc porter une version préférée cohérente.`,
    faq: [{ question: "Le hreflang remplace-t-il le canonical ?", answer: "Non. Les deux répondent à des problèmes différents et doivent être cohérents." }],
  },
  {
    id: 748, title: "Audit SEO mensuel : décider sans produire un rapport vide", slug: "audit-seo-mensuel-decider-sans-rapport-vide",
    keywords: "audit SEO mensuel, reporting SEO, suivi SEO", meta: "Transformez un audit SEO mensuel en décisions : tendances, URLs prioritaires, hypothèses, responsables et preuves de vérification.",
    body: `> **Réponse courte :** un audit mensuel sert à prendre quelques décisions vérifiables, pas à recopier tous les indicateurs disponibles.

## Garder un tableau de référence

Suivez les pages et requêtes qui comptent, les incidents techniques, les changements publiés et les contrôles attendus. Comparez des fenêtres homogènes et indiquez les limites des données avant d'attribuer une variation à une action.

## Passer des chiffres aux choix

Pour chaque anomalie, indiquez l'URL, le signal, l'hypothèse, le propriétaire et le test suivant. Classez les actions entre correction technique certaine, optimisation à tester et sujet à surveiller. Une recommandation sans URL ni contrôle n'est pas actionnable.

## Fermer la boucle

Le mois suivant, vérifiez le résultat de chaque action au lieu d'ouvrir seulement une nouvelle liste. Cette continuité évite la répétition des mêmes alertes et rend le travail visible.

## Pour aller plus loin

- [Audit SEO automatisé](/blog/audit-seo-automatise-controle-humain)
- [Stratégie SEO data-driven](/blog/strategie-seo-data-driven-gsc-ga4)

## Source

Les [Search Essentials](${google.essentials}) permettent de distinguer les exigences fondamentales des tactiques non garanties ; le reporting doit respecter cette différence.`,
    faq: [{ question: "Quel est le meilleur KPI SEO ?", answer: "Il n'existe pas de KPI unique : associez les données de recherche, les pages d'entrée et les actions utiles au but du site." }],
  },
  {
    id: 749, title: "SEO secteurs à forte intention : méthode", slug: "seo-secteurs-forte-intention-methode",
    keywords: "SEO immobilier assurance énergie, génération de demandes SEO, SEO secteurs à forte intention",
    meta: "Méthode SEO pour organiser des pages utiles dans l'immobilier, l'énergie et l'assurance sans mélanger les intentions ni surcollecter.",
    body: `> **Réponse courte :** une stratégie SEO pour des secteurs à forte intention sépare le besoin exprimé, la page qui y répond et la prochaine action utile. Elle ne consiste pas à empiler les mêmes mots-clés immobilier, énergie et assurance sur une seule page.

## Trois secteurs, trois parcours de recherche

Une personne qui cherche une estimation immobilière, un projet de rénovation énergétique ou une couverture d'assurance ne prépare pas la même décision. Le contenu doit donc commencer par nommer la demande : vendre ou acheter un bien, comprendre un projet de travaux, comparer une couverture ou demander un échange. Cette séparation évite d'envoyer un lecteur vers un formulaire qui ne correspond pas à sa recherche.

## Construire les pages autour de l'action attendue

Pour l'immobilier, une page peut répondre à l'estimation, au mandat de vente, au financement ou à l'investissement. Pour l'énergie, distinguez par exemple la pompe à chaleur, le photovoltaïque, l'isolation et la rénovation globale. Pour l'assurance, séparez la mutuelle, l'emprunteur, l'auto, l'habitation et les couvertures professionnelles. Chaque page doit expliquer ce qu'elle couvre, ce qu'elle ne couvre pas et les informations minimales utiles pour poursuivre.

## Ne pas confondre visibilité et transfert de données

Le référencement sert à rendre une réponse trouvable. La collecte d'une demande est une étape distincte, qui doit rester transparente. En France, la [CNIL](https://www.cnil.fr/fr/la-prospection-b-to-c-quelles-regles-pour-transmettre-des-donnees-des-partenaires) rappelle les exigences applicables à la transmission de données à des partenaires de prospection. Pour les sujets assurance et santé, ne demandez jamais plus d'informations que nécessaire à la demande de contact ; une page de contenu ne justifie pas la collecte de données sensibles.

## Un maillage qui aide réellement

Reliez une page de méthode à des pages de décision proches : estimation vers projet vendeur, rénovation vers type de travaux, couverture vers besoin déclaré. Les liens doivent expliquer la destination. Google recommande des liens crawlables et contextuels pour aider à découvrir les pages ; ils ne remplacent ni une réponse claire ni une preuve de qualité. Le bon maillage sert d'abord le lecteur qui change d'étape.

## Sources

- [Google Search Central : créer du contenu utile](https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=fr)
- [Google Search Central : liens crawlables](https://developers.google.com/search/docs/crawling-indexing/links-crawlable?hl=fr)
- [CNIL : transmission à des partenaires](https://www.cnil.fr/fr/la-prospection-b-to-c-quelles-regles-pour-transmettre-des-donnees-des-partenaires)`,
    faq: [{ question: "Peut-on créer une seule page pour immobilier, énergie et assurance ?", answer: "Non si les attentes et l'action suivante sont différentes. Gardez une page de méthode commune, puis créez des pages distinctes par intention concrète." }],
  },
]

const imageBySlug: Record<string, string> = {
  "ctr-search-console-diagnostiquer-avant-optimiser": "/previews/seo3000/seo-true-ctr-20260812.png",
  "crawl-budget-prioriser-urls-utiles": "/previews/seo3000/seo-true-crawl-budget-20260812.png",
  "liens-internes-corriger-pages-orphelines": "/previews/seo3000/seo-true-liens-internes-20260812.png",
  "intentions-b2b-pages-seo-generer-leads": "/previews/seo3000/seo-true-intentions-b2b-20260812.png",
  "canonical-pagination-eviter-signaux-contradictoires": "/previews/seo3000/seo-true-canonical-20260812.png",
  "donnees-structurees-valider-avant-deployer": "/previews/seo3000/seo-true-donnees-structurees-20260812.png",
  "seo-local-multi-sites-repartir-intentions-sans-doublons": "/previews/seo3000/seo-true-local-multisites-20260812.png",
  "refonte-seo-recette-mise-en-ligne": "/previews/seo3000/seo-true-refonte-20260812.png",
  "brief-seo-transformer-requete-page-utile": "/previews/seo3000/seo-true-brief-20260812.png",
  "contenu-seo-mettre-a-jour-methode-decision": "/previews/seo3000/seo-true-contenu-refresh-20260812.png",
  "seo-international-valider-versions-localisees": "/previews/seo3000/seo-true-international-20260812.png",
  "audit-seo-mensuel-decider-sans-rapport-vide": "/previews/seo3000/seo-true-audit-mensuel-20260812.png",
  "seo-secteurs-forte-intention-methode": "/images/blog/seo-true-secteurs-forte-intention-20260824.png",
}

type LongFormBrief = {
  decision: string
  diagnosis: string
  evidence: string
  workflow: string[]
  mistakes: string[]
  metric: string
  related: string[]
  source: string
}

const longFormBriefs: Record<string, LongFormBrief> = {
  "ctr-search-console-diagnostiquer-avant-optimiser": {
    decision: "decider si un extrait de resultat merite un test, sans confondre manque de clics et manque de visibilite",
    diagnosis: "segmenter par page, requete, position et appareil avant de toucher au title ou a la meta description",
    evidence: "un ecart de CTR est interpretable seulement sur une periode comparable et avec assez d'impressions",
    workflow: ["exporter les requetes d'une meme page", "isoler une intention de recherche", "relire le resultat concurrent et la promesse de la page", "formuler un seul changement mesurable", "attendre de nouvelles donnees avant la conclusion"],
    mistakes: ["comparer des positions tres differentes", "recrire title, H1 et contenu simultanement", "prendre une variation de quelques clics pour une tendance", "promettre une hausse de CTR"],
    metric: "impressions, clics, CTR et position moyenne par requete/page, lues sur deux periodes homogenes",
    related: ["/blog/strategie-seo-data-driven-gsc-ga4", "/blog/positionnement-site-web-en-france-strategie-complete-pour-ranker-sur-google-fr-en-2026"],
    source: google.essentials,
  },
  "crawl-budget-prioriser-urls-utiles": {
    decision: "choisir quelles familles d'URLs doivent etre accessibles, indexables et signalees, sans confondre crawl et indexation",
    diagnosis: "cartographier les pages utiles, parametres, filtres, recherches internes, redirections et versions de test",
    evidence: "une URL prioritaire doit etre joignable par des liens HTML, coherente avec son canonical et presente dans un sitemap utile",
    workflow: ["inventorier les familles d'URLs", "qualifier la fonction de chaque famille", "verifier robots, HTTP, canonical et liens", "retirer les URLs non canoniques du sitemap", "recontroler un echantillon apres chaque changement"],
    mistakes: ["bloquer une famille sans comprendre les liens entrants", "mettre toutes les URLs connues dans le sitemap", "supprimer des pages pour chercher un effet immediat", "annoncer une frequence de crawl garantie"],
    metric: "nombre d'URLs canoniques valides, erreurs d'exploration, profondeur de liens et couverture du sitemap",
    related: ["/blog/seo-technique-complet-crawl-et-indexation", "/blog/sitemap-seo-france-pages-medias"],
    source: google.sitemap,
  },
  "liens-internes-corriger-pages-orphelines": {
    decision: "relier une page qui compte depuis un contexte editorial utile plutot qu'ajouter des liens mecaniques",
    diagnosis: "croiser l'inventaire des URLs indexables avec les liens internes HTML reellement presents dans les pages",
    evidence: "un lien crawlable utilise une balise a avec href et une ancre qui aide a comprendre la destination",
    workflow: ["lister les URLs sans lien entrant pertinent", "identifier la page mere ou l'article voisin", "choisir une ancre descriptive", "placer le lien dans une phrase qui explique sa valeur", "controler le rendu HTML et la destination"],
    mistakes: ["ajouter un bloc de liens identique partout", "faire des ancres vagues", "lier vers une URL redirigee", "forcer un lien entre deux intentions eloignees"],
    metric: "pages indexables sans lien interne, profondeur de clic, liens casses et pages d'entree par theme",
    related: ["/blog/seo-technique-complet-crawl-et-indexation", "/blog/strategie-seo-data-driven-gsc-ga4"],
    source: google.links,
  },
  "intentions-b2b-pages-seo-generer-leads": {
    decision: "attribuer a chaque page B2B une intention unique et une prochaine action utile pour le lecteur",
    diagnosis: "distinguer les recherches de probleme, methode, comparaison, preuve et prise de contact",
    evidence: "une page ne gagne pas en clarte en empilant plusieurs promesses commerciales ou plusieurs requetes incompatibles",
    workflow: ["collecter les formulations de requetes", "classer le niveau de maturite", "choisir une question principale", "ecrire une reponse et un exemple de decision", "relier vers la page suivante du parcours"],
    mistakes: ["transformer chaque article en page de vente", "melanger comparaison et tutoriel", "utiliser une promesse sans preuve", "mesurer seulement le trafic"],
    metric: "requete principale, clics qualifies, engagement sur la page et actions de contact attribuables",
    related: ["/blog/positionnement-site-web-en-france-strategie-complete-pour-ranker-sur-google-fr-en-2026", "/blog/strategie-seo-data-driven-gsc-ga4"],
    source: google.essentials,
  },
  "canonical-pagination-eviter-signaux-contradictoires": {
    decision: "choisir une URL representative par contenu et traiter la pagination comme une suite navigable, pas comme un doublon a masquer",
    diagnosis: "comparer le canonical declare, l'URL affichee, les liens internes, le sitemap et les redirections",
    evidence: "les signaux de canonicalisation sont des indices qui doivent etre coherents; ils ne remplacent pas une architecture nette",
    workflow: ["relever les variantes d'URL", "nommer l'URL de reference", "verifier le rel canonical et les redirections", "corriger les liens internes vers la version voulue", "tester plusieurs pages de la serie"],
    mistakes: ["canonicaliser toutes les pages paginees vers la premiere", "garder les parametres dans le sitemap", "envoyer des liens internes vers des variantes", "utiliser canonical comme outil de suppression"],
    metric: "coherence entre canonical, sitemap, liens internes et URL selectionnee dans Search Console",
    related: ["/blog/seo-technique-complet-crawl-et-indexation", "/blog/sitemap-seo-france-pages-medias"],
    source: google.canonical,
  },
  "donnees-structurees-valider-avant-deployer": {
    decision: "ajouter des donnees structurees seulement lorsqu'elles decrivent exactement le contenu visible et utile de la page",
    diagnosis: "relire le HTML final, le JSON-LD rendu et les exigences du type de resultat recherche",
    evidence: "un balisage valide syntaxiquement peut rester ineligible a un affichage enrichi s'il ne correspond pas au contenu ou aux regles",
    workflow: ["choisir un type schema adapte", "mapper chaque propriete au contenu visible", "valider le JSON-LD", "tester la page rendue", "surveiller les rapports apres publication"],
    mistakes: ["baliser une FAQ qui n'apparait pas", "inventer des notes ou avis", "dupliquer un meme schema sur des pages differentes", "annoncer un rich result garanti"],
    metric: "erreurs de validation, coherence du contenu visible, eligibilite rapportee et evolution de la couverture",
    related: ["/blog/seo-technique-complet-crawl-et-indexation", "/blog/strategie-seo-data-driven-gsc-ga4"],
    source: google.structuredData,
  },
  "seo-local-multi-sites-repartir-intentions-sans-doublons": {
    decision: "repartir les intentions, preuves et zones de service entre sites ou pages sans dupliquer une meme promesse locale",
    diagnosis: "comparer les titres, H1, offres, preuves, villes, canonicals et requetes de chaque proprieté",
    evidence: "la localisation utile ne consiste pas a remplacer le nom d'une ville dans un texte identique; elle doit changer la reponse et les preuves",
    workflow: ["definir le role de chaque domaine", "assigner une intention principale par page", "documenter les preuves locales disponibles", "lier les pages seulement quand le lecteur y gagne", "auditer les recouvrements apres publication"],
    mistakes: ["creer une page par ville sans information propre", "utiliser les memes photos et paragraphes", "faire converger plusieurs canonicals", "promettre une presence locale non demontree"],
    metric: "recouvrement de requetes, pages similaires, pages indexees et actions locales qualifiees",
    related: ["/blog/positionnement-site-web-en-france-strategie-complete-pour-ranker-sur-google-fr-en-2026", "/blog/seo-technique-complet-crawl-et-indexation"],
    source: google.essentials,
  },
  "refonte-seo-recette-mise-en-ligne": {
    decision: "mettre en ligne une refonte sans perdre les URLs, contenus et mesures qui portent deja une valeur utile",
    diagnosis: "comparer inventaire avant/apres, status HTTP, canonicals, redirections, meta, contenu, sitemap et analytics",
    evidence: "une recette efficace fixe les responsables et les criteres de controle avant la bascule, puis verifie les resultats apres",
    workflow: ["geler l'inventaire des URLs", "mapper chaque ancienne URL", "tester un echantillon representatif", "publier une seule version controlee", "recontroler les routes et donnees apres la bascule"],
    mistakes: ["attendre la production pour preparer les redirections", "rediriger toutes les pages vers l'accueil", "supprimer les mesures analytics", "confondre mise en ligne et indexation"],
    metric: "URLs 200/3xx/4xx, correspondance des redirections, perte de pages d'entree et erreurs d'indexation",
    related: ["/blog/seo-technique-complet-crawl-et-indexation", "/blog/audit-seo-automatise-controle-humain"],
    source: google.crawl,
  },
  "brief-seo-transformer-requete-page-utile": {
    decision: "convertir une requete en une page qui resout une question concrete, plutot qu'en une liste de mots-cles",
    diagnosis: "reconstituer la question derriere la requete, les sous-questions, les limites et la prochaine decision du lecteur",
    evidence: "un brief solide relie la promesse du title, le H1, l'introduction, le plan, les preuves et le maillage",
    workflow: ["ecrire la question en langage naturel", "choisir un format de reponse", "lister les affirmations a prouver", "prevoir un exemple ou une checklist", "controler l'intention avant redaction"],
    mistakes: ["demander seulement un nombre de mots", "empiler des mots-cles secondaires", "copier le plan d'un concurrent", "oublier le lecteur et son action suivante"],
    metric: "adequation requete-page, profondeur de lecture, liens internes utiles et qualite des actions suivantes",
    related: ["/blog/strategie-seo-data-driven-gsc-ga4", "/blog/positionnement-site-web-en-france-strategie-complete-pour-ranker-sur-google-fr-en-2026"],
    source: google.essentials,
  },
  "contenu-seo-mettre-a-jour-methode-decision": {
    decision: "choisir entre mise a jour, consolidation, redirection ou maintien d'une page a partir de preuves, pas de son age seul",
    diagnosis: "croiser intention actuelle, qualite du contenu, liens internes, donnees Search Console et chevauchement avec les autres pages",
    evidence: "changer une date ou ajouter quelques phrases ne constitue pas une amelioration substantielle; le lecteur doit obtenir une reponse meilleure",
    workflow: ["qualifier l'intention actuelle", "relever les trous de reponse", "comparer les pages qui se chevauchent", "choisir une action et son risque", "mesurer apres recrawl et nouvelle periode"],
    mistakes: ["mettre a jour toutes les pages a la meme date", "fusionner sans redirection", "supprimer une page qui a des liens utiles", "interpreter un jour de donnees"],
    metric: "impressions, clics, position, cannibalisation, liens entrants et satisfation de l'intention",
    related: ["/blog/strategie-seo-data-driven-gsc-ga4", "/blog/audit-seo-automatise-controle-humain"],
    source: google.essentials,
  },
  "seo-international-valider-versions-localisees": {
    decision: "creer une version par langue ou marche seulement lorsqu'elle apporte une reponse adaptee, une URL claire et une relation hreflang coherente",
    diagnosis: "verifier le contenu, la langue, le pays cible, les canonicals, les alternates et l'existence reelle de chaque page",
    evidence: "une traduction litterale ne suffit pas toujours: les termes, exigences, exemples et intention peuvent changer selon le marche",
    workflow: ["definir marche et langue", "etudier la requete locale", "adapter les exemples et la terminologie", "relier les alternates reciproques", "tester les URLs rendues et indexables"],
    mistakes: ["pointer hreflang vers une page 404", "melanger langue et pays sans raison", "traduire les mots cles sans verifier l'usage", "publier toutes les versions avant validation"],
    metric: "couverture des alternates, URL canoniques, impressions par pays et recouvrement entre versions",
    related: ["/blog/seo-technique-complet-crawl-et-indexation", "/blog/positionnement-site-web-en-france-strategie-complete-pour-ranker-sur-google-fr-en-2026"],
    source: google.essentials,
  },
  "audit-seo-mensuel-decider-sans-rapport-vide": {
    decision: "transformer un audit mensuel en un registre de decisions, de tests et de controles au lieu d'un inventaire d'indicateurs",
    diagnosis: "separer les faits mesures, les hypotheses et les actions a verifier avec une URL et un responsable",
    evidence: "un rapport devient actionnable lorsqu'il explique pourquoi une variation est importante, ce qui est connu et ce qui doit encore etre teste",
    workflow: ["fixer les objectifs et la periode", "relever les pages et requetes prioritaires", "documenter anomalies et hypotheses", "attribuer l'action et le controle", "revenir le mois suivant sur les decisions precedentes"],
    mistakes: ["mesurer tout sans priorite", "attribuer une cause sans preuve", "copier le meme rapport chaque mois", "confondre indexation, trafic et conversion"],
    metric: "actions fermees, anomalies avec URL, evolution 28/56 jours et impact observe apres verification",
    related: ["/blog/strategie-seo-data-driven-gsc-ga4", "/blog/audit-seo-automatise-controle-humain"],
    source: google.essentials,
  },
  "seo-secteurs-forte-intention-methode": {
    decision: "choisir une page et une action suivante distinctes pour chaque intention immobilière, énergétique ou assurantielle",
    diagnosis: "cartographier les requêtes, les pages existantes, les formulaires et les preuves avant de rapprocher des secteurs qui n'ont pas le même besoin",
    evidence: "un même mot-clé générique peut recouvrir une estimation, un devis, une comparaison ou une prise de contact ; ces décisions ne doivent pas partager une promesse floue",
    workflow: ["lister les décisions réelles attendues dans chaque secteur", "associer une requête principale et un format à chaque décision", "rédiger la réponse avant le formulaire", "réduire les champs au strict utile", "vérifier les pages d'entrée et les demandes qualifiées après une période homogène"],
    mistakes: ["mélanger immobilier, énergie et assurance dans une même page de service", "collecter des informations sensibles avant qu'elles soient nécessaires", "mesurer seulement le trafic sans relier la page à une action", "promettre un résultat de classement ou de conversion"],
    metric: "requêtes et pages d'entrée par intention, actions de contact documentées, taux de demandes hors périmètre et qualité des liens internes",
    related: ["/blog/intentions-b2b-pages-seo-generer-leads", "/blog/brief-seo-transformer-requete-page-utile", "/blog/liens-internes-corriger-pages-orphelines"],
    source: google.essentials,
  },
}

function buildSeo3000Body(article: Seed, brief: LongFormBrief): string {
  const steps = brief.workflow.map((step, index) => `### Etape ${index + 1} : ${step}\n\nCommencez par consigner ce point dans un tableau de travail avec l'URL concernee, la personne responsable, la date et le resultat attendu. L'objectif n'est pas de produire une liste d'idees : il est de rendre la decision reproductible. Pour ${article.title.toLowerCase()}, ce controle force a distinguer ce qui est observe, ce qui est suppose et ce qui doit etre verifie apres un changement.`).join("\n\n")
  const mistakes = brief.mistakes.map((mistake) => `- **${mistake}** : notez le risque concret, puis remplacez-le par un controle de page, une verification de donnees ou une action limitee.`).join("\n")
  const links = brief.related.map((href, index) => `- [Approfondir le point ${index + 1}](${href})`).join("\n")
  const sourceLabel = "documentation Google Search Central"
  return `> **Reponse courte :** ${brief.decision}. La bonne methode consiste a observer le contexte, prendre une decision limitee, puis verifier son effet plutot que d'appliquer une recette universelle.

## Pourquoi cette question merite une methode complete

${article.meta} Dans une equipe SEO, le probleme n'est presque jamais l'absence d'une liste d'actions. Le vrai risque est de modifier une page sans savoir quelle hypothese est testee, quelle URL est concernee, ou ce qui permettra de conclure. Une methode longue reste utile si elle aide le lecteur a arbitrer, a documenter ses limites et a eviter les changements irreversibles.

La question centrale ici est de ${brief.decision}. Elle impose de regarder la page, son environnement technique et son intention de recherche ensemble. Une bonne recommandation ne promet pas un resultat de classement. Elle explique quel signal est interprete, ce qui pourrait l'invalider et quelle preuve sera regardee plus tard.

## Le diagnostic avant toute modification

La premiere etape consiste a ${brief.diagnosis}. Travaillez avec un echantillon limite mais explicite : une URL, une famille de pages ou une requete principale. Relevez la date, l'environnement, les liens internes, le statut HTTP, le canonical si necessaire et la donnee qui a declenche l'analyse. Cette discipline protege contre les explications trop rapides.

${brief.evidence}. Si l'observation est contradictoire, ne forcez pas une conclusion. Gardez deux hypotheses concurrentes et cherchez la verification la moins couteuse : lecture du HTML rendu, comparaison de periode, export de donnees, test d'URL ou relecture de la page par une personne non impliquee.

### Le registre de decision

Pour chaque controle, gardez cinq champs : l'objet observe, le risque, l'hypothese, l'action limitee et la preuve attendue. Par exemple, une page peut etre techniquement accessible tout en ne repondant pas clairement a une intention. Inversement, une page bien ecrite peut etre difficile a decouvrir si les liens ou signaux de consolidation divergent. Le registre evite de traiter ces situations comme un seul probleme appele SEO.

## Methode pas a pas

${steps}

## Une grille pratique pour decider

Avant toute implementation, posez ces questions. Quelle est la page ou la requete prioritaire ? Quelle est la question precise du lecteur ? Quel signal le montre ? Quelle alternative explique aussi ce signal ? Quel changement peut etre isole ? Quand la verification sera-t-elle possible ? Cette grille est volontairement sobre : elle rend l'analyse plus robuste qu'une succession de reglages.

### Cas de travail : passer d'une alerte a une action

Imaginez une page qui semble sous-performer. Commencez par verifier que l'URL attendue est celle qui apparait dans les donnees et que la periode de comparaison est homogene. Relisez ensuite le titre, le H1, le premier ecran et les liens menant a la page. Ecrivez une seule hypothese : par exemple, la promesse n'est pas assez precise, une variante d'URL est liee, ou la demande a evolue. Faites une action a faible risque, puis revenez a la meme observation apres de nouvelles donnees. Cette boucle est plus utile qu'un changement global applique a toutes les pages.

### Ce qui change selon la maturite du site

Sur un petit site, l'inventaire, les liens internes et les pages vraiment utiles produisent souvent les controles les plus rentables. Sur un site plus grand, les familles d'URLs, les templates et les processus de validation deviennent prioritaires. Dans les deux cas, une solution doit rester lisible par l'equipe qui maintient le site. Une configuration que personne ne comprend finit par creer de nouveaux signaux contradictoires.

## Erreurs frequentes et comment les eviter

${mistakes}

Ces erreurs ont le meme mecanisme : elles remplacent une verification par une supposition. Le bon reflexe est de revenir au lecteur, a l'URL et au rendu reel. Si une action ne peut pas etre expliquee simplement dans le registre de decision, elle est probablement trop large ou prematuree.

## Checklist de controle avant validation

- La page, la requete ou la famille d'URLs ciblee est nommee clairement.
- L'intention principale est formulee en une phrase utile au lecteur.
- Les donnees proviennent d'une periode comparable et leur limite est connue.
- Le HTML rendu, les liens, le statut HTTP et les signaux techniques concernes ont ete controles.
- Le changement est limite a une hypothese et peut etre annule si besoin.
- Les liens internes menent a des destinations utiles et stables.
- La verification future a une date, un responsable et un indicateur.
- Aucune promesse de position, de trafic ou d'indexation n'est faite sans preuve directe.

## Mesurer sans se raconter une histoire

Pour ce sujet, suivez ${brief.metric}. Ces mesures ne se lisent pas seules. Une hausse d'impressions peut correspondre a une extension de couverture, a une saisonnalite ou a une modification de classement; une baisse de clics peut venir d'un changement d'intention, d'un resultat enrichi ou d'une periode trop courte. Notez les changements publies a cote des donnees afin de separer correlation et effet probable.

Une comparaison utile regarde au moins deux fenetres stables et documente les evenements connus : mise en ligne, redirection, modification de contenu, incident technique ou changement d'offre. Si le resultat n'est pas lisible, ne le transformez pas en succes ou en echec. Classez-le comme non concluant, puis choisissez le prochain controle.

## Construire un protocole utilisable par toute l'equipe

Un article de methode devient vraiment utile quand il peut etre applique par une personne qui n'a pas participe a son ecriture. Pour cela, formalisez le protocole dans un document court : objectif, perimetre, URLs concernees, elements exclus, sources de donnees, responsable et date de revue. Cette fiche n'est pas de la bureaucratie. Elle evite que deux personnes corrigent le meme signal avec des hypotheses differentes et concluent ensuite que le resultat est impossible a lire.

Dans le cas de ${article.title.toLowerCase()}, le perimetre doit rester intentionnellement etroit. Demarrez avec une page, une famille coherente ou une decision precise. Lorsque la situation est comprise, et seulement a ce moment-la, etendez l'analyse. Cette progression reduit le risque de deployer une configuration globale a partir d'un exemple particulier. Elle laisse aussi une trace claire pour le prochain audit.

### Definir ce qui compte comme une preuve

Une preuve n'est pas seulement une courbe qui monte ou descend. C'est un element dont le perimetre est connu : une reponse HTTP observee, un lien present dans le HTML, une version canonique rendue, une requete associee a une page, un changement relu dans le depot, ou une validation documentee. A l'inverse, une intuition d'equipe, une capture ancienne ou une impression sur quelques resultats sont des pistes, pas des preuves suffisantes.

La consequence pratique est simple : a chaque recommandation, associez le controle qui pourra la confirmer ou l'infirmer. Si ce controle n'existe pas, modifiez la recommandation jusqu'a ce qu'elle devienne testable. Cette exigence est particulierement importante quand l'action touche plusieurs templates, une grande quantite d'URLs ou une conversion. Une modification large sans critere de retour devient vite difficile a annuler.

### Donner une place aux contre-exemples

Avant de retenir une explication, cherchez un contre-exemple. Une page comparable ne presente peut-etre pas le meme probleme; une autre version d'URL est peut-etre deja selectionnee; une periode precedente peut reveler une saisonnalite. Les contre-exemples ne ralentissent pas le travail : ils evitent d'investir dans une cause imaginaire. Ecrivez-les dans le registre, avec la raison pour laquelle ils restent plausibles ou sont ecartes.

Cette habitude rend le dialogue plus sain entre contenu, developpement et acquisition. Au lieu de dire qu'une action est bonne ou mauvaise, l'equipe peut dire quelle hypothese est actuellement la plus solide et quelle verification manque encore. C'est aussi une protection contre les tableaux de bord qui donnent une illusion de precision sans expliquer la relation entre une metrique et une decision.

## Adapter la methode a trois situations courantes

### Situation 1 : la page est nouvelle

Une page nouvelle n'a pas encore assez de signaux pour etre jugee uniquement a son trafic. Verifiez d'abord l'intention, le rendu, les liens internes, le canonical et la presence dans les chemins de navigation utiles. L'objectif initial est la decouvrabilite et la comprehension, pas une conclusion hative sur la performance. Notez la date de publication et attendez une fenetre de donnees suffisante avant de modifier des elements qui n'ont pas encore ete lus par les moteurs ou les lecteurs.

### Situation 2 : la page perd de la visibilite

Lorsqu'une page baisse, commencez par identifier ce qui a reellement baisse : les impressions, les clics, la position de certaines requetes, une page precise ou un groupe de pays. Relisez ensuite les changements intervenus dans la page, le template, les redirections, les liens ou l'offre. Une baisse peut provenir de la demande, de la concurrence, du ciblage ou d'un probleme de rendu. La methode consiste a separer ces possibilites avant d'intervenir, pas a reoptimiser automatiquement tout le contenu.

### Situation 3 : deux pages semblent viser le meme besoin

Le chevauchement doit etre examine avec les requetes, l'intention, les titres, le contenu et la destination attendue du lecteur. Deux pages peuvent partager un vocabulaire sans etre des doublons : l'une peut expliquer une methode, l'autre aider a choisir une solution. Si le recouvrement est reel, choisissez une page de reference, enrichissez-la puis ajustez, fusionnez ou redirigez les autres avec prudence. Gardez les liens entrants utiles et verifiez que le nouveau parcours reste coherent.

## Exemple de feuille de decision

Une feuille de decision simple peut contenir les colonnes suivantes : date de l'observation, URL, requete ou famille, signal, hypothese principale, contre-hypothese, action proposee, risque, responsable, date de verification et conclusion. Aucune de ces colonnes ne doit etre remplie avec une formule vague telle que "ameliorer le SEO". Une action lisible ressemble plutot a "corriger les liens internes de trois pages vers l'URL canonique apres verification des destinations".

Pour garder le document vivant, limitez le nombre d'actions ouvertes. Une petite liste terminee et controlee est plus informative qu'un backlog qui grossit sans jamais revenir sur ses predictions. Lors de la revue suivante, conservez les actions fermees et la preuve associee. Cet historique aide a repeter les decisions utiles et a ne pas refaire les memes tests sans le savoir.

## Limites a annoncer clairement

Cette methode n'est pas une formule de positionnement. Les moteurs decident de l'exploration, de l'indexation et du classement selon leurs propres systemes et les signaux disponibles. Le contenu, les liens et les donnees techniques peuvent aider a rendre une page compréhensible et utile, mais ils ne donnent aucune garantie de resultat. Les chiffres doivent donc etre presentes comme des observations du site, avec leur periode et leur contexte.

La limite la plus utile a communiquer est celle-ci : quand une donnee ne permet pas de conclure, il faut le dire. Une equipe qui accepte le statut non concluant protege mieux le site qu'une equipe qui transforme chaque fluctuation en diagnostic certain. Cette retenue permet ensuite de choisir le prochain test de maniere proportionnee, sans multiplier les changements inutiles.

## Avant, pendant et apres : le rythme de controle

Avant une modification, verifiez que le besoin est bien formule. Le lecteur doit pouvoir comprendre ce qui sera change et pourquoi. Pendant la modification, conservez les URLs, captures de rendu, valeurs de configuration ou extraits de contenu qui decrivent l'etat initial. Apres la modification, controlez d'abord que le site sert encore la page attendue, puis attendez la fenetre de donnees appropriee. Cette sequence parait elementaire, mais elle est souvent absente lorsque plusieurs actions sont lancees en meme temps.

Le rythme depend du risque. Un lien interne corrige ou une phrase clarifiee peut etre verifie rapidement dans le rendu local et lors du prochain crawl. Une refonte de structure, un changement de canonical, une serie de redirections ou une reorganisation internationale demande une recette plus large, un echantillon de controles et une periode d'observation plus longue. Adaptez la preuve au changement : ne traitez pas une modification de texte comme une migration, et ne traitez pas une migration comme une simple optimisation de title.

### Rendre les choix explicables au lecteur et a l'equipe

Une pratique saine consiste a pouvoir expliquer le choix en trois phrases. Premiere phrase : le probleme observable. Deuxieme phrase : la modification limitee choisie. Troisieme phrase : la preuve qui sera lue ensuite. Si ces phrases restent impossibles a ecrire, c'est un signal que le perimetre est trop grand, que la preuve manque ou que plusieurs objectifs sont melanges. Il vaut alors mieux diviser le travail que livrer une action opaque.

Cette clarte est aussi une forme de qualite editoriale. Les pages qui servent des lecteurs doivent repondre de maniere precise, rester coherentes avec les titres et ne pas ajouter des affirmations non verifiees uniquement pour paraitre completes. Le meme principe s'applique aux implementations techniques : une regle qui ne correspond pas a une intention connue devient difficile a maintenir et finit par nuire a la comprehension du site.

### Quand arreter d'optimiser

Arreter est parfois la bonne decision. Si une page repond clairement a son intention, que les controles techniques sont propres, que les liens internes sont utiles et qu'aucune preuve ne justifie une nouvelle action, laissez-la accumuler des donnees. Modifier sans raison identifiable augmente le bruit, ralentit l'apprentissage et peut introduire des regressions. Gardez une liste de sujets a surveiller, mais n'imposez pas un changement pour remplir un calendrier editorial ou une routine de reporting.

La methode proposee ici cherche donc moins a multiplier les actions qu'a augmenter leur qualite. Pour ${article.title.toLowerCase()}, le resultat attendu est une decision traçable : une page plus claire, un parcours plus coherent, un signal technique moins contradictoire ou une mesure mieux interpretee. C'est cette trace qui permet de progresser au fil des mois sans inventer de certitude.

Enfin, conservez le contexte humain de chaque decision. Une URL peut etre critique pour une equipe commerciale, une page peut soutenir une campagne precise, et une modification apparemment neutre peut modifier le parcours d'un lecteur. Demandez qui utilise la page, quelle decision elle aide a prendre et ce qui se passerait si elle disparaissait. Cette verification simple donne une priorite plus juste aux controles techniques et editoriaux.

## Sources, limites et suite de lecture

Les recommandations techniques de ce guide s'appuient sur la [${sourceLabel}](${brief.source}). Google explique notamment que le contenu doit etre utile et original, que les liens crawlables aident a decouvrir les pages, et que les signaux techniques ne garantissent pas un resultat de recherche. Cette documentation sert de cadre; elle ne remplace pas la verification de votre propre site.

Les prochaines lectures pertinentes :

${links}

## Questions frequentes

### Cette methode garantit-elle une meilleure position ?

Non. Elle sert a prendre des decisions mieux justifiees, a limiter les erreurs et a verifier les changements. Le classement depend de nombreux facteurs et aucune action isolee ne permet de le garantir.

### Faut-il appliquer chaque etape a toutes les pages ?

Non. Commencez par les pages ou requetes prioritaires. Une methode utile choisit un echantillon, documente son resultat, puis etend seulement les controles qui ont du sens.

### Quel est le signe qu'une action est prete ?

L'action est prete lorsque l'URL, l'intention, le risque, la modification et la preuve attendue sont connus. Sans cela, commencez par le diagnostic plutot que par la correction.
`
}

export const seo3000Articles20260812: Article[] = seed.map((article) => ({
  ...article,
  seoTitle: article.title,
  category: "SEO",
  status: "published",
  lang: "fr",
  image: imageBySlug[article.slug],
  imageAlt: `Visuel editorial SEO-TRUE : ${article.title}`,
  body: article.id === 749
    ? `${article.body}\n\n${buildSeo3000Body(article, longFormBriefs[article.slug])}`
    : buildSeo3000Body(article, longFormBriefs[article.slug]),
  date: "2026-08-12",
  updatedDate: "2026-08-12",
  views: 0,
  noindex: false,
}))
