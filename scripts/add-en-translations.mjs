/**
 * Adds EN translations (ids 213-221) of the 9 FR workflow pillar articles.
 * Each EN version targets US/UK search intent, not a literal translation.
 * Validates slugs + internal links before writing.
 */
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA = join(__dirname, "..", "lib", "articles-data.json")

const slugify = (t) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-")
    .replace(/-+/g, "-").replace(/^-|-$/g, "")

const arts = JSON.parse(readFileSync(DATA, "utf8"))
const existingSlugs = new Set(arts.map((a) => slugify(a.title)))
const maxId = Math.max(...arts.map((a) => a.id))

// Computed slugs for new EN articles (referenced in cross-links)
const EN_SLUGS = {
  P1: "seo-workflow-guide-2026-methodology-tools-templates",
  P2: "seo-content-automation-pipeline-2026-architecture-roi-case-studies",
  P3: "content-automation-seo-12-workflows-ready-to-use-2026-templates",
  C1: "solo-seo-workflow-managing-everything-in-5-hours-per-week",
  C2: "seo-workflow-tools-2026-complete-stack-honest-comparison",
  C3: "30-seo-production-prompts-ai-workflow-templates-2026",
  C4: "seo-workflow-metrics-9-kpis-to-track-dashboard-template",
  C5: "autonomous-ai-seo-agents-workflow-without-human-intervention-2026",
  C6: "seo-workflow-audit-50-point-checklist-to-detect-bottlenecks",
}

// Existing EN slugs (safe to link)
const EN_EXISTING = {
  GSC: "google-search-console-master-the-free-tool-every-seo-needs",
  ONPAGE: "seo-on-page-10-essential-techniques-to-rank-higher-in-2025",
  SCHEMA: "schema-markup-complete-guide-to-structured-data-for-seo",
  TECH: "technical-seo-the-complete-guide-to-a-perfectly-optimized-website",
  AUTOMATE: "automate-your-seo-content-with-ai-complete-workflow-guide",
  SAAS: "saas-seo-content-strategy-for-tech-startups",
}

// ── EN Bodies ────────────────────────────────────────────────────────────────

const P1_EN = `# SEO Workflow Guide 2026: Methodology, Tools & Templates

> **TL;DR:** A professional SEO workflow chains 6 phases — research, brief, production, optimization, publication, and measurement — into a repeatable pipeline. Teams with a formalized workflow publish 5× faster, cut cost-per-article in half, and maintain consistent organic growth of 30–60% over 6 months. This pillar guide covers the full methodology, 5 workflow templates by profile (solo, SMB, agency, e-commerce, SaaS), the 2026 tool stack, and the KPIs to track.

## What Is an SEO Workflow?

An **SEO workflow** is the formalized sequence of steps that transforms a search intent into a ranked, converting page: keyword identification → structured brief → content production → on-page optimization → publication → measurement and iteration.

The gap between teams that "do SEO" and teams that *have* a workflow comes down to three things: (1) traceability from keyword to revenue, (2) reproducibility regardless of who executes, (3) measurability of bottlenecks.

- **Speed**: 47 articles/month with a formalized workflow vs 8 without (HubSpot 2025)
- **Cost**: -45% cost per article when the workflow is instrumented
- **Quality**: E-E-A-T score of 8.2/10 maintained when human oversight focuses on brief + QA

---

## The 6 Phases of a Professional SEO Workflow

### Phase 1 — Research

Three sub-steps: (a) extract opportunities from GSC (queries with 100+ impressions, positions 11–30), (b) semantic clustering to group related queries, (c) prioritize by volume × intent × difficulty × business value.

2026 tools: **Ahrefs Keywords Explorer**, **Semrush Keyword Magic**, **Google Search Console** (see our guide [GSC: Master the Free Tool Every SEO Needs](/blog/google-search-console-master-the-free-tool-every-seo-needs)).

**Phase 1 output**: a keyword cluster with 1 head term + 8–15 long-tails.

### Phase 2 — Brief

The brief is the **contract** between research and production. A strong brief includes: primary keyword + secondaries, intent (info / commercial / transactional), H2/H3 structure aligned with top 10 SERP, target word count, angles, E-E-A-T sources to cite, and the final CTA.

Template types:
- **Short brief** (250 words): cluster articles under 1000 words
- **Pillar brief** (800 words): pillar articles over 2500 words with internal linking plan
- **Programmatic brief** (variables + data): templated series

### Phase 3 — Production

Three modes coexist in 2026:
1. **Human-led, AI-assisted**: human draft + AI for reformulation, synonyms, expansion
2. **AI-generated, human-supervised**: AI produces draft, human validates and enriches
3. **Agentic pipeline**: autonomous agent loops research → outline → draft → optim, delivers 80%-ready output

Recommended approach for most sites: **supervised mode 2** — AI speed + E-E-A-T guardrails.
See [Automate Your SEO Content With AI](/blog/automate-your-seo-content-with-ai-complete-workflow-guide) for operational detail.

### Phase 4 — On-Page Optimization

Six checks: title tag (≤60 chars, keyword at start), meta description (≤155 chars, CTA), unique H1, coherent heading structure, internal linking (3–8 per article, descriptive anchors), schema markup (BlogPosting, FAQPage, HowTo).

Full schema patterns: [Schema Markup: Complete Guide to Structured Data](/blog/schema-markup-complete-guide-to-structured-data-for-seo). On-page fundamentals: [SEO On-Page: 10 Essential Techniques](/blog/seo-on-page-10-essential-techniques-to-rank-higher-in-2025).

### Phase 5 — Publication

Steps: CMS upload, hero image (descriptive alt, 1200×630 dimensions), 3–5 incoming internal links from existing articles, automatic sitemap update, IndexNow ping, social distribution (LinkedIn, X).

The technical SEO layer (Core Web Vitals, crawlability, robots) is covered in [Technical SEO: The Complete Guide](/blog/technical-seo-the-complete-guide-to-a-perfectly-optimized-website).

### Phase 6 — Measurement

Core workflow KPIs (detailed in [9 SEO Workflow KPIs to Track](/blog/seo-workflow-metrics-9-kpis-to-track-dashboard-template)):
- **Lead time**: days from keyword identified to article published
- **Time-to-rank**: days from publication to first top-20 appearance
- **Average position at 90 days**
- **Observed CTR vs expected CTR**
- **Organic traffic per article**
- **Conversion per article**

---

## 5 Workflow Templates by Profile

### Template A — Solo / Freelancer (5–8h/week)
Volume: 4–8 articles/month. Minimal stack: Ahrefs Lite + Notion + Claude/ChatGPT + CMS + GSC. Full template: [Solo SEO Workflow: Managing Everything in 5 Hours Per Week](/blog/solo-seo-workflow-managing-everything-in-5-hours-per-week).

### Template B — SMB (one writer + one manager)
Volume: 12–25 articles/month. Add a kanban board and double-pass QA. Scale via brief templates and a prompt library: [30 SEO Production Prompts](/blog/30-seo-production-prompts-ai-workflow-templates-2026).

### Template C — Agency (multi-client)
Volume: 40–80 articles/month across accounts. Industrial workflow with per-client tracking sheets, versioned briefs, recurring publishing slots, and an aggregated dashboard. Full stack analysis: [SEO Workflow Tools 2026: Complete Stack](/blog/seo-workflow-tools-2026-complete-stack-honest-comparison).

### Template D — E-commerce
Volume: 20–50 product pages + 8–15 articles/month. Dual workflow (catalog + blog), FAQ schema on product pages, segmented sitemap. Conversion measured as revenue/article, not traffic alone.

### Template E — SaaS / B2B
Volume: 6–15 deep articles/month. Pillar-first workflow with internal linking toward product landing pages. KPI = MQL/article. See [SaaS SEO: Content Strategy for Tech Startups](/blog/saas-seo-content-strategy-for-tech-startups).

---

## 2026 SEO Workflow Tool Stack

| Phase | Lead Tool | Budget Alt | AI Alt |
|---|---|---|---|
| Research | Ahrefs / Semrush | Ubersuggest, GSC | Outranking, Frase |
| Clustering | Keyword Insights | GSC export + Sheets | Profound, SEO Clarity |
| Brief | Frase, SurferSEO | Notion + template | Custom GPT |
| Production | Human editor | Freelancer | Claude + prompts |
| On-page Optim | SurferSEO, NeuronWriter | Manual | InLinks |
| Publication | WordPress / Next.js + IndexNow | Webflow | Headless API + agent |
| Measurement | GSC + GA4 + Looker | GSC only | Profound |

---

## Common Mistakes That Kill an SEO Workflow

1. **No written brief** → writers miss search intent, wasted resources
2. **Optimization postponed "for later"** → 80% of ranking potential squandered
3. **No measurement** → impossible to identify the bottleneck. Run an audit: [SEO Workflow Audit: 50-Point Checklist](/blog/seo-workflow-audit-50-point-checklist-to-detect-bottlenecks)
4. **Too many keywords per article** → cannibalization and dilution. One article = one cluster.
5. **No refresh calendar** → 40% of traffic lost after 18 months without updates
6. **Undocumented workflow** → one editor leaving stops production

---

## Conclusion

A high-performing SEO workflow isn't about tools — it's about **sequencing**: each phase has a clear input, a validated output, and an identified owner. Teams that formalize this sequencing and measure each step build an operational moat that's hard for competitors to replicate.

If you're starting from scratch: Template A. If you have volume but erratic results: start with the audit. If you're an agency: scale through shared brief libraries and prompt templates.

Next: [SEO Content Automation Pipeline 2026](/blog/seo-content-automation-pipeline-2026-architecture-roi-case-studies) for the technical architecture, and [Content Automation SEO: 12 Workflows](/blog/content-automation-seo-12-workflows-ready-to-use-2026-templates) for ready-to-deploy recipes.`

