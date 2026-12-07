import fs from "node:fs"
import path from "node:path"

const SENTINEL = "seo-true-benelux-cocon-20260629"
const ROOT = process.cwd()
const DATA_PATH = path.join(ROOT, "lib", "articles-data.json")
const IMAGE_DIR = path.join(ROOT, "public", "blog", "seo-true-benelux-cocon")
const DATE = "2026-06-29"
const langs = ["fr", "en", "de", "nl"]
const ix = { fr: 0, en: 1, de: 2, nl: 3 }
const p = (row, lang) => row.split("|")[ix[lang]]
const m = (row) => ({ fr: p(row, "fr"), en: p(row, "en"), de: p(row, "de"), nl: p(row, "nl") })
const topic = (key, cluster, sources, title, focus) => ({ key, cluster, sources: sources.split(" "), title: m(title), focus: m(focus) })

function slugify(title) {
  return title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "").replace(/[\s]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "")
}

const sources = {
  business: ["Business.gov.nl|Business.gov.nl|Business.gov.nl|Business.gov.nl", "https://business.gov.nl/|https://business.gov.nl/|https://business.gov.nl/|https://business.gov.nl/"],
  rvo: ["Netherlands Enterprise Agency|Netherlands Enterprise Agency|Netherlands Enterprise Agency|Rijksdienst voor Ondernemend Nederland", "https://english.rvo.nl/|https://english.rvo.nl/|https://english.rvo.nl/|https://english.rvo.nl/"],
  cbs: ["Statistics Netherlands|Statistics Netherlands|Statistics Netherlands|Centraal Bureau voor de Statistiek", "https://www.cbs.nl/en-gb|https://www.cbs.nl/en-gb|https://www.cbs.nl/en-gb|https://www.cbs.nl/en-gb"],
  kvk: ["Chambre de commerce néerlandaise|Dutch Chamber of Commerce|Niederländische Handelskammer|Kamer van Koophandel", "https://www.kvk.nl/en/|https://www.kvk.nl/en/|https://www.kvk.nl/en/|https://www.kvk.nl/en/"],
  gov: ["Government.nl|Government.nl|Government.nl|Government.nl", "https://www.government.nl/|https://www.government.nl/|https://www.government.nl/|https://www.government.nl/"],
  digital: ["Netherlands Digital Government|Netherlands Digital Government|Netherlands Digital Government|Nederlandse digitale overheid", "https://www.nldigitalgovernment.nl/|https://www.nldigitalgovernment.nl/|https://www.nldigitalgovernment.nl/|https://www.nldigitalgovernment.nl/"],
  acm: ["Autorité néerlandaise consommateurs et marchés|Netherlands Authority for Consumers and Markets|Niederländische Behörde für Verbraucher und Märkte|Autoriteit Consument & Markt", "https://www.acm.nl/en|https://www.acm.nl/en|https://www.acm.nl/en|https://www.acm.nl/en"],
  dnb: ["De Nederlandsche Bank|De Nederlandsche Bank|De Nederlandsche Bank|De Nederlandsche Bank", "https://www.dnb.nl/en/|https://www.dnb.nl/en/|https://www.dnb.nl/en/|https://www.dnb.nl/en/"],
  port: ["Port of Rotterdam|Port of Rotterdam|Port of Rotterdam|Port of Rotterdam", "https://www.portofrotterdam.com/en|https://www.portofrotterdam.com/en|https://www.portofrotterdam.com/en|https://www.portofrotterdam.com/en"],
  tno: ["TNO|TNO|TNO|TNO", "https://www.tno.nl/en/|https://www.tno.nl/en/|https://www.tno.nl/en/|https://www.tno.nl/en/"],
  pwcnl: ["PwC Netherlands|PwC Netherlands|PwC Netherlands|PwC Nederland", "https://www.pwc.nl/en.html|https://www.pwc.nl/en.html|https://www.pwc.nl/en.html|https://www.pwc.nl/en.html"],
  deloittenl: ["Deloitte Netherlands|Deloitte Netherlands|Deloitte Netherlands|Deloitte Nederland", "https://www.deloitte.com/nl/en.html|https://www.deloitte.com/nl/en.html|https://www.deloitte.com/nl/en.html|https://www.deloitte.com/nl/en.html"],
  kpmgnl: ["KPMG Netherlands|KPMG Netherlands|KPMG Netherlands|KPMG Nederland", "https://kpmg.com/nl/en/insights.html|https://kpmg.com/nl/en/insights.html|https://kpmg.com/nl/en/insights.html|https://kpmg.com/nl/en/insights.html"],
  swiss: ["Portail PME de la Confédération|Swiss SME portal|KMU-Portal des Bundes|Swiss SME portal", "https://www.kmu.admin.ch/kmu/fr/home.html|https://www.kmu.admin.ch/kmu/en/home.html|https://www.kmu.admin.ch/kmu/de/home.html|https://www.kmu.admin.ch/kmu/en/home.html"],
  sge: ["Switzerland Global Enterprise|Switzerland Global Enterprise|Switzerland Global Enterprise|Switzerland Global Enterprise", "https://www.s-ge.com/fr|https://www.s-ge.com/en|https://www.s-ge.com/de|https://www.s-ge.com/en"],
}

