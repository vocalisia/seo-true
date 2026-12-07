import fs from "node:fs"
import path from "node:path"

const SENTINEL = "seo-true-swiss-cocon-20260622"
const ROOT = process.cwd()
const DATA_PATH = path.join(ROOT, "lib", "articles-data.json")
const IMAGE_DEST = path.join(ROOT, "public", "blog", "seo-true-swiss-cocon")
const DATE = "2026-06-22"
const langs = ["fr", "en", "de"]
const langIndex = { fr: 0, en: 1, de: 2 }
const pick = (value, lang) => value.split("|")[langIndex[lang]]
const sourceDir = process.argv[2]

if (!sourceDir || !fs.existsSync(sourceDir)) {
  throw new Error("Pass the generated image directory as the first argument.")
}

function slugify(title) {
  return title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "").replace(/[\s]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "")
}

const sourceRows = {
  kmu: ["Portail PME de la Confédération|Swiss SME portal|KMU-Portal des Bundes", "https://www.kmu.admin.ch/kmu/fr/home.html|https://www.kmu.admin.ch/kmu/en/home.html|https://www.kmu.admin.ch/kmu/de/home.html"],
  seco: ["SECO|SECO|SECO", "https://www.seco.admin.ch/seco/fr/home.html|https://www.seco.admin.ch/seco/en/home.html|https://www.seco.admin.ch/seco/de/home.html"],
  bfs: ["Office fédéral de la statistique|Federal Statistical Office|Bundesamt für Statistik", "https://www.bfs.admin.ch/bfs/fr/home.html|https://www.bfs.admin.ch/bfs/en/home.html|https://www.bfs.admin.ch/bfs/de/home.html"],
  innosuisse: ["Innosuisse|Innosuisse|Innosuisse", "https://www.innosuisse.admin.ch/fr|https://www.innosuisse.admin.ch/en|https://www.innosuisse.admin.ch/de"],
  sge: ["Switzerland Global Enterprise|Switzerland Global Enterprise|Switzerland Global Enterprise", "https://www.s-ge.com/fr|https://www.s-ge.com/en|https://www.s-ge.com/de"],
  digital: ["digitalswitzerland|digitalswitzerland|digitalswitzerland", "https://www.digitalswitzerland.com/|https://www.digitalswitzerland.com/|https://www.digitalswitzerland.com/"],
  pwc: ["PwC Switzerland Insights|PwC Switzerland Insights|PwC Switzerland Insights", "https://www.pwc.ch/en/insights.html|https://www.pwc.ch/en/insights.html|https://www.pwc.ch/en/insights.html"],
  deloitte: ["Deloitte Switzerland|Deloitte Switzerland|Deloitte Switzerland", "https://www.deloitte.com/ch/en.html|https://www.deloitte.com/ch/en.html|https://www.deloitte.com/ch/en.html"],
  kpmg: ["KPMG Switzerland Insights|KPMG Switzerland Insights|KPMG Switzerland Insights", "https://kpmg.com/ch/en/home/insights.html|https://kpmg.com/ch/en/home/insights.html|https://kpmg.com/ch/en/home/insights.html"],
  wuest: ["Wüest Partner|Wüest Partner|Wüest Partner", "https://www.wuestpartner.com/ch-en/|https://www.wuestpartner.com/ch-en/|https://www.wuestpartner.com/ch-en/"],
  bak: ["BAK Economics|BAK Economics|BAK Economics", "https://www.bak-economics.com/en|https://www.bak-economics.com/en|https://www.bak-economics.com/en"],
  gfs: ["gfs.bern|gfs.bern|gfs.bern", "https://gfsbern.ch/|https://gfsbern.ch/|https://gfsbern.ch/"],
  kof: ["KOF ETH Zurich|KOF ETH Zurich|KOF ETH Zurich", "https://kof.ethz.ch/en/|https://kof.ethz.ch/en/|https://kof.ethz.ch/en/"],
  zhaw: ["ZHAW School of Management and Law|ZHAW School of Management and Law|ZHAW School of Management and Law", "https://www.zhaw.ch/en/sml/|https://www.zhaw.ch/en/sml/|https://www.zhaw.ch/en/sml/"],
}

const t = (key, cluster, src, titles, focus) => ({ key, cluster, sources: src.split(" "), title: mk(titles), focus: mk(focus) })
const mk = (row) => ({ fr: pick(row, "fr"), en: pick(row, "en"), de: pick(row, "de") })

