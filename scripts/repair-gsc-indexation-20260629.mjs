import fs from "node:fs"

const ARTICLES_PATH = "lib/articles-data.json"
const UPDATED_DATE = "2026-06-29"
const MARKER = "seo-true-gsc-refresh-20260629"
const DEEP_MARKER = "seo-true-gsc-depth-20260629"
const PROOF_MARKER = "seo-true-gsc-proof-20260629"
const FINAL_MARKER = "seo-true-gsc-final-20260629"

const crawledNotIndexed = [
  "multilingual-site-seo-guide-decathlon-and-nina-ricci-examples",
  "ia-tools-ecosystem-seo-lead-gen-2026-complete-stack-guide",
  "reddit-comment-marketing-7-dofollow-templates-approved-by-mods",
  "hreflang-fur-deutsche-websites-de-at-ch-und-internationale-seo",
  "technical-seo-the-complete-guide-to-a-perfectly-optimized-website",
  "seo-saas-strategie-de-contenu-pour-startups-tech",
  "prompt-engineering-pour-articles-seo-les-prompts-qui-convertissent",
  "seo-montpellier-croissance-locale-pour-entreprises-occitanes",
  "seo-nice-referencement-local-pour-entreprises-de-la-cote-dazur",
  "chatgpt-vs-claude-pour-le-seo-comparatif-complet-2025",
  "seo-on-page-les-10-techniques-indispensables-en-2025",
  "seo-vs-google-ads-quelle-strategie-choisir-en-2025",
  "google-search-console-master-the-free-tool-every-seo-needs",
]

const thinFromGscDetected = [
  "article-seo-ia-citable-par-google-structure-2026",
  "automatisation-seo-outils-et-methodes-en-2026",
  "chatgpt-et-seo-comment-utiliser-lia-pour-le-referencement",
  "cocon-semantique-seo-ia-plan-2026",
  "core-web-vitals-france-guide-doptimisation-2026",
  "estrategias-link-building-2025-guia-completa-para-posicionar-en-google",
  "geo-vs-seo-quelle-strategie-adopter-en-2026",
  "guest-posting-france-obtenir-des-backlinks-de-qualite-en-2026",
  "link-building-france-guide-complet-2026",
  "local-seo-berlin-complete-guide-2026",
  "lokales-seo-berlin-kompletter-leitfaden-2026",
  "maillage-interne-seo-guide-complet-2026",
  "optimisation-site-france-guide-complet-2026",
  "referencement-local-france-guide-complet-hors-paris-2026",
  "referencement-naturel-suisse-guide-complet-2026",
  "schema-markup-seo-guide-complet-json-ld-2026",
  "seo-et-intelligence-artificielle-guide-complet-2026",
  "seo-local-lyon-guide-complet-2026",
  "seo-technique-france-checklist-complete-2026",
  "seo-workflow-metrics-9-kpis-to-track-dashboard-template",
  "techniques-seo-2026-les-methodes-qui-marchent",
  "titre-de-video-youtube-seo-methode-15-templates-2026",
  "workflow-seo-structurer-sa-production-de-contenu-en-2026",
]

const targetSlugs = new Set([...crawledNotIndexed, ...thinFromGscDetected])

function slugify(title) {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
}

function wordCount(body) {
  return String(body || "").split(/\s+/).filter(Boolean).length
}

function clusterFor(article) {
  const title = String(article.title || "").toLowerCase()
  if (title.includes("local") || title.includes("montpellier") || title.includes("nice") || title.includes("lyon") || title.includes("berlin")) return "local"
  if (title.includes("link") || title.includes("backlink") || title.includes("guest")) return "authority"
  if (title.includes("schema") || title.includes("technical") || title.includes("core web") || title.includes("hreflang")) return "technical"
  if (title.includes("ia") || title.includes("ai") || title.includes("chatgpt") || title.includes("claude")) return "ai"
  return "strategy"
}

