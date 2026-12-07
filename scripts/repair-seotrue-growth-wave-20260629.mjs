import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dataPath = path.join(root, "lib", "articles-data.json");
const batchPrefix = "/blog/seo-true-growth-20260629/";

const internalLinks = [
  ["Audit SEO", "/blog/audit-seo-ia-controler-un-site-avant-refonte"],
  ["Maillage interne B2B", "/blog/maillage-interne-b2b-prioriser-les-pages-rentables"],
  ["Pages piliers", "/blog/pages-piliers-relier-strategie-et-acquisition"],
  ["Search Console", "/blog/search-console-reperer-les-pages-a-pousser"],
];

const officialSources = [
  ["Google Search Central", "https://developers.google.com/search/docs"],
  ["Google Search Console", "https://support.google.com/webmasters/"],
  ["Google Analytics", "https://support.google.com/analytics/"],
];

const repairs = [
  {
    oldTitle: "SEO B2B Suisse : convertir les recherches longues",
    title: "SEO B2B Suisse : recherches longues",
    slug: "seo-b2b-suisse-convertir-les-recherches-longues",
    keyword: "SEO B2B Suisse",
    intent: "transformer des requêtes précises en demandes commerciales qualifiées",
    problem: "En B2B, les recherches longues ne génèrent pas toujours beaucoup de volume, mais elles indiquent souvent une décision proche. Une personne qui cherche une méthode, une contrainte sectorielle ou une comparaison précise n'est pas en train de lire par curiosité.",
    method: "La bonne page part de la question réelle, répond vite, puis ajoute les critères qui permettent de choisir une solution : contexte suisse, niveau de risque, preuves, délais de décision et prochaines étapes.",
    checks: ["un titre qui reprend l'intention sans empiler les mots-clés", "une réponse courte au-dessus de la ligne de flottaison", "des liens internes vers les pages services et les preuves", "un CTA clair sans promesse tarifaire publique"],
  },
  {
    oldTitle: "Audit SEO IA : contrôler un site avant refonte",
    title: "Audit SEO IA avant refonte",
    slug: "audit-seo-ia-controler-un-site-avant-refonte",
    keyword: "audit SEO IA",
    intent: "éviter qu'une refonte efface les pages qui apportent déjà des impressions et des leads",
    problem: "Une refonte peut améliorer l'image d'un site et détruire son trafic en même temps. Les risques les plus fréquents sont les URLs supprimées, les titres réécrits sans logique de requête et les contenus utiles déplacés trop profondément.",
    method: "L'audit doit isoler les pages qui reçoivent des impressions, celles qui attirent des liens, celles qui convertissent et celles qui doivent être fusionnées. L'IA peut accélérer l'inventaire, mais la décision reste éditoriale.",
    checks: ["export Search Console avant chantier", "liste des redirections à préparer", "comparaison des H1, titles et canoniques", "contrôle des formulaires et chemins de conversion"],
  },
  {
    oldTitle: "Pages services SEO : structure qui génère des leads",
    title: "Pages services SEO qui génèrent des leads",
    slug: "pages-services-seo-structure-qui-genere-des-leads",
    keyword: "pages services SEO",
    intent: "structurer une page service pour convaincre sans ressembler à une plaquette vide",
    problem: "Beaucoup de pages services décrivent l'entreprise au lieu d'aider l'acheteur. Le visiteur ne comprend pas pour qui l'offre est faite, quel problème est traité, ni pourquoi prendre contact maintenant.",
    method: "La page doit commencer par le cas d'usage, montrer les signaux d'expertise, expliquer le processus et guider vers une action simple. Elle doit aussi recevoir des liens depuis les articles qui répondent aux questions amont.",
    checks: ["un H1 orienté problème client", "une section méthode lisible", "des preuves et exemples sans chiffres inventés", "des liens depuis les articles du même cocon"],
  },
  {
    oldTitle: "Maillage interne B2B : prioriser les pages rentables",
    title: "Maillage interne B2B : pages rentables",
    slug: "maillage-interne-b2b-prioriser-les-pages-rentables",
    keyword: "maillage interne B2B",
    intent: "envoyer l'autorité interne vers les pages qui peuvent produire du pipeline",
    problem: "Un site peut publier beaucoup et laisser ses meilleures pages isolées. Quand les liens internes pointent surtout vers le blog ou l'accueil, les pages services reçoivent peu de contexte et peu d'autorité.",
    method: "Il faut classer les pages par rôle : acquisition, preuve, comparaison, conversion et support. Les liens partent ensuite des articles informatifs vers les pages qui portent une décision commerciale.",
    checks: ["pages services accessibles en moins de trois clics", "ancres descriptives et naturelles", "liens depuis les articles qui ont des impressions", "pas de pages stratégiques orphelines"],
  },
  {
    oldTitle: "SEO pour cabinet de conseil : preuves et expertise",
    title: "SEO cabinet de conseil : preuves",
    slug: "seo-pour-cabinet-de-conseil-preuves-et-expertise",
    keyword: "SEO cabinet de conseil",
    intent: "montrer une expertise crédible sans publier du contenu générique",
    problem: "Les cabinets de conseil vendent une confiance. Une page SEO qui reste vague crée l'effet inverse : elle ressemble à n'importe quelle agence et ne prouve aucune expérience réelle.",
    method: "Le contenu doit expliciter les situations traitées, les décisions aidées, les livrables et les limites. Les articles les plus utiles parlent de problèmes concrets rencontrés par des dirigeants, pas de définitions scolaires.",
    checks: ["cas d'usage précis", "auteur identifié", "sources et méthodes vérifiables", "liens vers pages d'expertise"],
  },
  {
    oldTitle: "Search Console : repérer les pages à pousser",
    title: "Search Console : pages à pousser",
    slug: "search-console-reperer-les-pages-a-pousser",
    keyword: "Search Console SEO",
    intent: "trouver les pages proches d'un gain rapide sans deviner",
    problem: "Les pages à pousser ne sont pas toujours celles qui ont déjà le plus de clics. Les meilleures opportunités sont souvent des pages avec impressions, position moyenne perfectible et intention claire.",
    method: "On filtre les requêtes par page, on repère les thèmes récurrents, puis on renforce le title, l'introduction, les sections manquantes et les liens internes. L'objectif est d'améliorer une page déjà comprise par Google.",
    checks: ["impressions en hausse mais CTR faible", "requêtes cohérentes avec l'offre", "position moyenne entre milieu et bas de première page", "liens internes insuffisants"],
  },
  {
    oldTitle: "SEO et CRM : relier trafic organique et pipeline",
    title: "SEO et CRM : relier trafic et pipeline",
    slug: "seo-et-crm-relier-trafic-organique-et-pipeline",
    keyword: "SEO CRM pipeline",
    intent: "mesurer la valeur commerciale du trafic organique",
    problem: "Un reporting SEO qui s'arrête aux sessions ne dit pas si le site aide vraiment la vente. En B2B, une page avec peu de trafic peut valoir plus qu'un article très consulté si elle génère des contacts qualifiés.",
    method: "Il faut relier les formulaires, sources, landing pages et étapes CRM. On suit ensuite les pages qui déclenchent les demandes, les rendez-vous et les opportunités, sans mélanger visibilité et revenu.",
    checks: ["paramètres de source conservés", "formulaires testés", "landing page enregistrée dans le CRM", "lecture mensuelle par thème et non par vanity metric"],
  },
  {
    oldTitle: "SEO local multi-villes : éviter les pages dupliquées",
    title: "SEO local multi-villes sans duplication",
    slug: "seo-local-multi-villes-eviter-les-pages-dupliquees",
    keyword: "SEO local multi-villes",
    intent: "couvrir plusieurs villes sans créer des clones faibles",
    problem: "Changer seulement le nom d'une ville crée des pages minces. Google comprend vite que le contenu n'apporte rien de local, et l'utilisateur ne trouve aucune preuve que l'entreprise connaît son marché.",
    method: "Chaque page locale doit ajouter un angle : contraintes du territoire, cas fréquents, preuves, maillage vers la région et réponse aux questions spécifiques. Moins de pages, mais plus utiles.",
    checks: ["introduction propre à la ville", "liens vers pages régionales", "preuves locales réelles", "FAQ adaptée au contexte"],
  },
  {
    oldTitle: "Contenu expert : transformer un audit en articles",
    title: "Contenu expert à partir d'un audit",
    slug: "contenu-expert-transformer-un-audit-en-articles",
    keyword: "contenu expert SEO",
    intent: "produire des articles solides à partir de constats terrain",
    problem: "Un audit contient souvent les meilleurs sujets SEO : objections clients, erreurs récurrentes, questions de direction et arbitrages techniques. Le problème est qu'il reste dans un PDF interne.",
    method: "On extrait les questions qui reviennent, on les regroupe par intention, puis on transforme chaque point en article utile : problème, méthode, critères, limites et liens vers la solution.",
    checks: ["un sujet issu d'une vraie question", "une réponse opérationnelle", "des limites explicites", "un lien vers la page service correspondante"],
  },
  {
    oldTitle: "Refonte SEO : protéger les pages qui rankent",
    title: "Refonte SEO : protéger les pages fortes",
    slug: "refonte-seo-proteger-les-pages-qui-rankent",
    keyword: "refonte SEO",
    intent: "préserver les acquis organiques pendant un changement de site",
    problem: "La refonte devient risquée quand l'équipe pense seulement design, composants et messages. Les pages qui rankent ont souvent des URLs, titres, liens internes et contenus qu'il faut reprendre avec soin.",
    method: "Avant migration, on dresse l'inventaire des URLs utiles, on prépare les redirections, on garde les intentions gagnantes et on teste les pages critiques en local puis en production.",
    checks: ["mapping ancienne URL vers nouvelle URL", "canoniques vérifiés", "sitemap mis à jour", "contrôle Search Console après mise en ligne"],
  },
  {
    oldTitle: "SEO SaaS : pages comparatives sans agressivité",
    title: "SEO SaaS : pages comparatives utiles",
    slug: "seo-saas-pages-comparatives-sans-agressivite",
    keyword: "SEO SaaS comparatif",
    intent: "créer des pages de comparaison crédibles pour les acheteurs B2B",
    problem: "Les pages comparatives agressives donnent l'impression d'un contenu biaisé. Un décideur SaaS veut comprendre les différences de cas d'usage, d'intégration, de sécurité et de support.",
    method: "La page doit comparer les critères, pas caricaturer les concurrents. Elle peut expliquer pour qui chaque option est pertinente, où se situent les limites et comment décider.",
    checks: ["critères transparents", "absence d'attaque gratuite", "mise à jour datée", "CTA vers discussion ou démo sans prix public"],
  },
  {
    oldTitle: "Indexation Next.js : checklist avant mise en ligne",
    title: "Indexation Next.js : checklist SEO",
    slug: "indexation-nextjs-checklist-avant-mise-en-ligne",
    keyword: "indexation Next.js",
    intent: "vérifier qu'un site Next.js peut être exploré et indexé",
    problem: "Un site Next.js peut être rapide pour l'utilisateur connecté et faible pour Google si les pages importantes dépendent trop du client, si les métadonnées sont absentes ou si les routes ne sont pas dans le sitemap.",
    method: "La vérification doit porter sur le HTML initial, les statuts HTTP, les canoniques, robots.txt, sitemap, données structurées et liens internes accessibles sans interaction.",
    checks: ["HTML initial avec H1 et contenu", "sitemap contenant les pages prioritaires", "robots.txt cohérent", "pas de 404 sur les slugs publiés"],
  },
  {
    oldTitle: "Hreflang Suisse : gérer français, allemand et anglais",
    title: "Hreflang Suisse : français, allemand, anglais",
    slug: "hreflang-suisse-gerer-francais-allemand-et-anglais",
    keyword: "hreflang Suisse",
    intent: "éviter que les versions linguistiques se concurrencent",
    problem: "Un site multilingue suisse peut envoyer des signaux confus si les pages FR, DE et EN ne se répondent pas proprement. Google doit comprendre quelle version afficher selon la langue.",
    method: "Chaque page traduite doit avoir une intention équivalente, une URL stable, un canonical propre et des liens hreflang réciproques. La traduction mécanique ne suffit pas.",
    checks: ["hreflang réciproque", "x-default défini", "contenu adapté au marché", "sitemap multilingue cohérent"],
  },
  {
    oldTitle: "SEO finance B2B : confiance avant conversion",
    title: "SEO finance B2B : confiance",
    slug: "seo-finance-b2b-confiance-avant-conversion",
    keyword: "SEO finance B2B",
    intent: "rassurer avant de demander une prise de contact",
    problem: "Dans la finance B2B, l'utilisateur vérifie la crédibilité avant de convertir. Une page trop commerciale ou imprécise peut faire perdre la confiance avant même l'appel.",
    method: "Le contenu doit clarifier le périmètre, les risques, les critères de choix et les sources. Les promesses vagues doivent être remplacées par une méthode compréhensible.",
    checks: ["auteur et responsabilité éditoriale", "sources officielles quand nécessaire", "mentions de limites", "conversion sobre et non forcée"],
  },
  {
    oldTitle: "SEO santé B2B : méthode éditoriale prudente",
    title: "SEO santé B2B : méthode prudente",
    slug: "seo-sante-b2b-methode-editoriale-prudente",
    keyword: "SEO santé B2B",
    intent: "publier sans dépasser le rôle éditorial du site",
    problem: "Les sujets santé demandent une rigueur particulière. Le contenu SEO ne doit pas donner l'impression de remplacer un avis professionnel ni de simplifier un sujet sensible.",
    method: "On privilégie les pages informatives, les définitions prudentes, les sources reconnues et les limites explicites. Le SEO sert la compréhension, pas la surpromesse.",
    checks: ["pas de diagnostic", "sources fiables", "dates visibles", "relecture humaine avant publication"],
  },
  {
    oldTitle: "Topic cluster : organiser trente articles utiles",
    title: "Topic cluster : organiser 30 articles utiles",
    slug: "topic-cluster-organiser-trente-articles-utiles",
    keyword: "topic cluster SEO",
    intent: "transformer un lot d'articles en architecture cohérente",
    problem: "Publier trente articles ne sert à rien si chaque page vit seule. Un cluster doit aider Google et le lecteur à comprendre le sujet central, les sous-questions et les pages qui portent la conversion.",
    method: "On part d'une page pilier, puis on crée des satellites par intention : définition, comparaison, méthode, erreurs, cas sectoriels et preuves. Chaque article renvoie vers le pilier et vers une étape voisine.",
    checks: ["une page pilier identifiée", "aucun doublon d'intention", "liens internes dans les deux sens", "suivi Search Console par cluster"],
  },
  {
    oldTitle: "Backlinks suisses : obtenir des liens crédibles",
    title: "Backlinks suisses crédibles",
    slug: "backlinks-suisses-obtenir-des-liens-credibles",
    keyword: "backlinks suisses",
    intent: "obtenir des liens utiles sans fabriquer un profil artificiel",
    problem: "Un lien suisse vaut surtout s'il est cohérent avec le sujet, le marché et la réputation du site. Les annuaires faibles ou les échanges massifs peuvent apporter plus de risque que de valeur.",
    method: "La priorité est de créer des ressources citables : guides, données, comparatifs sérieux, études de cas et pages locales utiles. Ensuite seulement, on contacte des sites pertinents.",
    checks: ["pertinence thématique", "page source indexable", "ancre naturelle", "profil de liens diversifié"],
  },
  {
    oldTitle: "Digital PR B2B : créer des sources citables",
    title: "Digital PR B2B : sources citables",
    slug: "digital-pr-b2b-creer-des-sources-citables",
    keyword: "Digital PR B2B",
    intent: "faire citer le site grâce à des contenus réellement réutilisables",
    problem: "Les communiqués sans information nouvelle obtiennent rarement de bons liens. Les journalistes, partenaires et sites métiers citent ce qui leur fait gagner du temps ou apporte un angle clair.",
    method: "Une source citable peut être une donnée consolidée, une grille de décision, une méthodologie ou une comparaison utile. Elle doit être datée, claire et facile à référencer.",
    checks: ["angle original", "données ou méthode vérifiables", "page stable", "contact éditorial visible"],
  },
  {
    oldTitle: "LLM SEO : rendre une page facile à citer",
    title: "Réponses IA : rendre une page citable",
    slug: "llm-seo-rendre-une-page-facile-a-citer",
    keyword: "réponses IA SEO",
    intent: "aider les moteurs de réponse à comprendre et citer une page",
    problem: "Les moteurs de réponse reprennent plus facilement les pages qui répondent clairement, définissent les entités, citent leurs sources et évitent les formulations floues.",
    method: "La page doit donner une réponse courte, puis détailler les critères, les limites et les sources. Les titres doivent être lisibles par un humain, pas par un outil interne.",
    checks: ["réponse directe en introduction", "entités nommées clairement", "FAQ utile", "sources externes crédibles"],
  },
  {
    oldTitle: "FAQ SEO : répondre sans bourrer les mots-clés",
    title: "FAQ SEO sans bourrage de mots-clés",
    slug: "faq-seo-repondre-sans-bourrer-les-mots-cles",
    keyword: "FAQ SEO",
    intent: "répondre aux questions utiles sans créer du texte artificiel",
    problem: "Une FAQ peut aider le SEO, mais elle devient faible quand elle répète le même mot-clé dans chaque question. Le lecteur voit vite que la section n'a pas été écrite pour lui.",
    method: "On choisit les vraies objections, on répond en deux ou trois phrases et on renvoie vers les pages qui développent le sujet. Chaque question doit avoir une raison d'exister.",
    checks: ["questions issues des ventes ou de Search Console", "réponses courtes", "pas de répétition forcée", "liens vers ressources pertinentes"],
  },
  {
    oldTitle: "Schema Article : signaux utiles sans sur-optimiser",
    title: "Schema Article sans sur-optimiser",
    slug: "schema-article-signaux-utiles-sans-sur-optimiser",
    keyword: "schema Article SEO",
    intent: "aider les moteurs à lire une page sans ajouter de données trompeuses",
    problem: "Les données structurées ne compensent pas un mauvais contenu. Elles servent à préciser l'auteur, la date, la langue, l'image, les sources et la page principale.",
    method: "Le balisage doit refléter ce qui est visible sur la page. On évite les prix, notes, avis ou offres si ces éléments ne sont pas réellement présents et justifiés.",
    checks: ["BlogPosting cohérent", "dateModified correcte", "auteur identifiable", "aucun champ commercial inventé"],
  },
  {
    oldTitle: "SEO international PME : choisir les bons marchés",
    title: "SEO international PME : bons marchés",
    slug: "seo-international-pme-choisir-les-bons-marches",
    keyword: "SEO international PME",
    intent: "prioriser les pays où le contenu peut réellement gagner",
    problem: "Traduire un site dans plusieurs langues ne crée pas automatiquement de la visibilité. Un marché demande ses propres requêtes, concurrents, preuves et habitudes de conversion.",
    method: "On compare la demande, la concurrence, la capacité commerciale et les preuves disponibles. La première expansion doit être assez ciblée pour être maintenue correctement.",
    checks: ["recherche de requêtes locales", "pages adaptées au pays", "hreflang propre", "suivi par marché"],
  },
  {
    oldTitle: "SEO e-commerce B2B : catégories et guides d'achat",
    title: "SEO e-commerce B2B : catégories utiles",
    slug: "seo-e-commerce-b2b-categories-et-guides-dachat",
    keyword: "SEO e-commerce B2B",
    intent: "rendre les catégories capables de répondre aux acheteurs professionnels",
    problem: "Une catégorie B2B ne doit pas seulement lister des produits. Elle doit aider à comparer les usages, normes, compatibilités, délais et contraintes d'achat.",
    method: "On enrichit les catégories avec une introduction utile, des filtres compréhensibles, des guides d'achat et des liens vers les produits ou demandes adaptées.",
    checks: ["texte d'aide non envahissant", "filtres indexables si pertinents", "guides liés aux catégories", "maillage vers comparatifs"],
  },
  {
    oldTitle: "Analyse concurrentielle SEO : trouver les angles faibles",
    title: "Analyse concurrentielle SEO : angles faibles",
    slug: "analyse-concurrentielle-seo-trouver-les-angles-faibles",
    keyword: "analyse concurrentielle SEO",
    intent: "repérer les sujets où les concurrents répondent mal",
    problem: "Copier les pages concurrentes crée rarement un avantage. La vraie opportunité est dans les angles mal traités : questions oubliées, preuves faibles, contenus datés ou intention mal comprise.",
    method: "On liste les pages qui rankent, on lit leur réponse, puis on cherche ce qui manque pour l'utilisateur. Le contenu final doit mieux décider, mieux sourcer et mieux relier.",
    checks: ["intentions couvertes", "sections manquantes", "sources absentes", "preuves et exemples insuffisants"],
  },
  {
    oldTitle: "Calendrier éditorial SEO : publier sans dilution",
    title: "Calendrier éditorial SEO sans dilution",
    slug: "calendrier-editorial-seo-publier-sans-dilution",
    keyword: "calendrier éditorial SEO",
    intent: "publier régulièrement sans affaiblir le cocon",
    problem: "Un calendrier qui cherche seulement à remplir des dates finit par produire des articles trop proches. La fréquence ne doit pas passer avant l'intention.",
    method: "Chaque publication doit renforcer une page pilier, couvrir une question distincte ou soutenir une conversion. Les sujets faibles sont fusionnés plutôt que publiés séparément.",
    checks: ["requête principale unique", "lien vers pilier", "différence claire avec les articles existants", "mise à jour prévue"],
  },
  {
    oldTitle: "Contenu IA relu : gouvernance avant publication",
    title: "Contenu IA relu avant publication",
    slug: "contenu-ia-relu-gouvernance-avant-publication",
    keyword: "contenu IA relu",
    intent: "utiliser l'IA sans publier du texte faible ou risqué",
    problem: "Le contenu généré trop vite se reconnaît souvent : titres plats, répétitions, absence de preuve, fausses évidences et exemples génériques. Cela peut dégrader la confiance.",
    method: "La gouvernance impose une intention, des sources, une relecture humaine, un contrôle des liens et une validation du ton. L'IA aide à structurer, pas à remplacer le jugement.",
    checks: ["sources vérifiées", "phrases génériques supprimées", "exemples adaptés au marché", "contrôle anti-prix et anti-mojibake"],
  },
  {
    oldTitle: "SEO pour direction : reporting clair et décisions",
    title: "Reporting SEO clair pour direction",
    slug: "seo-pour-direction-reporting-clair-et-decisions",
    keyword: "reporting SEO direction",
    intent: "présenter le SEO comme un outil de décision, pas comme un tableau de chiffres",
    problem: "La direction n'a pas besoin de cinquante métriques. Elle doit savoir ce qui progresse, ce qui bloque, ce qui demande une décision et ce qui peut produire un impact commercial.",
    method: "Le reporting regroupe les pages par objectif : visibilité, conversion, preuve, technique et marché. Chaque section se termine par une décision recommandée.",
    checks: ["trois priorités maximum", "impact attendu clair", "risques expliqués", "lien avec les demandes commerciales"],
  },
  {
    oldTitle: "Pages piliers : relier stratégie et acquisition",
    title: "Pages piliers pour l'acquisition SEO",
    slug: "pages-piliers-relier-strategie-et-acquisition",
    keyword: "pages piliers SEO",
    intent: "faire porter l'autorité par quelques pages centrales",
    problem: "Sans pages piliers, les articles se dispersent. Le site répond à beaucoup de petites questions sans montrer clairement son expertise principale.",
    method: "Une page pilier présente le problème global, organise les sous-thèmes et renvoie vers les articles spécialisés. Elle doit aussi recevoir des liens depuis les satellites.",
    checks: ["un sujet central solide", "sections alignées avec les clusters", "liens vers articles précis", "CTA cohérent avec l'intention"],
  },
  {
    oldTitle: "SEO technique léger : corriger ce qui bloque vraiment",
    title: "SEO technique : corriger ce qui bloque",
    slug: "seo-technique-leger-corriger-ce-qui-bloque-vraiment",
    keyword: "SEO technique",
    intent: "prioriser les corrections qui empêchent l'indexation ou la conversion",
    problem: "Le SEO technique peut devenir une liste infinie. Toutes les anomalies ne méritent pas le même effort, surtout quand les pages stratégiques ont surtout besoin de contenu ou de liens internes.",
    method: "On commence par les statuts HTTP, l'indexation, les canoniques, le sitemap, le rendu HTML et les erreurs qui touchent les pages à valeur commerciale.",
    checks: ["404 sur pages importantes", "noindex involontaire", "canonical incohérent", "contenu absent du HTML initial"],
  },
  {
    oldTitle: "Trafic organique qualifié : mesurer la vraie valeur",
    title: "Trafic organique qualifié : vraie valeur",
    slug: "trafic-organique-qualifie-mesurer-la-vraie-valeur",
    keyword: "trafic organique qualifié",
    intent: "distinguer les visites utiles des visites simplement nombreuses",
    problem: "Un article peut attirer beaucoup de lecteurs et peu de clients. À l'inverse, une page très ciblée peut générer peu de sessions mais des demandes sérieuses.",
    method: "La valeur se mesure par intention, profondeur de lecture, actions, formulaires, rendez-vous et qualité des demandes. Le SEO doit être relié au cycle commercial.",
    checks: ["landing pages des leads", "requêtes qui précèdent les conversions", "qualité des formulaires reçus", "pages à renforcer ou à fusionner"],
  },
];