const topics = [
  t("seo-suisse-pme-visibilite-organique", "foundation", "kmu bfs sge pwc", "SEO Suisse PME : visibilité organique|Swiss SEO for SMEs: organic visibility|SEO Schweiz für KMU: organische Sichtbarkeit", "poser un socle SEO suisse fiable pour une PME qui veut capter des demandes qualifiées|building a reliable Swiss SEO base for an SME that wants qualified demand|ein belastbares Schweizer SEO-Fundament für ein KMU aufzubauen"),
  t("cocon-semantique-suisse-fr-de-en", "foundation", "kmu bfs digital zhaw", "Cocon sémantique Suisse : structure FR DE EN|Swiss semantic cocoon: FR DE EN structure|Semantischer Kokon Schweiz: Struktur FR DE EN", "relier pages piliers, articles satellites et traductions sans cannibalisation|connecting pillar pages, satellite articles and translations without cannibalization|Pillar-Seiten, Satellitenartikel und Übersetzungen ohne Kannibalisierung zu verbinden"),
  t("eeat-cabinets-conseil-suisses", "authority", "pwc deloitte kpmg gfs", "E-E-A-T cabinet de conseil : preuve suisse|E-E-A-T for consulting firms: Swiss proof|E-E-A-T für Beratungen: Schweizer Nachweise", "transformer l'expertise d'un cabinet en signaux visibles de confiance|turning consulting expertise into visible trust signals|Beratungsexpertise in sichtbare Vertrauenssignale zu übersetzen"),
  t("seo-multilingue-suisse-hreflang", "multilingual", "kmu bfs sge digital", "SEO multilingue Suisse : hreflang fiable|Multilingual Swiss SEO: reliable hreflang|Mehrsprachige Schweizer SEO: zuverlässiges hreflang", "déployer FR EN DE avec des alternates cohérents et des intentions locales|deploying FR EN DE with coherent alternates and local intents|FR EN DE mit konsistenten Alternates und lokalen Intentionen zu steuern"),
  t("ai-overviews-llm-citations-suisse", "ai-search", "digital zhaw pwc kpmg", "AI Overviews Suisse : devenir citable|AI Overviews in Switzerland: become citable|AI Overviews Schweiz: zitierfähig werden", "rendre une page claire, sourcée et structurée pour les moteurs IA|making a page clear, sourced and structured for AI search|eine Seite klar, belegt und strukturiert für KI-Suche zu machen"),
  t("audit-seo-technique-site-b2b-suisse", "technical", "kmu pwc deloitte zhaw", "Audit SEO technique B2B Suisse|Technical SEO audit for Swiss B2B|Technisches SEO-Audit für Schweizer B2B", "prioriser crawl, indexation, performance et architecture avant production|prioritizing crawl, indexation, performance and architecture before production|Crawl, Indexierung, Performance und Architektur vor Produktion zu priorisieren"),
  t("maillage-interne-site-conseil-suisse", "foundation", "kmu pwc wuest bak", "Maillage interne conseil : méthode suisse|Internal linking for consultants: Swiss method|Interne Verlinkung Beratung: Schweizer Methode", "distribuer l'autorité entre services, études, articles et pages locales|distributing authority between services, studies, articles and local pages|Autorität zwischen Leistungen, Studien, Artikeln und lokalen Seiten zu verteilen"),
  t("liens-institutionnels-suisses-eeat", "authority", "kmu seco bfs innosuisse", "Liens institutionnels suisses et E-E-A-T|Swiss institutional links and E-E-A-T|Schweizer Behördenlinks und E-E-A-T", "utiliser des références fédérales sans transformer la page en annuaire|using federal references without turning the page into a directory|Bundesreferenzen zu nutzen, ohne eine Linkliste zu erzeugen"),
  t("bureau-etude-rapport-en-contenu-seo", "authority", "bfs gfs bak kof", "Bureau d'étude : rapport en contenu SEO|Research firm reports into SEO content|Studienberichte in SEO-Inhalte verwandeln", "convertir données, graphiques et conclusions en pages lisibles et citables|turning data, charts and conclusions into readable citable pages|Daten, Grafiken und Ergebnisse in zitierfähige Seiten zu übertragen"),
  t("pages-services-cabinet-conseil-seo", "conversion", "pwc deloitte kpmg wuest", "Pages services conseil : SEO sans promesse creuse|Consulting service pages: SEO without empty claims|Beratungsseiten: SEO ohne leere Versprechen", "rédiger des pages services qui expliquent méthode, preuves et usages|writing service pages that explain method, evidence and use cases|Leistungsseiten mit Methode, Nachweisen und Anwendungsfällen zu schreiben"),
  t("seo-local-geneve-cabinet-conseil", "local", "kmu bfs gfs pwc", "SEO local Genève : cabinet de conseil|Local SEO Geneva for consulting firms|Lokale SEO Genf für Beratungsfirmen", "adapter les pages genevoises aux recherches B2B et preuves de proximité|adapting Geneva pages to B2B searches and proximity proof|Genfer Seiten auf B2B-Suchen und Nähe-Nachweise auszurichten"),
  t("seo-local-zurich-marche-germanophone", "local", "kmu bfs kof zhaw", "SEO Zurich : marché germanophone B2B|Zurich SEO for German-speaking B2B|SEO Zürich: deutschsprachiger B2B-Markt", "comprendre les attentes du marché zurichois et créer des pages précises|understanding Zurich expectations and creating precise pages|Sucherwartungen im Zürcher Markt zu verstehen"),
  t("seo-vaud-lausanne-pme-services", "local", "kmu bfs sge wuest", "SEO Vaud Lausanne : PME de services|Vaud Lausanne SEO for service SMEs|SEO Waadt Lausanne für Dienstleistungs-KMU", "structurer les pages autour de Lausanne, Vaud et des intentions locales|structuring pages around Lausanne, Vaud and local intent|Seiten rund um Lausanne, Waadt und lokale Intentionen zu strukturieren"),
  t("seo-tessin-multilingue-frontiere", "multilingual", "kmu bfs sge digital", "SEO Tessin : stratégie multilingue frontière|Ticino SEO: cross-border multilingual strategy|SEO Tessin: mehrsprachige Grenzstrategie", "traiter le Tessin comme un marché spécifique avec passerelles linguistiques|treating Ticino as a specific market with language bridges|das Tessin als Markt mit Sprachbrücken zu behandeln"),
  t("reporting-seo-direction-suisse", "measurement", "bfs pwc deloitte kpmg", "Reporting SEO direction : tableau suisse|SEO reporting for Swiss leadership|SEO-Reporting für Schweizer Führungsteams", "présenter la progression SEO avec indicateurs, risques et décisions|presenting SEO progress with indicators, risks and decisions|SEO-Fortschritt mit Kennzahlen, Risiken und Entscheidungen darzustellen"),
  t("core-web-vitals-site-suisse", "technical", "kmu zhaw pwc digital", "Core Web Vitals Suisse : vitesse utile|Swiss Core Web Vitals: useful speed|Core Web Vitals Schweiz: nützliche Geschwindigkeit", "lier performance, expérience mobile et crawl dans une priorité lisible|connecting performance, mobile experience and crawl in one priority|Performance, mobile Erfahrung und Crawl zu verbinden"),
  t("schema-service-sans-offre-chiffree", "technical", "kmu seco pwc deloitte", "Schema Service : données structurées sûres|Service schema: safe structured data|Service-Schema: sichere strukturierte Daten", "décrire une activité de service sans publier d'offre commerciale chiffrée|describing a service without publishing numbered commercial offers|eine Dienstleistung ohne bezifferte kommerzielle Angebote zu beschreiben"),
  t("pages-piliers-satellites-suisse", "foundation", "kmu bfs digital zhaw", "Pages piliers et satellites : cocon Suisse|Pillar and satellite pages for Swiss SEO|Pillar- und Satellitenseiten für Schweizer SEO", "choisir les pages qui portent l'autorité et celles qui répondent au long tail|choosing pages that carry authority and pages that answer long-tail questions|Autoritätsseiten und Long-Tail-Seiten zu bestimmen"),
  t("faq-seo-reponses-ia-generative", "ai-search", "digital zhaw kmu pwc", "FAQ SEO : réponses pour IA générative|SEO FAQ for generative AI answers|SEO-FAQ für generative KI-Antworten", "rédiger des réponses courtes, vérifiables et reliées à des sources|writing short, verifiable and sourced answers|kurze, prüfbare und belegte Antworten zu schreiben"),
  t("thought-leadership-linkedin-seo-suisse", "authority", "pwc deloitte kpmg digital", "Thought leadership Suisse : de LinkedIn au SEO|Swiss thought leadership: LinkedIn to SEO|Thought Leadership Schweiz: LinkedIn zu SEO", "réutiliser les idées d'experts dans des pages evergreen indexables|reusing expert ideas in evergreen indexable pages|Expertenideen in indexierbare Evergreen-Seiten zu übertragen"),
  t("digital-pr-backlinks-suisses", "authority", "sge digital gfs bak", "Digital PR Suisse : backlinks d'autorité|Swiss digital PR: authoritative backlinks|Digital PR Schweiz: autoritative Backlinks", "obtenir des mentions éditoriales grâce à données et analyses crédibles|earning editorial mentions through data and credible analysis|redaktionelle Erwähnungen durch Daten und Analyse zu gewinnen"),
  t("seo-export-entreprise-suisse", "multilingual", "sge seco kmu pwc", "SEO export Suisse : capter la demande étrangère|Swiss export SEO: capture foreign demand|Export-SEO Schweiz: Auslandnachfrage erfassen", "aligner pages marché, preuves locales et versions linguistiques|aligning market pages, local proof and language versions|Marktseiten, lokale Nachweise und Sprachversionen zu verbinden"),
  t("ymyl-eeat-finance-sante-droit-suisse", "authority", "kmu bfs pwc kpmg", "YMYL Suisse : E-E-A-T finance santé droit|Swiss YMYL: E-E-A-T for finance health law|YMYL Schweiz: E-E-A-T für Finanzen Gesundheit Recht", "sécuriser les contenus sensibles avec auteur, sources, limites et date|securing sensitive content with author, sources, limits and date|sensible Inhalte mit Autor, Quellen, Grenzen und Datum abzusichern"),
  t("gouvernance-contenu-ia-seo", "ai-search", "digital zhaw pwc deloitte", "Gouvernance contenu IA : SEO maîtrisé|AI content governance for controlled SEO|KI-Content-Governance für kontrollierte SEO", "organiser prompts, relecture humaine, sources et journal de décision|organizing prompts, human review, sources and decision logs|Prompts, menschliche Prüfung, Quellen und Entscheidungslog zu organisieren"),
  t("refresh-contenu-seo-suisse", "measurement", "kmu bfs pwc kof", "Refresh contenu SEO : maintenir la fraîcheur|SEO content refresh: keep freshness signals|SEO-Content-Refresh: Aktualität sichern", "mettre à jour les pages avec données, angles et liens internes|updating pages with data, angles and internal links|Seiten mit Daten, Winkeln und internen Links zu aktualisieren"),
  t("analyse-gap-concurrentiel-seo-suisse", "measurement", "bfs wuest bak gfs", "Gap concurrentiel SEO Suisse : méthode|Swiss SEO competitor gap analysis|SEO-Wettbewerbslücken Schweiz analysieren", "repérer sujets, preuves, formats et liens mieux couverts par les concurrents|finding topics, proof, formats and links competitors cover better|Themen, Nachweise, Formate und Links von Wettbewerbern zu finden"),
  t("indexation-nextjs-seo-suisse", "technical", "kmu digital zhaw pwc", "Indexation Next.js : SEO Suisse fiable|Next.js indexation for reliable Swiss SEO|Next.js-Indexierung für verlässliche Schweizer SEO", "aligner rendu statique, sitemap, canonicals et images stratégiques|aligning static rendering, sitemap, canonicals and strategic images|statisches Rendering, Sitemap, Canonicals und strategische Bilder auszurichten"),
  t("recherche-mots-cles-fr-de-suisse", "multilingual", "bfs kmu sge zhaw", "Mots-clés FR DE Suisse : intention locale|Swiss FR DE keywords: local intent|Schweizer FR-DE-Keywords: lokale Intention", "séparer traduction, vocabulaire métier et intention réelle par région|separating translation, industry vocabulary and real intent by region|Übersetzung, Fachvokabular und Suchintention nach Region zu trennen"),
  t("search-console-ga4-decision-seo", "measurement", "kmu pwc deloitte kpmg", "Search Console GA4 : décisions SEO|Search Console and GA4 for SEO decisions|Search Console und GA4 für SEO-Entscheide", "transformer impressions, clics et pages d'entrée en décisions éditoriales|turning impressions, clicks and landing pages into editorial decisions|Impressionen, Klicks und Einstiegsseiten in Entscheidungen zu übersetzen"),
  t("seo-conversion-leads-b2b-suisse", "conversion", "kmu pwc deloitte sge", "SEO conversion B2B Suisse : leads qualifiés|Swiss B2B SEO conversion: qualified leads|B2B-SEO Schweiz: qualifizierte Leads", "relier trafic organique, preuve de compétence et formulaire sobre|connecting organic traffic, proof of competence and a simple form|organischen Traffic, Kompetenznachweise und ein klares Formular zu verbinden"),
]