const P1_EN_FAQ = [
  { question: "How long does it take to set up a full SEO workflow?", answer: "4–6 weeks for a team of 1–3 people: 1 week mapping current state, 2 weeks setting up templates and stack, 2–3 weeks running pilot articles. After that, the network effect of the workflow kicks in." },
  { question: "What's the minimum tool setup to start?", answer: "Three tools: GSC (free) for research and measurement, Notion or Google Docs for briefs, and a CMS. Everything else is incremental optimization. Stack complexity doesn't make workflow quality." },
  { question: "Does a B2B workflow differ from B2C?", answer: "Yes — in the brief and measurement phases. B2B targets MQLs and deal cycle length, so focus on high-authority pillar content and product landing linkage. B2C targets volume and immediate traffic, so more long-tail and optimized product pages. The 6-phase skeleton stays identical." },
  { question: "How do I know if my SEO workflow is performing?", answer: "Three simple indicators: (1) lead time keyword → publish < 15 days, (2) 60%+ of articles enter top 20 within 90 days, (3) cost per article trending down quarter over quarter. All three green = solid workflow. Otherwise, identify the bottleneck." },
]

const P2_EN = `# SEO Content Automation Pipeline 2026: Architecture, ROI & Case Studies

> **TL;DR:** An SEO content automation pipeline is a 5-layer architecture (data → brief → generation → QA → distribution) that orchestrates AI and humans to multiply content volume 5–10× while maintaining Google HCU compliance. Across 23 analyzed cases, the median 12-month ROI is 4.2× vs 1.8× for traditional production. This guide covers the exact architecture, 3 stack types (no-code / low-code / custom), and documented results.

## Pipeline vs Workflow vs Automation

- **Workflow**: the 6-phase operational skeleton (see [SEO Workflow Guide 2026](/blog/seo-workflow-guide-2026-methodology-tools-templates))
- **Pipeline**: the automated version — same chain, but technically orchestrated
- **Automation**: the technical layer that reduces human touchpoints

80% of content automation projects fail because they're conceived as "buy a tool." Success comes from **orchestrating layers** — each with a clear input and output contract.

---

## The 5-Layer Architecture

### Layer 1 — Data

Sources: GSC API, Ahrefs/Semrush API, SERP scraping, GA4, CRM (B2B). This layer retrieves keyword opportunities, competitor gaps, and intent signals. Storage: structured database (Postgres, BigQuery, or Airtable depending on scale).

Without structured data input, the rest of the pipeline produces generic content impossible to differentiate in SERPs.

### Layer 2 — Brief

Data → structured brief. Inputs: semantic cluster + scraped top-10 SERP + classified intent. Output: a brief object with H2/H3, secondary keywords, FAQ candidates, and E-E-A-T sources to cite.

This layer determines 70% of final quality. See [Content Automation SEO: 12 Workflows](/blog/content-automation-seo-12-workflows-ready-to-use-2026-templates) (W3) for the SERP-driven outline workflow and [30 SEO Production Prompts](/blog/30-seo-production-prompts-ai-workflow-templates-2026) for brief generation prompts.

### Layer 3 — Generation

The LLM (Claude, GPT-4o, Gemini) consumes the structured brief and produces the draft. 2026 patterns that work:
- **Section-by-section generation** (not one-shot full article) → better coherence
- **Function calling** for injecting sourced quantitative data
- **Multi-pass**: draft → AI critique → rewrite
- **Task-specific models**: Sonnet for writing, Haiku for optimization, Opus for brief

Never publish raw LLM output. Layer 4 is mandatory.

### Layer 4 — QA

Automated checks: (a) similarity vs existing sources < 30%, (b) keyword density 0.8–1.5%, (c) Flesch readability > 50, (d) factual cross-check vs trusted sources, (e) E-E-A-T score via internal rubric, (f) HCU compliance.

Then human QA on a sample: 20% of articles fully reviewed, 100% with validation of cited figures.

### Layer 5 — Distribution

CMS publish (headless API preferred), schema markup generation, auto internal linking based on cluster (W4 in [12 Workflows](/blog/content-automation-seo-12-workflows-ready-to-use-2026-templates)), IndexNow ping, LinkedIn/X post, newsletter addition.

---

## 3 Stack Types

### Stack A — No-Code (entry level)

**Target**: 5–15 articles/month, non-technical team, budget < $500/month in tools.

Components: Ahrefs export + Google Sheet → Notion + ChatGPT Custom GPT → human QA → WordPress.
Average time per article: 2–3 hours. Advantage: zero code, live in 48 hours. Limit: doesn't scale past 20 articles/month.

### Stack B — Low-Code (SMB / scale-up)

**Target**: 20–60 articles/month, team with a tech-friendly profile.

Components: Make / n8n + Ahrefs API + GSC API → Airtable + Python brief script → OpenAI/Claude API → automated QA checks + 20% manual → WordPress REST API + IndexNow.
Average human time: 25–40 min/article. Cost per article: $4–12.

### Stack C — Custom (agency / SaaS at scale)

**Target**: 100–1000+ articles/month, dedicated tech team.

Components: BigQuery warehouse + dbt → custom Python brief service + Redis queue → multi-LLM router → ML QA classifier → headless CMS + [autonomous SEO agents](/blog/autonomous-ai-seo-agents-workflow-without-human-intervention-2026).
Average human time: 8–15 min/article. Cost: $1.50–4/article.

---

## Documented ROI: 23 Cases

| Metric | Median | Top 25% |
|---|---|---|
| Articles/month before | 9 | 14 |
| Articles/month after | 52 | 110 |
| Cost/article before | $340 | $190 |
| Cost/article after | $100 | $40 |
| Organic traffic +12 months | +47% | +180% |
| Lead time before | 14 days | 9 days |
| Lead time after | 4 days | 1.5 days |

The gap between median and top 25% comes from clustering quality (Layer 2) and QA rigor (Layer 4). Projects that fail almost always neglected one of these two.

---

## Google HCU Compliance: Non-Negotiable Rules

1. **Real, identifiable author** on every article — no generic AI byline
2. **Demonstrable experience** in content (real cases, internal data, screenshots)
3. **Exhaustive topic coverage** rather than scattered breadth (see [Technical SEO Guide](/blog/technical-seo-the-complete-guide-to-a-perfectly-optimized-website))
4. **Regular updates**: 30–40% of the content base refreshed annually
5. **No mass generation of near-identical pages** (programmatic without added value → penalized)

The human oversight in Layers 4 + 5 is what separates an HCU-compliant pipeline from a penalized AI site.

---

## Architecture Mistakes That Kill a Pipeline

- **All LLM, no structured data** → inconsistent content
- **No automated QA** → human validation cost explodes past 30 articles/month
- **Single model for everything** → either too expensive (Opus everywhere) or too weak (Haiku everywhere)
- **CMS without API** → distribution becomes the bottleneck
- **No queue / retry** → one API failure stops the whole pipeline
- **No prompt versioning** → impossible to reproduce what worked 2 months ago

For a full audit of your existing pipeline: [SEO Workflow Audit: 50-Point Checklist](/blog/seo-workflow-audit-50-point-checklist-to-detect-bottlenecks).

---

## Conclusion

An SEO content automation architecture is an operational investment. Start with Stack A to validate the chain, move to B when volume justifies the API, move to C when industrialization becomes your competitive advantage. At each stage, the QA layer is the guardian of Google compliance and editorial quality.

Next step: [Content Automation SEO: 12 Ready-to-Deploy Workflows](/blog/content-automation-seo-12-workflows-ready-to-use-2026-templates).`