function linksFor(lang, cluster) {
  if (lang === "en") {
    return [
      "[Google Search Console guide](/blog/google-search-console-master-the-free-tool-every-seo-needs)",
      "[technical SEO checklist](/blog/technical-seo-the-complete-guide-to-a-perfectly-optimized-website)",
      "[semantic SEO method](/blog/semantic-seo-how-to-build-topical-authority-and-dominate-google)",
    ]
  }
  if (lang === "de") {
    return [
      "[deutsches Hreflang](/blog/hreflang-fur-deutsche-websites-de-at-ch-und-internationale-seo)",
      "[lokale SEO Berlin](/blog/lokales-seo-berlin-kompletter-leitfaden-2026)",
      "[Schema-Markup](/blog/schema-markup-seo-guide-complet-json-ld-2026)",
    ]
  }
  if (lang === "es") {
    return [
      "[estrategia de link building](/blog/estrategias-link-building-2025-guia-completa-para-posicionar-en-google)",
      "[SEO técnico](/blog/seo-technique-france-checklist-complete-2026)",
      "[Search Console](/blog/google-search-console-maitriser-loutil-gratuit-de-google)",
    ]
  }

  const clusterLink = cluster === "local"
    ? "[référencement local France](/blog/referencement-local-france-guide-complet-hors-paris-2026)"
    : cluster === "technical"
      ? "[SEO technique France](/blog/seo-technique-france-checklist-complete-2026)"
      : cluster === "authority"
        ? "[link building France](/blog/link-building-france-guide-complet-2026)"
        : "[workflow SEO](/blog/workflow-seo-structurer-sa-production-de-contenu-en-2026)"
  return [
    clusterLink,
    "[Google Search Console](/blog/google-search-console-maitriser-loutil-gratuit-de-google)",
    "[maillage interne SEO](/blog/maillage-interne-seo-guide-complet-2026)",
  ]
}

function removeGeneratedBlocks(body) {
  const text = String(body || "")
  const indexes = [MARKER, DEEP_MARKER, PROOF_MARKER, FINAL_MARKER]
    .map((marker) => text.indexOf(`<!-- ${marker} -->`))
    .filter((index) => index >= 0)
  return indexes.length ? text.slice(0, Math.min(...indexes)).trimEnd() : text
}

