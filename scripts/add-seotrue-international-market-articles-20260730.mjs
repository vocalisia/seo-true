import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dataPath = path.join(root, "lib", "articles-data.json")
const publishedOn = "2026-07-30"

const sources = {
  googleInternational: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=fr",
  googleLocal: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
  businessProfile: "https://support.google.com/business/answer/3038177?hl=fr",
  swissBusiness: "https://www.bfs.admin.ch/bfs/fr/home/statistiques/industrie-services/entreprises-emplois.html",
  belgianEcommerce: "https://economie.fgov.be/sites/default/files/Files/Entreprises/guidelines-obligations-information-dans-le-cadre-du-e-commerce.pdf",
  canadaDigital: "https://ised-isde.canada.ca/site/canada-digital-adoption-program/en",
}

function markdownArticle({ answer, intro, sections, evidence, checks, related, sources: articleSources, faq }) {
  const sectionMarkdown = sections.map(({ heading, text }) => `## ${heading}\n\n${text}`).join("\n\n")
  const checkMarkdown = checks.map((check) => `- ${check}`).join("\n")
  const relatedMarkdown = related.map(([label, slug]) => `- [${label}](/blog/${slug})`).join("\n")
  const sourceMarkdown = articleSources.map(([label, url]) => `- [${label}](${url})`).join("\n")

  return `> **Réponse courte :** ${answer}\n\n${intro}\n\n${sectionMarkdown}\n\n## Repère documenté\n\n${evidence}\n\n## Contrôles à effectuer\n\n${checkMarkdown}\n\n## Pour aller plus loin\n\n${relatedMarkdown}\n\n## Sources\n\n${sourceMarkdown}\n\n## Questions fréquentes\n\n### ${faq[0].question}\n\n${faq[0].answer}\n\n### ${faq[1].question}\n\n${faq[1].answer}\n`
}