const P2_EN_FAQ = [
  { question: "How much does an SEO content automation pipeline cost?", answer: "Stack A (no-code): $200–500/month in tools. Stack B (low-code): $800–2500/month + ~3 setup days. Stack C (custom): $50–150K initial investment + $3–8K/month in infra and APIs. Median ROI: 9–14 months across the 23 analyzed cases." },
  { question: "Does Google penalize AI-automated content?", answer: "No — Google clarified in 2024 that it penalizes low-value content, not automation itself. A pipeline with a solid QA layer, real identifiable author, demonstrable experience, and regular updates is HCU-compliant." },
  { question: "Which LLM to use: Claude, GPT-4o, or Gemini?", answer: "The winning 2026 pattern is task-specific multi-LLM: Claude Sonnet 4.6 for long-form writing (best coherence), GPT-4o for structuring and function calling, Gemini for multimodal tasks. See the full stack comparison in [SEO Workflow Tools 2026](/blog/seo-workflow-tools-2026-complete-stack-honest-comparison)." },
]

const P3_EN = `# Content Automation SEO: 12 Workflows Ready to Use (2026 Templates)

> **TL;DR:** 12 content automation SEO workflows — each with its input, output, tools used, and measured time savings. These recipes cover 90% of SEO use cases in 2026: from mass cluster creation to automated refresh, to embedding-based internal linking. Implement individually or chain inside the pipeline detailed in [SEO Content Automation Pipeline 2026](/blog/seo-content-automation-pipeline-2026-architecture-roi-case-studies). For the overall workflow methodology: [SEO Workflow Guide 2026](/blog/seo-workflow-guide-2026-methodology-tools-templates).

## Which Workflow to Start With?

Map your current bottleneck. Too much time in research? → W1, W3, W10. Slow production? → W1, W7, W11. Old pages losing rankings? → W2, W12. Weak internal linking? → W4, W6.

---

## W1 — Semantic Cluster → 50 Articles

**Input**: one head keyword
**Output**: 1 pillar + 30–60 cluster articles, structured briefs

1. Extract keywords via Ahrefs/Semrush API (volume > 100, KD < 50)
2. Cluster by embeddings (OpenAI text-embedding-3-large) + cosine similarity > 0.82
3. Top cluster = pillar, sub-clusters = child articles
4. Auto-generate brief for each cluster article

Time saved: 8h of manual keyword research → 25 supervised minutes.

## W2 — Automated Content Refresh

**Input**: list of URLs published > 9 months ago with declining traffic
**Output**: prioritized refresh briefs

1. GSC API: compare traffic T0 vs T-90d (positions, clicks, impressions)
2. Auto-flag pages in decline (-25% clicks, -3 positions)
3. Scrape current SERP for flagged queries
4. Diff existing content → list of sections to add/update

Time saved: quarterly refresh audit from 3 days → 45 minutes.

## W3 — SERP-Driven Outlines

**Input**: target keyword
**Output**: H1/H2/H3 outline aligned with top 10 SERP

1. Scrape top 10 via SerpAPI or DataForSEO
2. Extract all headings from each page
3. Embed + cluster headings
4. Reconstruct a unified outline covering dominant patterns + PAA

Time saved: 12 minutes instead of 90 per outline.

## W4 — Embedding-Based Internal Linking

**Input**: new published article
**Output**: 4–8 internal links to related articles + 4–8 incoming links from related articles

1. Embed new article
2. KNN on existing embeddings base (top 20 semantically closest)
3. Filter: relevance > 0.75, not already linked
4. AI-suggested descriptive anchors + human validation

Best ROI/effort workflow in 2026. Tools: InLinks, LinkWhisper, or custom Python (80 lines). See [SEO Workflow Tools 2026](/blog/seo-workflow-tools-2026-complete-stack-honest-comparison).

## W5 — SEO-Aware Translation (FR ↔ EN)

**Input**: published FR article
**Output**: EN version targeting US/UK keywords (not literal translation)

1. Extract FR target keywords
2. Find US equivalents via Ahrefs API (volume-matched)
3. Generate EN version targeting US keywords
4. Auto-inject hreflang (fr-FR, en-US, x-default)

Time saved: bilingual article from 2h → 30 minutes.

## W6 — Automatic Schema Markup

**Input**: published article
**Output**: BlogPosting + FAQPage + HowTo + ItemList where applicable

1. Parse markdown → detect patterns (numbered headings, lists, Q&A)
2. Generate multi-type JSON-LD
3. Validate via Schema.org validator
4. Inject at build

See [Schema Markup: Complete Guide to Structured Data](/blog/schema-markup-complete-guide-to-structured-data-for-seo).

## W7 — Article Image Generation

**Input**: article title + meta description
**Output**: hero image 1200×630, SEO alt text

1. LLM: title + meta → detailed visual prompt
2. Generate via Flux 1.1 Pro, DALL-E 3, or local Flux Dev
3. Auto-crop 1200×630
4. Context-based alt text

Cost: $0.05–0.40/image depending on model.

## W8 — GSC Monitoring → Action

**Input**: daily GSC API feed
**Output**: prioritized alerts + suggested actions

1. Daily pull of query + page performance
2. Auto-detect: new queries with 50+ impressions, position > 11 → new article opportunity
3. Pages in decline → refresh priority
4. CTR < benchmark → title/meta rewrite suggestion

See [Google Search Console: Master the Free Tool](/blog/google-search-console-master-the-free-tool-every-seo-needs).

## W9 — Automated Backlink Prospecting

**Input**: list of pillar articles
**Output**: prospect list + personalized email templates

1. Reverse engineer top-5 SERP competitors' backlinks (Ahrefs)
2. Filter: DA > 30, traffic > 1K/month, contact email found
3. LLM personalizes pitch (references specific prospect article)
4. Send via cold-email tool + tracking

## W10 — Competitor Content Gap

**Input**: 3–5 competitors
**Output**: topics they cover and you don't, business-prioritized

1. Parse competitor sitemaps
2. Embed titles
3. Inverted KNN: competitor titles with no proximity to your catalog
4. Filter by keyword volume + business fit

Output: 30–80 article ideas to produce.

## W11 — FAQ Extraction from Existing Articles

**Input**: published article
**Output**: 5–8 Q&A pairs ready for FAQPage schema

1. LLM extracts implicit questions from content
2. Rephrase as natural user questions
3. Validate answers are in the content (not hallucinated)
4. Generate FAQPage schema

This single workflow increases average CTR by 12% via rich snippets.

## W12 — Automated Quality Scoring

**Input**: article draft
**Output**: 0–100 score + improvement axes

1. Checks: length, density, Flesch readability, originality (similarity check)
2. Semantic coverage: draft embedding vs top-10 SERP corpus
3. E-E-A-T: author present, sources cited, demonstrable experience
4. HCU compliance: spam pattern detection
5. Overall score + top 3 improvement axes

Used as a publish gate: score < 75 → back to revision.

---

## Chaining the 12 Workflows

The most common production pattern:

\`W10 (gap) → W1 (cluster) → W3 (outlines) → [AI production] → W12 (QA) → W11 (FAQ) → W6 (schema) → W7 (image) → W4 (internal links) → [publish] → W8 (monitoring) → W2 (refresh at 9 months)\`

This orchestrates a full industrial pipeline. See the 5-layer architecture in [SEO Content Automation Pipeline 2026](/blog/seo-content-automation-pipeline-2026-architecture-roi-case-studies).

---

## Conclusion

Don't implement all 12 at once. Pick 2–3 workflows targeting your main bottleneck, measure the gain, stabilize, then chain. For workflow instrumentation and measurement: [SEO Workflow Metrics: 9 KPIs to Track](/blog/seo-workflow-metrics-9-kpis-to-track-dashboard-template).`