const ui = {
  fr: ["Réponse courte", "Place dans le cocon sémantique", "Méthode E-E-A-T", "Plan d'action opérationnel", "Maillage interne conseillé", "Sources suisses et liens d'autorité", "Checklist avant publication", "Versions linguistiques", "Questions fréquentes", "référence utile pour vérifier le contexte suisse et renforcer la crédibilité éditoriale"],
  en: ["Short answer", "Role in the semantic cocoon", "E-E-A-T method", "Operational action plan", "Recommended internal linking", "Swiss sources and authority links", "Pre-publication checklist", "Language versions", "Frequently asked questions", "useful reference to verify Swiss context and strengthen editorial credibility"],
  de: ["Kurzantwort", "Rolle im semantischen Kokon", "E-E-A-T-Methode", "Operativer Aktionsplan", "Empfohlene interne Verlinkung", "Schweizer Quellen und Autoritätslinks", "Checkliste vor der Veröffentlichung", "Sprachversionen", "Häufige Fragen", "nützliche Referenz, um den Schweizer Kontext zu prüfen und redaktionelle Glaubwürdigkeit zu stärken"],
}

function articleLink(topic, lang, anchor) {
  return `[${anchor}](/blog/${slugify(topic.title[lang])})`
}

function sourceLinks(topic, lang) {
  return topic.sources.map((id) => {
    const [labelRow, urlRow] = sourceRows[id]
    return `- [${pick(labelRow, lang)}](${pick(urlRow, lang)}) — ${ui[lang][9]}.`
  }).join("\n")
}