const entries = [
  {
    slug: "seo-suisse-romande-strategie-multilingue",
    title: "SEO Suisse romande : stratégie multilingue",
    seoTitle: "SEO Suisse romande : stratégie multilingue",
    translationKey: "seo-suisse-romande-strategie",
    category: "seo-suisse",
    lang: "fr",
    locale: "fr-CH",
    keywords: "SEO Suisse romande, référencement Suisse, SEO multilingue Suisse, hreflang Suisse",
    meta: "Construisez une stratégie SEO Suisse romande avec des pages distinctes, des signaux locaux et des versions linguistiques reliées.",
    imageAlt: "Équipe SEO suisse romande préparant une stratégie de contenu multilingue",
    answer: "En Suisse romande, une stratégie SEO utile sépare les intentions locales de Genève, Vaud ou Fribourg, puis relie les versions linguistiques par des URL explicites et des liens de choix visibles.",
    intro: "Le marché suisse ne se résume pas à ajouter un mot-clé géographique à une page française. Une entreprise peut servir la Suisse romande, des interlocuteurs germanophones et des marchés transfrontaliers avec des attentes différentes. Le travail consiste à choisir les pages qui répondent à une même offre sans dupliquer mécaniquement la même promesse dans plusieurs langues.",
    sections: [
      { heading: "Définir un périmètre éditorial par région", text: "Commencez par les services, villes et langues réellement couverts. Une page Genève doit expliquer une offre, un contexte et une prochaine étape propres ; elle ne doit pas imiter une page nationale en changeant seulement le nom de la ville. Gardez une page générale lorsque l'intention reste nationale, puis créez des pages locales seulement lorsqu'elles apportent une réponse ou une preuve supplémentaire." },
      { heading: "Préparer les versions linguistiques", text: "Pour une même intention, utilisez une URL stable par version et écrivez une page complète dans une langue donnée. La version allemande ne doit pas être une courte introduction placée sous un long texte français. Reliez les variantes équivalentes, conservez les liens internes dans la langue de lecture et donnez à l'utilisateur un choix clair plutôt qu'une redirection automatique." },
      { heading: "Mesurer sans confondre les marchés", text: "Dans Search Console, segmentez les pages et les requêtes par langue et par pays avant de conclure qu'une page progresse ou recule. Un gain sur une requête française ne dit rien, à lui seul, sur une intention allemande. Le rapport doit relier chaque évolution à une page, une langue et une action mise en ligne." },
    ],
    evidence: `Google recommande des URL distinctes pour les versions de langue et de région, avec des annotations hreflang pour indiquer la bonne variante. Son guide prend précisément le cas d'une entreprise canadienne avec des contenus anglais et français ; la même discipline s'applique aux versions romandes et germanophones. Les statistiques d'entreprises de l'[Office fédéral de la statistique](${sources.swissBusiness}) sont une source de contexte à privilégier lorsqu'une page avance un fait économique sur la Suisse.`,
    checks: ["Une intention et une langue principale par URL", "Les versions fr-CH et de-CH se lient réciproquement", "Aucune redirection automatique selon l'IP ou le navigateur", "Les requêtes et pages sont comparées par marché dans Search Console"],
    related: [["Hreflang Suisse : français, allemand, anglais", "hreflang-suisse-gerer-francais-allemand-et-anglais"], ["SEO local Genève : cabinet de conseil", "local-seo-geneva-for-consulting-firms"], ["Traduction SEO Suisse FR DE", "traduction-seo-suisse-fr-de"]],
    sources: [["Google : sites multirégionaux et multilingues", sources.googleInternational], ["Office fédéral de la statistique : entreprises et emplois", sources.swissBusiness]],
    faq: [{ question: "Une page en français suffit-elle pour toute la Suisse ?", answer: "Elle peut répondre à une intention francophone nationale, mais elle ne remplace pas une page allemande lorsque l'offre, la recherche et le lecteur visé sont germanophones." }, { question: "Faut-il créer une page pour chaque canton ?", answer: "Non. Ajoutez une page cantonale ou urbaine lorsque vous pouvez y apporter une offre, une preuve, un cas ou une information locale utile. Une simple liste de villes ne constitue pas une page de marché." }],
  },
  {
    slug: "referencement-geneve-pages-locales-utiles",
    title: "Référencement Genève : pages locales utiles",
    seoTitle: "Référencement Genève : pages locales utiles",
    category: "seo-suisse",
    lang: "fr",
    locale: "fr-CH",
    keywords: "référencement Genève, SEO local Genève, Google Business Profile Genève, SEO Suisse romande",
    meta: "Développez un référencement local à Genève avec des pages utiles, des informations d'entreprise cohérentes et des preuves vérifiables.",
    imageAlt: "Responsable marketing vérifiant des pages locales pour Genève sur un plan de ville",
    answer: "Une page locale utile pour Genève rend visible une offre réelle, un périmètre de service, les coordonnées cohérentes de l'entreprise et les éléments qui permettent au prospect de vérifier le choix.",
    intro: "Le référencement local ne consiste pas à publier dix pages de quartiers presque identiques. Pour une entreprise active à Genève, le point de départ est une page qui répond à une demande concrète, puis une présence locale cohérente entre le site, le profil d'établissement et les canaux de contact. Cette méthode évite les pages qui n'apportent aucune information au lecteur.",
    sections: [
      { heading: "Faire correspondre la page et l'offre", text: "Écrivez une page locale lorsque l'équipe intervient vraiment à Genève ou y possède une information pertinente : zone de service, expertise sectorielle, rendez-vous, réalisations ou procédure. Le titre, le texte d'ouverture et les liens internes doivent expliquer ce que le lecteur peut obtenir, pas seulement répéter la ville." },
      { heading: "Aligner les signaux d'établissement", text: "Vérifiez le nom, l'adresse, le téléphone, les horaires et l'URL utilisés sur les points de contact publics. Les informations doivent correspondre à la réalité et rester faciles à lire sur mobile. Une divergence entre la page, le profil d'établissement et le formulaire crée une friction avant même le premier échange." },
      { heading: "Relier la page au parcours", text: "Depuis la page Suisse ou le guide local, ajoutez un lien contextuel vers la page Genève. Depuis celle-ci, reliez les services réellement concernés et un contenu de méthode. Cela aide le lecteur à approfondir sans transformer la page en répertoire de liens géographiques." },
    ],
    evidence: `Google indique que les données structurées LocalBusiness peuvent fournir des détails d'établissement lorsqu'ils sont visibles et exacts sur la page. Les consignes du [profil d'établissement Google](${sources.businessProfile}) demandent également que les informations représentent l'entreprise de façon fidèle. La conséquence pratique est de contrôler les données avant d'ajouter des signaux techniques.`,
    checks: ["Service et zone réellement couverts", "Coordonnées vérifiées sur les canaux publics", "Une page locale reliée à la page Suisse et aux services", "Données LocalBusiness uniquement lorsque les informations sont visibles et exactes"],
    related: [["SEO Suisse romande : stratégie multilingue", "seo-suisse-romande-strategie-multilingue"], ["SEO local Genève : cabinet de conseil", "local-seo-geneva-for-consulting-firms"], ["Référencement local Paris : multi-établissements", "referencement-local-paris-multi-etablissements"]],
    sources: [["Google : données structurées LocalBusiness", sources.googleLocal], ["Google : consignes du profil d'établissement", sources.businessProfile]],
    faq: [{ question: "Une adresse de domiciliation suffit-elle pour une page Genève ?", answer: "La page doit décrire une activité réellement proposée et présenter des coordonnées fidèles. Ne créez pas une promesse locale si l'entreprise ne peut pas servir les prospects concernés." }, { question: "Les données structurées font-elles monter automatiquement une page ?", answer: "Non. Elles structurent des informations quand elles sont éligibles et exactes ; elles ne remplacent ni une offre claire ni un contenu réellement utile." }],
  },
  {
    slug: "seo-belgique-contenus-fr-nl",
    title: "SEO Belgique : contenus FR et NL",
    seoTitle: "SEO Belgique : contenus FR et NL",
    translationKey: "seo-belgique-contenus-fr-nl",
    category: "seo-belgique",
    lang: "fr",
    locale: "fr-BE",
    keywords: "SEO Belgique, référencement Belgique, SEO bilingue Belgique, contenu FR NL",
    meta: "Organisez vos contenus SEO Belgique en français et néerlandais avec des pages complètes, des intentions séparées et un hreflang cohérent.",
    imageAlt: "Équipe belge relisant des contenus SEO français et néerlandais",
    answer: "Pour le SEO Belgique, une version française et une version néerlandaise doivent être des pages complètes qui répondent chacune à leur intention, reliées entre elles sans traduire seulement les éléments de navigation.",
    intro: "En Belgique, le piège habituel est de traiter le néerlandais comme une décoration ajoutée à une page française. Or une stratégie de recherche crédible doit organiser les URLs, les contenus, les preuves et les liens internes autour du lecteur qui cherche dans sa langue. Le même service peut avoir une page équivalente, mais ses requêtes et sa formulation doivent être contrôlées séparément.",
    sections: [
      { heading: "Choisir l'intention avant la traduction", text: "Avant de commander une traduction, définissez la question principale de la page : comparer une méthode, demander un audit, comprendre un sujet ou trouver un prestataire. Vérifiez ensuite les termes utilisés dans chaque langue. Une traduction littérale d'un titre peut manquer l'expression que les prospects emploient réellement." },
      { heading: "Créer des parcours par langue", text: "Une page FR-BE doit guider vers des contenus français utiles ; une page NL-BE doit faire de même en néerlandais. Les liens de navigation, les ancres éditoriales et les appels à l'action doivent rester dans la langue de la page. Cette cohérence rend le parcours compréhensible pour les lecteurs comme pour les moteurs." },
      { heading: "Rendre l'information commerciale vérifiable", text: "Pour les pages de services et de commerce électronique, vérifiez l'identité de l'entreprise, le moyen de contact et les informations essentielles avant d'ajouter des promesses. Les guides du SPF Économie rappellent l'importance de communiquer les informations obligatoires dans le cadre du commerce électronique ; l'article doit donc renvoyer vers des informations réelles et maintenues." },
    ],
    evidence: `Google recommande une URL par version linguistique, des annotations hreflang et une page dont la langue est évidente dans le contenu visible. Le [SPF Économie belge](${sources.belgianEcommerce}) publie aussi des lignes directrices sur les obligations d'information en commerce électronique. La conséquence est simple : ne mélangez pas deux traductions incomplètes sur une même URL et ne masquez pas les informations qui permettent d'identifier l'entreprise.`,
    checks: ["Une page complète par langue", "Les variantes fr-BE et nl-BE se déclarent réciproquement", "Ancres et CTA dans la langue de la page", "Informations d'entreprise maintenues et cohérentes"],
    related: [["SEO Bruxelles : éviter le doublon linguistique", "seo-bruxelles-eviter-doublon-linguistique"], ["Hreflang FR EN DE NL : guide", "hreflang-fr-en-de-nl-guide"], ["Traduction SEO Belgique FR NL", "traduction-seo-belgique-fr-nl"]],
    sources: [["Google : sites multirégionaux et multilingues", sources.googleInternational], ["SPF Économie : obligations d'information e-commerce", sources.belgianEcommerce]],
    faq: [{ question: "Peut-on mettre le français et le néerlandais sur une même page ?", answer: "Une page peut proposer un lien vers l'autre langue, mais le contenu principal doit rester dans une seule langue pour que le lecteur et Google comprennent clairement la variante proposée." }, { question: "Le hreflang suffit-il pour une page néerlandaise ?", answer: "Non. Il aide à relier les variantes, mais le texte visible, les liens et la réponse apportée doivent eux aussi être réellement néerlandais et utiles." }],
  },
  {
    slug: "seo-bruxelles-eviter-doublon-linguistique",
    title: "SEO Bruxelles : éviter le doublon linguistique",
    seoTitle: "SEO Bruxelles : éviter le doublon linguistique",
    category: "seo-belgique",
    lang: "fr",
    locale: "fr-BE",
    keywords: "SEO Bruxelles, référencement Bruxelles, doublon linguistique, hreflang Belgique",
    meta: "Évitez les doublons linguistiques dans votre SEO Bruxelles en séparant les URL, les contenus et les parcours français et néerlandais.",
    imageAlt: "Spécialiste SEO à Bruxelles comparant deux parcours de contenu linguistiques",
    answer: "À Bruxelles, évitez de créer deux pages qui se concurrencent avec le même contenu : définissez une intention, une langue principale et une URL par variante, puis reliez-les de façon réciproque.",
    intro: "Une page française destinée à Bruxelles peut être pertinente sans prétendre répondre aux recherches néerlandaises. Le risque apparaît lorsqu'une même page mélange les deux langues ou lorsque deux URLs reproduisent le même texte avec quelques mots remplacés. La meilleure solution n'est pas de multiplier les pages, mais de clarifier le rôle de chacune.",
    sections: [
      { heading: "Cartographier les variantes existantes", text: "Listez les URLs françaises et néerlandaises qui décrivent la même offre. Comparez le title, le H1, le contenu principal, les liens entrants et l'intention. Si deux pages se ressemblent sans cible linguistique claire, décidez laquelle doit devenir la référence de chaque langue avant de créer un troisième doublon." },
      { heading: "Écrire une différence qui se lit", text: "La localisation commence par le langage du lecteur, mais elle peut aussi intégrer les étapes de contact, les secteurs et les questions réellement traitées. N'inventez pas de présence locale : préférez expliquer précisément le périmètre de service et les conditions de collaboration." },
      { heading: "Contrôler le balisage après mise en ligne", text: "Testez chaque URL finale, son canonical, ses liens vers les variantes et le HTML rendu. Les annotations hreflang doivent contenir la page elle-même et les autres variantes. Une annotation isolée ou une page qui redirige ne résout pas une ambiguïté de contenu." },
    ],
    evidence: `Google précise que chaque variante hreflang doit lister elle-même et les autres versions de la page. Il rappelle aussi que la langue est déterminée principalement à partir du contenu visible. Une page qui juxtapose de longs blocs français et néerlandais crée donc un signal et une expérience moins nets qu'un vrai parcours par langue.`,
    checks: ["Un inventaire des variantes avant toute nouvelle URL", "Canonical vérifié sur chaque version", "Un contenu visible dans une seule langue", "Liens réciproques entre fr-BE et nl-BE"],
    related: [["SEO Belgique : contenus FR et NL", "seo-belgique-contenus-fr-nl"], ["Canonical SEO France : paramètres et doublons", "canonical-seo-france-parametres-url"], ["Hreflang FR EN DE NL : guide", "hreflang-fr-en-de-nl-guide"]],
    sources: [["Google : versions localisées", "https://developers.google.com/search/docs/specialty/international/localized-versions"], ["Google : sites multirégionaux", sources.googleInternational]],
    faq: [{ question: "Le même contenu peut-il servir aux deux langues ?", answer: "Deux versions peuvent traiter le même sujet, mais chacune doit être intégralement écrite pour sa langue. Une version qui conserve l'essentiel du texte dans l'autre langue n'est pas une localisation complète." }, { question: "Faut-il utiliser les drapeaux comme sélecteur ?", answer: "Préférez des libellés de langue explicites. Un drapeau représente un pays, pas toujours la langue que le lecteur souhaite utiliser." }],
  },
  {
    slug: "seo-canada-contenu-fr-en",
    title: "SEO Canada : contenu FR et EN",
    seoTitle: "SEO Canada : contenu FR et EN",
    translationKey: "seo-canada-contenu-fr-en",
    category: "seo-canada",
    lang: "fr",
    locale: "fr-CA",
    keywords: "SEO Canada, référencement Canada, SEO bilingue Canada, contenu français anglais Canada",
    meta: "Créez un contenu SEO Canada français et anglais avec des pages par marché, un hreflang cohérent et des mesures séparées.",
    imageAlt: "Équipe canadienne préparant des contenus SEO français et anglais",
    answer: "Au Canada, une stratégie SEO bilingue doit créer des pages françaises et anglaises qui répondent à la même offre sans confondre les signaux de langue, de région et de mesure.",
    intro: "Un contenu français peut viser le Québec sans être une simple copie d'une page française pour la France ; une page anglaise peut servir le Canada sans devenir une variante générique pour tous les pays anglophones. Le bon cadre relie les variantes équivalentes et laisse chaque langue exprimer son intention, son vocabulaire et son parcours de conversion.",
    sections: [
      { heading: "Distinguer langue et pays", text: "Définissez ce qui change réellement entre fr-CA, en-CA et les autres marchés : termes, exemples, exigences d'information, contacts, délais ou secteurs servis. N'ajoutez pas un code pays uniquement dans le titre. Le lecteur doit comprendre pourquoi la page s'adresse à lui et comment elle correspond à l'offre proposée." },
      { heading: "Rédiger des variantes éditoriales complètes", text: "Chaque version doit avoir une réponse courte, des sections de méthode, des liens internes et une conclusion dans sa langue. Traduisez l'intention, pas seulement les mots. Une page anglaise Canada peut avoir une formulation propre et des ressources différentes d'une page française Canada, tout en restant équivalente sur le fond." },
      { heading: "Suivre les résultats par version", text: "Dans les outils de recherche, filtrez les URL fr-CA et en-CA, puis lisez les requêtes et les clics séparément. Avant d'adapter une page, vérifiez le pays, l'appareil, la période et le contenu servi. Cela évite d'appliquer à une langue une correction motivée par les données de l'autre." },
    ],
    evidence: `Google cite explicitement le cas d'un site canadien avec des versions anglaises et françaises lorsqu'il explique les sites multirégionaux et multilingues. Il recommande des URL séparées, des liens vers les versions de langue et des annotations hreflang. Le programme fédéral d'[Innovation, Sciences et Développement économique Canada](${sources.canadaDigital}) montre que la présence numérique des petites entreprises est un sujet suivi par l'administration ; pour une page SEO, cela justifie une méthode mesurable plutôt qu'une traduction décorative.`,
    checks: ["Une intention et une URL par variante fr-CA ou en-CA", "Liens de langue visibles et réciproques", "Requêtes et clics analysés séparément", "Exemples et vocabulaire adaptés au lecteur canadien"],
    related: [["SEO Montréal : pages FR-CA et EN-CA", "seo-montreal-pages-fr-ca-en-ca"], ["Hreflang FR EN DE NL : guide", "hreflang-fr-en-de-nl-guide"], ["Traduction SEO Canada FR EN", "traduction-seo-canada-fr-en"]],
    sources: [["Google : sites multirégionaux et multilingues", sources.googleInternational], ["Innovation, Sciences et Développement économique Canada", sources.canadaDigital]],
    faq: [{ question: "Une page fr-CA doit-elle être identique à une page fr-FR ?", answer: "Non. Elles peuvent traiter une offre comparable, mais la page canadienne doit employer une langue, un contexte et un parcours qui correspondent au lecteur qu'elle vise." }, { question: "Peut-on rediriger automatiquement vers l'anglais ?", answer: "Évitez de décider automatiquement la langue à la place du visiteur. Donnez plutôt des liens clairs vers les variantes pour que les lecteurs et les moteurs puissent accéder à chaque version." }],
  },
  {
    slug: "seo-montreal-pages-fr-ca-en-ca",
    title: "SEO Montréal : pages FR-CA et EN-CA",
    seoTitle: "SEO Montréal : pages FR-CA et EN-CA",
    category: "seo-canada",
    lang: "fr",
    locale: "fr-CA",
    keywords: "SEO Montréal, référencement Montréal, fr-CA en-CA, SEO local Canada",
    meta: "Structurez des pages SEO Montréal en français et anglais Canada avec une offre locale utile, des variantes propres et des contrôles techniques.",
    imageAlt: "Consultante SEO à Montréal organisant des pages françaises et anglaises",
    answer: "Pour Montréal, une page fr-CA et une page en-CA doivent être liées lorsqu'elles couvrent la même offre, mais chacune doit rester lisible, complète et localement cohérente dans sa langue.",
    intro: "Une stratégie locale à Montréal peut demander des contenus français et anglais sans reproduire deux fois un texte vague. L'objectif est de rendre l'offre facile à vérifier, de guider la personne vers le bon interlocuteur et de permettre à Google de comprendre les variantes. Il faut donc lier la structure technique aux besoins commerciaux réels.",
    sections: [
      { heading: "Partir de l'offre réellement disponible", text: "Écrivez une page Montréal lorsque l'équipe peut répondre aux prospects de cette zone ou lorsque l'offre inclut une information locale utile. Décrivez les services, le mode de contact, les secteurs et les limites sans vous attribuer une présence que vous n'avez pas." },
      { heading: "Garder une architecture prévisible", text: "La page française et l'équivalent anglais doivent pouvoir être retrouvés depuis les mêmes sections utiles du site. Utilisez une URL stable, un lien de langue explicite et une navigation qui ne change pas le contenu en fonction de l'adresse IP. Cette architecture est plus simple à contrôler après une migration ou une refonte." },
      { heading: "Tester le rendu et la découverte", text: "Vérifiez que chaque page répond, contient son contenu principal dans la langue attendue, déclare les variantes correctes et reçoit des liens internes. Lorsque l'entreprise dispose d'un établissement local réel, les informations structurées ne doivent reprendre que des détails visibles et à jour." },
    ],
    evidence: `Les recommandations Google sur les variantes localisées demandent que chaque version hreflang liste toutes les autres versions, y compris elle-même. Google indique aussi que les données LocalBusiness doivent correspondre à des informations visibles et exactes. La priorité est donc la cohérence de l'offre et des coordonnées, avant tout ajout de balisage.`,
    checks: ["Page Montréal liée depuis le cluster Canada", "Une version fr-CA et une version en-CA complètes", "URLs, canonicals et hreflang contrôlés", "Informations locales visibles avant l'ajout de données structurées"],
    related: [["SEO Canada : contenu FR et EN", "seo-canada-contenu-fr-en"], ["Référencement local Paris : multi-établissements", "referencement-local-paris-multi-etablissements"], ["Données structurées SEO : guide complet", "donnees-structurees-seo-guide-complet"]],
    sources: [["Google : versions localisées", "https://developers.google.com/search/docs/specialty/international/localized-versions"], ["Google : données structurées LocalBusiness", sources.googleLocal]],
    faq: [{ question: "La page Montréal doit-elle citer une adresse ?", answer: "Citez uniquement une adresse, une zone ou un établissement qui correspond à la réalité. Une page locale doit informer, pas fabriquer un signal géographique." }, { question: "Faut-il créer une URL par quartier ?", answer: "Seulement lorsqu'elle répond à une intention distincte avec un contenu propre. Des variantes de quartiers sans information nouvelle augmentent le risque de pages faibles ou redondantes." }],
  },
  {
    slug: "seo-schweiz-mehrsprachige-strategie",
    title: "SEO Schweiz: mehrsprachige Strategie",
    seoTitle: "SEO Schweiz: mehrsprachige Strategie",
    translationKey: "seo-suisse-romande-strategie",
    category: "seo-suisse",
    lang: "de",
    locale: "de-CH",
    keywords: "SEO Schweiz, mehrsprachiges SEO Schweiz, SEO Romandie, hreflang Schweiz",
    meta: "Entwickeln Sie eine mehrsprachige SEO-Strategie für die Schweiz mit getrennten URLs, klaren Sprachversionen und überprüfbaren Signalen.",
    imageAlt: "Schweizer SEO-Team plant eine mehrsprachige Content-Strategie",
    body: `> **Kurzantwort:** Für die Schweiz braucht eine mehrsprachige SEO-Strategie getrennte URLs, vollständige Inhalte je Sprache und sichtbare Verbindungen zwischen den passenden Sprachversionen.\n\nEine französische Seite für die Romandie und eine deutsche Seite für die Deutschschweiz dürfen dieselbe Dienstleistung erklären. Sie dürfen aber nicht nur aus einer teilweisen Übersetzung bestehen. Leserinnen und Leser sollen sofort erkennen, welche Sprache, welches Angebot und welcher nächste Schritt für sie gedacht sind.\n\n## Region und Suchintention trennen\n\nBeginnen Sie mit Angeboten, Regionen und Sprachen, die Ihr Unternehmen tatsächlich abdeckt. Eine Seite für Genf braucht einen konkreten Nutzen, nicht nur einen ausgetauschten Ortsnamen. Eine allgemeine Schweiz-Seite bleibt sinnvoll, wenn die Suchintention national ist. Lokale Seiten entstehen erst dann, wenn sie zusätzliche Informationen, Nachweise oder einen anderen Prozess bieten.\n\n## Sprachversionen vollständig aufbauen\n\nJede Version erhält eine eigene URL, eine klare Antwort, interne Links und einen vollständigen Text in einer Sprache. Google empfiehlt getrennte URLs für Sprach- und Regionsvarianten sowie hreflang-Verweise. Automatische Weiterleitungen nach IP-Adresse oder Browsersprache erschweren dagegen den Zugriff auf alle Varianten. Stellen Sie deshalb sichtbare Links zur Sprachwahl bereit.\n\n## Daten je Markt lesen\n\nVergleichen Sie in Search Console nicht nur Summen. Filtern Sie Seiten, Suchanfragen und Länder getrennt nach Sprache. Ein Gewinn bei französischen Suchanfragen erklärt nicht automatisch die Entwicklung der deutschen Version. Dokumentieren Sie URL, Hypothese, Änderung und den erwarteten Messwert.\n\n## Dokumentierter Hinweis\n\nGoogle erklärt für mehrregionale und mehrsprachige Websites, dass die sichtbare Sprache einer Seite klar sein soll und unterschiedliche URLs mit hreflang verbunden werden können. Für wirtschaftliche Aussagen zur Schweiz sollten Redaktionen belastbare Quellen wie das [Bundesamt für Statistik](${sources.swissBusiness}) verwenden, statt Zahlen ohne Kontext zu wiederholen.\n\n## Kontrollen\n\n- Eine Hauptsprache pro URL\n- Gegenseitige Links zwischen fr-CH und de-CH\n- Keine automatische Sprachumleitung\n- Getrennte Auswertung von Suchanfragen und Seiten\n\n## Weiterführende Artikel\n\n- [SEO Suisse romande : stratégie multilingue](/blog/seo-suisse-romande-strategie-multilingue)\n- [Hreflang Suisse : français, allemand, anglais](/blog/hreflang-suisse-gerer-francais-allemand-et-anglais)\n- [SEO Zürich: deutschsprachiger B2B-Markt](/blog/seo-zurich-deutschsprachiger-b2b-markt)\n\n## Quellen\n\n- [Google: mehrregionale und mehrsprachige Websites](${sources.googleInternational})\n- [Bundesamt für Statistik: Unternehmen und Beschäftigung](${sources.swissBusiness})\n\n## Häufige Fragen\n\n### Reicht Französisch für die ganze Schweiz?\n\nEine französische Seite kann eine frankophone Suchintention bedienen. Sie ersetzt keine vollständige deutsche Seite, wenn Angebot und Leser deutschsprachig sind.\n\n### Braucht jeder Kanton eine eigene Seite?\n\nNein. Eine regionale Seite lohnt sich nur mit einem eigenständigen Nutzen, einem realen Angebot oder überprüfbaren Informationen.`,
  },
  {
    slug: "seo-belgie-content-fr-nl",
    title: "SEO België: content in FR en NL",
    seoTitle: "SEO België: content in FR en NL",
    translationKey: "seo-belgique-contenus-fr-nl",
    category: "seo-belgique",
    lang: "nl",
    locale: "nl-BE",
    keywords: "SEO België, SEO Nederlands België, Franstalige SEO België, hreflang België",
    meta: "Organiseer Belgische SEO-content in het Frans en Nederlands met volledige pagina's, duidelijke taalversies en consistente hreflang-signalen.",
    imageAlt: "Belgisch SEO-team dat Franse en Nederlandse content controleert",
    body: `> **Kort antwoord:** Belgische SEO werkt beter met een volledige Franse en Nederlandse pagina per intentie, gekoppeld met duidelijke taalkeuze en wederzijdse hreflang-verwijzingen.\n\nEen Nederlandstalige versie is geen Franse pagina met enkele vertaalde knoppen. Elke taalversie moet een lezer een volledig antwoord, relevante interne links en een duidelijke volgende stap geven. Zo wordt het aanbod begrijpelijker voor bezoekers en beter afgebakend voor zoekmachines.\n\n## Eerst de intentie bepalen\n\nBepaal vóór de vertaling welke vraag de pagina beantwoordt: een methode begrijpen, een audit aanvragen of een lokale dienst vergelijken. Controleer vervolgens de termen die lezers in elke taal gebruiken. Een letterlijk vertaald Frans trefwoord is niet automatisch de beste Nederlandse formulering.\n\n## Een taalpad per versie maken\n\nEen fr-BE pagina moet naar bruikbare Franstalige inhoud leiden. Een nl-BE pagina doet hetzelfde in het Nederlands. Houd navigatie, ankerteksten en oproepen tot actie in de taal van de pagina. Google adviseert verschillende URLs voor taal- en regioversies, met hreflang om de juiste variant te koppelen.\n\n## Bedrijfsinformatie controleerbaar houden\n\nVoor dienst- en e-commercepagina's moeten bedrijfsnaam, contactgegevens en essentiële informatie echt en actueel zijn. De richtlijnen van de [FOD Economie](${sources.belgianEcommerce}) behandelen verplichte informatie voor e-commerce. Gebruik dat als aanleiding om de zichtbare gegevens te controleren, niet om algemene juridische claims te doen.\n\n## Gedocumenteerd aandachtspunt\n\nGoogle bepaalt de taal van een pagina vooral aan de hand van zichtbare inhoud. Meng daarom geen lange Franse en Nederlandse passages op één URL. Houd één hoofdtaal per pagina en bied een expliciete link naar de equivalente taalversie.\n\n## Controles\n\n- Een volledige pagina per taal\n- Wederzijdse fr-BE en nl-BE verwijzingen\n- Interne links in dezelfde taal\n- Bedrijfsinformatie die overeenkomt met de werkelijkheid\n\n## Verder lezen\n\n- [SEO Belgique : contenus FR et NL](/blog/seo-belgique-contenus-fr-nl)\n- [SEO Bruxelles : éviter le doublon linguistique](/blog/seo-bruxelles-eviter-doublon-linguistique)\n- [Hreflang FR EN DE NL : guide](/blog/hreflang-fr-en-de-nl-guide)\n\n## Bronnen\n\n- [Google: meertalige en multiregionale websites](${sources.googleInternational})\n- [FOD Economie: informatieverplichtingen e-commerce](${sources.belgianEcommerce})\n\n## Veelgestelde vragen\n\n### Mag Frans en Nederlands op dezelfde pagina staan?\n\nEen pagina kan naar de andere taal verwijzen, maar de hoofdinhoud blijft het best in één taal zodat de variant voor iedereen duidelijk is.\n\n### Is hreflang voldoende?\n\nNee. Hreflang koppelt varianten. De zichtbare inhoud, links en het antwoord moeten ook volledig in de gekozen taal zijn.`,
  },
  {
    slug: "seo-canada-fr-ca-en-ca-content",
    title: "SEO Canada: FR-CA and EN-CA content",
    seoTitle: "SEO Canada: FR-CA and EN-CA content",
    translationKey: "seo-canada-contenu-fr-en",
    category: "seo-canada",
    lang: "en",
    locale: "en-CA",
    keywords: "SEO Canada, Canadian bilingual SEO, French Canadian SEO, English Canada SEO",
    meta: "Build Canadian SEO content in French and English with complete localized pages, reciprocal hreflang and separate measurement.",
    imageAlt: "Canadian SEO team reviewing French and English content plans",
    body: `> **Short answer:** Canadian bilingual SEO needs complete French and English pages for the same offer, connected with explicit language links and reciprocal hreflang annotations.\n\nA French Canadian page is not simply a French page copied from another market, and an English Canadian page should not become a generic page for every English-speaking country. Each page needs a clear audience, a useful answer and a route to the next action.\n\n## Separate language from country\n\nStart with what actually changes between fr-CA and en-CA: terminology, examples, contact paths, sectors served or information requirements. Do not add a country code to a title and call that localization. Readers should be able to see why the page is relevant to their situation.\n\n## Write complete local versions\n\nEach version needs its own direct answer, method sections, internal links and conclusion in one language. Translate the search intent rather than only the wording. Google uses a Canadian business with English and French versions as an example of a multilingual and multi-regional website, and recommends separate URLs plus hreflang annotations.\n\n## Measure each variant separately\n\nIn Search Console, filter fr-CA and en-CA URLs before deciding that a change has worked. Review queries, pages, country, device and date range. This prevents one language version from receiving a change that was justified only by data from the other version.\n\n## Documented reference\n\nThe Government of Canada's [Canada Digital Adoption Program](${sources.canadaDigital}) documents federal support for small businesses improving their digital presence. For an SEO team, the practical consequence is to measure the actual page and audience outcome rather than treating translation as a cosmetic task.\n\n## Checks\n\n- One intent and one URL for fr-CA or en-CA\n- Clear reciprocal links between language versions\n- Separate query and page analysis\n- Vocabulary and examples adapted to Canadian readers\n\n## Further reading\n\n- [SEO Canada : contenu FR et EN](/blog/seo-canada-contenu-fr-en)\n- [SEO Montréal : pages FR-CA et EN-CA](/blog/seo-montreal-pages-fr-ca-en-ca)\n- [Hreflang FR EN DE NL : guide](/blog/hreflang-fr-en-de-nl-guide)\n\n## Sources\n\n- [Google: managing multi-regional and multilingual sites](${sources.googleInternational})\n- [Government of Canada: Canada Digital Adoption Program](${sources.canadaDigital})\n\n## Frequently asked questions\n\n### Should fr-CA duplicate fr-FR?\n\nNo. The offer may be comparable, but a Canadian page should use a context, language and path that match the audience it targets.\n\n### Should users be redirected automatically to English?\n\nAvoid choosing a language on a user's behalf. Provide explicit links so users and search engines can access each version.`,
  },
]