const topics = [
  topic("international-seo-netherlands-market-entry", "strategy", "business rvo cbs pwcnl", "SEO international Pays-Bas : entrer sur le marché|International SEO Netherlands: market entry|Internationales SEO Niederlande: Markteintritt|Internationale SEO Nederland: marktintroductie", "préparer une entrée organique crédible sur le marché néerlandais|preparing credible organic entry into the Dutch market|einen glaubwürdigen organischen Markteintritt in den Niederlanden vorzubereiten|een geloofwaardige organische marktintroductie in Nederland voor te bereiden"),
  topic("dutch-seo-keyword-research", "strategy", "cbs kvk business deloittenl", "Mots-clés SEO néerlandais : intention locale|Dutch SEO keyword research: local intent|Niederländische SEO-Keywords: lokale Intention|Nederlandse SEO-keywords: lokale intentie", "séparer traduction, vocabulaire local et demande réelle|separating translation, local vocabulary and real demand|Übersetzung, lokale Begriffe und echte Nachfrage zu trennen|vertaling, lokaal woordgebruik en echte vraag te scheiden"),
  topic("hreflang-fr-en-de-nl", "technical", "digital business swiss tno", "Hreflang FR EN DE NL : méthode fiable|Hreflang FR EN DE NL: reliable method|Hreflang FR EN DE NL: verlässliche Methode|Hreflang FR EN DE NL: betrouwbare methode", "relier quatre langues sans créer de signaux contradictoires|linking four languages without conflicting signals|vier Sprachen ohne widersprüchliche Signale zu verbinden|vier talen te koppelen zonder tegenstrijdige signalen"),
  topic("benelux-semantic-cocoon", "architecture", "business cbs pwcnl deloittenl", "Cocon sémantique Benelux : structure SEO|Benelux semantic cocoon: SEO structure|Semantischer Kokon Benelux: SEO-Struktur|Benelux semantische cocon: SEO-structuur", "organiser des pages piliers et satellites pour le Benelux|organizing pillar and satellite pages for Benelux SEO|Pillar- und Satellitenseiten für die Benelux-SEO zu ordnen|pijler- en satellietpagina's voor Benelux-SEO te organiseren"),
  topic("dutch-eeat-b2b-trust", "authority", "kvk pwcnl deloittenl kpmgnl", "E-E-A-T B2B Pays-Bas : preuves de confiance|Dutch B2B E-E-A-T: trust proof|B2B E-E-A-T Niederlande: Vertrauensnachweise|B2B E-E-A-T Nederland: bewijs van vertrouwen", "rendre l'expertise B2B vérifiable pour un décideur néerlandais|making B2B expertise verifiable for Dutch decision makers|B2B-Expertise für niederländische Entscheider prüfbar zu machen|B2B-expertise controleerbaar te maken voor Nederlandse beslissers"),
  topic("local-seo-amsterdam-consulting", "local", "business kvk cbs pwcnl", "SEO local Amsterdam : cabinets et services|Local SEO Amsterdam for consulting firms|Lokale SEO Amsterdam für Beratung|Lokale SEO Amsterdam voor consultancy", "adapter les pages locales aux recherches de services à Amsterdam|adapting local pages to Amsterdam service searches|lokale Seiten auf Dienstleistungssuchen in Amsterdam auszurichten|lokale pagina's af te stemmen op dienstenzoekopdrachten in Amsterdam"),
  topic("rotterdam-logistics-seo", "local", "port rvo cbs tno", "SEO Rotterdam logistique : visibilité export|Rotterdam logistics SEO: export visibility|SEO Rotterdam Logistik: Export-Sichtbarkeit|SEO Rotterdam logistiek: exportzichtbaarheid", "connecter logistique, export et recherche organique|connecting logistics, export and organic search|Logistik, Export und organische Suche zu verbinden|logistiek, export en organisch zoeken te verbinden"),
  topic("ecommerce-seo-netherlands", "conversion", "business acm cbs kvk", "E-commerce SEO Pays-Bas : catégories utiles|Ecommerce SEO Netherlands: useful categories|E-Commerce SEO Niederlande: nützliche Kategorien|E-commerce SEO Nederland: nuttige categorieën", "structurer des catégories qui répondent à l'intention d'achat sans contenu mince|structuring categories that answer purchase intent without thin content|Kategorien für Kaufintention ohne dünne Inhalte zu strukturieren|categorieën te structureren die koopintentie beantwoorden zonder dunne content"),
  topic("b2b-saas-seo-benelux", "conversion", "kvk tno pwcnl deloittenl", "SEO SaaS B2B Benelux : acquisition organique|B2B SaaS SEO Benelux: organic acquisition|B2B-SaaS-SEO Benelux: organische Akquise|B2B SaaS SEO Benelux: organische acquisitie", "relier produit, cas d'usage et recherche organique|connecting product, use cases and organic search|Produkt, Anwendungsfälle und organische Suche zu verbinden|product, use cases en organisch zoeken te verbinden"),
  topic("ai-search-citations-dutch-market", "ai-search", "digital tno pwcnl kpmgnl", "Recherche IA Pays-Bas : devenir citable|AI search Netherlands: become citable|KI-Suche Niederlande: zitierfähig werden|AI-zoekresultaten Nederland: citeerbaar worden", "créer des réponses sourcées que les moteurs IA peuvent comprendre|creating sourced answers AI engines can understand|belegte Antworten zu erstellen, die KI-Suchsysteme verstehen|onderbouwde antwoorden te maken die AI-zoekmachines begrijpen"),
  topic("service-schema-netherlands", "technical", "business kvk acm digital", "Schema Service Pays-Bas : données structurées|Service schema Netherlands: structured data|Service-Schema Niederlande: strukturierte Daten|Service schema Nederland: gestructureerde data", "décrire les services sans ambiguïté dans les données structurées|describing services clearly in structured data|Dienstleistungen in strukturierten Daten eindeutig zu beschreiben|diensten duidelijk te beschrijven in gestructureerde data"),
  topic("nextjs-multilingual-indexation", "technical", "digital tno business swiss", "Indexation Next.js multilingue : FR EN DE NL|Next.js multilingual indexation: FR EN DE NL|Mehrsprachige Next.js-Indexierung: FR EN DE NL|Next.js meertalige indexatie: FR EN DE NL", "aligner rendu statique, sitemaps et canonicals multilingues|aligning static rendering, sitemaps and multilingual canonicals|statisches Rendering, Sitemaps und mehrsprachige Canonicals auszurichten|statische rendering, sitemaps en meertalige canonicals af te stemmen"),
  topic("ai-translation-governance-seo", "ai-search", "digital tno pwcnl deloittenl", "Gouvernance traduction IA : SEO multilingue|AI translation governance for SEO|KI-Übersetzungsgovernance für SEO|AI-vertaalgovernance voor SEO", "superviser les traductions IA avec sources et relecture humaine|supervising AI translations with sources and human review|KI-Übersetzungen mit Quellen und menschlicher Prüfung zu steuern|AI-vertalingen te sturen met bronnen en menselijke review"),
  topic("dutch-authority-links-eeat", "authority", "business rvo cbs kvk", "Liens d'autorité néerlandais et E-E-A-T|Dutch authority links and E-E-A-T|Niederländische Autoritätslinks und E-E-A-T|Nederlandse autoriteitslinks en E-E-A-T", "utiliser des références publiques sans transformer l'article en annuaire|using public references without making a directory page|öffentliche Referenzen zu nutzen, ohne eine Linkliste zu bauen|publieke referenties te gebruiken zonder een linklijst te maken"),
  topic("digital-pr-benelux-backlinks", "authority", "rvo port tno kpmgnl", "Digital PR Benelux : backlinks crédibles|Benelux digital PR: credible backlinks|Digital PR Benelux: glaubwürdige Backlinks|Digital PR Benelux: geloofwaardige backlinks", "gagner des mentions éditoriales grâce aux données et analyses|earning editorial mentions through data and analysis|redaktionelle Erwähnungen durch Daten und Analyse zu gewinnen|redactionele vermeldingen te verdienen met data en analyse"),
  topic("search-console-indexation-multilingual", "measurement", "digital business swiss cbs", "Search Console : indexation multilingue|Search Console for multilingual indexation|Search Console für mehrsprachige Indexierung|Search Console voor meertalige indexatie", "suivre crawl, sitemap et couverture par version linguistique|tracking crawl, sitemap and coverage per language version|Crawl, Sitemap und Abdeckung je Sprachversion zu verfolgen|crawl, sitemap en dekking per taalversie te volgen"),
  topic("ga4-seo-reporting-benelux", "measurement", "cbs pwcnl deloittenl kpmgnl", "Reporting GA4 SEO Benelux : décisions utiles|GA4 SEO reporting Benelux: useful decisions|GA4-SEO-Reporting Benelux: nützliche Entscheidungen|GA4 SEO-rapportage Benelux: bruikbare beslissingen", "transformer données SEO et analytics en décisions de direction|turning SEO and analytics data into leadership decisions|SEO- und Analytics-Daten in Führungsentscheidungen zu übersetzen|SEO- en analyticsdata om te zetten in managementbeslissingen"),
  topic("core-web-vitals-netherlands", "technical", "digital tno business pwcnl", "Core Web Vitals Pays-Bas : vitesse utile|Core Web Vitals Netherlands: useful speed|Core Web Vitals Niederlande: nützliche Geschwindigkeit|Core Web Vitals Nederland: nuttige snelheid", "prioriser vitesse mobile, UX et crawl sans perdre le sens métier|prioritizing mobile speed, UX and crawl without losing business context|Mobile Speed, UX und Crawl mit Geschäftskontext zu priorisieren|mobiele snelheid, UX en crawl te prioriteren zonder zakelijke context te verliezen"),
  topic("dutch-b2b-seo-conversion", "conversion", "kvk cbs pwcnl deloittenl", "Conversion SEO B2B Pays-Bas : leads qualifiés|Dutch B2B SEO conversion: qualified leads|B2B-SEO-Konversion Niederlande: qualifizierte Leads|B2B SEO-conversie Nederland: gekwalificeerde leads", "relier trafic organique, preuve et demande commerciale qualifiée|connecting organic traffic, proof and qualified commercial demand|organischen Traffic, Nachweise und qualifizierte Nachfrage zu verbinden|organisch verkeer, bewijs en gekwalificeerde vraag te verbinden"),
  topic("thought-leadership-dutch-english-seo", "authority", "tno pwcnl deloittenl kpmgnl", "Thought leadership NL EN : transformer l'expertise|Dutch-English thought leadership for SEO|Thought Leadership NL EN für SEO|Thought leadership NL EN voor SEO", "convertir les idées d'experts en actifs SEO evergreen|turning expert ideas into evergreen SEO assets|Expertenideen in Evergreen-SEO-Assets zu übertragen|expertideeën om te zetten in evergreen SEO-assets"),
  topic("competitor-gap-netherlands-seo", "measurement", "cbs kvk pwcnl kpmgnl", "Gap concurrentiel SEO Pays-Bas : méthode|Dutch SEO competitor gap analysis|SEO-Wettbewerbslücken Niederlande analysieren|SEO-concurrentiegap Nederland analyseren", "repérer les sujets, preuves et formats que les concurrents couvrent mieux|finding topics, proof and formats competitors cover better|Themen, Nachweise und Formate zu finden, die Wettbewerber besser abdecken|onderwerpen, bewijs en formats te vinden die concurrenten beter afdekken"),
  topic("multilingual-content-refresh", "measurement", "business cbs digital swiss", "Refresh contenu multilingue : garder la fraîcheur|Multilingual content refresh: keep freshness|Mehrsprachiger Content-Refresh: Aktualität sichern|Meertalige content refresh: actualiteit behouden", "mettre à jour quatre langues sans casser le maillage|updating four languages without breaking internal links|vier Sprachen zu aktualisieren, ohne interne Links zu brechen|vier talen bij te werken zonder interne links te breken"),
  topic("faq-generative-ai-dutch-seo", "ai-search", "digital tno business pwcnl", "FAQ SEO néerlandaise : réponses pour IA|Dutch SEO FAQ for generative AI|Niederländische SEO-FAQ für generative KI|Nederlandse SEO-FAQ voor generatieve AI", "rédiger des réponses courtes, sourcées et réutilisables|writing short sourced reusable answers|kurze, belegte und wiederverwendbare Antworten zu schreiben|korte, onderbouwde en herbruikbare antwoorden te schrijven"),
  topic("product-led-seo-benelux", "conversion", "kvk tno deloittenl pwcnl", "Product-led SEO Benelux : contenu par usage|Product-led SEO Benelux: use-case content|Product-led SEO Benelux: Inhalte nach Use Case|Product-led SEO Benelux: content per use case", "faire partir le contenu des usages réels du produit|building content from real product use cases|Inhalte aus realen Produktnutzungen abzuleiten|content te bouwen vanuit echte productcases"),
  topic("multilingual-url-architecture-nl", "architecture", "digital business swiss tno", "Architecture URL multilingue : dossiers ou pays|Multilingual URL architecture: folders or markets|Mehrsprachige URL-Architektur: Ordner oder Märkte|Meertalige URL-architectuur: mappen of markten", "choisir une structure URL claire pour quatre langues|choosing a clear URL structure for four languages|eine klare URL-Struktur für vier Sprachen zu wählen|een duidelijke URL-structuur voor vier talen te kiezen"),
  topic("dutch-copy-adaptation-seo", "strategy", "business kvk cbs pwcnl", "Copywriting néerlandais SEO : adapter le ton|Dutch SEO copywriting: adapt the tone|Niederländisches SEO-Copywriting: Ton anpassen|Nederlandse SEO-copywriting: toon aanpassen", "éviter la traduction littérale et capter les expressions locales|avoiding literal translation and capturing local expressions|wörtliche Übersetzung zu vermeiden und lokale Ausdrücke zu treffen|letterlijke vertaling te vermijden en lokale uitdrukkingen te raken"),
  topic("ymyl-eeat-netherlands", "authority", "dnb acm gov pwcnl", "YMYL Pays-Bas : E-E-A-T finance santé droit|Dutch YMYL: E-E-A-T for sensitive sectors|YMYL Niederlande: E-E-A-T für sensible Themen|YMYL Nederland: E-E-A-T voor gevoelige sectoren", "sécuriser les contenus sensibles avec sources, limites et auteur|securing sensitive content with sources, limits and author|sensible Inhalte mit Quellen, Grenzen und Autor abzusichern|gevoelige content te borgen met bronnen, grenzen en auteur"),
  topic("market-data-content-netherlands", "authority", "cbs rvo tno kpmgnl", "Données marché Pays-Bas : contenu SEO citable|Dutch market data for citable SEO content|Marktdaten Niederlande für zitierfähige Inhalte|Nederlandse marktdata voor citeerbare SEO-content", "transformer des données publiques en contenu lisible et citable|turning public data into readable citable content|öffentliche Daten in lesbare und zitierfähige Inhalte zu verwandeln|publieke data om te zetten in leesbare en citeerbare content"),
  topic("export-seo-netherlands-switzerland", "strategy", "rvo sge swiss port", "SEO export Pays-Bas Suisse : pages marché|Export SEO Netherlands Switzerland: market pages|Export-SEO Niederlande Schweiz: Marktseiten|Export SEO Nederland Zwitserland: marktpagina's", "relier marchés néerlandais, suisse et européen dans une stratégie organique|connecting Dutch, Swiss and European markets in organic strategy|niederländische, Schweizer und europäische Märkte organisch zu verbinden|Nederlandse, Zwitserse en Europese markten organisch te verbinden"),
  topic("multilingual-editorial-calendar-fr-en-de-nl", "architecture", "business digital pwcnl tno", "Calendrier éditorial FR EN DE NL : production maîtrisée|FR EN DE NL editorial calendar: controlled production|Redaktionskalender FR EN DE NL: kontrollierte Produktion|Redactionele kalender FR EN DE NL: beheerste productie", "planifier production, relecture, maillage et mise à jour sur quatre langues|planning production, review, linking and refresh across four languages|Produktion, Prüfung, Verlinkung und Aktualisierung in vier Sprachen zu planen|productie, review, linking en updates over vier talen te plannen"),
]

