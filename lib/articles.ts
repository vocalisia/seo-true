import articlesData from "./articles-data.json"
import portfolioArticles20260720 from "./articles-portfolio-20260720.json"
import { articleOverrides20260713 } from "./article-overrides-20260713"
import { normalizeArticleLinks } from "./article-link-normalization"
import { legacySeo3000SitemapExcludedSlugs } from "./legacy-seo3000-404-redirects-20260829"
import { growthArticles20260713 } from "./articles-growth-20260713"
import { growthArticles20260714 } from "./articles-growth-20260714"
import { growthArticles20260714Extra } from "./articles-growth-20260714-extra"
import { seo3000Articles20260812 } from "./articles-seo3000-20260812"
import { aeoGeoArticles20261209 } from "./articles-aeo-geo-20261209"
import { applyEnrichment } from "./article-enrichments-20261210"
import { articleEnrichment20261209 } from "./article-enrichment-20261209"
import { inboundAuditArticles20260721 } from "./articles-inbound-audit-20260721"
import { inboundAuditArticlesLocales20260724 } from "./articles-inbound-audit-locales-20260724"

export interface FaqItem {
  question: string
  answer: string
}

export interface Article {
  id: number
  title: string
  seoTitle?: string
  translationKey?: string
  slug: string
  category: string
  status: string
  lang: string
  locale?: string
  keywords: string
  meta: string
  image: string
  imageAlt?: string
  body: string
  date: string
  updatedDate?: string
  views: number
  noindex?: boolean
  faq?: FaqItem[]
}

export function slugify(title: string): string {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
}

const overridesBySlug = new Map(
  articleOverrides20260713.map((override) => [override.matchSlug, override]),
)

const editorialImageBySlug: Record<string, string> = {
  "pages-orphelines-seo-detecter-relier": "/images/blog/seo-true-pages-orphelines-20260714.png",
  "audit-seo-automatise-trouver-vrais-gains": "/images/blog/seo-true-audit-automatise-20260714.png",
  "search-console-ctr-analysis-decision-workflow": "/images/blog/seo-true-ctr-analysis-20260714.png",
  "seo-kannibalisierung-erkennen-aufloesen": "/images/blog/seo-true-cannibalisation-20260714.png",
  "contenu-seo-ia-controle-qualite": "/images/blog/seo-true-contenu-ia-20260714.png",
  "programmatic-seo-quality-control": "/images/blog/seo-true-programmatic-quality-20260714.png",
}

const rawArticles: Record<string, unknown>[] = [
  ...(articlesData as Record<string, unknown>[]),
  ...(portfolioArticles20260720 as Record<string, unknown>[]),
  ...(growthArticles20260713 as Record<string, unknown>[]),
  ...(growthArticles20260714 as Record<string, unknown>[]),
  ...(growthArticles20260714Extra as Record<string, unknown>[]),
  ...(seo3000Articles20260812 as unknown as Record<string, unknown>[]),
  ...(aeoGeoArticles20261209 as unknown as Record<string, unknown>[]),
  ...(inboundAuditArticles20260721 as Record<string, unknown>[]),
  ...(inboundAuditArticlesLocales20260724 as Record<string, unknown>[]),
]

const articles: Article[] = rawArticles.map((raw) => {
  const originalSlug = (raw.slug as string | undefined) || slugify(raw.title as string)
  const override = overridesBySlug.get(originalSlug)
  const a: Record<string, unknown> = override
    ? { ...raw, ...(override.values as Record<string, unknown>) }
    : raw
  const enrichment = articleEnrichment20261209[originalSlug]
  const body = `${a.body as string}${override?.bodyAppend ?? ""}${enrichment ? `\n\n${enrichment}` : ""}`

  return {
    id: a.id as number,
    title: a.title as string,
    seoTitle: a.seoTitle as string | undefined,
    translationKey: a.translationKey as string | undefined,
    slug: (a.slug as string | undefined) || slugify(a.title as string),
    category: a.category as string,
    status: a.status as string,
    lang: (a.lang as string) || "fr",
    locale: a.locale as string | undefined,
    keywords: a.keywords as string,
    meta: a.meta as string,
    image: (a.image as string) || editorialImageBySlug[originalSlug] || "",
    imageAlt: a.imageAlt as string | undefined,
    body: normalizeArticleLinks(body),
    date: a.date as string,
    updatedDate: enrichment ? "2026-12-09" : (a.updatedDate as string | undefined),
    views: a.views as number,
    noindex: (a.noindex as boolean | undefined) ?? false,
    faq: a.faq as FaqItem[] | undefined,
  }
}).map(applyEnrichment)

const duplicateIds = articles.filter(
  (article, index) => articles.findIndex((candidate) => candidate.id === article.id) !== index,
)
const duplicateSlugs = articles.filter(
  (article, index) => articles.findIndex((candidate) => candidate.slug === article.slug) !== index,
)
if (duplicateIds.length || duplicateSlugs.length) {
  throw new Error(
    `Duplicate article identifiers: ids=${duplicateIds.map((a) => a.id).join(",")}; slugs=${duplicateSlugs.map((a) => a.slug).join(",")}`,
  )
}

export function getAllArticles(): Article[] {
  return articles.filter((a) => a.status === "published" && !legacySeo3000SitemapExcludedSlugs.has(a.slug))
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug && a.status === "published")
}

export function getAllSlugs(): string[] {
  return getAllArticles().map((a) => a.slug)
}