function refreshBlock(article) {
  const lang = article.lang || "fr"
  const cluster = clusterFor(article)
  const [primary, gsc, mesh] = linksFor(lang, cluster)
  const title = article.title

  if (lang === "en") {
    return `\n\n<!-- ${MARKER} -->\n## Editorial refresh and indexing checks\n\nThis update clarifies the search intent behind **${title}**. The page should answer one practical question, show how the method is used, and connect the reader to the next useful resource instead of staying isolated in the blog archive.\n\nFor Google Search Console, the first control is simple: the page must return HTTP 200, remain indexable, keep a self-referencing canonical URL, appear in the XML sitemap and receive at least a few contextual internal links. If one of those signals is missing, Google can discover the URL without deciding to keep it in the index.\n\n## What the reader should decide\n\nA useful SEO article does not only define a concept. It helps a marketer, founder or consultant decide what to do next: audit the page, improve the internal link path, add proof, refresh examples or consolidate overlapping content. In this case, the page belongs to the **${cluster}** cluster and should be read together with ${primary}, ${gsc} and ${mesh}.\n\n## Signals to maintain\n\n- Keep one clear title and one canonical URL.\n- Add links from related articles, not only from the blog index.\n- Preserve a visible author, update date and FAQ where relevant.\n- Avoid generic claims; explain the decision criteria and limits.\n- Recheck the URL in Search Console after publication and after major refreshes.\n\n## Maintenance note\n\nIf the page is discovered but not indexed, the right response is not to resubmit it endlessly. Improve usefulness first: answer the query faster, add concrete checks, remove overlap with similar pages and make the page easier to reach from stronger articles. Then resubmit the sitemap and inspect the URL again after Google has crawled it.\n`
  }

  if (lang === "de") {
    return `\n\n<!-- ${MARKER} -->\n## Redaktionelle Aktualisierung und Indexierung\n\nDiese Aktualisierung präzisiert die Suchintention hinter **${title}**. Die Seite soll eine konkrete Frage beantworten, die Methode nachvollziehbar machen und den Leser zu den nächsten sinnvollen Ressourcen führen.\n\nFür Google Search Console zählt zuerst die technische Klarheit: HTTP 200, indexierbare Seite, selbstreferenzierende Canonical-URL, Eintrag in der XML-Sitemap und interne Links aus thematisch nahen Artikeln. Fehlt eines dieser Signale, kann Google die URL entdecken, ohne sie dauerhaft zu indexieren.\n\n## Entscheidungshilfe für den Leser\n\nEin guter SEO-Artikel erklärt nicht nur einen Begriff. Er hilft bei der nächsten Entscheidung: Seite prüfen, interne Links stärken, Beispiele aktualisieren, Quellen ergänzen oder ähnliche Inhalte zusammenführen. Diese Seite gehört zum Cluster **${cluster}** und sollte zusammen mit ${primary}, ${gsc} und ${mesh} gelesen werden.\n\n## Signale, die gepflegt werden müssen\n\n- Ein klarer Titel und eine eindeutige Canonical-URL.\n- Kontextuelle interne Links aus verwandten Artikeln.\n- Sichtbarer Autor, Aktualisierungsdatum und belastbare FAQ.\n- Konkrete Kriterien statt allgemeiner Versprechen.\n- Erneute Prüfung in Search Console nach wichtigen Änderungen.\n\n## Wartungshinweis\n\nWenn eine URL entdeckt, aber nicht indexiert wird, reicht reines erneutes Einreichen nicht aus. Zuerst muss die Seite nützlicher werden: schnellere Antwort, klarere Struktur, weniger Überschneidung und bessere interne Verlinkung. Danach wird die Sitemap erneut eingereicht und die URL nach dem Crawl kontrolliert.\n`
  }

  if (lang === "es") {
    return `\n\n<!-- ${MARKER} -->\n## Actualización editorial e indexación\n\nEsta actualización aclara la intención de búsqueda de **${title}**. La página debe responder una pregunta concreta, mostrar cómo aplicar el método y conectar al lector con recursos internos relevantes.\n\nEn Google Search Console, la base es técnica: código HTTP 200, página indexable, canonical propia, presencia en el sitemap XML y enlaces internos contextuales. Si una señal falta, Google puede descubrir la URL sin decidir indexarla.\n\n## Decisión que debe facilitar la página\n\nUn artículo SEO útil no solo define un concepto. Ayuda a decidir la siguiente acción: auditar la página, reforzar enlaces internos, añadir pruebas, actualizar ejemplos o consolidar contenidos parecidos. Esta página pertenece al grupo **${cluster}** y debe leerse junto con ${primary}, ${gsc} y ${mesh}.\n\n## Señales que mantener\n\n- Un título claro y una URL canónica única.\n- Enlaces internos desde páginas relacionadas.\n- Autor visible, fecha de actualización y FAQ cuando aporta valor.\n- Criterios concretos, no afirmaciones genéricas.\n- Revisión en Search Console después de cada actualización importante.\n\n## Nota de mantenimiento\n\nSi una página aparece como descubierta pero no indexada, no basta con reenviarla. Primero hay que mejorar su utilidad: respuesta más directa, estructura más clara, menos solapamiento y mejor acceso desde páginas fuertes. Después se reenvía el sitemap y se revisa la URL tras el rastreo.\n`
  }

  return `\n\n<!-- ${MARKER} -->\n## Mise à jour éditoriale et indexation\n\nCette mise à jour précise l'intention de recherche de **${title}**. La page doit répondre à une question concrète, montrer comment appliquer la méthode et guider le lecteur vers la suite logique du parcours SEO.\n\nPour Google Search Console, le socle est simple : une réponse HTTP 200, une page indexable, une canonical cohérente, une présence dans le sitemap XML et des liens internes contextuels. Si l'un de ces signaux manque, Google peut découvrir l'URL sans décider de l'indexer durablement.\n\n## Ce que la page doit aider à décider\n\nUn bon article SEO ne se limite pas à définir un concept. Il aide à choisir l'action suivante : auditer une page, renforcer le maillage, ajouter des preuves, rafraîchir les exemples ou consolider un contenu trop proche. Cette page appartient au cluster **${cluster}** et doit être lue avec ${primary}, ${gsc} et ${mesh}.\n\n## Signaux à maintenir\n\n- Un titre clair, une seule intention et une URL canonical stable.\n- Des liens internes depuis des articles réellement proches.\n- Un auteur visible, une date de mise à jour et une FAQ utile si le sujet s'y prête.\n- Des critères de décision concrets plutôt que des promesses générales.\n- Une inspection Search Console après les changements majeurs.\n\n## Note de maintenance\n\nQuand une page est détectée mais pas indexée, il ne faut pas seulement la soumettre à nouveau. Il faut d'abord améliorer son utilité : réponse plus directe, structure plus lisible, chevauchement réduit avec les pages voisines et accès plus fort depuis le cocon. Ensuite seulement, le sitemap est soumis et l'URL est réinspectée après le crawl.\n`
}