const copy = {
  fr: {
    short: "Réponse courte", role: "Place dans le cocon", method: "Méthode E-E-A-T", plan: "Plan d'action", links: "Maillage conseillé", auth: "Sources fiables", check: "Checklist avant publication", versions: "Versions linguistiques", faq: "Questions fréquentes",
    sourceNote: "référence utile pour vérifier le contexte marché et renforcer la crédibilité éditoriale",
    intro: (t, main) => `Cet article explique comment ${t.focus.fr}. Il complète ${main} et donne une page utile à une équipe SEO, marketing ou direction qui veut travailler le marché néerlandais sans perdre la cohérence multilingue.`,
    p2: "L'enjeu n'est pas de traduire mécaniquement un contenu existant. Une page durable doit répondre à une intention locale, citer des sources vérifiables, assumer un auteur identifiable et relier le lecteur aux étapes suivantes du cocon.",
    roleText: (cluster, clusterLink) => `Dans cette architecture, le sujet appartient au cluster ${cluster}. Il soutient ${clusterLink}, puis ouvre vers des articles voisins pour éviter les pages isolées. Chaque lien interne doit clarifier une suite logique plutôt que répéter un mot-clé.`,
    eeat: "- **Expérience** : montrer les situations concrètes où le sujet bloque la visibilité.\n- **Expertise** : expliquer les critères de décision, les limites et les erreurs fréquentes.\n- **Autorité** : citer des sources publiques, cabinets ou bureaux d'étude reconnus.\n- **Confiance** : dater la page, relier les versions linguistiques et éviter les promesses vagues.",
    action: "1. Cartographier l'intention principale et les variantes par langue.\n2. Choisir la page pilier qui porte l'autorité.\n3. Ajouter des liens internes vers une page amont, une page aval et une traduction.\n4. Vérifier les sources externes et la cohérence des données structurées.\n5. Relire la version locale comme un contenu natif, pas comme une copie.",
    bridge: "Une bonne page multilingue garde le même fond stratégique mais adapte les exemples, les formulations et les preuves. Cette discipline aide Google, les moteurs de réponse et les décideurs humains à comprendre pourquoi la page existe.",
    listIntro: "Liens internes recommandés :",
    final: "Avant publication, contrôlez que le titre annonce une seule intention, que les ancres sont naturelles, que les sources sont accessibles, que la page ne publie aucune information commerciale chiffrée et que les versions FR, EN, DE et NL se répondent réellement.",
    q1: "Pourquoi créer une version néerlandaise dédiée ?", a1: "Parce que le vocabulaire, les preuves et les attentes de recherche changent selon le marché. Une version dédiée évite la traduction plate et renforce la pertinence locale.",
    q2: "Combien de liens internes ajouter ?", a2: "Deux à quatre liens contextuels suffisent si les ancres sont utiles : page pilier, article précédent, étape suivante et traduction.",
    q3: "Les sources externes remplacent-elles l'analyse ?", a3: "Non. Elles donnent un point de vérification indépendant, mais la valeur vient de la méthode, du contexte et des décisions éditoriales."
  },
  en: {
    short: "Short answer", role: "Role in the cocoon", method: "E-E-A-T method", plan: "Action plan", links: "Recommended internal links", auth: "Trusted sources", check: "Pre-publication checklist", versions: "Language versions", faq: "Frequently asked questions",
    sourceNote: "useful reference to verify market context and strengthen editorial credibility",
    intro: (t, main) => `This article explains how to ${t.focus.en}. It complements ${main} and gives SEO, marketing or leadership teams a practical page for Dutch-market work without losing multilingual consistency.`,
    p2: "The point is not to translate existing content mechanically. A durable page answers a local intent, cites verifiable sources, carries an identifiable author and links readers to the next steps in the semantic cocoon.",
    roleText: (cluster, clusterLink) => `In this architecture, the topic belongs to the ${cluster} cluster. It supports ${clusterLink}, then points to neighboring articles so no page stays isolated. Each internal link should clarify the next step rather than repeat a keyword.`,
    eeat: "- **Experience**: show real situations where the topic blocks visibility.\n- **Expertise**: explain decision criteria, limits and common mistakes.\n- **Authority**: cite public sources, consulting firms or research organizations.\n- **Trust**: date the page, connect language versions and avoid vague claims.",
    action: "1. Map the main intent and language variants.\n2. Choose the pillar page that carries authority.\n3. Add internal links to an upstream page, a downstream page and a translation.\n4. Check external sources and structured-data consistency.\n5. Review the local version as native content, not as a copy.",
    bridge: "A good multilingual page keeps the same strategic core while adapting examples, wording and proof. This helps Google, answer engines and human decision makers understand why the page exists.",
    listIntro: "Recommended internal links:",
    final: "Before publishing, check that the title carries one intent, anchors are natural, sources are accessible, no numbered commercial offer is published, and FR, EN, DE and NL versions genuinely answer one another.",
    q1: "Why create a dedicated Dutch version?", a1: "Because vocabulary, proof and search expectations vary by market. A dedicated version avoids flat translation and strengthens local relevance.",
    q2: "How many internal links are enough?", a2: "Two to four contextual links are enough when anchors are useful: pillar page, previous article, next step and translation.",
    q3: "Do external sources replace analysis?", a3: "No. They provide independent verification, but the value comes from method, context and editorial decisions."
  },
  de: {
    short: "Kurzantwort", role: "Rolle im Kokon", method: "E-E-A-T-Methode", plan: "Aktionsplan", links: "Empfohlene interne Links", auth: "Verlässliche Quellen", check: "Checkliste vor Veröffentlichung", versions: "Sprachversionen", faq: "Häufige Fragen",
    sourceNote: "nützliche Referenz, um den Marktkontext zu prüfen und redaktionelle Glaubwürdigkeit zu stärken",
    intro: (t, main) => `Dieser Artikel erklärt, wie man ${t.focus.de}. Er ergänzt ${main} und gibt SEO-, Marketing- und Führungsteams eine praktische Seite für den niederländischen Markt ohne Verlust der mehrsprachigen Konsistenz.`,
    p2: "Es geht nicht darum, vorhandene Inhalte mechanisch zu übersetzen. Eine belastbare Seite beantwortet eine lokale Intention, nennt prüfbare Quellen, zeigt einen klaren Autor und führt Leser zu den nächsten Schritten im semantischen Kokon.",
    roleText: (cluster, clusterLink) => `In dieser Architektur gehört das Thema zum Cluster ${cluster}. Es stützt ${clusterLink} und verweist dann auf verwandte Artikel, damit keine Seite isoliert bleibt. Jeder interne Link sollte den nächsten Schritt erklären statt nur ein Keyword zu wiederholen.`,
    eeat: "- **Erfahrung**: reale Situationen zeigen, in denen das Thema Sichtbarkeit blockiert.\n- **Expertise**: Entscheidungskriterien, Grenzen und typische Fehler erklären.\n- **Autorität**: öffentliche Quellen, Beratungen oder Forschungsstellen zitieren.\n- **Vertrauen**: Seite datieren, Sprachversionen verbinden und vage Aussagen vermeiden.",
    action: "1. Hauptintention und Sprachvarianten kartieren.\n2. Die Pillar-Seite wählen, die Autorität trägt.\n3. Interne Links zu einer vorgelagerten Seite, einer Folgeseite und einer Übersetzung setzen.\n4. Externe Quellen und strukturierte Daten prüfen.\n5. Die lokale Version wie nativen Inhalt redigieren.",
    bridge: "Eine gute mehrsprachige Seite behält den strategischen Kern, passt aber Beispiele, Formulierungen und Nachweise an. So verstehen Google, Antwortmaschinen und Entscheider, warum die Seite existiert.",
    listIntro: "Empfohlene interne Links:",
    final: "Vor der Veröffentlichung prüfen: ein klarer Suchintent im Titel, natürliche Anker, zugängliche Quellen, keine bezifferte kommerzielle Aussage und echte Verbindung zwischen FR, EN, DE und NL.",
    q1: "Warum eine eigene niederländische Version erstellen?", a1: "Weil Wortschatz, Nachweise und Sucherwartungen je Markt variieren. Eine eigene Version vermeidet flache Übersetzung und stärkt lokale Relevanz.",
    q2: "Wie viele interne Links reichen aus?", a2: "Zwei bis vier kontextuelle Links reichen, wenn die Anker nützlich sind: Pillar-Seite, vorheriger Artikel, nächster Schritt und Übersetzung.",
    q3: "Ersetzen externe Quellen die Analyse?", a3: "Nein. Sie geben unabhängige Prüfpunkte, aber der Wert entsteht durch Methode, Kontext und redaktionelle Entscheidungen."
  },
  nl: {
    short: "Kort antwoord", role: "Rol in de cocon", method: "E-E-A-T-methode", plan: "Actieplan", links: "Aanbevolen interne links", auth: "Betrouwbare bronnen", check: "Checklist voor publicatie", versions: "Taalversies", faq: "Veelgestelde vragen",
    sourceNote: "nuttige referentie om de marktcontext te controleren en redactionele geloofwaardigheid te versterken",
    intro: (t, main) => `Dit artikel legt uit hoe je ${t.focus.nl}. Het vult ${main} aan en geeft SEO-, marketing- en directieteams een praktische pagina voor de Nederlandse markt zonder de meertalige samenhang te verliezen.`,
    p2: "Het doel is niet om bestaande content mechanisch te vertalen. Een duurzame pagina beantwoordt lokale intentie, citeert controleerbare bronnen, toont een herkenbare auteur en leidt de lezer naar de volgende stap in de semantische cocon.",
    roleText: (cluster, clusterLink) => `In deze architectuur hoort het onderwerp bij de cluster ${cluster}. Het ondersteunt ${clusterLink} en verwijst daarna naar verwante artikelen, zodat geen pagina geïsoleerd blijft. Elke interne link moet een logische vervolgstap verduidelijken.`,
    eeat: "- **Ervaring**: laat echte situaties zien waarin het onderwerp zichtbaarheid blokkeert.\n- **Expertise**: leg besliscriteria, grenzen en veelgemaakte fouten uit.\n- **Autoriteit**: citeer publieke bronnen, advieskantoren of onderzoeksinstellingen.\n- **Vertrouwen**: dateer de pagina, verbind taalversies en vermijd vage claims.",
    action: "1. Breng de hoofdintentie en taalvarianten in kaart.\n2. Kies de pijlerpagina die autoriteit draagt.\n3. Voeg interne links toe naar een vorige pagina, een volgende stap en een vertaling.\n4. Controleer externe bronnen en gestructureerde data.\n5. Redigeer de lokale versie als native content, niet als kopie.",
    bridge: "Een goede meertalige pagina houdt dezelfde strategische kern, maar past voorbeelden, formuleringen en bewijs aan. Zo begrijpen Google, antwoordmachines en menselijke beslissers waarom de pagina bestaat.",
    listIntro: "Aanbevolen interne links:",
    final: "Controleer voor publicatie dat de titel één intentie draagt, ankers natuurlijk zijn, bronnen toegankelijk zijn, er geen genummerd commercieel aanbod staat en FR, EN, DE en NL elkaar echt aanvullen.",
    q1: "Waarom een aparte Nederlandse versie maken?", a1: "Omdat woordgebruik, bewijs en zoekverwachtingen per markt verschillen. Een eigen versie voorkomt vlakke vertaling en versterkt lokale relevantie.",
    q2: "Hoeveel interne links zijn genoeg?", a2: "Twee tot vier contextuele links zijn genoeg als de ankers nuttig zijn: pijlerpagina, vorig artikel, volgende stap en vertaling.",
    q3: "Vervangen externe bronnen de analyse?", a3: "Nee. Ze geven onafhankelijke controlepunten, maar de waarde komt uit methode, context en redactionele keuzes."
  },
}