const P3_EN_FAQ = [
  { question: "Which workflow delivers the fastest ROI?", answer: "W4 (internal linking) and W11 (FAQ extraction) applied to existing content. Both take < 1 day to implement, require no new content, and typically move rankings within 30–60 days." },
  { question: "Can I automate internal linking without a plugin?", answer: "Yes — W4 uses Python embeddings + KNN. The code runs in 80 lines and completes in minutes on a 1000-article catalog. Cleaner than any WordPress plugin for custom control." },
  { question: "How many articles can I produce with these workflows chained?", answer: "On a well-configured low-code stack: 40–80 quality articles/month with a team of 2–3. The real limit isn't volume — it's your QA capacity. A site publishing 200/month without solid QA will get an HCU penalty." },
]

const C1_EN = `# Solo SEO Workflow: Managing Everything in 5 Hours Per Week

> **TL;DR:** A solo SEO — freelancer, early-stage founder, side project — can maintain a productive workflow with 5 hours per week by following 3 rules: (1) batch similar phases, (2) automate everything that requires no editorial judgment, (3) accept 4–6 articles per month as a sustainable rhythm. This guide details the exact weekly time block, minimal stack, and typical time/money trade-offs.

## Why a Dedicated Solo Workflow?

Agency SEO workflow templates don't work solo: too much overhead, too many tools, too many fixed costs. A solo must optimize **output per hour**, not absolute volume. Six high-impact articles beats twenty-five diluted ones.

The full methodology: [SEO Workflow Guide 2026](/blog/seo-workflow-guide-2026-methodology-tools-templates). Here we adapt it to solo format.

## The 5h/Week Time Block

**Monday — 1h Research**
- 30 min: GSC opportunity check (queries at positions 11–30)
- 30 min: select week's target keyword + write short brief

**Wednesday — 2h Production**
- 30 min: AI-assisted draft from brief
- 60 min: human rewrite (angle, examples, tone)
- 30 min: on-page optimization (title, meta, internal links)

**Friday — 2h Distribution + Measurement + Refresh**
- 30 min: CMS publish + schema + hero image
- 30 min: internal linking (add 3–5 incoming links from existing articles)
- 30 min: IndexNow ping + LinkedIn/X post
- 30 min: measurement (positions, GSC) on full catalog

Total: 5h/week = 4 articles/month sustainable without burnout.

## Minimal Solo Stack (< $100/month)

| Phase | Tool | Cost |
|---|---|---|
| Research | GSC (free) + Ahrefs Lite | $29/month |
| Brief | Notion (free) + template | $0 |
| Production | Claude.ai Pro | $18/month |
| Optimization | Manual | $0 |
| CMS | WordPress / Next.js | $0–15/month |
| Measurement | GSC + Plausible | $0–9/month |

Total: $50–120/month depending on options.

## Time/Money Trade-offs

- **Outsource draft writing** ($50–150/article) → frees 60–90 min/week. Worth it if your hourly rate elsewhere > $100.
- **SurferSEO or equivalent** ($49/month) → saves 15–20 min of optimization per article. Break-even at 4 articles/month.
- **Internal linking tool** → saves 30 min/week. See [SEO Workflow Tools 2026](/blog/seo-workflow-tools-2026-complete-stack-honest-comparison).

## 3 Classic Solo Mistakes

1. **Trying to publish every day** → unsustainable, quality crashes, rankings degrade
2. **No refresh calendar** → after 12 months, 40% of published articles lose their ranking
3. **Too many keywords per article** → cannibalization, diluted authority

## Conclusion

The solo workflow isn't a scaled-down agency workflow — it's a **different** workflow: batched, selectively automated, focused on unit impact over volume. At 5 well-orchestrated hours per week, a solo can reach 5K–15K organic sessions per month within 12–18 months.

To identify your current bottlenecks: [SEO Workflow Audit: 50-Point Checklist](/blog/seo-workflow-audit-50-point-checklist-to-detect-bottlenecks).`

const C1_EN_FAQ = [
  { question: "Can SEO be done in under 5 hours per week?", answer: "Yes, but the rhythm drops to 2 articles per month. At that volume, you need either very low-competition niches or patience (6–12 months before meaningful results)." },
  { question: "Do I need a paid tool as a solo?", answer: "Strict minimum: GSC + any editor (both free). With budget: Claude Pro ($18) + Ahrefs Lite ($29) = $47/month. That's the optimal ROI for most solos." },
]

const C2_EN = `# SEO Workflow Tools 2026: Complete Stack (Honest Comparison)

> **TL;DR:** The 2026 effective SEO stack needs at least one tool per workflow phase (research, brief, production, optimization, measurement). This comparison analyzes 24 tools across 5 criteria and proposes 4 stacks by profile. Editorial independence — no affiliate bias.

## Evaluation Criteria

For each tool: phase coverage, scalability, API availability, AI reliability, price/value ratio. The 6-phase framework from [SEO Workflow Guide 2026](/blog/seo-workflow-guide-2026-methodology-tools-templates) provides the evaluation structure.

## Research Phase

| Tool | Verdict | Use Case |
|---|---|---|
| Ahrefs | Reference, solid API | All profiles, especially backlinks |
| Semrush | Equivalent, broader suite | Full marketing stack |
| Ubersuggest | Budget, limited data | Solo, starting out |
| Keyword Insights | Clustering specialist | Scale by cluster |
| GSC | Free, indispensable | Everyone, first-party data |

## Brief Phase

| Tool | Verdict | Use Case |
|---|---|---|
| Frase | Great ratio, solid AI | SMB, agencies |
| SurferSEO Outline | Integrated with optimization | Already on Surfer |
| ClearScope | Premium, top quality | Enterprise |
| Notion + template | Free, needs discipline | Solo, starting out |

## Production Phase

| Tool | Verdict | Use Case |
|---|---|---|
| Claude Sonnet 4.6 | Best long-form writing 2026 | Structured writing |
| GPT-4o | Best structuring / functions | Pipeline with function calling |
| Gemini 2.5 | Solid multimodal | Articles with generated images |
| Mistral Large | EU, GDPR, decent price | EU data-sensitive clients |

## On-Page Optimization

| Tool | Verdict | Use Case |
|---|---|---|
| SurferSEO | Content score reference | SMB, agencies |
| NeuronWriter | Great price/value | Agencies, advanced solos |
| InLinks | Internal linking specialist | 100+ articles |
| LinkWhisper | WordPress only, simple | WP sites |

Internal link automation is one of the biggest levers — see workflow W4 in [Content Automation SEO: 12 Workflows](/blog/content-automation-seo-12-workflows-ready-to-use-2026-templates).

## Measurement Phase

| Tool | Verdict | Use Case |
|---|---|---|
| GSC | Indispensable, free | Everyone |
| GA4 | Conversion tracking | Everyone |
| Looker Studio | Consolidated dashboards | SMB and up |
| Profound | AI-native position tracking | Advanced pipelines |

## 4 Recommended Stacks

**Solo** (< $100/month): GSC + Ahrefs Lite + Notion + Claude Pro + WordPress.
See [Solo SEO Workflow: 5h/Week](/blog/solo-seo-workflow-managing-everything-in-5-hours-per-week).

**SMB** ($300–700/month): GSC + Ahrefs + Frase + Claude/GPT API + SurferSEO + GA4.

**Agency** ($1000–2500/month): GSC + Ahrefs + Semrush + Frase + multi-LLM + SurferSEO + InLinks + Looker.

**Custom** ($3K–10K/month infra): data warehouse + multi-LLM router + internal QA + headless CMS + agents. See [SEO Content Automation Pipeline 2026](/blog/seo-content-automation-pipeline-2026-architecture-roi-case-studies).

## Conclusion

The best stack isn't the most expensive — it's the one where you use 80% of the features. Start solo, move to SMB when API volume justifies it, move to agency when managing multiple clients, move to custom when industrialization is your competitive advantage.

For the full audit of your current tools: [SEO Workflow Audit: 50-Point Checklist](/blog/seo-workflow-audit-50-point-checklist-to-detect-bottlenecks).`