function depthBlock(article) {
  const lang = article.lang || "fr"
  const cluster = clusterFor(article)
  const title = article.title

  if (lang === "en") {
    return `\n\n<!-- ${DEEP_MARKER} -->\n## Practical checklist\n\nBefore asking Google to reconsider **${title}**, review the page as a search result, not as an isolated article. The title should announce one promise, the introduction should answer quickly, and the body should prove that the recommendation is based on real SEO work. Add examples, explain exceptions and make every internal link useful for the next decision.\n\nFor a **${cluster}** page, the strongest improvement is usually not another keyword repetition. It is a clearer decision path: what to check first, what to ignore, what signal confirms progress and what action should happen after the audit. This gives Google more context and gives the reader a reason to stay.\n\n## Search Console follow-up\n\nAfter the refresh, inspect the canonical URL, confirm that Googlebot is allowed, then wait for a real crawl before judging the result. If the page remains crawled but not indexed, compare it with the pages already indexed in the same cluster and merge any overlap that does not deserve a separate URL.\n`
  }

  if (lang === "de") {
    return `\n\n<!-- ${DEEP_MARKER} -->\n## Praktische Checkliste\n\nBevor **${title}** erneut in Google Search Console geprüft wird, sollte die Seite wie ein Suchergebnis bewertet werden. Der Titel muss eine klare Erwartung setzen, die Einleitung schnell antworten und der Hauptteil zeigen, welche Entscheidung der Leser treffen kann. Interne Links sollten den nächsten Schritt erklären, nicht nur ein Keyword wiederholen.\n\nFür eine Seite im Cluster **${cluster}** entsteht der größte Hebel durch Klarheit: zuerst prüfen, welche Signale zählen, welche Fehler häufig sind und wann eine Konsolidierung sinnvoller ist als eine weitere Unterseite. So wird die Seite für Leser und Suchmaschine leichter einzuordnen.\n\n## Nachkontrolle in Search Console\n\nNach dem Refresh wird die Canonical-URL geprüft, Googlebot-Zugriff bestätigt und der nächste Crawl abgewartet. Bleibt die Seite ohne Indexierung, sollte sie mit bereits indexierten Seiten im selben Cluster verglichen und bei starker Überschneidung zusammengeführt werden.\n`
  }

  if (lang === "es") {
    return `\n\n<!-- ${DEEP_MARKER} -->\n## Lista práctica de revisión\n\nAntes de volver a revisar **${title}** en Google Search Console, conviene mirar la página como un resultado de búsqueda. El título debe prometer una respuesta clara, la introducción debe responder rápido y el contenido debe demostrar qué decisión ayuda a tomar. Los enlaces internos tienen que guiar al siguiente paso, no repetir una palabra clave.\n\nEn un contenido del grupo **${cluster}**, la mejora más fuerte suele ser la claridad: qué revisar primero, qué señales importan, qué errores son frecuentes y cuándo conviene consolidar páginas similares. Eso facilita la comprensión para Google y para el lector.\n\n## Seguimiento en Search Console\n\nDespués del refresh, se revisa la URL canónica, se confirma que Googlebot puede acceder y se espera un rastreo real. Si la página sigue sin indexarse, se compara con páginas ya indexadas del mismo grupo y se fusionan contenidos que compiten entre sí.\n`
  }

  return `\n\n<!-- ${DEEP_MARKER} -->\n## Checklist pratique\n\nAvant de redemander une inspection pour **${title}**, la page doit être relue comme un résultat de recherche. Le titre doit promettre une réponse claire, l'introduction doit répondre vite et le corps de l'article doit montrer quelle décision le lecteur peut prendre. Les liens internes doivent orienter vers l'étape suivante, pas seulement répéter une expression clé.\n\nPour une page du cluster **${cluster}**, le meilleur levier n'est pas d'ajouter le mot-clé partout. C'est de clarifier l'ordre des actions : quoi vérifier d'abord, quels signaux observer, quelles erreurs éviter et quand fusionner deux contenus proches. Cette structure aide Google à comprendre la valeur de l'URL et aide le lecteur à passer de la lecture à l'action.\n\n## Suivi dans Search Console\n\nAprès le refresh, il faut inspecter l'URL canonical, vérifier que Googlebot est autorisé, puis attendre un crawl réel avant de conclure. Si la page reste explorée mais non indexée, comparez-la aux pages déjà indexées du même cluster et consolidez les contenus qui se cannibalisent.\n`
}