function articleLink(t, lang, anchor) {
  return `[${anchor}](/blog/${slugify(t.title[lang])})`
}

function sourceList(t, lang) {
  return t.sources.map((id) => {
    const [label, url] = sources[id]
    return `- [${p(label, lang)}](${p(url, lang)}) — ${copy[lang].sourceNote}.`
  }).join("\n")
}

function translations(t, lang) {
  return langs.filter((l) => l !== lang)
    .map((l) => `- [${t.title[l]}](/blog/${slugify(t.title[l])})`).join("\n")
}

function depth(t, lang) {
  if (lang === "fr") return `## Application concrète

Pour rendre ce sujet actionnable, commencez par une page qui répond directement à la demande principale, puis ajoutez des blocs de preuve : contexte marché, critères de décision, limites et sources. Le lecteur doit comprendre en quelques minutes pourquoi cette page existe, quelles décisions elle aide à prendre et quelles pages elle soutient dans l'architecture globale.

La version française peut servir de socle éditorial, mais elle ne doit pas imposer ses expressions aux autres langues. Pour le néerlandais, vérifiez le vocabulaire métier, les formulations de recherche et les attentes locales. Pour l'anglais et l'allemand, adaptez les exemples afin que chaque version semble écrite pour son marché.

Le contrôle final se fait page par page : titre court, introduction directe, liens internes utiles, sources externes sérieuses, auteur identifiable, date claire et réponse à une question précise. Cette discipline rend le contenu plus robuste pour Google, pour les moteurs de réponse et pour un décideur qui compare plusieurs prestataires.`
  if (lang === "en") return `## Practical application

To make this topic actionable, start with a page that answers the main demand directly, then add proof blocks: market context, decision criteria, limits and sources. The reader should quickly understand why the page exists, which decisions it supports and which pages it reinforces in the overall architecture.

The English version can be concise and international, but it should not erase local signals. For Dutch, check business vocabulary, query phrasing and local expectations. For French and German, adapt the examples so each version feels written for its market rather than copied from a central draft.

The final check happens page by page: short title, direct introduction, useful internal links, serious external sources, identifiable author, clear date and an answer to one precise question. This discipline makes the content stronger for Google, answer engines and a decision maker comparing several providers.`
  if (lang === "de") return `## Konkrete Anwendung

Damit dieses Thema handlungsfähig wird, beginnt die Seite mit einer direkten Antwort auf die Hauptnachfrage und ergänzt danach Belege: Marktkontext, Entscheidungskriterien, Grenzen und Quellen. Der Leser sollte schnell verstehen, warum die Seite existiert, welche Entscheidungen sie unterstützt und welche Seiten sie in der Architektur stärkt.

Die deutsche Version kann präzise und fachlich sein, darf aber lokale Signale nicht verlieren. Für Niederländisch prüfen Sie Branchenvokabular, Suchformulierungen und Markterwartungen. Für Französisch und Englisch passen Sie Beispiele so an, dass jede Version für ihren Markt geschrieben wirkt.

Die finale Prüfung erfolgt Seite für Seite: kurzer Titel, direkte Einleitung, sinnvolle interne Links, seriöse externe Quellen, identifizierbarer Autor, klares Datum und Antwort auf eine präzise Frage. Diese Disziplin stärkt Inhalte für Google, Antwortmaschinen und Entscheider im Anbietervergleich.`
  return `## Praktische toepassing

Om dit onderwerp uitvoerbaar te maken, start de pagina met een direct antwoord op de hoofdvraag en voegt daarna bewijsblokken toe: marktcontext, besliscriteria, grenzen en bronnen. De lezer moet snel begrijpen waarom de pagina bestaat, welke beslissingen ze ondersteunt en welke pagina's ze versterkt binnen de totale architectuur.

De Nederlandse versie moet lokaal klinken, niet vertaald. Controleer vaktermen, zoekformuleringen en verwachtingen in de markt. Voor Frans, Engels en Duits pas je voorbeelden aan zodat elke versie geschreven lijkt voor haar eigen doelgroep en niet als afgeleide van één centrale tekst.

De eindcontrole gebeurt per pagina: korte titel, directe introductie, nuttige interne links, serieuze externe bronnen, herkenbare auteur, duidelijke datum en antwoord op één precieze vraag. Die discipline maakt de content sterker voor Google, antwoordmachines en beslissers die aanbieders vergelijken.`
}