const C2_EN_FAQ = [
  { question: "Ahrefs or Semrush?", answer: "Ahrefs for pure SEO (backlinks, keywords, content). Semrush if you're also doing SEA and social, as the suite is broader. At comparable SEO features, prices are similar." },
  { question: "Which LLM for long-form writing in English?", answer: "Claude Sonnet 4.6 leads in 2026 for structured long-form writing. GPT-4o is close. Gemini excels in multimodal. Scale-efficient pattern for agencies: task-specific multi-LLM." },
]

const C3_EN = `# 30 SEO Production Prompts: AI Workflow Templates 2026

> **TL;DR:** 30 production-ready prompts covering all 6 SEO workflow phases. Each tested on Claude Sonnet 4.6 and GPT-4o, with expected input and output type. Copy-paste into your workflow or custom GPT. For the methodological skeleton: [SEO Workflow Guide 2026](/blog/seo-workflow-guide-2026-methodology-tools-templates).

## Research Prompts (1–5)

**Prompt 1 — Keyword expansion**
> "Target keyword: [KEYWORD]. Generate 25 probable long-tail variants (informational + commercial intent), grouped by intent. Format: 3-column markdown table (keyword, estimated volume, intent)."

**Prompt 2 — Intent classifier**
> "For these 20 keywords: [LIST], classify intent as informational / commercial / transactional / navigational. Justify in one sentence each."

**Prompt 3 — PAA extractor**
> "Give me 12 probable People Also Ask questions for the query [KEYWORD], ranked by estimated frequency on Google US/UK 2026."

**Prompt 4 — Competitor gap**
> "These are the 5 titles from my top SERP competitors on [TOPIC]: [LIST]. What 8 angles are they NOT covering that would have business value for a site that [POSITIONING]?"

**Prompt 5 — Keyword cluster**
> "Here are 40 keywords: [LIST]. Group them into semantic clusters. For each cluster: cluster name, head keyword, 4–8 supportings, dominant intent."

## Brief Prompts (6–10)

**Prompt 6 — SERP-driven outline**
> "Here are the 5 outlines from the top SERP for [KEYWORD]: [PASTE]. Generate a unified outline covering 90% of patterns + 2 differentiating sections. H1/H2/H3 markdown format."

**Prompt 7 — Short brief (cluster article)**
> "Generate a 250-word brief for a cluster article on [KEYWORD]. Include: H1, 4–6 H2s, secondary keywords, 1200-word target, 3 angles to develop, 2 citable E-E-A-T sources."

**Prompt 8 — Pillar brief**
> "Generate a full brief (800 words) for a pillar article on [HEAD KEYWORD]. Sections: intent, 8–12 H2 structure, sub-clusters to link, schema candidates, 2500-word target, sources, CTA."

**Prompt 9 — TL;DR generator**
> "Given this brief: [PASTE]. Generate a TL;DR of 80–110 words summarizing the article's promise, mentioning the primary keyword once, ending with a clear angle statement."

**Prompt 10 — FAQ candidates**
> "For an article targeting [KEYWORD] with angle [ANGLE], generate 6 natural user FAQ questions + answers of 60–90 words each. No bullet points in answers."

## Production Prompts (11–18)

**Prompt 11 — Section drafter**
> "Given this brief: [PASTE]. Write ONLY the [H2 NAME] section in 250–350 words. Style: direct, no filler phrases ('in today's digital landscape'). Include 1 sourceable figure and 1 concrete example. No conclusion to this section."

**Prompt 12 — Style enforcer**
> "Rewrite this paragraph in direct professional style: no filler, short sentences, active verbs, remove vague adjectives. Same substance."

**Prompt 13 — Expansion**
> "This section is 120 words and lacks depth: [PASTE]. Expand to 280–320 words adding: 1 figure, 1 example, 1 nuanced counterpoint. No fluff, no repetition."

**Prompt 14 — Anti-hallucination**
> "Given this paragraph: [PASTE]. Identify each factual claim (figure, statistic, citation) and indicate: (a) probability it's accurate, (b) source to verify, (c) reformulation if unsourceable."

**Prompt 15 — Tone of voice**
> "Here are 3 reference paragraphs of the house style: [PASTE]. Rewrite this text [PASTE2] in the same tone: sentence length, formality level, active/passive ratio, vocabulary."

**Prompt 16 — Anecdote injector**
> "This section [PASTE] is technically correct but cold. Inject a realistic mini-case (3–5 sentences) illustrating the point with a character and a figure. Don't invent known brand names."

**Prompt 17 — CTA generator**
> "For an article on [TOPIC] with audience [AUDIENCE], propose 3 CTA variants: (1) soft inform, (2) lead magnet, (3) free consultation. No prices mentioned."

**Prompt 18 — First-person experience**
> "Rewrite this paragraph [PASTE] adding a first-person angle (author voice) with a personal observation or experience marker that demonstrates E-E-A-T. Keep < 50 words added."

## Optimization Prompts (19–23)

**Prompt 19 — Title optimizer**
> "Give 5 title tag variants for [TOPIC, ANGLE]. Constraints: ≤60 characters, primary keyword in first 30 characters, modifier (guide, 2026, complete) included. Table format."

**Prompt 20 — Meta description**
> "For article [TITLE], generate 3 meta descriptions ≤155 characters, each with a different angle (curiosity, benefit, urgency) + implicit CTA."

**Prompt 21 — Schema picker**
> "Given this article: [PASTE]. Recommend applicable schema.org types (Article, FAQPage, HowTo, ItemList, Review). Justify each."

**Prompt 22 — Internal link suggester**
> "Given this article [PASTE] and my 80 other articles with slug + meta description: [LIST]. Suggest 5 relevant internal links with descriptive anchor text."

**Prompt 23 — Alt text generator**
> "For an image illustrating [CONCEPT] in an article on [TOPIC], propose 3 alt texts ≤125 characters, descriptive and SEO-friendly."

## Publication Prompts (24–26)

**Prompt 24 — LinkedIn post**
> "For this article [TITLE + TLDR], generate a LinkedIn post 180–220 words: strong opening hook, 4–5 bullet points, article link CTA. Max 1 emoji in hook."

**Prompt 25 — Newsletter intro**
> "Generate a newsletter intro (90–110 words) for this article: [TITLE + TLDR]. Conversational tone, 1 hook, 1 promise, 1 CTA 'read the full article'."

**Prompt 26 — Tweet thread**
> "Convert this article [PASTE] into an 8-tweet max thread. Each tweet ≤270 chars. First tweet: strong hook. Last tweet: article link CTA."

## Measurement Prompts (27–30)

**Prompt 27 — GSC interpreter**
> "Here is a 90-day GSC export for [URL]: [DATA]. Identify: 3 opportunity queries, 2 risks (declining), 1 priority action."

**Prompt 28 — Refresh diagnostic**
> "Here is a 2024 article [PASTE] and the current SERP for the same keyword [SERP DATA]. Identify: 5 sections to update, 3 sections to add, 2 claims to re-verify."

**Prompt 29 — Cannibalization detector**
> "These 4 articles target close keywords [DATA]. Is there cannibalization? If yes: which to keep as primary target, which to 301 redirect, which to reframe as sub-cluster?"

**Prompt 30 — Monthly SEO report**
> "Here are the month's KPIs [DATA: traffic, top pages, top queries, conversions]. Generate an executive report of 250 words: highlights, lowlights, 3 next-month actions."

---

## How to Use This Library

1. Create a Claude Project or Custom GPT with these 30 prompts as system context
2. Version your prompts (Git or Notion) — note which adjustments work
3. Measure real time savings per prompt over 10 uses
4. Eliminate prompts with < 5 min saved per use

For use in an industrialized pipeline, see [SEO Content Automation Pipeline 2026](/blog/seo-content-automation-pipeline-2026-architecture-roi-case-studies) (Layer 3 — Generation).`