const articles = JSON.parse(fs.readFileSync(dataPath, "utf8"))
const existingSlugs = new Set(articles.map((article) => article.slug))
const missingFields = entries.filter((entry) => !entry.body && (!entry.answer || !entry.sections || !entry.faq))
if (missingFields.length) throw new Error(`Incomplete entry data: ${missingFields.map((entry) => entry.slug).join(", ")}`)

for (const entry of entries) {
  if (existingSlugs.has(entry.slug)) throw new Error(`Duplicate slug: ${entry.slug}`)
}

let nextId = Math.max(...articles.map((article) => article.id || 0)) + 1
for (const entry of entries) {
  const body = entry.body || markdownArticle(entry)
  const wordCount = body.replace(/[#>*_\[\]()/:-]/g, " ").split(/\s+/).filter(Boolean).length
  if (wordCount < 300) throw new Error(`Article too short (${wordCount} words): ${entry.slug}`)

  articles.push({
    id: nextId++,
    title: entry.title,
    seoTitle: entry.seoTitle,
    translationKey: entry.translationKey,
    slug: entry.slug,
    category: entry.category,
    status: "published",
    lang: entry.lang,
    locale: entry.locale,
    keywords: entry.keywords,
    meta: entry.meta,
    image: "",
    imageAlt: entry.imageAlt,
    body,
    date: publishedOn,
    updatedDate: publishedOn,
    views: 0,
    faq: entry.faq,
  })
}

fs.writeFileSync(dataPath, `${JSON.stringify(articles, null, 2)}\n`)
console.log(`Added ${entries.length} international market articles.`)