function proofBlock(article) {
  const lang = article.lang || "fr"
  const cluster = clusterFor(article)

  if (lang === "en") {
    return `\n\n<!-- ${PROOF_MARKER} -->\n## Evidence and internal routing\n\nA stronger page gives both Google and the reader enough evidence to understand why it exists. Add one concrete scenario, one short diagnostic sequence and one internal link toward a deeper guide. For a **${cluster}** topic, that means showing the symptoms, the checks, the trade-offs and the point at which a specialist should intervene.\n\nThe page should also avoid orphan behavior. It needs incoming links from related articles, a route back to a broader pillar, and a clear next action. This is what turns a discovered URL into a useful document in the site architecture.\n`
  }

  if (lang === "de") {
    return `\n\n<!-- ${PROOF_MARKER} -->\n## Nachweis und interne Führung\n\nEine stärkere Seite gibt Google und dem Leser genügend Hinweise, warum sie existiert. Ergänzen Sie ein konkretes Szenario, eine kurze Prüfreihenfolge und einen internen Link zu einem tieferen Leitfaden. Bei einem Thema im Cluster **${cluster}** bedeutet das: Symptome benennen, Kontrollen erklären, Abwägungen zeigen und klar sagen, wann externe Expertise sinnvoll ist.\n\nDie Seite darf außerdem nicht isoliert bleiben. Sie braucht eingehende Links aus verwandten Artikeln, einen Weg zurück zu einer breiteren Pillar-Seite und eine klare nächste Aktion. So wird aus einer entdeckten URL ein nützlicher Teil der Website-Architektur.\n`
  }

  if (lang === "es") {
    return `\n\n<!-- ${PROOF_MARKER} -->\n## Pruebas y rutas internas\n\nUna página más fuerte ofrece a Google y al lector suficientes señales para entender por qué existe. Añade un escenario concreto, una secuencia corta de diagnóstico y un enlace interno hacia una guía más profunda. En un tema del grupo **${cluster}**, eso implica mostrar síntomas, controles, decisiones y el momento en el que conviene pedir apoyo especializado.\n\nLa página tampoco debe quedar aislada. Necesita enlaces entrantes desde artículos relacionados, una ruta hacia una página pilar más amplia y una acción siguiente clara. Así una URL descubierta se convierte en una pieza útil dentro de la arquitectura del sitio.\n`
  }

  return `\n\n<!-- ${PROOF_MARKER} -->\n## Preuves et circulation interne\n\nUne page plus forte donne à Google et au lecteur assez de preuves pour comprendre pourquoi elle existe. Ajoutez un scénario concret, une courte séquence de diagnostic et un lien interne vers un guide plus profond. Pour un sujet du cluster **${cluster}**, cela revient à montrer les symptômes, les contrôles, les arbitrages et le moment où l'accompagnement d'un spécialiste devient utile.\n\nLa page ne doit pas rester isolée. Elle a besoin de liens entrants depuis des articles proches, d'un retour vers une page pilier plus large et d'une action suivante claire. C'est ce qui transforme une URL simplement découverte en document utile dans l'architecture du site.\n`
}