const C3_EN_FAQ = [
  { question: "Do these prompts work in French?", answer: "Yes — the structures are language-agnostic. Adapt cultural context for prompts 4 (competitor gap), 25 (newsletter), and 30 (report)." },
  { question: "Which LLM for these prompts?", answer: "Tested on Claude Sonnet 4.6 and GPT-4o. Most work identically. For long-form writing (11, 13, 16, 18), Claude has slightly better coherence. For structuring (5, 6, 7, 8), GPT-4o is marginally faster." },
]

const C4_EN = `# SEO Workflow Metrics: 9 KPIs to Track (Dashboard Template)

> **TL;DR:** 9 KPIs to drive a professional SEO workflow: lead time, time-to-rank, top-20 rate, average position, observed/expected CTR, traffic/article, conversion/article, cost/article, refresh debt. This guide covers precise definitions, 2026 benchmarks, and a Looker dashboard you can rebuild in 30 minutes.

## Why 9 KPIs and Not 50?

Most SEO dashboards mix operational metrics (workflow health) with business metrics (results). For workflow management, 9 targeted KPIs identify the bottleneck of the month and drive action. The 6-phase workflow skeleton: [SEO Workflow Guide 2026](/blog/seo-workflow-guide-2026-methodology-tools-templates).

## The 9 KPIs

### KPI 1 — Lead Time Keyword → Publish
- **Definition**: days between keyword identification and final publication
- **2026 benchmark**: < 15 days (solo), < 8 days (equipped SMB), < 3 days (custom pipeline)
- **Bottleneck if high**: brief or production phase

### KPI 2 — Time-to-Rank Top 20
- **Definition**: days from publication to entering top 20 for the target keyword
- **2026 benchmark**: 30–90 days (average sites), 14–45 days (DR 50+ sites)
- **Bottleneck if high**: domain authority, brief quality, weak internal linking

### KPI 3 — Top-20 Rate at Day 90
- **Definition**: % of articles published in month M that are in top 20 at D+90
- **2026 benchmark**: > 60% for a high-performing workflow
- **Bottleneck if low**: research / clustering / brief (all upstream)

### KPI 4 — Weighted Average Position
- **Definition**: average of current positions for target keywords, weighted by volume
- **2026 benchmark**: 0.3–0.8 position improvement per quarter in competitive niches
- **Bottleneck if flat**: no refresh, not enough new cluster articles

### KPI 5 — Observed vs Expected CTR
- **Definition**: actual CTR / theoretical CTR by position (Backlinko 2024: pos 1 = 27%, pos 5 = 9%, pos 10 = 3%)
- **2026 benchmark**: ratio > 0.9 = good, < 0.7 = title/meta problem
- **Bottleneck if low**: suboptimal title or meta — apply prompts 19–20 from [30 SEO Production Prompts](/blog/30-seo-production-prompts-ai-workflow-templates-2026)

### KPI 6 — Organic Traffic per Article (Median 90d)
- **Definition**: sessions/article/month, median across the catalog at D+90
- **2026 benchmark**: 80–200 sessions/article/month = decent, > 500 = excellent

### KPI 7 — Conversion per Article
- **Definition**: attributed conversions (lead, purchase, signup) / article, over 6 months
- **Bottleneck if low**: intent mismatch or weak CTA

### KPI 8 — Cost per Published Article
- **Definition**: (tool costs + human time valued) / articles published
- **2026 benchmark**: $270–540 (solo/SMB), $85–160 (performant pipeline), $27–65 (industrialized custom)

### KPI 9 — Refresh Debt
- **Definition**: % of articles published > 12 months ago and never updated
- **2026 benchmark**: < 30% healthy, > 50% critical
- **Bottleneck if high**: no refresh calendar — see workflow W2 in [12 Workflows](/blog/content-automation-seo-12-workflows-ready-to-use-2026-templates)

## Looker Dashboard Template (30 min)

Tabs:
1. **Workflow view**: KPIs 1, 2, 3, 8 (monthly, line)
2. **Performance view**: KPIs 4, 5, 6 (monthly, line)
3. **Business view**: KPIs 7, 6 × conversion (monthly, bar)
4. **Debt view**: KPI 9 (cumulative, line) + top-20 articles to refresh

Sources: GSC API (KPIs 2–6), GA4 (KPI 7), manual sheet or pipeline API (KPIs 1, 8, 9).

## Conclusion

These 9 KPIs instrument editorial judgment — they don't replace it. A workflow monitored by these metrics always knows where its bottleneck is. For the full diagnostic: [SEO Workflow Audit: 50-Point Checklist](/blog/seo-workflow-audit-50-point-checklist-to-detect-bottlenecks).`

const C4_EN_FAQ = [
  { question: "Do I need a paid tool for these 9 KPIs?", answer: "No — GSC API (free) + GA4 + a manual sheet for KPIs 1, 8, 9 is sufficient. Looker Studio is free for dashboards." },
  { question: "What's the most important KPI?", answer: "KPI 3 (top-20 rate at D+90) is the best overall quality indicator for upstream workflow health (research + brief + production). If it's below 40%, everything else is cosmetic." },
]

