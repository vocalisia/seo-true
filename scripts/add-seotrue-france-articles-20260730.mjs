import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dataPath = path.join(root, "lib", "articles-data.json")
const publishedOn = "2026-07-30"

const sources = {
  essentials: "https://developers.google.com/search/docs/essentials",
  links: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
  sitemap: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview",
  images: "https://developers.google.com/search/docs/appearance/google-images",
  canonical: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
  robots: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
  javascript: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
  recrawl: "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl",
  local: "https://support.google.com/business/answer/7091?hl=fr",
  guidelines: "https://support.google.com/business/answer/3038177?hl=fr",
  reviews: "https://support.google.com/business/answer/3474122?hl=fr",
  francenum: "https://www.francenum.gouv.fr/guides-et-conseils/communication-et-publicite/referencement",
  cnil: "https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies-solutions-pour-les-outils-de-mesure-daudience",
  w3c: "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
}

function markdownArticle(article) {
  const sectionMarkdown = article.sections
    .map(({ heading, text }) => `## ${heading}\n\n${text}`)
    .join("\n\n")
  const checks = article.checks.map((item) => `- ${item}`).join("\n")
  const related = article.related.map(([label, slug]) => `- [${label}](/blog/${slug})`).join("\n")
  const sourceLinks = article.sources.map(([label, url]) => `- [${label}](${url})`).join("\n")

  return `# ${article.title}

> **Réponse courte :** ${article.answer}

${article.intro}

${sectionMarkdown}

## Repère documenté

${article.evidence}

## Contrôles à effectuer

${checks}

## Pour aller plus loin

${related}

## Sources

${sourceLinks}

## Questions fréquentes

### ${article.faq[0].question}

${article.faq[0].answer}

### ${article.faq[1].question}

${article.faq[1].answer}
`
}