function translations(topic, lang) {
  return langs.filter((other) => other !== lang)
    .map((other) => `- [${topic.title[other]}](/blog/${slugify(topic.title[other])})`).join("\n")
}

function body(topic, index, lang) {
  const [answer, cocon, method, action, links, sources, checklist, versions, faq] = ui[lang]
  const central = topics[0]
  const cluster = topics.find((item) => item.cluster === topic.cluster) ?? central
  const prev = topics[(index + topics.length - 1) % topics.length]
  const next = topics[(index + 1) % topics.length]
  const linkCentral = articleLink(central, lang, lang === "de" ? "SEO Schweiz für KMU" : lang === "en" ? "Swiss SEO for SMEs" : "SEO Suisse pour PME")
  const linkCluster = articleLink(cluster, lang, lang === "de" ? "zentrale Cluster-Seite" : lang === "en" ? "central cluster page" : "page centrale du cluster")

  if (lang === "fr") return `## ${answer}

Cet article explique comment ${topic.focus.fr}. L'objectif n'est pas d'ajouter du contenu pour remplir un blog, mais de créer une page utile, reliée à un cocon sémantique et appuyée par des références vérifiables. Pour SEO-True, ce sujet complète ${linkCentral} et aide une PME, un cabinet de conseil ou un bureau d'étude à transformer son expertise en visibilité durable.

Une page performante répond à une intention claire, cite des sources de confiance, montre une méthode et oriente le lecteur vers l'étape suivante. Cette combinaison est lisible par Google, par les moteurs IA et par un décideur humain qui veut comprendre pourquoi la page existe.

## ${cocon}

Dans le cocon SEO-True, ce sujet appartient au cluster **${topic.cluster}**. Il renvoie vers ${linkCluster}, puis vers deux articles proches pour guider la lecture. Ce maillage évite les pages isolées : chaque article reçoit un rôle, une intention et des ancres cohérentes.

Le principe E-E-A-T se voit dans le parcours : l'expérience est portée par la méthode opérationnelle, l'expertise par le vocabulaire métier, l'autorité par les sources suisses, et la confiance par des limites claires. Une page qui répète seulement un mot-clé ne suffit plus.

## ${method}

- **Expérience** : décrire les situations réelles où le sujet bloque la croissance organique.
- **Expertise** : expliquer les critères de décision, les arbitrages SEO et les erreurs à éviter.
- **Autorité** : relier le propos à des sources institutionnelles, cabinets de conseil ou bureaux d'étude reconnus.
- **Confiance** : dater la page, éviter les promesses vagues et garder une recommandation applicable.

Cette structure aide aussi les moteurs de réponse. Une IA cite plus facilement une page qui contient une réponse courte, des définitions nettes, des listes contrôlables et des liens externes sérieux.

## ${action}

1. Cartographier l'intention principale et trois intentions secondaires.
2. Choisir une page pilier, puis placer cet article comme satellite ou guide de méthode.
3. Ajouter deux liens internes contextuels avec des ancres naturelles.
4. Citer au moins deux sources suisses adaptées au secteur.
5. Terminer par une checklist qui permet au lecteur de vérifier l'application.

La priorité est de créer une page que l'on peut défendre devant un dirigeant : pourquoi elle existe, quel problème elle résout, quelles preuves elle apporte et quelle page elle soutient dans le cocon.

## ${links}

- ${articleLink(central, lang, "guide SEO Suisse pour PME")} : point d'entrée du cocon.
- ${articleLink(cluster, lang, "page pilier du cluster " + topic.cluster)} : consolidation de l'autorité thématique.
- ${articleLink(prev, lang, "article précédent du parcours")} : lecture complémentaire en amont.
- ${articleLink(next, lang, "article suivant du parcours")} : étape suivante du parcours.

Les ancres doivent rester descriptives. Une bonne ancre annonce le contenu de la page cible sans sur-optimisation répétitive. C'est particulièrement important pour un site multilingue : l'ancre française ne doit pas être une traduction mécanique d'une ancre anglaise ou allemande.

## ${sources}

${sourceLinks(topic, lang)}

Ces liens externes ne remplacent pas l'analyse. Ils appuient le contexte suisse, montrent que l'article ne flotte pas dans le vide et donnent au lecteur des points de vérification indépendants.

Pour transformer cette base en actif SEO durable, relisez la page comme un parcours de décision. Le premier écran doit clarifier la promesse éditoriale, le corps doit prouver la compétence, les liens internes doivent ouvrir la suite logique, et les sources doivent confirmer le contexte. Cette discipline évite les contenus interchangeables et donne à chaque page une fonction mesurable dans l'architecture globale.

## ${checklist}

- Une seule intention principale est visible dès le titre.
- Le lien vers la page pilier est placé dans un paragraphe utile.
- Les sources externes sont pertinentes pour la Suisse ou pour le secteur.
- Le contenu ne publie aucune information commerciale chiffrée.
- Les versions FR, EN et DE pointent entre elles avec des liens lisibles.

## ${versions}

${translations(topic, lang)}

## ${faq}

### Pourquoi ce sujet aide-t-il le SEO suisse ?

Parce qu'il relie une intention métier à un contexte local vérifiable. Cette combinaison réduit la distance entre le contenu, les besoins du décideur et les signaux d'autorité attendus par les moteurs.

### Combien de liens internes faut-il ajouter ?

Deux à quatre liens internes suffisent si les ancres sont utiles. Le plus important est de relier la page à son pilier, à un article précédent et à une étape suivante du parcours.

### Faut-il citer uniquement des sources fédérales ?

Non. Les sources fédérales donnent un socle de confiance, mais les cabinets de conseil, bureaux d'étude, écoles et associations économiques ajoutent souvent des angles sectoriels plus précis.`

  if (lang === "en") return `## ${answer}

This article explains how to ${topic.focus.en}. The goal is not to fill a blog with extra pages, but to create a useful asset connected to a semantic cocoon and supported by verifiable references. For SEO-True, this topic strengthens ${linkCentral} and helps Swiss SMEs, consulting firms and research teams turn expertise into durable organic visibility.

A strong page answers one clear intent, cites trustworthy sources, shows a method and guides the reader to the next step. That combination is easier for Google, AI search systems and human decision-makers to understand.

## ${cocon}

In the SEO-True cocoon, this article belongs to the **${topic.cluster}** cluster. It links back to ${linkCluster}, then connects to two neighbouring articles to create a clear path. That prevents orphan pages and gives each article a precise job.

E-E-A-T becomes visible in the structure: experience through operational situations, expertise through decision criteria, authority through Swiss sources, and trust through clear limits. A page that simply repeats a keyword is weak; it has to prove why its information can be trusted.

## ${method}

- **Experience**: describe real situations where the issue blocks organic growth.
- **Expertise**: explain decision criteria, SEO trade-offs and mistakes to avoid.
- **Authority**: connect the argument to Swiss institutions, consulting firms or recognized research sources.
- **Trust**: date the page, avoid vague claims and keep recommendations actionable.

This structure also helps answer engines. AI systems can reuse a page more easily when it contains a concise answer, clear definitions, controlled lists and serious external references.

## ${action}

1. Map the primary intent and three secondary intents.
2. Choose the pillar page, then place this article as a satellite or method guide.
3. Add two contextual internal links with natural anchors.
4. Cite at least two Swiss sources relevant to the sector.
5. Finish with a checklist that lets the reader verify implementation.

The page should be defensible in front of a leadership team: why it exists, which problem it solves, which proof it brings and which page it supports inside the cocoon.

## ${links}

- ${articleLink(central, lang, "Swiss SEO for SMEs")} : cocoon entry point.
- ${articleLink(cluster, lang, "pillar page for the " + topic.cluster + " cluster")} : topical authority consolidation.
- ${articleLink(prev, lang, "previous article in the path")} : complementary upstream reading.
- ${articleLink(next, lang, "next article in the path")} : next step in the path.

Anchors should remain descriptive. A good anchor previews the target page without repeating the same optimized phrase everywhere. This matters even more on multilingual sites where each market uses different search language.

## ${sources}

${sourceLinks(topic, lang)}

These external links are not decoration. They support the Swiss context, show that the article is grounded, and give readers independent verification points.

To turn this base into a durable SEO asset, review the page as a decision path. The first screen should clarify the editorial promise, the body should prove competence, internal links should open the logical next step, and sources should confirm the context. This discipline avoids interchangeable content and gives every page a measurable function in the broader architecture.

## ${checklist}

- One primary intent is visible from the title.
- The pillar link appears inside a useful paragraph.
- External sources are relevant to Switzerland or the sector.
- The content publishes no numbered commercial offer.
- FR, EN and DE versions link to one another with readable anchors.

## ${versions}

${translations(topic, lang)}

## ${faq}

### Why does this topic help Swiss SEO?

Because it connects a business intent with verifiable local context. That combination reduces the gap between content, decision-maker needs and the authority signals search systems expect.

### How many internal links should be added?

Two to four internal links are enough when anchors are useful. The priority is to connect the page to its pillar, one previous article and one next step.

### Should every source be federal?

No. Federal sources provide a trust base, while consulting firms, research offices, schools and economic organizations often add more precise sector angles.`

  return `## ${answer}

Dieser Artikel zeigt, wie man ${topic.focus.de}. Ziel ist nicht, einen Blog künstlich zu füllen, sondern eine nützliche Seite zu schaffen, die in einen semantischen Kokon eingebunden ist und durch prüfbare Quellen gestützt wird. Für SEO-True ergänzt dieses Thema ${linkCentral} und hilft Schweizer KMU, Beratungen und Studienbüros, Expertise in nachhaltige organische Sichtbarkeit zu übersetzen.

Eine starke Seite beantwortet eine konkrete Suchintention, nennt verlässliche Quellen, zeigt eine Methode und führt zum nächsten sinnvollen Schritt. So wird der Inhalt für Google, KI-Suchsysteme und menschliche Entscheider leichter verständlich.

## ${cocon}

Im SEO-True-Kokon gehört dieses Thema zum Cluster **${topic.cluster}**. Es verweist auf ${linkCluster} und verbindet sich mit zwei benachbarten Artikeln. Dadurch entstehen keine isolierten Seiten: Jeder Artikel hat eine Aufgabe, eine Intention und passende Anker.

E-E-A-T wird in der Struktur sichtbar: Erfahrung über reale Situationen, Fachwissen über Entscheidungskriterien, Autorität über Schweizer Quellen und Vertrauen über klare Grenzen. Eine Seite, die nur ein Keyword wiederholt, reicht nicht aus.

## ${method}

- **Erfahrung**: reale Situationen beschreiben, in denen das Thema organisches Wachstum blockiert.
- **Fachwissen**: Entscheidungskriterien, SEO-Abwägungen und typische Fehler erklären.
- **Autorität**: Aussagen mit Schweizer Institutionen, Beratungen oder anerkannten Studienquellen verbinden.
- **Vertrauen**: Seite datieren, vage Behauptungen vermeiden und Empfehlungen umsetzbar halten.

Diese Struktur hilft auch Antwortmaschinen. KI-Systeme nutzen Seiten eher, wenn sie kurze Antworten, klare Definitionen, kontrollierbare Listen und seriöse externe Referenzen enthalten.

## ${action}

1. Hauptintention und drei Nebenintentionen erfassen.
2. Eine Pillar-Seite wählen und diesen Artikel als Satellit oder Methodenleitfaden einordnen.
3. Zwei kontextuelle interne Links mit natürlichen Ankern setzen.
4. Mindestens zwei passende Schweizer Quellen zitieren.
5. Mit einer Checkliste abschließen, die die Umsetzung prüfbar macht.

Die Seite muss vor einer Geschäftsleitung erklärbar sein: Warum existiert sie, welches Problem löst sie, welche Nachweise bringt sie und welche Seite stärkt sie im Kokon?

## ${links}

- ${articleLink(central, lang, "SEO Schweiz für KMU")} : Einstieg in den Kokon.
- ${articleLink(cluster, lang, "Pillar-Seite des Clusters " + topic.cluster)} : Bündelung der thematischen Autorität.
- ${articleLink(prev, lang, "vorheriger Artikel im Pfad")} : ergänzende Vorlektüre.
- ${articleLink(next, lang, "nächster Artikel im Pfad")} : nächster Schritt im Pfad.

Anker müssen beschreibend bleiben. Ein guter Anker erklärt die Zielseite, ohne dieselbe Phrase überall zu wiederholen. Das ist bei mehrsprachigen Seiten besonders wichtig, weil jeder Markt andere Suchformulierungen nutzt.

## ${sources}

${sourceLinks(topic, lang)}

Diese externen Links ersetzen keine Analyse. Sie stützen den Schweizer Kontext, zeigen redaktionelle Verankerung und geben Lesern unabhängige Prüfpunkte.

Um diese Basis in ein dauerhaftes SEO-Asset zu verwandeln, prüfen Sie die Seite als Entscheidungsweg. Der erste Bildschirm muss das redaktionelle Versprechen klären, der Hauptteil muss Kompetenz belegen, interne Links müssen den nächsten logischen Schritt öffnen, und Quellen müssen den Kontext bestätigen. Diese Disziplin verhindert austauschbare Inhalte und gibt jeder Seite eine messbare Funktion in der Gesamtarchitektur.

Besonders in der Schweiz ist diese Präzision wichtig, weil Suchverhalten, Sprache und Vertrauenssignale je nach Region variieren. Eine gute Seite macht diese Unterschiede sichtbar, ohne die Architektur zu verkomplizieren.

## ${checklist}

- Eine Hauptintention ist bereits im Titel sichtbar.
- Der Link zur Pillar-Seite steht in einem nützlichen Absatz.
- Externe Quellen passen zur Schweiz oder zum Sektor.
- Der Inhalt veröffentlicht kein beziffertes kommerzielles Angebot.
- FR-, EN- und DE-Versionen verlinken einander mit lesbaren Ankern.

## ${versions}

${translations(topic, lang)}

## ${faq}

### Warum hilft dieses Thema der Schweizer SEO?

Weil es eine geschäftliche Suchintention mit überprüfbarem lokalem Kontext verbindet. Diese Kombination verkleinert die Lücke zwischen Inhalt, Entscheiderbedarf und erwarteten Autoritätssignalen.

### Wie viele interne Links sind sinnvoll?

Zwei bis vier interne Links reichen aus, wenn die Anker nützlich sind. Wichtig sind die Verbindung zur Pillar-Seite, ein vorheriger Artikel und ein nächster Schritt.

### Müssen alle Quellen vom Bund stammen?

Nein. Bundesquellen schaffen eine Vertrauensbasis, während Beratungen, Studienbüros, Hochschulen und Wirtschaftsorganisationen oft präzisere Branchenwinkel liefern.`
}