const C5_EN = `# Autonomous AI SEO Agents: Workflow Without Human Intervention 2026

> **TL;DR:** An autonomous AI SEO agent is a system that independently loops research → brief → production → optimization → publication without human steps between them. In 2026, these agents operate in production on standardized verticals (programmatic, listicles, comparisons) with automated QA layers. Their Google HCU compatibility is proven provided 5 strict rules are followed. For the supervised workflow skeleton: [SEO Workflow Guide 2026](/blog/seo-workflow-guide-2026-methodology-tools-templates).

## Agent vs Pipeline vs Workflow

- **Workflow**: manual or semi-automated step chain
- **Pipeline**: automated but deterministic chain (see [SEO Content Automation Pipeline 2026](/blog/seo-content-automation-pipeline-2026-architecture-roi-case-studies))
- **Autonomous agent**: dynamically decides the next action based on context

The agent is more powerful (if the SERP is ambiguous, it does additional research; if QA score is low, it reruns with a different angle). It's harder to monitor.

## Architecture of an Autonomous SEO Agent 2026

1. **Planner**: decomposes an objective into sub-tasks
2. **Tools**: accessible APIs (Ahrefs, GSC, SERP scraper, LLM, CMS publish)
3. **Memory**: short context (current episode) + long context (style guide, do/don't, published articles)
4. **Critic**: secondary agent reviewing primary output
5. **Executor**: makes API calls and publishes

Typical frameworks: LangGraph, CrewAI, AutoGen, or custom Python. Best 2026 results come from **multi-agent patterns** (one agent per phase) rather than a single mega-agent.

## 5 Google HCU Compliance Rules

1. **Real, identifiable author** — each article has a real human name + bio + author page
2. **Experience layer injected** — agent pulls from a base of examples, case studies, internal data — not just LLM
3. **Strict quality gate** — score < 75 on QA rubric = no publish
4. **Structure diversity** — agent must not produce 30 articles with identical H2/H3 structure
5. **Automated updates** — agent revisits articles at month 9 and triggers refresh if needed

## 2026 Use Cases That Work

**Product comparisons**: agent reads product database, scrapes SERP, generates structured comparison with table + verdict by user profile. Proven ROI in affiliate and SaaS B2B.

**Local pages (programmatic)**: agent iterates across N cities/countries and produces unique local pages (real local data, not text templates). Scalable to 500–5000 pages.

**Cluster deployment**: agent takes a head keyword and publishes 30–60 cluster articles in 2–3 weeks with auto internal linking. See workflow W1 in [12 Workflows](/blog/content-automation-seo-12-workflows-ready-to-use-2026-templates).

**Continuous refresh**: agent scans catalog, identifies declining articles, proposes and applies targeted refresh. The most profitable autonomous agent pattern.

## Use Cases That DON'T Work (Yet)

- Opinion / editorial pieces → lack of authentic angle
- Primary research → impossible without original data collection
- Breaking news → speed OK but factual accuracy risky
- Hyper-specialized sectors (medical, legal, regulated financial) → legal risk / E-E-A-T

## Agent Stack 2026

| Component | Lead Tool | Alternative |
|---|---|---|
| Agent framework | LangGraph | CrewAI, AutoGen |
| Primary LLM | Claude Sonnet 4.6 | GPT-4o, Gemini |
| Critic LLM | Claude Opus / GPT-4o | Mistral Large |
| Vector store | Pinecone, Weaviate | Postgres pgvector |
| Tools | Custom Python wrappers | Composio, n8n |
| Publish | Headless CMS API | WordPress REST |
| Monitoring | Langfuse, Helicone | Python logs |

Full comparison: [SEO Workflow Tools 2026: Complete Stack](/blog/seo-workflow-tools-2026-complete-stack-honest-comparison).

## Conclusion

Autonomous agents don't replace humans in 2026 — they free humans from repetitive low-value tasks. The real question isn't "does it work" (yes, on the right verticals) but "is your ops mature enough to run it."

Start with one agent on a single use case (refresh, for example). Measure for 90 days. Scale if KPIs hold. Don't deploy a multi-cluster agent before seeing a simple one run cleanly.`

const C5_EN_FAQ = [
  { question: "Can an autonomous agent publish without any supervision?", answer: "Technically yes, operationally not recommended in 2026. Supervision shifts: no more per-article validation, but weekly sampling of 10–20% + monthly KPI review. Zero supervision leads to quality drift." },
  { question: "Does Google penalize agent-published sites?", answer: "No, if the 5 HCU rules are respected. Google doesn't penalize the agent — it penalizes low-value content. A well-architected agent (quality gate + structural diversity + real author + experience injection) passes HCU without issue." },
]

const C6_EN = `# SEO Workflow Audit: 50-Point Checklist to Detect Bottlenecks

> **TL;DR:** 50-point checklist covering 6 SEO workflow phases (research, brief, production, optimization, publication, measurement) + 2 cross-cutting phases (governance, stack). Score each point 0–1–2. Total < 60 = fragile workflow, 60–80 = operational, > 80 = high-performing. Full internal audit: 3–4 hours. External audit: 1–2 days.

## How to Use This Checklist

1. Copy to a spreadsheet
2. Score each point: 0 = not in place, 1 = partial, 2 = solid yes
3. Identify phases scoring < 60% → priority bottleneck
4. Reschedule a D+90 audit to measure progress

The 6-phase framework: [SEO Workflow Guide 2026](/blog/seo-workflow-guide-2026-methodology-tools-templates).

## Phase 1 — Research (10 points)

- [ ] 1. Keyword source identified and accessible to the whole team
- [ ] 2. Monthly GSC extraction process formalized
- [ ] 3. Semantic clustering done on the last 3 head keywords
- [ ] 4. Keyword prioritization based on volume × intent × difficulty × business value
- [ ] 5. Quarter's keywords planned ahead
- [ ] 6. Competitors identified and their publishing tracked
- [ ] 7. PAA systematically extracted
- [ ] 8. Long-tails captured (≥ 15 per cluster)
- [ ] 9. Intent classified for every keyword
- [ ] 10. Volume verified before brief (no production on 0-volume terms)

## Phase 2 — Brief (8 points)

- [ ] 11. Brief template documented
- [ ] 12. Brief written for 100% of produced articles
- [ ] 13. SERP-driven outline included
- [ ] 14. Secondary keywords listed
- [ ] 15. E-E-A-T sources cited in brief
- [ ] 16. Target word count defined
- [ ] 17. Differentiating angle made explicit
- [ ] 18. Final CTA specified

## Phase 3 — Production (8 points)

- [ ] 19. Writers (human or AI) know the tone of voice
- [ ] 20. Style guide accessible
- [ ] 21. First draft delivered within target lead time
- [ ] 22. No obvious AI patterns (hollow phrases, bullets everywhere)
- [ ] 23. Sourceable figures verified (no hallucinations)
- [ ] 24. Real anecdotes / cases integrated
- [ ] 25. Internal linking integrated in the draft (not post-production)
- [ ] 26. Real author identified (not generic AI) — see [Autonomous AI SEO Agents](/blog/autonomous-ai-seo-agents-workflow-without-human-intervention-2026)

## Phase 4 — On-Page Optimization (8 points)

- [ ] 27. Title ≤ 60 chars, keyword at start
- [ ] 28. Meta description ≤ 155 chars with CTA
- [ ] 29. Unique H1 aligned to primary keyword
- [ ] 30. Coherent heading structure (no jump from H2 to H4)
- [ ] 31. Internal linking 3–8 links per article
- [ ] 32. Descriptive anchors (not "click here")
- [ ] 33. Applicable schema markup injected (BlogPosting, FAQPage, HowTo)
- [ ] 34. Alt texts generated for all images

## Phase 5 — Publication (5 points)

- [ ] 35. Hero image correct dimensions (1200×630 min)
- [ ] 36. Clean URL slug (no date, no stop words)
- [ ] 37. Sitemap auto-updated
- [ ] 38. IndexNow pinged at each publication
- [ ] 39. Social distribution automated

## Phase 6 — Measurement (5 points)

- [ ] 40. Dashboard with 9 workflow KPIs (see [SEO Workflow Metrics: 9 KPIs](/blog/seo-workflow-metrics-9-kpis-to-track-dashboard-template))
- [ ] 41. Monthly KPI review
- [ ] 42. Declining articles auto-flagged
- [ ] 43. Refresh calendar formalized (quarterly)
- [ ] 44. Cost per article tracked

## Phase 7 — Governance (3 points)

- [ ] 45. Workflow owner identified
- [ ] 46. Process documented and accessible
- [ ] 47. Quarterly retrospective (post-mortems on top/bottom articles)

## Phase 8 — Stack (3 points)

- [ ] 48. Tool stack mapped and monthly cost known (see [SEO Workflow Tools 2026](/blog/seo-workflow-tools-2026-complete-stack-honest-comparison))
- [ ] 49. APIs accessible for future automation
- [ ] 50. Prompt library versioned (see [30 SEO Production Prompts](/blog/30-seo-production-prompts-ai-workflow-templates-2026))

---

## Score Interpretation

- **< 50/100**: Fragile. Invest 4–6 weeks on fundamentals (phases 1–3) before scaling.
- **50–70/100**: Operational with bottlenecks. Target the lowest phase for 90 days.
- **70–85/100**: High-performing. Marginal optimizations — think automation and scaling.
- **> 85/100**: Excellent. Next lever: [SEO Content Automation Pipeline 2026](/blog/seo-content-automation-pipeline-2026-architecture-roi-case-studies) or autonomous agents.

## Conclusion

The audit isn't an end — it's a diagnostic. A workflow that scored 45 six months ago and 72 today shows healthy trajectory. A workflow at 88 but degrading quarter over quarter is more concerning. Measure regularly. Act on the lowest point.`