function measurement(lang) {
  if (lang === "fr") return `## Mesure et maintenance

Après publication, la page doit être suivie avec des indicateurs simples : impressions, clics, requêtes, pages d'entrée, liens internes reçus et crawl dans le sitemap. Si une version progresse et qu'une autre reste invisible, comparez l'intention, le titre, la profondeur du contenu et les sources citées. Le suivi évite de laisser une langue devenir une simple archive.

La maintenance doit aussi regarder le cocon complet. Quand un nouvel article est ajouté, il faut créer au moins un lien depuis une page existante et vérifier que la traduction correspondante pointe vers la bonne version. C'est ce travail régulier qui transforme un lot d'articles en actif durable.

Ajoutez enfin une note de contrôle éditorial : ce qui a été vérifié, ce qui reste volontairement limité et la date de dernière revue. Ce signal rassure le lecteur et facilite les futures mises à jour.`
  if (lang === "en") return `## Measurement and maintenance

After publication, track the page with simple indicators: impressions, clicks, queries, landing pages, internal links received and sitemap crawl. If one language grows while another stays invisible, compare intent, title, content depth and cited sources. Monitoring prevents one language from becoming a passive archive.

Maintenance should also look at the whole cocoon. When a new article is added, create at least one link from an existing page and check that the corresponding translation points to the right version. This regular work turns a batch of articles into a durable asset.

Finally, add an editorial control note: what was checked, what is intentionally limited and when the page was last reviewed. This reassures readers and makes future updates easier.`
  if (lang === "de") return `## Messung und Pflege

Nach der Veröffentlichung sollte die Seite mit einfachen Kennzahlen beobachtet werden: Impressionen, Klicks, Suchanfragen, Einstiegsseiten, erhaltene interne Links und Crawl über die Sitemap. Wenn eine Sprache wächst und eine andere unsichtbar bleibt, vergleichen Sie Intention, Titel, Inhaltstiefe und zitierte Quellen. Monitoring verhindert, dass eine Sprache zur passiven Ablage wird.

Die Pflege betrifft auch den gesamten Kokon. Wenn ein neuer Artikel erscheint, sollte mindestens ein Link von einer bestehenden Seite gesetzt und die passende Übersetzung geprüft werden. Diese regelmäßige Arbeit macht aus einem Artikelpaket ein dauerhaftes Asset.

Ergänzen Sie außerdem einen redaktionellen Prüfhinweis: was geprüft wurde, welche Grenzen bewusst gesetzt sind und wann die Seite zuletzt kontrolliert wurde. Das stärkt Vertrauen und erleichtert spätere Updates.`
  return `## Meting en onderhoud

Na publicatie volg je de pagina met eenvoudige indicatoren: impressies, klikken, zoekopdrachten, landingspagina's, ontvangen interne links en crawl via de sitemap. Als één taal groeit en een andere onzichtbaar blijft, vergelijk dan intentie, titel, diepgang en geciteerde bronnen. Monitoring voorkomt dat een taalversie een passief archief wordt.

Onderhoud kijkt ook naar de hele cocon. Wanneer er een nieuw artikel bijkomt, maak je minstens één link vanaf een bestaande pagina en controleer je of de vertaling naar de juiste versie verwijst. Dat regelmatige werk maakt van een artikelbatch een duurzaam bezit.

Voeg tot slot een redactionele controletekst toe: wat is nagekeken, welke grenzen bewust zijn gekozen en wanneer de pagina voor het laatst is beoordeeld. Dat schept vertrouwen en maakt updates eenvoudiger.`
}

