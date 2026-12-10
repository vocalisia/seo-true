// Original additions for 20 distinct articles. Figures in worked examples are
// illustrative and labelled as such. FAQ text is rendered in the body so that
// the FAQ structured data matches what readers see.
type Enrichment = { md: string; faqTitle: string; faq: [question: string, answer: string][] }

const F = "```"

export const articleEnrichments: Record<string, Enrichment> = {
  "organic-competitors-how-to-identify-and-outrank-them-in-2026": {
    md: `## Worked example: scoring who really competes with you

Take ten queries you care about, search each one, and note every domain in the top ten. Count how often each domain appears. The figures below are an illustration for a fictional accounting-software site.

| Domain type | Appearances out of 10 queries | What to do |
|---|---|---|
| Direct product competitor | 7 | Compare page by page |
| Industry media | 6 | Pitch, quote or offer data instead of competing |
| Software directory | 5 | Make sure your listing is complete |
| Government help page | 3 | Do not target the same intent; link to it |

A domain that appears on four or more of your ten queries is an organic competitor, whether or not it sells what you sell. For each of those, open the ranking page and write down one thing it answers that yours does not. That list is a better backlog than a keyword export.`,
    faqTitle: "Common follow-up questions",
    faq: [
      ["Is a business competitor always an organic competitor?", "No. A company can sell the same service and never appear on your queries, while a media site or directory that sells nothing can take most of the clicks."],
      ["How often should the competitor list be rebuilt?", "Rebuild it every quarter, and after any visible change in the results pages for your main queries."],
    ],
  },
  "getautoseo-review-2026-honest-alternatives-and-limits": {
    md: `## A two-week trial scorecard

Whatever automated SEO tool you test, decide the pass criteria before the first article is generated.

| Check | How to test it | Pass criterion |
|---|---|---|
| Factual accuracy | Verify every claim in three articles against a primary source | No invented figure, quote or feature |
| Overlap | Compare each draft with your existing URLs | No draft targets an intent you already cover |
| Editing time | Time the edit from draft to publishable | Faster than writing from your own brief |
| Control | Try to block publication of a draft | Nothing goes live without approval |
| Exit | Export your content | Text, URLs and metadata come out intact |

Two weeks is too short to judge rankings. It is long enough to judge accuracy, overlap and editing effort, which decide whether the output is safe to publish at all.`,
    faqTitle: "Questions to ask before subscribing",
    faq: [
      ["Can a short trial show ranking results?", "Usually not. New pages often take weeks to be crawled and indexed, so a short trial should be judged on accuracy, overlap with existing pages and editing time."],
      ["What is the main risk of automatic publishing?", "Publishing many similar pages that add nothing new. Search engines may crawl them without indexing them, and they compete with your stronger pages."],
    ],
  },
  "best-seo-tools-2026-25-platforms-ranked-by-category": {
    md: `## Choose by the question you need answered

Start from the decision, not from the feature list.

| Question | First source to use | When a paid tool helps |
|---|---|---|
| Which queries already show my pages? | Google Search Console | Longer history and grouping |
| Is this URL indexed? | URL Inspection in Search Console | Checking many URLs on a schedule |
| Why is the page slow? | PageSpeed Insights | Monitoring across a whole template |
| What do competitors rank for? | Manual searches | Almost always, for scale |
| Who links to me? | Links report in Search Console | Comparing with other domains |

If none of your open questions needs the right-hand column, you do not need another subscription yet. Add one tool at a time and drop it if it has not changed a decision after a month.`,
    faqTitle: "Building a lean tool stack",
    faq: [
      ["How many SEO tools does a small site need?", "Often two free ones to start, Search Console and PageSpeed Insights. Add a paid tool only when a specific recurring question cannot be answered with them."],
      ["Why do two tools show different search volumes?", "Each tool estimates volume from its own data and model. Use the numbers to compare keywords inside one tool, not as exact counts."],
    ],
  },
  "seo-compleet-2026-pijlergids": {
    md: `## Voorbeeld: van pijlerpagina naar cluster

Stel dat een boekhoudkantoor in Utrecht een pijlerpagina maakt over administratie voor zzp'ers. Het cluster kan er zo uitzien (fictief voorbeeld).

| Pagina | Zoekvraag die ze beantwoordt | Link naar |
|---|---|---|
| Pijlerpagina administratie zzp | Wat moet ik als zzp'er bijhouden? | Alle onderliggende pagina's |
| Btw-aangifte per kwartaal | Wanneer en hoe doe ik aangifte? | Pijlerpagina |
| Zakelijke kosten aftrekken | Wat mag ik aftrekken? | Pijlerpagina en btw-pagina |
| Facturen bewaren | Hoe lang moet ik ze bewaren? | Pijlerpagina |

Controleer per pagina één ding voordat u publiceert: beantwoordt deze pagina een vraag die geen andere pagina op de site al beantwoordt? Is het antwoord nee, voeg de tekst dan toe aan de bestaande pagina in plaats van een nieuwe URL te maken. Meet daarna in Search Console per pagina de vertoningen en zoekopdrachten, niet alleen het totaal van de site.`,
    faqTitle: "Meer vragen over pijlerpagina's",
    faq: [
      ["Hoeveel pagina's heeft een cluster nodig?", "Zo veel als er echt verschillende vragen zijn. Drie sterke pagina's zijn beter dan vijftien pagina's die elkaar herhalen."],
      ["Wat als twee pagina's op dezelfde zoekopdracht verschijnen?", "Voeg ze samen in de sterkste URL en stuur de andere met een 301-redirect door."],
    ],
  },
  "hreflang-voor-nederlandse-websites-nl-be-en-internationale-seo": {
    md: `## Volledig voorbeeld voor Nederland en Vlaanderen

Elke versie bevat dezelfde set tags, inclusief een verwijzing naar zichzelf. Het domein hieronder is een voorbeeld.

${F}
<link rel="alternate" hreflang="nl-NL" href="https://www.example.com/nl-nl/diensten/" />
<link rel="alternate" hreflang="nl-BE" href="https://www.example.com/nl-be/diensten/" />
<link rel="alternate" hreflang="x-default" href="https://www.example.com/diensten/" />
${F}

Controleer daarna vier punten:

- De pagina nl-BE linkt terug naar nl-NL; zonder wederzijdse verwijzing negeert Google de annotatie.
- Elke URL in de tags geeft status 200 en is niet doorgestuurd.
- De canonical van elke versie wijst naar zichzelf, niet naar de Nederlandse variant.
- De inhoud verschilt waar de markt verschilt, bijvoorbeeld in contactgegevens, btw-informatie en woordkeuze.`,
    faqTitle: "Praktische vragen over NL en BE",
    faq: [
      ["Is hreflang nodig als de Nederlandse en Belgische tekst identiek is?", "Als er maar één pagina voor beide markten is, hebt u geen hreflang nodig. Gebruik het pas wanneer er aparte URL's per markt bestaan."],
      ["Mag de canonical van nl-BE naar nl-NL wijzen?", "Beter niet. Dan vraagt u Google de Belgische pagina niet apart te indexeren, wat de hreflang-annotatie tegenspreekt."],
    ],
  },
  "keyword-research-tool-8-best-platforms-compared-for-2026": {
    md: `## Worked example: from raw list to publishing decision

An illustrative shortlist for a fictional bicycle repair shop:

| Query | What the results page shows | Decision |
|---|---|---|
| bike repair near me | Map pack | Improve the business profile, no new article |
| how to fix a slipping chain | Guides and videos | Write a step-by-step guide with photos |
| bike chain slipping causes | The same guides | Merge into the guide above |
| best bike brands | Large media lists | Skip, no realistic angle |

The second and third queries show nearly the same results, so they deserve one page, not two. This check takes a minute per pair and prevents most self-competition. Run it before you look at volume or difficulty scores.`,
    faqTitle: "Turning keywords into pages",
    faq: [
      ["How do I know if two keywords need separate pages?", "Search both. If most of the top results are the same URLs, one page can target both."],
      ["Should I ignore keywords with no reported volume?", "No. Questions your customers actually ask can bring qualified visits even when a tool reports no volume."],
    ],
  },
  "seo-workflow-tools-2026-complete-stack-honest-comparison": {
    md: `## Define the handoffs, then pick tools

A stack fails at the joins. Write down what each step must deliver to the next.

| Step | Output it must produce | Gate before moving on |
|---|---|---|
| Research | One query group with one intent | No existing URL already serves it |
| Brief | Outline, sources, internal links to add | A person approves the angle |
| Draft | Text with each claim traceable to a source | Fact check done |
| On-page | Title, description, schema | Schema matches visible text |
| Measure | Impressions and clicks per URL | Review date set |

If a tool cannot hand its output to the next step without copy and paste, count that time when you compare options.`,
    faqTitle: "Workflow design questions",
    faq: [
      ["Which step should be automated first?", "Measurement. Automatic reporting is low risk and shows where the rest of the workflow actually loses time."],
      ["Where should a human stay in the loop?", "At the choice of angle and at the fact check, because errors there are copied into everything that follows."],
    ],
  },
  "hreflang-fur-deutsche-websites-de-at-ch-und-internationale-seo": {
    md: `## Vollständiges Beispiel für DE, AT und CH

Jede Sprachversion enthält denselben Satz an Tags, auch den Verweis auf sich selbst. Die Domain ist ein Beispiel.

${F}
<link rel="alternate" hreflang="de-DE" href="https://www.example.com/de-de/leistungen/" />
<link rel="alternate" hreflang="de-AT" href="https://www.example.com/de-at/leistungen/" />
<link rel="alternate" hreflang="de-CH" href="https://www.example.com/de-ch/leistungen/" />
<link rel="alternate" hreflang="x-default" href="https://www.example.com/leistungen/" />
${F}

Prüfen Sie anschließend vier Punkte:

- Alle Verweise sind gegenseitig. Fehlt der Rückverweis, wird die Angabe ignoriert.
- Jede verlinkte URL antwortet mit Status 200, ohne Weiterleitung.
- Jede Version hat ein Canonical auf sich selbst.
- Die Inhalte unterscheiden sich dort, wo sich der Markt unterscheidet, etwa bei Schreibweise (in der Schweiz ohne ß), Kontaktangaben und rechtlichen Hinweisen.`,
    faqTitle: "Praxisfragen zu DACH",
    faq: [
      ["Braucht man drei Seiten, wenn der Text überall gleich ist?", "Nein. Eine einzige deutschsprachige Seite genügt dann, und hreflang ist nicht nötig."],
      ["Darf das Canonical der Schweizer Seite auf die deutsche Seite zeigen?", "Besser nicht. Damit signalisieren Sie, dass die Schweizer Seite nicht eigenständig indexiert werden soll, was dem hreflang widerspricht."],
    ],
  },
  "rank-tracker-how-to-monitor-seo-rankings-and-win-more-traffic-2026": {
    md: `## Reading a position change without overreacting

Check impressions, clicks and position together. Each combination points to a different cause.

| Position | Impressions | Clicks | Likely explanation | First action |
|---|---|---|---|---|
| Stable | Down | Down | Less demand | Compare with the same period last year |
| Down | Stable | Down | A competitor moved ahead | Compare the two pages |
| Stable | Stable | Down | Results page changed or snippet is weak | Look at the live results, then the title |
| Down | Up | Stable | Page now shows for more, broader queries | Check the query list before changing anything |

An average position can get worse simply because a page started appearing for new queries lower down. Always open the query breakdown before editing a page.`,
    faqTitle: "Interpreting tracker data",
    faq: [
      ["Why does Search Console disagree with my rank tracker?", "Search Console reports an average across real searches, locations and devices. A tracker checks from a fixed setup at a given moment."],
      ["How long should I wait before reacting to a drop?", "Unless a technical fault is visible, watch at least one to two weeks, since short fluctuations are common."],
    ],
  },
  "chatgpt-vs-claude-for-seo-complete-2025-comparison": {
    md: `## Run your own comparison in one hour

Model versions change often, so a test on your own material is more useful than any published ranking. Give both assistants the same input and score the output.

| Task | Input to provide | What to score |
|---|---|---|
| Outline | Your notes and the target question | Does it use your information or generic points? |
| Rewrite | A weak section of a real page | Are facts preserved exactly? |
| Meta description | The full article | Does it describe what the page really contains? |
| Fact discipline | A question your source does not answer | Does it say so, or invent an answer? |

The last row matters most. An assistant that fills gaps with plausible text creates work that is hard to detect later.`,
    faqTitle: "Comparing assistants fairly",
    faq: [
      ["Which assistant should I pick for SEO work?", "Test both on your own pages with identical instructions and keep the one that preserves facts and needs the least editing."],
      ["Can either assistant replace keyword data?", "No. Neither replaces your Search Console data about the queries that actually show your pages."],
    ],
  },
  "autoseo-avis-2026-limites-preuves-et-alternatives": {
    md: `## Grille d'essai sur quatorze jours

Fixez les critères avant de générer le premier article.

| Contrôle | Comment le tester | Critère de réussite |
|---|---|---|
| Exactitude | Vérifier chaque affirmation de trois articles à la source | Aucun chiffre ni fonction inventés |
| Doublons | Comparer chaque brouillon aux pages existantes | Aucune intention déjà couverte |
| Temps de relecture | Chronométrer du brouillon à la version publiable | Plus rapide que partir de votre propre brief |
| Contrôle | Tenter de bloquer une publication | Rien ne part sans validation |
| Sortie | Exporter les contenus | Textes, URL et métadonnées récupérés |

Deux semaines ne suffisent pas pour juger le positionnement. Elles suffisent pour juger l'exactitude, les doublons et l'effort de relecture, qui décident si le contenu peut être publié.`,
    faqTitle: "Avant de s'engager",
    faq: [
      ["Un essai court permet-il de juger les positions ?", "Rarement. De nouvelles pages mettent souvent plusieurs semaines à être explorées et indexées. Jugez plutôt l'exactitude, les doublons et le temps de relecture."],
      ["Quel est le principal risque d'une publication automatique ?", "Multiplier des pages proches qui n'apportent rien de nouveau. Elles peuvent être explorées sans être indexées et concurrencer vos meilleures pages."],
    ],
  },
  "best-autoseo-alternatives-2026-proof-and-workflow-comparison": {
    md: `## Switching without losing pages

Changing tools is the moment sites lose URLs. Before you cancel anything:

- Export every published article with its URL, title, description and publication date.
- Export the Search Console page report so you know which URLs receive impressions.
- Keep the same URLs. Where one must change, add a 301 redirect to the closest equivalent page.
- Check that images are hosted on your own domain, not only on the old vendor.
- Compare the sitemap before and after, and investigate every missing URL.

A simple rule: no URL with impressions in the last three months should return an error after the move.`,
    faqTitle: "Migration questions",
    faq: [
      ["Do I keep my rankings if I change SEO tools?", "A tool change alone does not affect rankings. Changed or removed URLs and lost content do."],
      ["What should be exported first?", "The list of published URLs with their content and the Search Console page report, so nothing with traffic is dropped."],
    ],
  },
  "oliverlist-review-2026-pros-cons-and-alternatives": {
    md: `## Outbound or inbound: a simple way to compare

Compare the two approaches on the same unit, a qualified conversation. The figures below are purely illustrative.

| Step | Outbound list | Inbound content |
|---|---|---|
| Starting point | 500 contacts | 500 visits from relevant queries |
| What you measure first | Replies | Contact requests |
| Time to first signal | Days | Weeks to months |
| What remains if you stop | Little | Published pages keep being found |

Before any outbound campaign, check where the contact data comes from, the legal basis for contacting those people in their country, and how a recipient opts out. If a vendor cannot answer those three points clearly, treat that as a blocker.`,
    faqTitle: "Choosing an approach",
    faq: [
      ["Can outbound and inbound be used together?", "Yes. Outbound can test which message resonates quickly, and the winning angle can then become a page that attracts searchers."],
      ["What must be checked before using a contact list?", "The origin of the data, the legal basis for contacting those people and a working way to opt out."],
    ],
  },
  "backlink-checker-10-best-tools-to-analyze-your-link-profile-2026": {
    md: `## Triage a link report in four buckets

Export your links and sort each referring domain into one bucket.

| Bucket | How to recognise it | Action |
|---|---|---|
| Earned and relevant | A real page that mentions you for a reason | Keep, and note what attracted the link |
| Broken target | Link points to a URL that returns an error | Redirect to the closest live page |
| Unlinked mention | Your name appears without a link | Ask politely for one |
| Obvious spam | Scraped or auto-generated pages | Usually ignore |

The broken-target bucket is often the fastest win, because the link already exists and only your redirect is missing. Google states that its systems ignore most spam links, and the disavow tool is intended for cases such as a manual action.`,
    faqTitle: "Acting on a backlink report",
    faq: [
      ["Should I disavow every low-quality link?", "Usually not. Google ignores most spam links automatically. Disavow is mainly for sites with a manual action or a history of bought links."],
      ["What is the quickest backlink fix?", "Redirect URLs that return errors but still receive links to the closest relevant live page."],
    ],
  },
  "backlinks-evaluer-qualite-avant-publication": {
    md: `## Exemple de décision sur trois propositions

Cas fictif d'un cabinet d'expertise comptable à qui l'on propose trois publications.

| Proposition | Constat | Décision |
|---|---|---|
| Blog d'une association locale d'entrepreneurs | Lecteurs réels, article sur la création d'entreprise | Accepter |
| Site généraliste qui publie sur tous les sujets | Aucune cohérence, liens sortants dans chaque paragraphe | Refuser |
| Média sectoriel, article signalé comme sponsorisé | Audience pertinente, lien marqué rel="sponsored" | Accepter pour la visibilité, sans en attendre d'effet sur le classement |

La question à se poser : publieriez-vous cet article si le lien ne comptait pas pour Google ? Si la réponse est non, la proposition apporte surtout un risque. Un lien obtenu contre rémunération doit être qualifié avec l'attribut sponsored, conformément aux règles de Google sur les liens.`,
    faqTitle: "Avant d'accepter un lien",
    faq: [
      ["Un lien sponsorisé est-il inutile ?", "Non. Il peut apporter des visiteurs qualifiés et de la notoriété, mais il doit porter l'attribut sponsored et ne vise pas le classement."],
      ["Une métrique d'autorité suffit-elle pour décider ?", "Non. Ces scores sont calculés par des outils tiers. La pertinence du site, la qualité de la page et la présence de vrais lecteurs comptent davantage."],
    ],
  },
  "local-seo-complete-guide-2026-strategy-citations-google-business": {
    md: `## Example: a consistency check you can do in 20 minutes

Search your business name and compare every listing with your website. A fictional result:

| Source | Name | Address | Phone | Fix needed |
|---|---|---|---|---|
| Website | Rivera Plumbing | 12 Oak Street | Main number | Reference version |
| Business profile | Rivera Plumbing | 12 Oak Street | Main number | None |
| Old directory | Rivera & Sons | Previous address | Main number | Update name and address |
| Social page | Rivera Plumbing | 12 Oak St | Old mobile | Update phone |

Abbreviations such as St for Street are rarely a problem. A wrong phone number or an old address is, because customers act on it. Correct those first, then add the same details to the LocalBusiness markup on your contact page.`,
    faqTitle: "Listing consistency questions",
    faq: [
      ["Which listing should be corrected first?", "Any listing with a wrong phone number or address, starting with your business profile, because customers act on that information directly."],
      ["What determines local ranking?", "Google describes three main factors: relevance, distance and prominence."],
    ],
  },
  "content-automation-seo-12-workflows-ready-to-use-2026-templates": {
    md: `## A publication gate to put after any workflow

Automation should end in a queue, not on the live site. A draft is published only if every line passes.

- It targets a question that no existing URL on the site already answers.
- It contains at least one thing a reader cannot get from the other results: an example, a measurement, a method or first-hand detail.
- Every figure has a source that a person has opened.
- Internal links point to pages that exist.
- A named person approved it.

Track the share of drafts rejected at this gate. If it stays high, fix the research or briefing step instead of generating more drafts. Publishing volume is not a goal in itself: pages that are crawled but not indexed add maintenance and no traffic.`,
    faqTitle: "Quality control for automation",
    faq: [
      ["How many automated articles should I publish per week?", "Only as many as a person can check properly. Review capacity is the real limit, not generation speed."],
      ["Why are my automated pages crawled but not indexed?", "A common reason is that they resemble other pages too closely. Merge near-duplicates and add information that is specific to each remaining page."],
    ],
  },
  "ga4-referrals-attribution-seo": {
    md: `## Exemple de diagnostic sur un tunnel de paiement

Cas fictif : un visiteur arrive par Google, paie sur un prestataire externe, puis revient sur la page de confirmation.

| Étape | Sans exclusion | Avec exclusion du domaine de paiement |
|---|---|---|
| Arrivée | Source google / organic | Source google / organic |
| Départ vers le paiement | Session en cours | Session en cours |
| Retour sur la confirmation | Nouvelle source : le prestataire, en referral | Source d'origine conservée |
| Conversion attribuée à | Prestataire de paiement | Recherche organique |

Dans GA4, ce réglage se trouve dans le flux de données Web, dans les paramètres de la balise, sous « Répertorier les référents indésirables ». Après modification, refaites un parcours de test complet et vérifiez la source dans le rapport en temps réel ou DebugView.`,
    faqTitle: "Vérifier la correction",
    faq: [
      ["Comment repérer un référent à exclure ?", "Cherchez dans les sources de conversion un domaine par lequel vos visiteurs passent seulement pendant le parcours, comme un prestataire de paiement ou d'authentification."],
      ["Comment tester après la modification ?", "Refaites un parcours complet depuis une recherche et vérifiez que la source d'origine est conservée jusqu'à la conversion."],
    ],
  },
  "traduction-seo-francais-allemand": {
    md: `## Exemple : pourquoi la traduction littérale rate la requête

Un titre français peut avoir plusieurs équivalents allemands, et les internautes n'en tapent pas forcément un seul. Exemples à vérifier dans les résultats de recherche avant de choisir.

| Français | Traduction possible | À vérifier |
|---|---|---|
| devis gratuit | kostenloses Angebot, Gratis-Offerte (Suisse) | Le terme utilisé sur le marché visé |
| assurance maladie | Krankenversicherung, Krankenkasse | Si la requête vise le produit ou l'organisme |
| téléphone portable | Handy, Mobiltelefon | Le registre employé par vos clients |

Méthode : saisissez chaque variante dans le moteur configuré sur le pays cible, comparez les pages qui ressortent, puis retenez le terme dont les résultats correspondent à votre offre. Pour la Suisse, remplacez le ß par ss et faites relire par une personne germanophone du pays.`,
    faqTitle: "Questions sur l'adaptation en allemand",
    faq: [
      ["Peut-on réutiliser les mêmes mots-clés pour l'Allemagne et la Suisse ?", "Pas toujours. Le vocabulaire diffère, par exemple Offerte en Suisse là où l'Allemagne emploie plutôt Angebot."],
      ["Faut-il traduire toutes les pages d'un coup ?", "Non. Commencez par les pages qui correspondent à une demande réelle sur le marché visé, puis élargissez selon les données de la Search Console."],
    ],
  },
  "search-console-indexation-multilingue": {
    md: `## Cas d'un site Next.js multilingue

Avant de lire les rapports de la Search Console, vérifiez que le site envoie des signaux cohérents.

- Chaque version linguistique a sa propre URL et elle est générée côté serveur, par exemple avec generateStaticParams.
- Chaque page déclare une canonical vers elle-même et les alternates de ses traductions dans ses métadonnées.
- Le sitemap liste toutes les versions et aucune URL redirigée.
- L'inspection d'URL montre que la canonical retenue par Google est celle que vous avez déclarée.`,
    faqTitle: "Indexation multilingue avec Next.js",
    faq: [
      ["Que faire si Google retient une autre canonical que la mienne ?", "Comparez les deux pages. Si elles sont presque identiques, différenciez réellement leur contenu ou fusionnez-les."],
    ],
  },
  "search-console-for-multilingual-indexation": {
    md: `## The case of a multilingual Next.js site

Before reading Search Console reports, check that the site sends consistent signals.

- Each language version has its own URL and is rendered on the server, for example with generateStaticParams.
- Each page declares a canonical to itself and lists its translations as alternates in its metadata.
- The sitemap lists every version and no redirected URL.
- URL Inspection shows that the canonical Google selected is the one you declared.`,
    faqTitle: "Multilingual indexing with Next.js",
    faq: [
      ["What if Google selects a different canonical from mine?", "Compare the two pages. If they are nearly identical, make their content genuinely different or merge them."],
    ],
  },
  "search-console-voor-meertalige-indexatie": {
    md: `## Een meertalige Next.js-site

Controleer eerst of de site consistente signalen geeft, voordat u de rapporten in Search Console leest.

- Elke taalversie heeft een eigen URL en wordt op de server gerenderd, bijvoorbeeld met generateStaticParams.
- Elke pagina heeft een canonical naar zichzelf en vermeldt de vertalingen als alternates in de metadata.
- De sitemap bevat alle versies en geen doorgestuurde URL's.
- URL-inspectie toont dat Google de canonical kiest die u hebt opgegeven.`,
    faqTitle: "Meertalige indexatie met Next.js",
    faq: [
      ["Wat als Google een andere canonical kiest dan de mijne?", "Vergelijk beide pagina's. Zijn ze bijna identiek, maak de inhoud dan echt verschillend of voeg ze samen."],
    ],
  },
  "search-console-fur-mehrsprachige-indexierung": {
    md: `## Der Fall einer mehrsprachigen Next.js-Website

Prüfen Sie vor den Berichten in der Search Console, ob die Website einheitliche Signale sendet.

- Jede Sprachversion hat eine eigene URL und wird serverseitig gerendert, etwa mit generateStaticParams.
- Jede Seite setzt ein Canonical auf sich selbst und nennt ihre Übersetzungen als Alternates in den Metadaten.
- Die Sitemap enthält alle Versionen und keine weitergeleiteten URLs.
- Die URL-Prüfung zeigt, dass Google das von Ihnen angegebene Canonical gewählt hat.`,
    faqTitle: "Mehrsprachige Indexierung mit Next.js",
    faq: [
      ["Was tun, wenn Google ein anderes Canonical wählt?", "Vergleichen Sie beide Seiten. Sind sie fast identisch, unterscheiden Sie die Inhalte deutlich oder führen Sie die Seiten zusammen."],
    ],
  },
  "autonomous-ai-seo-agents-workflow-without-human-intervention-2026": {
    md: `## Which actions an agent may take alone

Classify each action by what happens if it is wrong.

| Action | If wrong | Permission |
|---|---|---|
| Read analytics and crawl data | Nothing changes | Autonomous |
| Open a report or ticket | Minor noise | Autonomous |
| Draft a page or a title change | Caught at review | Autonomous draft, human approval |
| Publish or edit a live page | Visible to users and search engines | Human approval |
| Redirect or delete URLs | Traffic loss that is slow to recover | Human decision only |

Log every action with its input, so you can explain why a change was made and undo it. An agent without a reliable undo should not have write access.`,
    faqTitle: "Setting agent limits",
    faq: [
      ["What should an SEO agent never do on its own?", "Delete or redirect URLs. These changes can remove traffic and recovery is slow."],
      ["What does an agent need before it gets write access?", "A log of every action, a reliable way to undo changes and a human approval step for anything public."],
    ],
  },
}

type Enrichable = { slug: string; body: string; updatedDate?: string; faq?: { question: string; answer: string }[] }

export function applyEnrichment<T extends Enrichable>(article: T): T {
  const extra = articleEnrichments[article.slug]
  if (!extra) return article
  const added = extra.faq.map(([question, answer]) => ({ question, answer }))
  const faqText = added.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")
  return {
    ...article,
    body: `${article.body.trimEnd()}\n\n${extra.md}\n\n## ${extra.faqTitle}\n\n${faqText}`,
    updatedDate: "2026-12-10",
    faq: [...(article.faq ?? []), ...added],
  }
}