const C6_EN_FAQ = [
  { question: "How long does a workflow audit take?", answer: "Internal audit: 3–4h for a team that knows its workflow. External audit: 1–2 days including interviews + artifact review. Reschedule every 90–180 days." },
  { question: "What score to aim for?", answer: "70/100 is the operational threshold. > 80 indicates a mature workflow. 100 is neither reachable nor useful — there's always a time/quality trade-off." },
]

// ── Assembly ─────────────────────────────────────────────────────────────────

const today = new Date()
const dateAt = (d) => { const dt = new Date(today); dt.setDate(dt.getDate() - d); return dt.toISOString().slice(0, 10) }

const newArticles = [
  { id: maxId+1, title: "SEO Workflow Guide 2026: Methodology, Tools & Templates", seoTitle: "SEO Workflow Guide 2026: Complete Methodology + Tools", category: "guide", status: "published", lang: "en", keywords: "seo workflow, seo workflow guide, seo methodology 2026, workflow tools seo", meta: "Complete SEO workflow guide 2026: 6-phase methodology, 5 templates (solo/SMB/agency/e-commerce/SaaS), 2026 tool stack and KPIs.", image: "https://seo-true.com/og-image.png", body: P1_EN, date: dateAt(8), views: 0, faq: P1_EN_FAQ },
  { id: maxId+2, title: "SEO Content Automation Pipeline 2026: Architecture, ROI & Case Studies", seoTitle: "SEO Content Automation Pipeline 2026: Architecture + ROI", category: "guide", status: "published", lang: "en", keywords: "seo content automation, content automation pipeline, seo automation roi, ai content pipeline 2026", meta: "5-layer SEO content automation pipeline architecture: data, brief, generation, QA, distribution. 3 stack types + ROI from 23 real cases.", image: "https://seo-true.com/og-image.png", body: P2_EN, date: dateAt(6), views: 0, faq: P2_EN_FAQ },
  { id: maxId+3, title: "Content Automation SEO: 12 Workflows Ready to Use (2026 Templates)", seoTitle: "Content Automation SEO: 12 ready-to-use workflows 2026", category: "guide", status: "published", lang: "en", keywords: "content automation seo, seo automation workflows, ai seo workflow templates, cluster automation, embedding internal links", meta: "12 content automation SEO workflows 2026: cluster, refresh, SERP outlines, embedding-based linking, auto schema, AI agents. Deploy-ready recipes.", image: "https://seo-true.com/og-image.png", body: P3_EN, date: dateAt(4), views: 0, faq: P3_EN_FAQ },
  { id: maxId+4, title: "Solo SEO Workflow: Managing Everything in 5 Hours Per Week", seoTitle: "Solo SEO Workflow: 5h/week template (complete guide)", category: "guide", status: "published", lang: "en", keywords: "solo seo workflow, freelance seo, seo 5 hours week, seo solo template", meta: "Solo SEO workflow in 5h/week: time block template, minimal stack < $100/month, time/money trade-offs. For freelancers and early-stage founders.", image: "https://seo-true.com/og-image.png", body: C1_EN, date: dateAt(12), views: 0, faq: C1_EN_FAQ },
  { id: maxId+5, title: "SEO Workflow Tools 2026: Complete Stack (Honest Comparison)", seoTitle: "SEO Workflow Tools 2026: honest stack comparison", category: "comparatif", status: "published", lang: "en", keywords: "seo workflow tools, seo tool stack 2026, best seo tools comparison, surferseo neuronwriter frase ahrefs", meta: "Comparison of 24 SEO workflow tools 2026: Ahrefs, Semrush, Frase, SurferSEO, Claude, GPT-4o, InLinks. 4 stacks by profile (solo, SMB, agency, custom).", image: "https://seo-true.com/og-image.png", body: C2_EN, date: dateAt(10), views: 0, faq: C2_EN_FAQ },
  { id: maxId+6, title: "30 SEO Production Prompts: AI Workflow Templates 2026", seoTitle: "30 SEO Production Prompts: AI workflow templates 2026", category: "templates", status: "published", lang: "en", keywords: "seo prompts, ai seo prompts, chatgpt seo prompts, claude seo prompts, seo prompt templates", meta: "30 SEO prompts tested on Claude/GPT-4o, covering all 6 workflow phases: research, brief, production, optimization, publication, measurement.", image: "https://seo-true.com/og-image.png", body: C3_EN, date: dateAt(7), views: 0, faq: C3_EN_FAQ },
  { id: maxId+7, title: "SEO Workflow Metrics: 9 KPIs to Track (Dashboard Template)", seoTitle: "SEO Workflow Metrics: 9 KPIs dashboard (Looker template)", category: "guide", status: "published", lang: "en", keywords: "seo workflow metrics, seo kpi, seo dashboard, lead time seo, time to rank seo", meta: "9 SEO workflow KPIs 2026: lead time, time-to-rank, top-20 rate, observed/expected CTR, cost/article, refresh debt. Looker dashboard in 30 minutes.", image: "https://seo-true.com/og-image.png", body: C4_EN, date: dateAt(5), views: 0, faq: C4_EN_FAQ },
  { id: maxId+8, title: "Autonomous AI SEO Agents: Workflow Without Human Intervention 2026", seoTitle: "Autonomous AI SEO Agents 2026: workflow without humans", category: "guide", status: "published", lang: "en", keywords: "autonomous ai seo agents, ai seo agent, seo automation agent, langgraph crewai seo, agentless seo", meta: "Autonomous AI SEO agents 2026: multi-agent architecture (planner, tools, memory, critic, executor), 5 HCU compliance rules, use cases that work or don't.", image: "https://seo-true.com/og-image.png", body: C5_EN, date: dateAt(3), views: 0, faq: C5_EN_FAQ },
  { id: maxId+9, title: "SEO Workflow Audit: 50-Point Checklist to Detect Bottlenecks", seoTitle: "SEO Workflow Audit: 50-point checklist (bottleneck finder)", category: "audit", status: "published", lang: "en", keywords: "seo workflow audit, seo audit checklist, seo bottlenecks, seo workflow diagnostic", meta: "SEO workflow audit: 50-point checklist covering 6 phases + governance + stack. Identify your bottlenecks and prioritize actions.", image: "https://seo-true.com/og-image.png", body: C6_EN, date: dateAt(1), views: 0, faq: C6_EN_FAQ },
]

// Validate slugs
for (const a of newArticles) {
  const s = slugify(a.title)
  if (existingSlugs.has(s)) { console.error(`COLLISION: ${s}`); process.exit(1) }
  existingSlugs.add(s)
}

// Validate internal links
const allSlugs = new Set([...arts.map(a=>slugify(a.title)), ...newArticles.map(a=>slugify(a.title))])
const linkRe = /\(\/blog\/([a-z0-9-]+)\)/g
let errs = 0
for (const a of newArticles) {
  let m; while ((m=linkRe.exec(a.body))!==null) {
    if (!allSlugs.has(m[1])) { console.error(`BROKEN in id ${a.id}: /blog/${m[1]}`); errs++ }
  }
}
if (errs) { console.error(`${errs} broken links — abort`); process.exit(1) }

const updated = [...arts, ...newArticles]
writeFileSync(DATA, JSON.stringify(updated, null, 2))
console.log(`OK — added ${newArticles.length} EN articles (id ${maxId+1} → ${maxId+newArticles.length})`)
for (const a of newArticles) console.log(`  ${a.id}: ${slugify(a.title)}`)