function body(t, index, lang) {
  const c = copy[lang]
  const central = topics[0]
  const sameCluster = topics.find((x) => x.cluster === t.cluster) ?? central
  const prev = topics[(index + topics.length - 1) % topics.length]
  const next = topics[(index + 1) % topics.length]
  const main = articleLink(central, lang, lang === "fr" ? "SEO international Pays-Bas" : lang === "en" ? "International SEO Netherlands" : lang === "de" ? "Internationales SEO Niederlande" : "Internationale SEO Nederland")
  const clusterLink = articleLink(sameCluster, lang, lang === "fr" ? "la page centrale du cluster" : lang === "en" ? "the central cluster page" : lang === "de" ? "die zentrale Cluster-Seite" : "de centrale clusterpagina")
  return `## ${c.short}

${c.intro(t, main)}

${c.p2}

## ${c.role}

${c.roleText(t.cluster, clusterLink)}

${c.bridge}

${depth(t, lang)}

## ${c.method}

${c.eeat}

## ${c.plan}

${c.action}

${measurement(lang)}

## ${c.links}

${c.listIntro}

- ${articleLink(central, lang, lang === "fr" ? "page pilier Pays-Bas" : lang === "en" ? "Netherlands pillar page" : lang === "de" ? "Pillar-Seite Niederlande" : "Nederlandse pijlerpagina")}
- ${articleLink(sameCluster, lang, lang === "fr" ? "page sœur du même cluster" : lang === "en" ? "sibling page in the same cluster" : lang === "de" ? "Schwesterseite im selben Cluster" : "zusterpagina in dezelfde cluster")}
- ${articleLink(prev, lang, lang === "fr" ? "article précédent du parcours" : lang === "en" ? "previous article in the path" : lang === "de" ? "vorheriger Artikel im Pfad" : "vorig artikel in het pad")}
- ${articleLink(next, lang, lang === "fr" ? "étape suivante du parcours" : lang === "en" ? "next step in the path" : lang === "de" ? "nächster Schritt im Pfad" : "volgende stap in het pad")}

## ${c.auth}

${sourceList(t, lang)}

${lang === "fr"
    ? "Ces sources donnent des repères solides, mais elles ne remplacent pas la lecture métier. L'article doit toujours expliquer ce que la source change dans la décision SEO."
    : lang === "en"
      ? "These sources provide strong reference points, but they do not replace business interpretation. The article must still explain what the source changes in the SEO decision."
      : lang === "de"
        ? "Diese Quellen geben solide Bezugspunkte, ersetzen aber nicht die fachliche Einordnung. Der Artikel muss erklären, was die Quelle an der SEO-Entscheidung verändert."
        : "Deze bronnen geven stevige referentiepunten, maar vervangen geen zakelijke interpretatie. Het artikel moet uitleggen wat de bron verandert aan de SEO-beslissing."}

## ${c.check}

${c.final}

## ${c.versions}

${translations(t, lang)}

## ${c.faq}

### ${c.q1}

${c.a1}

### ${c.q2}

${c.a2}

### ${c.q3}

${c.a3}
`
}

