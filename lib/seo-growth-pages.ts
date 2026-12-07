import type { Metadata } from "next"

export interface SeoGrowthLink {
  label: string
  href: string
}

export interface SeoGrowthSection {
  title: string
  body: string
  bullets?: string[]
  links?: SeoGrowthLink[]
}

export interface SeoGrowthPageData {
  slug: string
  eyebrow: string
  title: string
  description: string
  intent: string
  sections: SeoGrowthSection[]
  highlights?: Array<{ title: string; body: string }>
  faq?: Array<{ question: string; answer: string }>
  related?: SeoGrowthLink[]
  sources?: SeoGrowthLink[]
}

const BASE = "https://seo-true.com"

export function makeSeoGrowthMetadata(page: SeoGrowthPageData): Metadata {
  const url = `${BASE}/${page.slug}`

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: "SEO-True",
      type: "website",
      locale: "fr_FR",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: ["/og-image.png"],
    },
  }
}

export const seoGrowthPages = {
  auditSearchConsole: {
    slug: "audit-search-console",
    eyebrow: "Audit SEO",
    title: "Audit Search Console : prioriser les pages",
    description:
      "Méthode SEO-True pour transformer les données Search Console en priorités de contenu, maillage, indexation et refresh.",
    intent:
      "Un audit Search Console sert à trier les pages qui ont déjà un signal de recherche, puis à corriger ce qui bloque les clics.",
    sections: [
      {
        title: "Réponse courte",
        body: "La meilleure priorité n'est pas toujours la page la plus visible. On cherche les impressions sans clics, les pages indexées sans progression, les requêtes proches du top organique et les contenus sans maillage suffisant.",
        bullets: [
          "Repérer les pages avec impressions et faible clic.",
          "Isoler les requêtes dont l'intention est déjà claire.",
          "Vérifier indexation, canonical, sitemap et liens internes.",
          "Planifier un refresh utile plutôt qu'une production de masse.",
        ],
      },
      {
        title: "Ordre de diagnostic",
        body: "SEO-True commence par les données de performance, puis remonte vers les causes techniques et éditoriales. Cela évite de modifier des pages sans preuve.",
        bullets: [
          "Performance : impressions, clics, CTR et requêtes associées.",
          "Indexation : page connue, canonique attendue, sitemap soumis.",
          "Contenu : titre, résumé, réponse courte, preuves et FAQ.",
          "Maillage : liens entrants internes depuis les pages proches.",
        ],
      },
      {
        title: "Ce qu'il faut livrer",
        body: "Un bon audit finit par une liste courte d'actions ordonnées : pages à réécrire, pages à renforcer, pages à relier, pages à surveiller et pages à laisser tranquilles.",
        links: [
          { label: "Tester le CTR potentiel", href: "/simulateur-ctr-seo" },
          { label: "Générer des idées title/meta", href: "/generateur-title-meta" },
        ],
      },
    ],
    highlights: [
      {
        title: "Impressions sans clics",
        body: "Signal prioritaire pour retravailler le titre, la meta description et le premier écran.",
      },
      {
        title: "Pages connues mais faibles",
        body: "Signal de contenu à renforcer avec une réponse plus nette, des exemples et du maillage.",
      },
      {
        title: "Requêtes proches",
        body: "Signal pour créer une section, une FAQ ou une page satellite sans casser la page principale.",
      },
    ],
    faq: [
      {
        question: "À quelle fréquence auditer Search Console ?",
        answer:
          "Un passage mensuel suffit pour la plupart des sites, avec un contrôle plus rapproché après publication d'un gros lot de pages.",
      },
      {
        question: "Faut-il modifier toutes les pages avec un CTR faible ?",
        answer:
          "Non. On priorise les pages avec un volume d'impressions, une intention claire et une chance réaliste de gagner des clics.",
      },
    ],
    related: [{ label: "Plan refresh GSC mensuel", href: "/plan-refresh-gsc" }, { label: "Méthode SEO-True", href: "/methode-seo-true" }, { label: "Cas SEO observés", href: "/cas-seo" }],
    sources: [
      { label: "Google Search Central : débuter avec Search Console", href: "https://developers.google.com/search/docs/monitor-debug/search-console-start" },
      { label: "Google Search Central : sitemaps", href: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview" },
    ],
  },

  methodSeoTrue: {
    slug: "methode-seo-true",
    eyebrow: "Méthode",
    title: "Méthode SEO-True : diagnostic et suivi",
    description:
      "La méthode SEO-True relie audit, contenus, backlinks, maillage interne et suivi Search Console pour éviter les publications sans signal.",
    intent:
      "SEO-True fonctionne comme une boucle : comprendre, publier, vérifier, relier, rafraîchir. Chaque étape doit produire une preuve exploitable.",
    sections: [
      {
        title: "Cadrer avant de produire",
        body: "Le cadrage transforme une liste de mots-clés en plan de pages. On vérifie l'intention, la page cible, les preuves disponibles et les liens internes possibles.",
        bullets: [
          "Une requête principale par page.",
          "Un titre lisible, court et orienté intention.",
          "Des exemples concrets sans promesse artificielle.",
          "Une destination claire pour l'utilisateur.",
        ],
      },
      {
        title: "Publier avec contrôle",
        body: "La publication ne vaut rien si elle n'est pas lisible, reliée et mesurable. Les pages doivent être indexables, cohérentes avec leur canonical et présentes dans le sitemap.",
        bullets: [
          "Schema WebPage ou FAQ quand il apporte de la clarté.",
          "Liens internes depuis les pages proches.",
          "CTA simple vers l'audit de cadrage.",
          "Contrôle Search Console après mise en ligne.",
        ],
      },
      {
        title: "Rafraîchir au bon moment",
        body: "Le refresh part des données : requêtes qui montent, pages qui stagnent, snippets faibles, trous de contenu et liens internes manquants.",
        links: [
          { label: "Voir le plan mensuel", href: "/plan-refresh-gsc" },
          { label: "Voir les cas SEO", href: "/cas-seo" },
        ],
      },
    ],
    highlights: [
      {
        title: "Diagnostic",
        body: "Choisir les pages qui ont déjà une chance de capter une demande.",
      },
      {
        title: "Production",
        body: "Publier des contenus lisibles, utiles et reliés au reste du site.",
      },
      {
        title: "Suivi",
        body: "Observer les signaux GSC, puis corriger ce qui bloque la progression.",
      },
    ],
    faq: [
      {
        question: "Pourquoi SEO-True insiste sur le suivi ?",
        answer:
          "Parce qu'une page publiée sans lecture des signaux Search Console peut rester invisible malgré un bon contenu de départ.",
      },
      {
        question: "La méthode marche-t-elle pour un site jeune ?",
        answer:
          "Oui, si le plan commence par des intentions accessibles, un maillage propre et des pages qui répondent directement aux questions du marché.",
      },
    ],
    related: [{ label: "Audit Search Console", href: "/audit-search-console" }, { label: "Simulateur CTR SEO", href: "/simulateur-ctr-seo" }, { label: "Alternatives outils SEO", href: "/alternatives-outils-seo-ia" }],
  },

  refreshGsc: {
    slug: "plan-refresh-gsc",
    eyebrow: "Suivi mensuel",
    title: "Refresh GSC mensuel : méthode SEO",
    description:
      "Plan de refresh mensuel pour utiliser Search Console, choisir les pages à renforcer et relancer les signaux d'indexation.",
    intent:
      "Le refresh mensuel permet de ne pas repartir de zéro : on exploite les requêtes déjà visibles, les pages en attente et les opportunités de maillage.",
    sections: [
      {
        title: "Semaine de lecture",
        body: "Exporter les pages et requêtes qui progressent, stagnent ou perdent des clics. Le but est de trouver des causes, pas de remplir un tableau.",
        bullets: [
          "Pages avec impressions mais peu de clics.",
          "Requêtes qui apparaissent sans page parfaitement adaptée.",
          "Pages récemment publiées sans signal d'indexation.",
          "Contenus qui méritent une section ou une FAQ.",
        ],
      },
      {
        title: "Semaine de correction",
        body: "Modifier peu de pages, mais les modifier vraiment : title, intro, réponse courte, liens internes, FAQ et exemples.",
        bullets: [
          "Changer un title uniquement si l'intention est claire.",
          "Ajouter un paragraphe de réponse directe en haut de page.",
          "Relier depuis les hubs et articles proches.",
          "Conserver les canonicals et le tracking existant.",
        ],
      },
      {
        title: "Semaine de contrôle",
        body: "Vérifier les sitemaps, les pages 200, l'absence de noindex involontaire et les nouvelles URL prioritaires. Les signaux GSC prennent du temps, donc on note les dates.",
        links: [
          { label: "Audit Search Console", href: "/audit-search-console" },
          { label: "Générateur title/meta", href: "/generateur-title-meta" },
        ],
      },
    ],
    highlights: [
      {
        title: "Refresh léger",
        body: "Réécriture title/meta, intro plus nette et liens internes.",
      },
      {
        title: "Refresh moyen",
        body: "Ajout de sections, FAQ, exemples et preuves utiles.",
      },
      {
        title: "Refresh structurel",
        body: "Création d'une page satellite ou fusion de pages qui se marchent dessus.",
      },
    ],
    faq: [
      {
        question: "Combien de temps attendre après un refresh ?",
        answer:
          "On laisse en général quelques cycles de crawl avant de juger. Les premiers contrôles doivent vérifier l'accessibilité et l'indexabilité.",
      },
      {
        question: "Faut-il republier tout le contenu ?",
        answer:
          "Non. Le refresh doit être sélectif et guidé par les signaux de recherche, sinon il dilue les priorités.",
      },
    ],
    related: [{ label: "Méthode SEO-True", href: "/methode-seo-true" }, { label: "Simulateur CTR", href: "/simulateur-ctr-seo" }, { label: "Cas SEO", href: "/cas-seo" }],
    sources: [
      { label: "Google Search Central : guide SEO de départ", href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { label: "Google Search Central : titres dans les résultats", href: "https://developers.google.com/search/docs/appearance/title-link" },
    ],
  },

  caseStudies: {
    slug: "cas-seo",
    eyebrow: "Cas pratiques",
    title: "Cas SEO : impressions, clics, croissance",
    description:
      "Exemples de diagnostics SEO-True : impressions sans clics, contenu qui stagne, page SaaS à renforcer et maillage interne.",
    intent:
      "Ces cas montrent comment transformer un signal flou en action précise, sans modifier les parcours existants ni les liens importants.",
    sections: [
      {
        title: "Cas 1 : impressions sans clics",
        body: "Une page peut apparaître souvent sans recevoir de clics si son titre promet trop peu, si son angle est vague ou si le premier écran ne confirme pas l'intention.",
        bullets: [
          "Diagnostic : requêtes visibles mais snippet faible.",
          "Action : title plus direct, meta plus précise, réponse courte.",
          "Contrôle : surveiller clics, requêtes et pages concurrentes.",
        ],
      },
      {
        title: "Cas 2 : contenu qui stagne",
        body: "Un article peut être indexé mais rester immobile si son angle ressemble aux concurrents. Le refresh ajoute des exemples, des liens internes et une section qui répond mieux à la question.",
        bullets: [
          "Diagnostic : page indexée, faible progression.",
          "Action : enrichissement utile et maillage depuis le hub.",
          "Contrôle : suivre les nouvelles requêtes apparues.",
        ],
      },
      {
        title: "Cas 3 : page SaaS sans preuve",
        body: "Une page SaaS peut être claire mais manquer de preuves. On ajoute méthode, limites, questions fréquentes et liens vers les outils utiles.",
        links: [
          { label: "Méthode SEO-True", href: "/methode-seo-true" },
          { label: "Audit Search Console", href: "/audit-search-console" },
        ],
      },
    ],
    highlights: [
      {
        title: "Pas de magie",
        body: "Chaque action vient d'un signal lisible : requête, page, indexation ou maillage.",
      },
      {
        title: "Pas de refonte",
        body: "Les corrections commencent par le contenu et les liens avant de toucher à la structure.",
      },
      {
        title: "Pas d'oubli",
        body: "Chaque mise à jour est datée pour relire les effets dans Search Console.",
      },
    ],
    faq: [
      {
        question: "Ces cas remplacent-ils un audit complet ?",
        answer:
          "Non. Ils servent de grille de lecture. Un vrai audit dépend de vos pages, de vos requêtes et de vos contraintes techniques.",
      },
      {
        question: "Peut-on corriger sans changer le tunnel existant ?",
        answer:
          "Oui. Les actions SEO peuvent renforcer la page sans toucher aux parcours existants, aux liens importants ni au tracking en place.",
      },
    ],
    related: [{ label: "Plan refresh GSC", href: "/plan-refresh-gsc" }, { label: "Générateur title/meta", href: "/generateur-title-meta" }, { label: "Simulateur CTR SEO", href: "/simulateur-ctr-seo" }],
  },

  alternativesHub: {
    slug: "alternatives-outils-seo-ia",
    eyebrow: "Comparatifs",
    title: "Alternatives outils SEO IA : comparer",
    description:
      "Hub SEO-True pour comparer les outils SEO IA selon workflow, preuves, contrôle éditorial, suivi GSC et qualité de publication.",
    intent:
      "Le bon choix ne dépend pas seulement de la génération de texte : il dépend du contrôle, du suivi et de la capacité à corriger après publication.",
    sections: [
      {
        title: "Grille de décision",
        body: "Comparez un outil SEO sur ce qu'il laisse vérifier : sources, brief, title, maillage, publication, indexation et refresh.",
        bullets: [
          "Contrôle éditorial avant publication.",
          "Suivi Search Console après mise en ligne.",
          "Maillage interne et pages satellites.",
          "Qualité des titres, intros, FAQ et schémas.",
        ],
      },
      {
        title: "Pages alternatives à lire",
        body: "Chaque page compare un angle différent : automatisation, brief SERP, production de contenu, suivi ou accompagnement.",
        links: [
          { label: "GetAutoSEO alternative", href: "/getautoseo-alternative" },
          { label: "SEObot alternative", href: "/seobot-alternative" },
          { label: "Outrank alternative", href: "/outrank-alternative" },
          { label: "SEOpital alternative", href: "/seopital-alternative" },
          { label: "SurferSEO alternative", href: "/surferseo-alternative" },
          { label: "Frase alternative", href: "/frase-alternative" },
          { label: "NeuronWriter alternative", href: "/neuronwriter-alternative" },
        ],
      },
      {
        title: "Comparer sans se perdre",
        body: "La bonne question est simple : quel outil aide vraiment à publier une page utile, mesurable et améliorable ?",
        links: [
          { label: "Méthode SEO-True", href: "/methode-seo-true" },
          { label: "Audit Search Console", href: "/audit-search-console" },
        ],
      },
    ],
    highlights: [
      {
        title: "Automatisation",
        body: "Utile si elle garde un contrôle humain sur les titres, les preuves et les liens.",
      },
      {
        title: "Brief SERP",
        body: "Utile si le brief devient une page lisible, pas une simple liste de mots.",
      },
      {
        title: "Suivi",
        body: "Indispensable pour savoir quoi corriger après publication.",
      },
    ],
    faq: [
      {
        question: "Quel outil SEO choisir en priorité ?",
        answer:
          "Choisissez d'abord celui qui vous aide à produire, relire, publier et mesurer sans perdre la qualité éditoriale.",
      },
      {
        question: "Pourquoi comparer avec Search Console ?",
        answer:
          "Parce que les données de recherche montrent si une page attire des impressions, des clics et des requêtes utiles.",
      },
    ],
    related: [{ label: "Simulateur CTR", href: "/simulateur-ctr-seo" }, { label: "Générateur title/meta", href: "/generateur-title-meta" }, { label: "Cas SEO", href: "/cas-seo" }],
  },

  seobotAlternative: alternativePage("seobot-alternative", "SEObot alternative : preuve et suivi SEO", "SEObot", "automatiser des contenus simples tout en gardant un contrôle sur les preuves, le maillage et le suivi."),
  outrankAlternative: alternativePage("outrank-alternative", "Outrank alternative : workflow SEO contrôlé", "Outrank", "passer d'un brief automatique à une page reliée au reste du site et contrôlée dans Search Console."),
  seopitalAlternative: alternativePage("seopital-alternative", "SEOpital alternative : qualité et suivi SEO", "SEOpital", "comparer la qualité éditoriale, le contrôle des titres et les signaux après publication."),
  surferSeoAlternative: alternativePage("surferseo-alternative", "SurferSEO alternative : briefs et GSC", "SurferSEO", "ne pas s'arrêter au brief SERP et suivre les effets réels après mise en ligne."),
  fraseAlternative: alternativePage("frase-alternative", "Frase alternative : recherche SERP et SEO", "Frase", "transformer la recherche SERP en contenu clair, relié et mesurable."),
  neuronWriterAlternative: alternativePage("neuronwriter-alternative", "NeuronWriter alternative : contenu SEO contrôlé", "NeuronWriter", "garder une publication utile, lisible et suivie au lieu de viser seulement un score de contenu."),
} satisfies Record<string, SeoGrowthPageData>

function alternativePage(
  slug: string,
  title: string,
  toolName: string,
  angle: string,
): SeoGrowthPageData {
  return {
    slug,
    eyebrow: "Comparatif outil SEO",
    title,
    description: `${title}. Comparez ${toolName} et SEO-True selon le contrôle éditorial, le maillage, la publication et le suivi Search Console.`,
    intent: `Comparer ${toolName} avec SEO-True revient à regarder la chaîne complète : brief, contenu, preuves, liens internes, publication et mesure.`,
    sections: [
      {
        title: "Réponse courte",
        body: `${toolName} peut aider sur une partie du workflow. SEO-True devient pertinent quand l'objectif est de ${angle}`,
        bullets: [
          "Vérifier l'intention avant de produire.",
          "Publier une page reliée au reste du site.",
          "Mesurer les signaux Search Console après publication.",
          "Rafraîchir les contenus selon les requêtes visibles.",
        ],
      },
      {
        title: `Quand ${toolName} peut convenir`,
        body: "L'outil peut convenir si vous avez déjà une stratégie, un responsable éditorial et une méthode de contrôle après publication.",
        bullets: [
          "Briefs ou idées de contenu à enrichir.",
          "Recherche de sujets pour une équipe déjà structurée.",
          "Support à la rédaction quand la validation reste humaine.",
        ],
      },
      {
        title: "Quand choisir SEO-True",
        body: "SEO-True est plus adapté quand vous voulez une boucle complète : cadrage, publication, liens internes, suivi GSC et refresh.",
        links: [
          { label: "Voir la méthode SEO-True", href: "/methode-seo-true" },
          { label: "Comparer les autres outils", href: "/alternatives-outils-seo-ia" },
        ],
      },
    ],
    highlights: [
      {
        title: "Contrôle",
        body: "Ne pas publier un contenu tant que l'intention, le titre et les preuves ne sont pas clairs.",
      },
      {
        title: "Maillage",
        body: "Relier la page aux hubs et articles proches pour aider l'exploration.",
      },
      {
        title: "Mesure",
        body: "Relire impressions, clics et requêtes avant de décider du refresh.",
      },
    ],
    faq: [
      {
        question: `${toolName} suffit-il pour progresser en SEO ?`,
        answer:
          "Il peut aider, mais la progression dépend aussi de l'intention, de la qualité de page, du maillage, de l'indexation et du suivi.",
      },
      {
        question: "Quelle différence avec SEO-True ?",
        answer:
          "SEO-True met l'accent sur la chaîne complète : diagnostic, contenu, publication, suivi et correction selon les signaux.",
      },
    ],
    related: [{ label: "Hub alternatives outils SEO", href: "/alternatives-outils-seo-ia" }, { label: "Audit Search Console", href: "/audit-search-console" }, { label: "Générateur title/meta", href: "/generateur-title-meta" }],
  }
}