export function renderMarkdownToHtml(body: string): string {
  // Scan complete triple-backtick blocks without repeatedly searching to EOF.
  // This is deliberately a bounded extension, not a full Markdown parser.
  const fences: { start: number; end: number; code: string }[] = []
  const fenceLine = /^ {0,3}```([^`\r\n]*)\r?$/gm
  let opening: { start: number; contentStart: number } | undefined
  let line: RegExpExecArray | null
  while ((line = fenceLine.exec(body)) !== null) {
    const end = line.index + line[0].length
    if (!opening) {
      if (body[end] === "\n") opening = { start: line.index, contentStart: end + 1 }
    } else if (/^[\t ]*$/.test(line[1] ?? "")) {
      fences.push({ start: opening.start, end, code: body.slice(opening.contentStart, line.index) })
      opening = undefined
    }
  }
  if (!fences.length) return renderMarkdownText(body)

  // Choose an unused numeric namespace in one pass, including authored code.
  const namespaces = new Set<string>()
  for (const match of body.matchAll(/SEO_FENCED_EXAMPLE_(\d+)_/g)) namespaces.add(match[1])
  let namespace = 0
  while (namespaces.has(String(namespace))) namespace++
  const tokenPrefix = `SEO_FENCED_EXAMPLE_${namespace}_`
  const blocks: string[] = []
  const parts: string[] = []
  let cursor = 0
  for (const fence of fences) {
    parts.push(body.slice(cursor, fence.start), `\n\n${tokenPrefix}${blocks.length}_END\n\n`)
    const escaped = fence.code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
    blocks.push(`<pre style="max-width:100%;overflow-x:auto"><code>${escaped}</code></pre>`)
    cursor = fence.end
  }
  parts.push(body.slice(cursor))
  const paragraph = '<p class="text-slate-300 leading-relaxed mb-4">'
  return renderMarkdownText(parts.join("")).replace(
    new RegExp(`${paragraph}\\s*${tokenPrefix}(\\d+)_END\\s*</p>`, "g"),
    (match: string, index: string) => blocks[Number(index)] ?? match,
  )
}

function renderMarkdownText(body: string): string {
  // Protect literal HTML in single-backtick examples before Markdown transforms.
  const namespaces = new Set<string>()
  for (const match of body.matchAll(/SEO_INLINE_EXAMPLE_(\d+)_/g)) namespaces.add(match[1])
  let namespace = 0
  while (namespaces.has(String(namespace))) namespace++
  const tokenPrefix = `SEO_INLINE_EXAMPLE_${namespace}_`
  const inlineExamples: string[] = []
  const protectedBody = body.replace(/(?<!`)`([^`\r\n]+)`(?!`)/g, (span: string, code: string) => {
    if (!/<[!/?A-Za-z]/.test(code)) return span
    const escaped = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    inlineExamples.push(`<code>${escaped}</code>`)
    return `${tokenPrefix}${inlineExamples.length - 1}_END`
  })
  const safeBody = protectedBody
    .replace(/<\s*script/gi, "&lt;script")
    .replace(/<\s*\/\s*script\s*>/gi, "&lt;/script&gt;")

  const escapeCell = (value: string) =>
    value
      .trim()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")

  const withResponsiveTables = safeBody.replace(
    /(^|\n)(\|[^\n]+\|\n\|\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|\n(?:\|[^\n]+\|\n?)*)/g,
    (_, prefix: string, table: string) => {
      const rows = table.trim().split("\n").map((row) =>
        row.trim().replace(/^\||\|$/g, "").split("|").map(escapeCell),
      )
      const [header, , ...bodyRows] = rows
      if (!header || !bodyRows.length || bodyRows.some((row) => row.length !== header.length)) return `${prefix}${table}`
      const head = header.map((cell) => `<th scope="col" class="px-4 py-3 text-left font-semibold text-white">${cell}</th>`).join("")
      const bodyHtml = bodyRows.map((row) => `<tr class="border-t border-white/10">${row.map((cell) => `<td class="px-4 py-3 align-top text-slate-300">${cell}</td>`).join("")}</tr>`).join("")
      return `${prefix}<div class="my-7 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03]"><table class="min-w-full text-sm leading-6"><thead class="bg-cyan-200/10"><tr>${head}</tr></thead><tbody>${bodyHtml}</tbody></table></div>\n`
    },
  )

  const rendered = withResponsiveTables
    .replace(/^### (.*$)/gm, '<h3 class="text-lg font-semibold text-white mt-6 mb-2">$1</h3>')
    .replace(/^## (.*$)/gm, '<h2 class="text-xl font-semibold text-white mt-8 mb-3">$1</h2>')
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => {
      if (/^(javascript|data|vbscript):/i.test(href.trim())) return text
      return `<a href="${href}" class="text-cyan-200 hover:text-white underline-offset-4 hover:underline">${text}</a>`
    })
    .replace(/^- (.*$)/gm, '<li class="ml-4 list-disc text-slate-300">$1</li>')
    .replace(/^> (.*$)/gm, '<blockquote class="border-l-4 border-cyan-200/50 pl-4 italic text-slate-400 my-4">$1</blockquote>')
    .replace(/\n\n/g, '</p><p class="text-slate-300 leading-relaxed mb-4">')
    .replace(/^/, '<p class="text-slate-300 leading-relaxed mb-4">')
    .replace(/$/, "</p>")
  return rendered.replace(
    new RegExp(`${tokenPrefix}(\\d+)_END`, "g"),
    (match: string, index: string) => inlineExamples[Number(index)] ?? match,
  )
}