function makeBody(item, index) {
  const links = internalLinks
    .filter(([, href]) => href !== `/blog/${item.slug}`)
    .slice(0, 3)
    .map(([label, href]) => `- [${label}](${href})`)
    .join("\n");
  const sources = officialSources
    .map(([label, href]) => `- [${label}](${href})`)
    .join("\n");
  const checks = item.checks.map((check) => `- ${check}`).join("\n");
  const next = repairs[(index + 1) % repairs.length];
  return `> **Réponse courte :** ${item.keyword} doit servir une décision précise : ${item.intent}. La page doit répondre vite, prouver ce qu'elle avance et guider vers l'action suivante sans texte artificiel.

## Pourquoi ce sujet compte

${item.problem}

Dans une stratégie organique, cette page n'a pas pour rôle de remplir le blog. Elle doit clarifier une demande, attirer une recherche qualifiée et renforcer les pages qui portent vraiment l'acquisition.

## Méthode recommandée

${item.method}

La méthode reste simple : choisir une intention, écrire une réponse courte, développer les critères utiles, ajouter les liens internes, puis contrôler que la page peut être comprise seule par un lecteur pressé.

## Points à vérifier

${checks}

## Ce qui fait la différence

Une bonne page SEO n'essaie pas de couvrir tout le marché. Elle traite une question mieux que les autres pages disponibles : vocabulaire clair, exemples plausibles, limites visibles, auteur identifié et date de mise à jour.

Pour SEO-True, l'intérêt est aussi de relier chaque article au système complet : audit, maillage, pages piliers, suivi Search Console et conversion. C'est ce lien entre contenu et décision qui transforme une publication en actif durable.

## Liens internes utiles

${links}
- [Sujet suivant : ${next.title}](/blog/${next.slug})

## Sources utiles

${sources}

## Questions fréquentes

### Faut-il créer une page séparée pour ce sujet ?

Oui si l'intention est différente des pages existantes. Si le sujet répète déjà une page proche, il vaut mieux renforcer la page existante.

### Comment éviter un article générique ?

Il faut partir d'un problème concret, citer des critères de décision et relier la page à une action mesurable. Les définitions seules ne suffisent pas.

### Quand mettre à jour l'article ?

Quand Search Console montre de nouvelles requêtes, quand l'offre évolue ou quand une section ne répond plus clairement à l'intention principale.

## À retenir

${item.title} doit rester une page utile, lisible et reliée au reste du site. Le bon indicateur n'est pas le nombre de mots publiés, mais la capacité de la page à aider un prospect à comprendre la prochaine décision.`;
}