const entries = [
  {
    slug: "audit-seo-france-feuille-route-90-jours",
    title: "Audit SEO France : feuille de route 90 jours",
    keywords: "audit SEO France, feuille de route SEO, priorités SEO, référencement naturel France",
    meta: "Construisez une feuille de route d'audit SEO France qui classe les corrections par impact, dépendance et signal à mesurer.",
    imageAlt: "Équipe SEO française priorisant une feuille de route de visibilité organique",
    answer: "Un audit utile ne livre pas une liste d'erreurs : il relie chaque constat à une URL, une hypothèse, un responsable et un signal de contrôle sur les 90 prochains jours.",
    intro: "Pour une direction marketing, le problème n'est pas de trouver davantage d'alertes. Il est de choisir l'ordre des corrections sans immobiliser les équipes. Cette méthode transforme un audit SEO France en trois séquences : sécuriser l'exploration, améliorer les pages déjà visibles, puis élargir la couverture éditoriale.",
    sections: [
      { heading: "Semaine 1 : isoler les blocages", text: "Commencez par les URL stratégiques qui renvoient une erreur, une redirection ambiguë, un canonical inattendu ou un noindex. Vérifiez le HTML servi, pas seulement l'outil qui a remonté l'alerte. Une page sans possibilité d'être explorée ne doit pas attendre une réécriture éditoriale." },
      { heading: "Mois 1 : exploiter les impressions existantes", text: "Relevez les pages déjà affichées dans Search Console mais peu cliquées ou mal alignées avec leur requête. Retravaillez d'abord le titre, la réponse initiale, les preuves et les liens internes de ces pages. C'est souvent plus mesurable que de créer immédiatement un sujet sans historique." },
      { heading: "Mois 2 et 3 : attribuer chaque chantier", text: "Pour chaque action, notez le propriétaire, la dépendance technique, l'URL de contrôle et le signal attendu. Une correction qui dépend du CMS, de la rédaction et de la validation juridique ne se pilote pas comme une simple balise title." },
    ],
    evidence: `Les [Search Essentials de Google](${sources.essentials}) distinguent prérequis techniques, règles anti-spam et bonnes pratiques. La conséquence pratique est de traiter d'abord les défauts qui empêchent une page d'être éligible, puis les améliorations éditoriales et de maillage.`,
    checks: ["Une URL, une hypothèse et un responsable par action", "Les pages à impressions sont lues avant de créer de nouveaux contenus", "Le rendu, le canonical et le code HTTP sont contrôlés après correction", "Les changements sont comparés après recrawl"],
    related: [["Audit SEO complet : checklist", "audit-seo-complet-checklist"], ["Audit technique SEO France", "audit-technique-seo-france-indexation"], ["Search Console : pages à pousser", "search-console-reperer-les-pages-a-pousser"]],
    sources: [["Google Search Essentials", sources.essentials], ["France Num : référencement", sources.francenum]],
    faq: [{ question: "Pourquoi planifier sur 90 jours ?", answer: "Ce rythme permet de séparer les corrections immédiates, les optimisations de pages déjà visibles et les chantiers dont les effets demandent un recrawl ou plusieurs équipes." }, { question: "Faut-il corriger tous les avertissements ?", answer: "Non. Priorisez les défauts qui touchent les URL importantes et les signaux observables. Un avertissement sans impact sur une page secondaire ne doit pas absorber le temps prévu pour une page stratégique." }],
  },
  {
    slug: "optimisation-site-france-priorites-search-console",
    title: "Optimisation site France : priorités Search Console",
    keywords: "optimisation site France, Search Console, SEO France, pages à optimiser",
    meta: "Utilisez Search Console pour prioriser l'optimisation d'un site en France à partir des pages qui possèdent déjà un signal de demande.",
    imageAlt: "Analyste SEO examinant les priorités d'un site français dans Search Console",
    answer: "Pour optimiser un site en France, commencez par les pages qui reçoivent déjà des impressions : elles donnent un signal de demande concret et permettent de choisir une amélioration vérifiable.",
    intro: "Une optimisation efficace ne consiste pas à modifier toutes les pages à la fois. Elle consiste à lire les requêtes, les pages, les appareils et les périodes dans Search Console, puis à relier un changement précis à un problème de compréhension ou de conversion dans le résultat.",
    sections: [
      { heading: "Repérer les pages sous-promises", text: "Une page peut apparaître sur des requêtes utiles tout en annonçant une réponse trop vague. Comparez les termes visibles dans la requête, le title, le H1 et le premier écran. Quand ils divergent, la réécriture doit clarifier l'intention plutôt qu'ajouter des mots-clés partout." },
      { heading: "Distinguer CTR et position", text: "Une baisse de clics n'indique pas automatiquement un problème de contenu. Vérifiez si les impressions et la position ont changé. Si la visibilité est stable mais le taux de clic baisse, la promesse du résultat ou l'adéquation à la requête mérite une revue." },
      { heading: "Conserver un journal de décisions", text: "Notez la date, l'URL, les requêtes observées, le changement et le résultat attendu. Ce journal évite de superposer des modifications de texte, de maillage et de technique sans savoir ce qui a aidé la page." },
    ],
    evidence: `Google recommande d'utiliser les mots recherchés par les internautes dans des emplacements descriptifs comme le titre, le titre principal, le texte alternatif et les ancres de liens dans ses [bonnes pratiques de recherche](${sources.essentials}). L'interprétation utile est de relier chaque optimisation à une requête réellement observée.`,
    checks: ["Segmenter par page et requête avant d'éditer", "Comparer une période homogène", "Modifier une hypothèse principale à la fois", "Vérifier le rendu de la page après publication"],
    related: [["Audit Search Console France", "audit-search-console-france"], ["Suivi positionnement site FR", "suivi-positionnement-site-fr"], ["SEO complet 2026 : guide pilier", "seo-complet-2026-guide-pilier"]],
    sources: [["Google Search Essentials", sources.essentials], ["France Num : guide référencement", sources.francenum]],
    faq: [{ question: "Quelle page optimiser en premier ?", answer: "Choisissez une page importante qui reçoit déjà des impressions et dont la promesse peut être clarifiée. Cela donne un point de comparaison plus solide qu'une nouvelle page sans signal." }, { question: "Une hausse d'impressions suffit-elle ?", answer: "Non. Analysez aussi les clics, la position, la requête et la qualité de la page. Une impression supplémentaire peut correspondre à une requête éloignée de votre objectif." }],
  },
  {
    slug: "positionnement-site-france-diagnostiquer-baisse",
    title: "Positionnement site FR : diagnostiquer une baisse",
    keywords: "positionnement site FR, baisse SEO, diagnostic SEO France, perte visibilité Google",
    meta: "Diagnostiquez une baisse de positionnement sur Google.fr en séparant les changements de demande, de page, de technique et de concurrence.",
    imageAlt: "Consultant analysant une baisse de visibilité organique sur Google France",
    answer: "Une baisse de positionnement doit être datée et segmentée avant toute correction : une chute de demande, un problème de rendu et une perte de pertinence n'appellent pas la même réponse.",
    intro: "Lorsqu'un tableau de bord devient rouge, la tentation est de réécrire immédiatement la page concernée. Commencez plutôt par identifier si la baisse touche une requête, une URL, un appareil, un pays ou l'ensemble du site. Cette distinction réduit les faux diagnostics.",
    sections: [
      { heading: "Définir la zone de la baisse", text: "Comparez une période cohérente et isolez les requêtes qui expliquent le plus grand écart. Une seule requête saisonnière peut modifier un total global ; inversement, une baisse diffuse sur plusieurs pages peut indiquer un problème de crawl, de modèle ou de contenu." },
      { heading: "Contrôler la page réellement servie", text: "Examinez le code HTTP, le canonical, les balises robots, le contenu visible et les liens internes. Un changement de gabarit ou une redirection involontaire peut expliquer une perte sans que le texte ait changé." },
      { heading: "Réparer sans sur-corriger", text: "Choisissez le défaut le plus probable et consignez une action limitée. Revenir après le recrawl avec des données comparables est plus fiable qu'une succession de modifications qui brouillent la cause initiale." },
    ],
    evidence: `Les [Search Essentials](${sources.essentials}) rappellent qu'une page respectant les prérequis ne reçoit pas pour autant une garantie de crawl, d'indexation ou d'affichage. Il faut donc séparer l'état technique constaté et la performance observée avant d'attribuer une baisse à une cause unique.`,
    checks: ["Périodes comparables et segmentées", "Requêtes qui expliquent réellement l'écart", "Canonical et robots relus sur l'URL finale", "Une seule correction majeure avant la prochaine lecture"],
    related: [["Suivi positionnement site FR", "suivi-positionnement-site-fr"], ["Audit SEO France : feuille de route 90 jours", "audit-seo-france-feuille-route-90-jours"], ["SEO technique : crawl et indexation", "seo-technique-complet-crawl-et-indexation"]],
    sources: [["Google Search Essentials", sources.essentials], ["Demander un nouveau crawl à Google", sources.recrawl]],
    faq: [{ question: "Faut-il demander un recrawl après chaque changement ?", answer: "Demandez une exploration lorsqu'une correction importante est en ligne et que l'URL est accessible, mais n'attendez pas de cette demande une garantie d'indexation ou de position." }, { question: "Une position moyenne est-elle suffisante ?", answer: "Elle donne une tendance, mais elle doit être lue avec les requêtes, les pages et les appareils concernés. Un chiffre global peut masquer des évolutions opposées." }],
  },
  {
    slug: "agence-seo-france-cahier-des-charges",
    title: "Agence SEO France : cahier des charges utile",
    keywords: "agence SEO France, cahier des charges SEO, choisir agence SEO, audit SEO France",
    meta: "Préparez un cahier des charges pour une agence SEO France avec objectifs, accès, critères de décision et livrables vérifiables.",
    imageAlt: "Équipe marketing préparant un cahier des charges pour une agence SEO française",
    answer: "Un bon cahier des charges SEO décrit le problème, les accès disponibles, les pages prioritaires et les signaux de réussite ; il ne se réduit pas à une demande de positions garanties.",
    intro: "Choisir une agence SEO France devient plus simple lorsque l'entreprise sait ce qu'elle cherche à améliorer. Le cahier des charges sert à mettre les candidats face au même contexte et à comparer les méthodes, les dépendances et les preuves, plutôt que des promesses générales.",
    sections: [
      { heading: "Décrire le point de départ", text: "Listez le domaine canonique, les marchés, les CMS, les migrations passées, les objectifs commerciaux et les pages qui comptent. Ajoutez les accès réellement disponibles à Search Console, Analytics et au CMS, sans partager de secrets dans un document public." },
      { heading: "Demander une méthode de priorisation", text: "Une proposition exploitable explique comment les problèmes seront classés : impact sur l'indexation, potentiel de clic, dépendance technique et effort éditorial. Demandez un exemple de feuille de route et la façon dont le suivi est documenté." },
      { heading: "Prévoir les preuves de livraison", text: "Précisez les contrôles attendus après une correction : URL testée, rendu, canonical, maillage, dates et mesure Search Console. Cela évite de confondre une recommandation livrée avec une amélioration réellement déployée." },
    ],
    evidence: `Google insiste sur un contenu utile, fiable et centré sur les personnes dans ses [Search Essentials](${sources.essentials}). Pour une consultation d'agence, cela justifie des critères de méthode et de preuve plutôt qu'une promesse de résultat qui dépend aussi du site, de la concurrence et de la demande.`,
    checks: ["Objectif commercial et URL prioritaires explicités", "Accès et contraintes techniques documentés", "Méthode de priorisation demandée", "Contrôles après mise en ligne définis"],
    related: [["Agence SEO Paris vs consultant", "agence-seo-paris-vs-consultant"], ["Audit SEO France : feuille de route 90 jours", "audit-seo-france-feuille-route-90-jours"], ["SEO pour direction : reporting clair", "seo-pour-direction-reporting-clair-et-decisions"]],
    sources: [["Google Search Essentials", sources.essentials], ["France Num : référencement", sources.francenum]],
    faq: [{ question: "Faut-il demander une promesse de première position ?", answer: "Non. Demandez plutôt une démarche, des contrôles et des exemples de décisions. Les résultats de recherche dépendent de facteurs que personne ne peut garantir de manière responsable." }, { question: "Quel livrable demander au départ ?", answer: "Une feuille de route priorisée avec les URL, les hypothèses, les dépendances, les responsables et les vérifications prévues est plus utile qu'un audit sans ordre d'action." }],
  },
  {
    slug: "consultant-seo-paris-cadrer-mission",
    title: "Consultant SEO Paris : cadrer une mission",
    keywords: "consultant SEO Paris, mission SEO, accompagnement SEO Paris, audit SEO",
    meta: "Cadrez une mission avec un consultant SEO à Paris : objectifs, rôles, accès, rythme de décision et contrôle des corrections.",
    imageAlt: "Consultant SEO à Paris présentant un cadrage de mission à une équipe marketing",
    answer: "Une mission de consultant SEO Paris fonctionne lorsqu'elle associe des décisions précises à des interlocuteurs identifiés : marketing, contenu, développement et direction doivent savoir qui valide quoi.",
    intro: "Le consultant n'améliore pas seul un site qu'il ne peut ni éditer ni mesurer. Un cadrage simple transforme la mission en séquences utiles : diagnostic, décisions, mise en œuvre et contrôle. Il protège aussi l'équipe contre les recommandations impossibles à déployer.",
    sections: [
      { heading: "Fixer une question prioritaire", text: "La première phase doit répondre à une question concrète : pourquoi cette offre n'est-elle pas indexée, quelles pages ont le meilleur potentiel, ou comment sécuriser une migration. Un périmètre trop large produit des listes longues et peu actionnables." },
      { heading: "Relier recommandation et décision", text: "Pour chaque action, précisez l'équipe concernée, la décision attendue, la contrainte légale ou technique et le signal de vérification. Cela transforme la restitution en plan de travail plutôt qu'en présentation isolée." },
      { heading: "Installer un rythme de revue", text: "Prévoyez une revue régulière des URL modifiées, des incidents de crawl et des opportunités Search Console. Le rythme dépend du volume de publication et des cycles produit, pas d'un rapport identique chaque mois." },
    ],
    evidence: `Google explique que des [liens crawlables](${sources.links}) aident ses systèmes à découvrir les pages d'un site. Dans une mission de conseil, une recommandation de maillage doit donc préciser les pages source, l'ancre et la page cible, afin que l'équipe puisse la déployer et la vérifier.`,
    checks: ["Une question de départ formulée", "Rôles de validation connus", "Accès de lecture définis", "URL et signaux de contrôle listés"],
    related: [["Consultant SEO freelance Paris", "consultant-seo-freelance-paris"], ["Consultant SEO technique Paris", "consultant-seo-technique-paris"], ["SEO et CRM : relier trafic et pipeline", "seo-et-crm-relier-trafic-organique-et-pipeline"]],
    sources: [["Liens crawlables : Google", sources.links], ["France Num : référencement", sources.francenum]],
    faq: [{ question: "Quel accès donner au consultant ?", answer: "Privilégiez des accès en lecture à Search Console et aux outils de mesure, puis un processus clair pour les accès CMS ou techniques. Ne partagez pas de secrets par email ou dans un document non protégé." }, { question: "Combien de réunions prévoir ?", answer: "Prévoyez au minimum un cadrage, une restitution priorisée et des revues liées aux chantiers réellement déployés. Le bon rythme dépend des équipes et des dépendances." }],
  },
  {
    slug: "referencement-local-paris-multi-etablissements",
    title: "Référencement local Paris : multi-établissements",
    keywords: "référencement local Paris, multi établissements, Google Business Profile Paris, SEO local",
    meta: "Déployez un référencement local à Paris pour plusieurs établissements sans créer de doublons, de fausses adresses ou de pages interchangeables.",
    imageAlt: "Responsable local vérifiant plusieurs établissements parisiens sur une carte et un tableau de bord",
    answer: "Pour plusieurs établissements à Paris, chaque profil et chaque page locale doivent représenter une présence réelle, une zone de service précise et une information utile au client.",
    intro: "Les réseaux de boutiques, cabinets ou équipes terrain rencontrent souvent le même piège : multiplier les profils et les pages avant d'avoir clarifié ce qui distingue réellement chaque établissement. Le référencement local gagne en cohérence lorsque les données terrain et les pages web racontent la même histoire.",
    sections: [
      { heading: "Partir de la réalité opérationnelle", text: "Distinguez les établissements ouverts au public, les équipes qui se déplacent et les zones de service. Chaque fiche doit correspondre à une activité représentée dans le monde réel, avec les horaires, catégories et coordonnées adaptés." },
      { heading: "Créer des pages locales non interchangeables", text: "Une page de quartier doit aider une personne à choisir : accès, équipe, prestation disponible, prise de rendez-vous et preuve locale. Remplacer seulement le nom d'arrondissement crée peu de valeur et rend la maintenance fragile." },
      { heading: "Gouverner les données", text: "Définissez qui met à jour les horaires, les fermetures, les photos et les réponses aux avis. Un changement d'adresse ou de numéro doit être vérifié à la source puis répercuté de façon cohérente." },
    ],
    evidence: `Google indique que les résultats locaux reposent principalement sur la pertinence, la distance et la notoriété dans son [guide de classement local](${sources.local}). Les [consignes de représentation](${sources.guidelines}) demandent aussi une information exacte et un seul profil par entreprise lorsque c'est approprié.`,
    checks: ["Une fiche par présence réelle", "Catégorie principale cohérente avec le service", "Page locale utile et spécifique", "Horaires et coordonnées mis à jour"],
    related: [["Référencement local Paris : Google Business Profile", "referencement-local-paris-google-business-profile"], ["SEO local multi-villes sans duplication", "seo-local-multi-villes-eviter-les-pages-dupliquees"], ["Référencement local Paris artisans", "referencement-local-paris-artisans"]],
    sources: [["Google : classement local", sources.local], ["Google : représentation d'une entreprise", sources.guidelines]],
    faq: [{ question: "Peut-on créer une fiche pour chaque arrondissement ?", answer: "Uniquement si chaque fiche représente une présence éligible et réelle. Créer des fiches ou adresses artificielles expose le profil à des problèmes de qualité ou de suspension." }, { question: "Les avis suffisent-ils à progresser localement ?", answer: "Non. Les avis sont un élément parmi d'autres. La pertinence de l'information, la distance et la notoriété comptent aussi selon Google." }],
  },
  {
    slug: "seo-france-images-google-search",
    title: "SEO France : optimiser les images Google",
    keywords: "SEO images France, Google Images, optimisation images SEO, référencement images",
    meta: "Optimisez les images d'un site français pour Google avec des fichiers pertinents, du texte alternatif utile, un HTML accessible et des pages cohérentes.",
    imageAlt: "Éditeur SEO optimisant des photos et leurs textes alternatifs pour Google Images",
    answer: "L'optimisation d'images commence par une image pertinente et accessible dans le HTML, placée près du bon contenu et décrite sans bourrage de mots-clés.",
    intro: "Les images ne sont pas un simple décor. Elles peuvent enrichir une page, ses aperçus et sa découverte visuelle. Mais une belle photo hors contexte ou injectée uniquement en CSS reste difficile à interpréter. Le travail utile combine choix éditorial, fichier, rendu et accessibilité.",
    sections: [
      { heading: "Associer l'image à une page précise", text: "Choisissez une image qui représente réellement la réponse de la page. Placez-la auprès d'un texte qui donne le contexte, évitez les visuels génériques et gardez un rapport d'aspect raisonnable pour les aperçus." },
      { heading: "Écrire un texte alternatif descriptif", text: "Le texte alternatif décrit ce que l'image apporte au lecteur. Il peut contenir le vocabulaire utile lorsque celui-ci est naturel, mais il ne doit pas devenir une liste de requêtes. La même règle améliore l'accessibilité." },
      { heading: "Vérifier le chargement et le sitemap", text: "Contrôlez que l'image est rendue dans un élément HTML standard, qu'elle répond correctement et qu'elle possède une URL stable. Un sitemap images peut compléter la découverte pour les médias importants, sans remplacer le maillage interne." },
    ],
    evidence: `Google recommande d'utiliser des éléments d'image HTML, des fichiers descriptifs, un texte alternatif utile et des images de qualité dans son [guide SEO pour les images](${sources.images}). Le guide précise aussi qu'une image CSS n'est pas indexée comme une image HTML.`,
    checks: ["Image représentative de la page", "Texte alternatif descriptif", "Rendu HTML et URL accessibles", "Nom de fichier compréhensible"],
    related: [["Sitemap SEO France : pages et médias utiles", "sitemap-seo-france-pages-medias"], ["Données structurées SEO : guide complet", "donnees-structurees-seo-guide-complet"], ["SEO complet 2026 : guide pilier", "seo-complet-2026-guide-pilier"]],
    sources: [["Google image SEO best practices", sources.images], ["Google : sitemaps", sources.sitemap]],
    faq: [{ question: "Le texte alternatif améliore-t-il toutes les positions ?", answer: "Il aide Google et les lecteurs à comprendre le sujet de l'image dans son contexte. Il ne remplace ni un contenu utile ni une page techniquement accessible." }, { question: "Faut-il créer un sitemap images ?", answer: "Il peut aider à faire découvrir des médias importants. Vérifiez d'abord que les images sont déjà bien intégrées dans les pages et que les URL importantes sont atteignables par des liens internes." }],
  },
  {
    slug: "sitemap-seo-france-pages-medias",
    title: "Sitemap SEO France : pages et médias utiles",
    keywords: "sitemap SEO France, sitemap images, indexation site France, URLs importantes",
    meta: "Construisez un sitemap SEO France qui expose les URLs canoniques importantes sans confondre déclaration, exploration et indexation.",
    imageAlt: "Spécialiste SEO contrôlant un sitemap de pages et d'images pour un site français",
    answer: "Un sitemap signale les URL et médias importants, mais ne garantit pas leur indexation : chaque entrée doit aussi être canonique, accessible et reliée depuis le site.",
    intro: "Un sitemap devient contre-productif lorsqu'il mélange des pages supprimées, des redirections, des URLs filtrées et des variantes de paramètres. L'objectif n'est pas d'y mettre le plus d'URL possible ; il est d'offrir une liste fiable de ressources que vous souhaitez voir explorer.",
    sections: [
      { heading: "Lister les URL canoniques", text: "N'ajoutez que les pages dont la version canonique répond correctement et porte la bonne intention. Une URL qui redirige ou qui déclare une autre URL comme canonique doit être corrigée dans le flux avant d'être conservée dans le sitemap." },
      { heading: "Traiter les médias comme un complément", text: "Les sitemaps peuvent fournir des informations sur les images, vidéos et actualités. Utilisez-les pour les contenus réellement importants, mais gardez les médias présents dans les pages HTML et reliés par un parcours interne." },
      { heading: "Lire les retours sans surinterpréter", text: "Après soumission, contrôlez les erreurs de récupération, les URL exclues et les différences avec les pages attendues. Une URL soumise peut rester non indexée si son contenu ou ses signaux ne justifient pas sa présence dans les résultats." },
    ],
    evidence: `Google décrit le [sitemap](${sources.sitemap}) comme un fichier qui aide les moteurs à explorer plus efficacement les pages et les médias, tout en précisant qu'il ne garantit ni exploration ni indexation. La conséquence est de maintenir une liste courte et cohérente.`,
    checks: ["URLs finales et canoniques seulement", "Aucune redirection ou 404 dans le flux", "Médias importants présents dans les pages", "Erreurs de sitemap relues dans Search Console"],
    related: [["SEO technique : crawl et indexation", "seo-technique-complet-crawl-et-indexation"], ["SEO France : optimiser les images Google", "seo-france-images-google-search"], ["Audit technique SEO France", "audit-technique-seo-france-indexation"]],
    sources: [["Google : apprendre les sitemaps", sources.sitemap], ["Google : SEO des images", sources.images]],
    faq: [{ question: "Doit-on mettre toutes les URL dans un sitemap ?", answer: "Non. Mettez surtout les URL canoniques que vous souhaitez proposer à la recherche. Les variantes, redirections et pages retirées rendent le signal moins fiable." }, { question: "Un sitemap remplace-t-il les liens internes ?", answer: "Non. Google explique qu'un site correctement lié permet déjà de découvrir les pages importantes. Le sitemap complète cette architecture." }],
  },
  {
    slug: "canonical-seo-france-parametres-url",
    title: "Canonical SEO France : paramètres et doublons",
    keywords: "canonical SEO France, URL dupliquées, paramètres URL, référencement technique",
    meta: "Évitez les URL concurrentes sur un site français en distinguant les variantes utiles, les paramètres de suivi et la version canonique.",
    imageAlt: "Développeur SEO comparant des URL canoniques et des paramètres de suivi",
    answer: "Une balise canonical aide à indiquer la version de référence d'un contenu similaire ; elle doit correspondre à une page accessible et cohérente, pas masquer une architecture confuse.",
    intro: "Les doublons naissent souvent de choix ordinaires : filtres, paramètres de campagne, pagination, variantes de langue ou URLs historiques. Le bon réflexe est de cartographier les groupes qui répondent au même besoin avant de choisir la page qui doit concentrer les signaux.",
    sections: [
      { heading: "Identifier le groupe de variantes", text: "Regroupez les URLs dont le contenu est identique ou très proche. Vérifiez les liens internes, les sitemaps, les redirections et les balises canoniques. Une URL peut sembler secondaire dans un outil tout en recevoir des liens internes importants." },
      { heading: "Choisir la version qui sert le lecteur", text: "La canonique doit être la page stable, utile et destinée aux résultats de recherche. Gardez les paramètres nécessaires à la navigation ou à la mesure, mais évitez de les présenter comme des pages éditoriales distinctes si elles n'apportent pas de réponse nouvelle." },
      { heading: "Aligner les autres signaux", text: "Mettez à jour les liens internes, le sitemap et les redirections pour qu'ils pointent vers la même version. Une canonical isolée contredite par le reste du site est moins claire qu'une architecture alignée." },
    ],
    evidence: `Le guide Google sur la [consolidation des URL dupliquées](${sources.canonical}) présente la canonicalisation comme un moyen de regrouper des contenus similaires. Il ne s'agit pas d'un substitut à une redirection ou à un contenu réellement différencié.`,
    checks: ["Groupe de doublons documenté", "Canonical accessible et pertinente", "Liens internes alignés", "Sitemap sans variantes inutiles"],
    related: [["Audit technique SEO France", "audit-technique-seo-france-indexation"], ["Sitemap SEO France : pages et médias utiles", "sitemap-seo-france-pages-medias"], ["SEO technique : crawl et indexation", "seo-technique-complet-crawl-et-indexation"]],
    sources: [["Google : canonicalisation", sources.canonical], ["Google : sitemaps", sources.sitemap]],
    faq: [{ question: "Une canonical garantit-elle la bonne URL dans Google ?", answer: "Elle fournit un signal utile parmi d'autres. Vérifiez que le contenu, les liens internes, le sitemap et les redirections racontent la même chose." }, { question: "Faut-il canoniser toutes les pages filtrées ?", answer: "Analysez leur valeur pour le lecteur et leur contenu. Une page filtre utile et distincte peut mériter son propre traitement ; une variante sans valeur éditoriale n'a généralement pas vocation à concurrencer la page principale." }],
  },
  {
    slug: "robots-txt-seo-france-sans-blocage",
    title: "Robots.txt SEO France : éviter les blocages",
    keywords: "robots.txt SEO France, blocage Googlebot, indexation site, audit technique SEO",
    meta: "Utilisez robots.txt sur un site français sans bloquer par erreur les pages, ressources ou audits nécessaires à l'exploration.",
    imageAlt: "Ingénieur SEO vérifiant un fichier robots.txt et les règles d'exploration",
    answer: "Le fichier robots.txt sert à gérer l'accès des robots à certaines URL ; il doit être modifié avec prudence car un blocage peut empêcher l'exploration des ressources utiles.",
    intro: "Un robots.txt court peut avoir des effets larges. Les erreurs viennent souvent d'une règle ajoutée pendant une recette, d'un motif trop général ou d'une confusion entre empêcher le crawl et empêcher l'indexation. Avant de changer une directive, il faut identifier la ressource réellement visée.",
    sections: [
      { heading: "Séparer crawl et indexation", text: "Bloquer une URL dans robots.txt ne remplace pas une consigne d'indexation. Une page peut être connue de Google par des liens externes ou internes même si son contenu ne peut pas être exploré. Choisissez le mécanisme adapté à l'objectif." },
      { heading: "Éviter les motifs trop larges", text: "Testez les règles contre les chemins réellement utilisés par le site. Une directive qui couvre un dossier commun peut affecter des pages produit, des images, du JavaScript ou des CSS nécessaires au rendu." },
      { heading: "Contrôler après chaque déploiement", text: "Vérifiez la version servie en production, l'URL du sitemap déclarée et les ressources critiques. Lorsqu'une règle change, consignez la raison et les URL attendues pour pouvoir revenir en arrière si elle produit un effet indésirable." },
    ],
    evidence: `La documentation Google sur [robots.txt](${sources.robots}) explique que ce fichier indique aux robots les zones auxquelles ils peuvent accéder. Elle recommande de tester les règles et de ne pas l'utiliser comme unique mécanisme pour retirer une page des résultats.`,
    checks: ["Version production du fichier contrôlée", "Règles testées sur des URL réelles", "CSS, JavaScript et images critiques non bloqués", "Sitemap déclaré et accessible"],
    related: [["SEO technique : crawl et indexation", "seo-technique-complet-crawl-et-indexation"], ["Audit technique SEO France", "audit-technique-seo-france-indexation"], ["JavaScript SEO France : vérifier le rendu Google", "javascript-seo-france-rendu-google"]],
    sources: [["Google : introduction à robots.txt", sources.robots], ["Google : Search Essentials", sources.essentials]],
    faq: [{ question: "Robots.txt peut-il désindexer une page ?", answer: "Il contrôle avant tout l'accès au crawl. Pour maîtriser l'indexation, utilisez les mécanismes adaptés et vérifiez le comportement de l'URL finale." }, { question: "Faut-il bloquer les paramètres d'URL ?", answer: "Pas systématiquement. Commencez par comprendre leur usage, les liens qui les génèrent et leur valeur. Un blocage trop large peut masquer des ressources utiles au rendu ou au contrôle." }],
  },
  {
    slug: "javascript-seo-france-rendu-google",
    title: "JavaScript SEO France : vérifier le rendu Google",
    keywords: "JavaScript SEO France, rendu Google, Next.js SEO, indexation JavaScript",
    meta: "Vérifiez le rendu JavaScript d'un site français pour vous assurer que Google et les visiteurs voient le contenu, les liens et les métadonnées utiles.",
    imageAlt: "Développeur analysant le rendu JavaScript d'une page SEO dans un navigateur",
    answer: "Un site JavaScript peut être indexable, mais le contenu, les liens et les métadonnées critiques doivent être visibles de façon fiable dans le rendu que Google peut traiter.",
    intro: "Les frameworks modernes permettent des interfaces rapides, mais ils introduisent une question simple : que reçoit réellement le navigateur et que peut découvrir le robot ? Vérifier une capture, le HTML initial et le rendu final évite de confondre une interface locale avec une page exploitable en production.",
    sections: [
      { heading: "Lister les éléments indispensables", text: "Pour chaque modèle de page, identifiez le titre, le H1, le contenu principal, les liens internes, les images et les métadonnées qui doivent être présents. Ce sont les éléments à comparer entre la source, le rendu navigateur et l'URL publique." },
      { heading: "Éviter les parcours uniquement interactifs", text: "Un lien utile doit avoir une destination accessible. Si les pages n'apparaissent qu'après une action JavaScript non reproductible ou derrière un état applicatif, leur découverte devient plus fragile que des liens HTML clairs." },
      { heading: "Tester après les changements de gabarit", text: "Une mise à jour de composant peut modifier le contenu servi, les balises canoniques ou le chargement d'une image. Ajoutez une vérification de l'URL publique à la recette, surtout pour les pages stratégiques et les routes générées." },
    ],
    evidence: `Google détaille dans ses [bases du SEO JavaScript](${sources.javascript}) l'importance d'un JavaScript qui permet à Google de découvrir et de rendre le contenu. Les [bonnes pratiques de liens](${sources.links}) complètent ce point : les destinations importantes doivent rester crawlables.`,
    checks: ["Titre, H1 et contenu vus sur l'URL publique", "Liens internes avec destinations accessibles", "Métadonnées vérifiées après build", "Ressources critiques non bloquées"],
    related: [["Indexation Next.js : checklist SEO", "indexation-nextjs-checklist-avant-mise-en-ligne"], ["Robots.txt SEO France : éviter les blocages", "robots-txt-seo-france-sans-blocage"], ["SEO technique : crawl et indexation", "seo-technique-complet-crawl-et-indexation"]],
    sources: [["Google : JavaScript SEO", sources.javascript], ["Google : liens crawlables", sources.links]],
    faq: [{ question: "Faut-il abandonner JavaScript pour le SEO ?", answer: "Non. L'enjeu est de vérifier que les informations et les liens importants restent accessibles et rendus correctement, avec des contrôles sur la version publique." }, { question: "Quel élément tester en premier ?", answer: "Testez le modèle qui porte le plus de trafic ou de conversions, puis vérifiez le contenu principal, le canonical et les liens internes sur une URL réelle." }],
  },
  {
    slug: "migration-seo-france-proteger-pages-cles",
    title: "Migration SEO France : protéger les pages clés",
    keywords: "migration SEO France, refonte site, redirections SEO, préserver trafic organique",
    meta: "Préparez une migration SEO en France qui protège les pages visibles, les redirections utiles, les canonicals et la mesure avant la bascule.",
    imageAlt: "Équipe digitale préparant une migration de site avec un plan de redirections SEO",
    answer: "Une migration SEO se sécurise avant la mise en ligne : cartographiez les URL importantes, préparez les redirections, vérifiez le rendu et mesurez les écarts après bascule.",
    intro: "Une refonte peut améliorer l'expérience tout en supprimant les signaux qui rendaient une page trouvable. La difficulté n'est pas seulement technique : il faut décider quelles pages, requêtes, liens et contenus méritent une continuité, puis tester ce parcours avant l'ouverture au public.",
    sections: [
      { heading: "Constituer la liste de protection", text: "Rassemblez les URL qui attirent des impressions, des clics, des liens ou des conversions. Ajoutez les pages de service et les anciens contenus encore reliés. Cette liste sert de base au plan de redirection et aux tests post-mise en ligne." },
      { heading: "Préparer des redirections par intention", text: "Une ancienne URL doit mener vers la page qui répond au même besoin, pas vers une page d'accueil par défaut. Évitez de créer des chaînes de redirections et vérifiez les codes HTTP réellement servis." },
      { heading: "Organiser le contrôle après bascule", text: "Après publication, testez l'échantillon critique, les canonicals, le sitemap, les robots et le rendu. Comparez ensuite les données de recherche avec une période de référence en tenant compte du délai de recrawl." },
    ],
    evidence: `Google explique dans son guide pour [demander un nouveau crawl](${sources.recrawl}) que la soumission ou l'inspection d'une URL ne garantit pas son indexation. Lors d'une migration, le contrôle des redirections et du contenu final reste donc indispensable avant d'interpréter les données.`,
    checks: ["Liste d'URL stratégiques validée", "Redirection vers une intention équivalente", "Absence de chaîne et de boucle", "Canonical, robots et sitemap contrôlés après bascule"],
    related: [["Refonte SEO : protéger les pages fortes", "refonte-seo-proteger-les-pages-qui-rankent"], ["Canonical SEO France : paramètres et doublons", "canonical-seo-france-parametres-url"], ["Audit SEO France : feuille de route 90 jours", "audit-seo-france-feuille-route-90-jours"]],
    sources: [["Google : demander un nouveau crawl", sources.recrawl], ["Google : canonicalisation", sources.canonical]],
    faq: [{ question: "Faut-il conserver toutes les anciennes pages ?", answer: "Non. Conservez ou redirigez les URL qui portent une valeur réelle. Une page retirée peut être redirigée vers une réponse équivalente, ou renvoyer le bon statut si aucun remplacement honnête n'existe." }, { question: "Quand mesurer le résultat d'une migration ?", answer: "Commencez par les contrôles techniques immédiatement, puis analysez les données de recherche après le temps nécessaire à l'exploration et à la réévaluation des pages." }],
  },
  {
    slug: "erreurs-404-seo-france-redirections-utiles",
    title: "Erreurs 404 SEO France : redirections utiles",
    keywords: "erreurs 404 SEO France, redirections 301, pages supprimées, audit SEO technique",
    meta: "Traitez les erreurs 404 d'un site français sans redirections automatiques : distinguez les pages utiles, les liens cassés et les URL sans équivalent.",
    imageAlt: "Analyste SEO examinant des erreurs 404 et des redirections d'URL",
    answer: "Une erreur 404 n'appelle pas toujours une redirection : redirigez seulement lorsqu'une page de remplacement répond réellement à l'intention de l'ancienne URL.",
    intro: "Les équipes ajoutent souvent des redirections massives pour faire disparaître un rapport d'erreurs. Cette pratique peut envoyer les visiteurs vers une page hors sujet et brouiller l'architecture. La bonne décision dépend de la valeur de l'ancienne page, de ses liens et de l'existence d'un contenu équivalent.",
    sections: [
      { heading: "Qualifier l'ancienne URL", text: "Vérifiez si la page recevait du trafic, des liens internes, des liens externes ou des impressions. Cherchez aussi l'origine de l'URL : ancien menu, sitemap obsolète, faute de frappe, lien partenaire ou paramètre mal construit." },
      { heading: "Choisir entre redirection et retrait", text: "Si une page actuelle répond à la même intention, une redirection directe peut être justifiée. Si la ressource n'a pas d'équivalent, conservez un statut adapté et corrigez les liens internes qui la pointent encore." },
      { heading: "Nettoyer les sources du problème", text: "Le but n'est pas seulement de traiter la destination. Corrigez les menus, contenus, sitemaps et campagnes qui génèrent l'URL défaillante. Un rapport 404 qui reste stable peut révéler un parcours oublié dans le site." },
    ],
    evidence: `La documentation Google sur les [liens crawlables](${sources.links}) rappelle que les URL importantes doivent être accessibles par des liens utilisables. Dans un audit 404, corriger le lien source est aussi important que décider de la réponse de l'ancienne URL.`,
    checks: ["Source de chaque 404 identifiée", "Redirection seulement vers une intention équivalente", "Liens internes et sitemap nettoyés", "Codes HTTP réels contrôlés"],
    related: [["Migration SEO France : protéger les pages clés", "migration-seo-france-proteger-pages-cles"], ["Audit technique SEO France", "audit-technique-seo-france-indexation"], ["SEO technique : crawl et indexation", "seo-technique-complet-crawl-et-indexation"]],
    sources: [["Google : liens crawlables", sources.links], ["Google : sitemaps", sources.sitemap]],
    faq: [{ question: "Faut-il rediriger toutes les 404 vers l'accueil ?", answer: "Non. Une redirection doit servir le besoin associé à l'ancienne URL. Lorsque rien d'équivalent n'existe, corrigez les liens et laissez le statut approprié." }, { question: "Les 404 nuisent-elles toujours au référencement ?", answer: "Elles doivent être analysées par importance et source. Une URL inconnue sans lien ni valeur n'a pas le même impact qu'une ancienne page de service encore présente dans le maillage." }],
  },
  {
    slug: "mesure-seo-france-audience-conformite",
    title: "Mesure SEO France : audience et conformité",
    keywords: "mesure SEO France, audience SEO, CNIL analytics, Search Console, conformité",
    meta: "Reliez mesure SEO, Search Console et exigences de confidentialité en France sans confondre données d'audience, consentement et décisions éditoriales.",
    imageAlt: "Responsable SEO examinant des données d'audience et de conformité en France",
    answer: "Une mesure SEO utile croise les données de recherche avec les objectifs du site, tout en configurant les outils d'audience selon les exigences de confidentialité applicables.",
    intro: "Les indicateurs ne servent que s'ils éclairent une décision : une page doit-elle être retravaillée, un parcours doit-il être corrigé, une intention mérite-t-elle une nouvelle ressource ? En France, la mesure doit aussi être pensée avec la configuration des traceurs et l'information des utilisateurs.",
    sections: [
      { heading: "Distinguer les familles de données", text: "Search Console aide à lire la présence dans les résultats, tandis que l'outil d'audience éclaire les parcours sur le site. Ne demandez pas au même graphique de répondre à toutes les questions ; reliez chaque indicateur à une décision précise." },
      { heading: "Documenter la configuration", text: "Listez les outils, finalités, paramètres de consentement et destinataires des données. Une configuration d'audience ne doit pas être présumée conforme parce qu'elle porte un nom familier ou qu'un bandeau existe sur le site." },
      { heading: "Préserver l'utilité éditoriale", text: "Une page peut générer du trafic sans servir la bonne audience. Ajoutez des événements ou des objectifs seulement lorsqu'ils correspondent à une action réellement utile, puis vérifiez régulièrement que le suivi ne masque pas la lecture de fond." },
    ],
    evidence: `La CNIL précise que certains traceurs de mesure d'audience peuvent être exemptés de consentement seulement sous des conditions strictes de finalité et de configuration dans son [guide de mesure d'audience](${sources.cnil}). Une équipe SEO doit donc vérifier la configuration au lieu de l'inférer.`,
    checks: ["Chaque indicateur correspond à une décision", "Configuration des traceurs documentée", "Information utilisateur relue", "Search Console et audience analysés séparément avant rapprochement"],
    related: [["Search Console : pages à pousser", "search-console-reperer-les-pages-a-pousser"], ["SEO et CRM : relier trafic et pipeline", "seo-et-crm-relier-trafic-organique-et-pipeline"], ["Optimisation site France : priorités Search Console", "optimisation-site-france-priorites-search-console"]],
    sources: [["CNIL : mesure d'audience", sources.cnil], ["Google Search Essentials", sources.essentials]],
    faq: [{ question: "Search Console remplace-t-il un outil d'audience ?", answer: "Non. Les deux outils n'observent pas la même chose. Utilisez-les pour leurs questions respectives avant de rapprocher les décisions de visibilité et de parcours." }, { question: "Un bandeau cookies suffit-il à être conforme ?", answer: "La conformité dépend notamment des traceurs, des finalités, de la configuration et de l'information fournie. Vérifiez le cas concret avec les équipes compétentes." }],
  },
  {
    slug: "accessibilite-seo-france-contenu-utile",
    title: "Accessibilité SEO France : contenu plus utile",
    keywords: "accessibilité SEO France, contenu accessible, référencement naturel, UX SEO",
    meta: "Améliorez accessibilité et SEO d'un site français avec une structure de contenu lisible, des liens explicites, des images décrites et des contrôles réels.",
    imageAlt: "Équipe numérique contrôlant l'accessibilité d'un contenu SEO français",
    answer: "L'accessibilité renforce la clarté du contenu SEO : titres ordonnés, liens explicites, images décrites et interfaces utilisables rendent les pages plus faciles à comprendre et à maintenir.",
    intro: "Le SEO et l'accessibilité ne sont pas une même discipline, mais ils se rencontrent dans le rendu et la compréhension du contenu. Une page qui repose sur des intitulés vagues, des images sans contexte ou une navigation difficile crée des obstacles pour les lecteurs comme pour les équipes qui doivent la faire évoluer.",
    sections: [
      { heading: "Structurer la réponse", text: "Utilisez un H1 qui porte l'intention de la page, puis des titres qui annoncent réellement les sections. Les paragraphes courts, les listes et les tableaux accompagnés d'explications aident les lecteurs à repérer une décision ou une condition importante." },
      { heading: "Rendre les liens compréhensibles", text: "Une ancre comme « voir le guide d'audit SEO » donne plus de contexte que « cliquez ici ». Le lien doit aussi mener vers une destination stable et utile, afin de ne pas créer de parcours frustrant." },
      { heading: "Décrire ce qui porte du sens", text: "Les images informatives ont besoin d'un texte alternatif adapté à leur rôle ; les éléments décoratifs n'ont pas besoin de bruit supplémentaire. Vérifiez au clavier les contrôles importants et gardez des contrastes lisibles." },
    ],
    evidence: `Le W3C présente l'[accessibilité du web](${sources.w3c}) comme la possibilité pour les personnes en situation de handicap de percevoir, comprendre, naviguer et interagir avec le web. Google recommande également un [texte alternatif utile](${sources.images}) pour aider à comprendre le sujet des images.`,
    checks: ["Hiérarchie de titres cohérente", "Ancres de liens descriptives", "Texte alternatif pour les images informatives", "Navigation clavier et contraste contrôlés"],
    related: [["SEO France : optimiser les images Google", "seo-france-images-google-search"], ["Contenu SEO complet : méthode utile", "contenu-seo-complet-methode-utile"], ["Maillage interne SEO : cocon sémantique", "maillage-interne-seo-cocon-semantique"]],
    sources: [["W3C : introduction à l'accessibilité", sources.w3c], ["Google : SEO des images", sources.images]],
    faq: [{ question: "L'accessibilité remplace-t-elle une stratégie SEO ?", answer: "Non. Elle améliore la qualité d'usage et de rendu, tandis qu'une stratégie SEO doit aussi traiter l'intention, le contenu, le crawl et la mesure." }, { question: "Quel contrôle faire en premier ?", answer: "Commencez par une page stratégique et vérifiez les titres, les liens, les images et les actions principales. Les corrections réelles sur un parcours important valent mieux qu'une checklist jamais appliquée." }],
  },
]

const existing = JSON.parse(fs.readFileSync(dataPath, "utf8"))
const existingSlugs = new Set(existing.map((article) => article.slug))
const duplicate = entries.find((entry) => existingSlugs.has(entry.slug))
if (duplicate) throw new Error(`Slug already exists: ${duplicate.slug}`)

const nextId = Math.max(...existing.map((article) => article.id || 0)) + 1
const generated = entries.map((entry, index) => ({
  id: nextId + index,
  title: entry.title,
  seoTitle: entry.title,
  slug: entry.slug,
  category: "seo-france",
  status: "published",
  lang: "fr",
  keywords: entry.keywords,
  meta: entry.meta,
  image: "",
  imageAlt: entry.imageAlt,
  body: markdownArticle(entry),
  date: publishedOn,
  updatedDate: publishedOn,
  views: 0,
  noindex: false,
  faq: entry.faq,
}))

fs.writeFileSync(dataPath, `${JSON.stringify([...existing, ...generated], null, 2)}\n`, "utf8")
console.log(`Added ${generated.length} French SEO articles with IDs ${nextId}-${nextId + generated.length - 1}.`)