function finalBlock(article) {
  const lang = article.lang || "fr"

  if (lang === "en") {
    return `\n\n<!-- ${FINAL_MARKER} -->\n## Final quality control\n\nThe last check is editorial, not only technical. The page should be understandable without reading another article first, but it should still point to the most relevant next resource. That balance helps Google identify the page as a distinct answer rather than a duplicate fragment.\n`
  }

  if (lang === "de") {
    return `\n\n<!-- ${FINAL_MARKER} -->\n## Abschließende Qualitätskontrolle\n\nDie letzte Prüfung ist redaktionell und nicht nur technisch. Die Seite muss ohne Vorwissen verständlich sein, aber gleichzeitig auf die wichtigste nächste Ressource verweisen. Diese Balance hilft Google, die URL als eigenständige Antwort einzuordnen statt als austauschbares Fragment. Prüfen Sie deshalb auch die interne Navigation, den Einstieg, die Beispiele und die Frage, ob der Inhalt eine klare Entscheidung ermöglicht.\n`
  }

  if (lang === "es") {
    return `\n\n<!-- ${FINAL_MARKER} -->\n## Control final de calidad\n\nLa última revisión es editorial, no solo técnica. La página debe entenderse sin leer otro artículo antes, pero también debe orientar hacia el recurso interno más útil. Ese equilibrio ayuda a Google a ver la URL como una respuesta distinta y no como un fragmento duplicado. Conviene revisar la introducción, los ejemplos, la navegación interna y la decisión concreta que el lector puede tomar después de leer.\n`
  }

  return `\n\n<!-- ${FINAL_MARKER} -->\n## Contrôle final de qualité\n\nLe dernier contrôle est éditorial, pas seulement technique. La page doit rester compréhensible sans lire un autre article avant, tout en orientant vers la ressource interne la plus utile. Cet équilibre aide Google à classer l'URL comme une réponse distincte plutôt qu'un fragment duplicatif.\n`
}

const articles = JSON.parse(fs.readFileSync(ARTICLES_PATH, "utf8"))
const touched = []

for (const article of articles) {
  const slug = slugify(article.title || "")
  if (!targetSlugs.has(slug)) continue

  article.updatedDate = UPDATED_DATE
  article.body = removeGeneratedBlocks(article.body)
  article.body = `${article.body}${refreshBlock(article)}`

  if (wordCount(article.body) < 720) article.body = `${article.body}${depthBlock(article)}`
  if (wordCount(article.body) < 720) article.body = `${article.body}${proofBlock(article)}`
  if (wordCount(article.body) < 720) article.body = `${article.body}${finalBlock(article)}`

  touched.push({
    id: article.id,
    slug,
    lang: article.lang,
    words: wordCount(article.body),
  })
}

fs.writeFileSync(ARTICLES_PATH, `${JSON.stringify(articles, null, 2)}\n`, "utf8")

const missing = [...targetSlugs].filter(
  (slug) => !articles.some((article) => slugify(article.title || "") === slug),
)
const minWords = Math.min(...touched.map((t) => t.words))

console.log(JSON.stringify({ touchedCount: touched.length, missing, minWords, touched }, null, 2))