const articles = JSON.parse(fs.readFileSync(dataPath, "utf8"));
let repaired = 0;

for (const item of repairs) {
  const article = articles.find((entry) => entry.title === item.oldTitle || entry.slug === item.slug);
  if (!article) {
    throw new Error(`Article not found: ${item.oldTitle}`);
  }
  const index = repairs.indexOf(item);
  article.slug = item.slug;
  article.title = item.title;
  article.seoTitle = item.title;
  article.keywords = item.keyword;
  article.meta = `${item.title} : méthode claire pour répondre à une intention SEO B2B, renforcer le maillage interne et transformer la visibilité en demandes qualifiées.`;
  article.image = "";
  article.body = makeBody(item, index);
  article.updatedDate = "2026-06-29";
  article.lang = "fr";
  article.faq = [
    {
      question: "Quelle est la priorité SEO ?",
      answer: "Répondre à une intention précise, puis relier la page aux contenus et pages services qui aident la conversion.",
    },
    {
      question: "Faut-il publier beaucoup ?",
      answer: "Seulement si chaque page apporte une réponse distincte. Les pages proches doivent être fusionnées ou renforcées.",
    },
    {
      question: "Que faut-il éviter ?",
      answer: "Les images génériques, les textes répétitifs, les promesses vagues, les labels internes et les offres chiffrées publiques.",
    },
  ];
  repaired++;
}

fs.writeFileSync(dataPath, `${JSON.stringify(articles, null, 2)}\n`, "utf8");

console.log(`Repaired ${repaired} SEO-True growth articles`);
console.log(`Disabled images with prefix ${batchPrefix}`);