function meta(topic, lang) {
  const row = {
    fr: `Méthode SEO suisse pour ${topic.focus.fr}. Cocon sémantique, E-E-A-T, maillage interne et sources vérifiables.`,
    en: `Swiss SEO method for ${topic.focus.en}. Semantic cocoon, E-E-A-T, internal linking and verifiable sources.`,
    de: `Schweizer SEO-Methode, um ${topic.focus.de}. Semantischer Kokon, E-E-A-T, interne Links und Quellen.`,
  }[lang]
  return row.length > 158 ? `${row.slice(0, 155).replace(/\s+\S*$/, "")}...` : row
}

function faq(topic, lang) {
  const q1 = { fr: `Pourquoi ${topic.title.fr} mérite-t-il une page dédiée ?`, en: `Why does ${topic.title.en} deserve a dedicated page?`, de: `Warum verdient ${topic.title.de} eine eigene Seite?` }
  const a1 = { fr: "Parce que le sujet répond à une intention précise et soutient le cocon SEO suisse sans cannibaliser les autres pages.", en: "Because it answers a specific intent and supports the Swiss SEO cocoon without cannibalizing other pages.", de: "Weil das Thema eine konkrete Intention beantwortet und den Schweizer SEO-Kokon stärkt, ohne andere Seiten zu kannibalisieren." }
  const q2 = { fr: "Comment vérifier la qualité E-E-A-T ?", en: "How do you check E-E-A-T quality?", de: "Wie prüft man E-E-A-T-Qualität?" }
  const a2 = { fr: "Contrôlez la présence d'une méthode, d'un auteur identifiable, de sources fiables, d'une date et de liens internes cohérents.", en: "Check for a method, identifiable author, reliable sources, date, and coherent internal links.", de: "Prüfen Sie Methode, erkennbaren Autor, verlässliche Quellen, Datum und kohärente interne Links." }
  const q3 = { fr: "Faut-il créer les trois langues en même temps ?", en: "Should all three languages be created together?", de: "Sollten alle drei Sprachen gleichzeitig erstellt werden?" }
  const a3 = { fr: "Oui si le marché est réellement multilingue. Les versions doivent être adaptées, pas seulement traduites.", en: "Yes when the market is truly multilingual. Versions should be adapted, not merely translated.", de: "Ja, wenn der Markt wirklich mehrsprachig ist. Die Versionen sollten angepasst und nicht nur übersetzt werden." }
  return [{ question: q1[lang], answer: a1[lang] }, { question: q2[lang], answer: a2[lang] }, { question: q3[lang], answer: a3[lang] }]
}