function meta(t, lang) {
  const text = {
    fr: `Méthode SEO multilingue pour ${t.focus.fr}. Cocon, E-E-A-T, sources néerlandaises et maillage FR EN DE NL.`,
    en: `Multilingual SEO method for ${t.focus.en}. Semantic cocoon, E-E-A-T, Dutch sources and FR EN DE NL internal linking.`,
    de: `Mehrsprachige SEO-Methode, um ${t.focus.de}. Semantischer Kokon, E-E-A-T, niederländische Quellen und FR EN DE NL Links.`,
    nl: `Meertalige SEO-methode om ${t.focus.nl}. Semantische cocon, E-E-A-T, Nederlandse bronnen en FR EN DE NL linking.`,
  }[lang]
  return text.slice(0, 170)
}

function faq(lang) {
  const c = copy[lang]
  return [
    { question: c.q1, answer: c.a1 },
    { question: c.q2, answer: c.a2 },
    { question: c.q3, answer: c.a3 },
  ]
}

function article(t, index, lang, id) {
  return {
    id,
    title: t.title[lang],
    seoTitle: t.title[lang],
    translationKey: `${SENTINEL}-${t.key}`,
    category: "seo-international",
    status: "published",
    lang,
    keywords: `${SENTINEL}, ${t.key}, dutch seo, multilingual seo, benelux seo, hreflang, eeat`,
    meta: meta(t, lang),
    image: `/blog/seo-true-benelux-cocon/${t.key}.png`,
    body: body(t, index, lang),
    date: DATE,
    updatedDate: DATE,
    views: 0,
    faq: faq(lang),
  }
}

const images = topics.map((t) => path.join(IMAGE_DIR, `${t.key}.png`))
const missing = images.filter((file) => !fs.existsSync(file))
if (missing.length) throw new Error(`Missing images:\n${missing.join("\n")}`)

const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"))
const kept = data.filter((a) => !(a.keywords || "").includes(SENTINEL))
const maxId = kept.reduce((max, a) => Math.max(max, Number(a.id) || 0), 0)
const added = []
let id = maxId + 1
topics.forEach((t, index) => langs.forEach((lang) => added.push(article(t, index, lang, id++))))
fs.writeFileSync(DATA_PATH, JSON.stringify([...kept, ...added], null, 2) + "\n", "utf8")
console.log(JSON.stringify({ sentinel: SENTINEL, topics: topics.length, articlesAdded: added.length, firstId: added[0].id, lastId: added.at(-1).id }, null, 2))