function makeArticle(topic, index, lang, id) {
  return {
    id,
    title: topic.title[lang],
    seoTitle: topic.title[lang],
    translationKey: `${SENTINEL}-${topic.key}`,
    category: "seo-suisse",
    status: "published",
    lang,
    keywords: `${SENTINEL}, ${topic.key}, swiss seo, seo suisse, schweiz seo, semantic cocoon, eeat`,
    meta: meta(topic, lang),
    image: `/blog/seo-true-swiss-cocon/${topic.key}.png`,
    body: body(topic, index, lang),
    date: DATE,
    updatedDate: DATE,
    views: 0,
    faq: faq(topic, lang),
  }
}

const generatedImages = fs.readdirSync(sourceDir).filter((file) => /\.(png|jpe?g|webp)$/i.test(file))
  .map((file) => ({ full: path.join(sourceDir, file), mtime: fs.statSync(path.join(sourceDir, file)).mtimeMs }))
  .sort((a, b) => a.mtime - b.mtime)
if (generatedImages.length < topics.length) throw new Error(`Need ${topics.length} generated images, found ${generatedImages.length}.`)

fs.mkdirSync(IMAGE_DEST, { recursive: true })
topics.forEach((topic, index) => fs.copyFileSync(generatedImages[index].full, path.join(IMAGE_DEST, `${topic.key}.png`)))

const existing = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"))
const cleaned = existing.filter((article) => !(article.keywords || "").includes(SENTINEL))
const maxId = Math.max(...cleaned.map((article) => Number(article.id) || 0))
let nextId = maxId + 1
const additions = []
topics.forEach((topic, index) => langs.forEach((lang) => additions.push(makeArticle(topic, index, lang, nextId++))))
fs.writeFileSync(DATA_PATH, `${JSON.stringify([...cleaned, ...additions], null, 2)}\n`, "utf8")

console.log(JSON.stringify({ sentinel: SENTINEL, topics: topics.length, articlesAdded: additions.length, imageDir: IMAGE_DEST, firstId: maxId + 1, lastId: nextId - 1 }, null, 2))
