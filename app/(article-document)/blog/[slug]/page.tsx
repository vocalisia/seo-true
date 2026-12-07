import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import {
  getAllArticles,
  getAllSlugs,
  getArticleBySlug,
  renderMarkdownToHtml,
  type Article,
} from "@/lib/articles"
import { getArticlePair } from "@/lib/article-pairs"
import { visibleFaqEntries } from "@/lib/visible-faq"
import { EcosystemCrosslinks } from "@/components/EcosystemCrosslinks"
import { ArticleAuthorMeta } from "@/components/ArticleAuthorMeta"
import { ArticleCredentialsBox } from "@/components/ArticleCredentialsBox"
import { SeoTrueArticleVisual, SeoTrueShell } from "@/components/SeoTrueChrome"

// Canonical overrides: blog articles that duplicate intent of a static landing
// page should canonicalize to the static page to avoid cannibalization.
// Reviews (Oliverlist Avis, GetAutoSEO Review) keep their own canonical - they
// target informational queries distinct from the "alternative" landing pages.
const CANONICAL_OVERRIDES: Record<string, string> = {
  "alternative-a-oliverlist-2026-top-5-agences-prospection-b2b":
    "https://seo-true.com/oliverlist-alternative",
  "best-autoseo-alternatives-2026-proof-and-workflow-comparison":
    "https://seo-true.com/getautoseo-alternative",
}

const LANG_TAG_MAP: Record<string, string> = {
  fr: "fr-FR",
  en: "en-US",
  nl: "nl-NL",
  de: "de-DE",
  es: "es-ES",
}

const UI_COPY: Record<string, {
  home: string
  back: string
  minRead: string
  by: string
  sources: string
  related: string
  ctaTitle: string
  ctaText: string
  ctaButton: string
}> = {
  fr: {
    home: "Accueil",
    back: "Retour au blog",
    minRead: "min de lecture",
    by: "Par",
    sources: "Sources & Références",
    related: "Articles liés",
    ctaTitle: "Renforcer votre SEO avec une méthode vérifiable",
    ctaText: "Cartographie sémantique, priorités techniques et preuves E-E-A-T pour vos pages stratégiques.",
    ctaButton: "Audit gratuit 30 min",
  },
  en: {
    home: "Home",
    back: "Back to Blog",
    minRead: "min read",
    by: "By",
    sources: "Sources & References",
    related: "Related Articles",
    ctaTitle: "Strengthen your SEO with a verifiable method",
    ctaText: "Semantic mapping, technical priorities and E-E-A-T evidence for strategic pages.",
    ctaButton: "Free 30-min audit",
  },
  de: {
    home: "Startseite",
    back: "Zurück zum Blog",
    minRead: "Min. Lesezeit",
    by: "Von",
    sources: "Quellen & Referenzen",
    related: "Verwandte Artikel",
    ctaTitle: "SEO mit einer prüfbaren Methode stärken",
    ctaText: "Semantische Architektur, technische Prioritäten und E-E-A-T-Nachweise für strategische Seiten.",
    ctaButton: "Kostenloses 30-Minuten-Audit",
  },
  nl: {
    home: "Home",
    back: "Terug naar de blog",
    minRead: "min leestijd",
    by: "Door",
    sources: "Bronnen & referenties",
    related: "Gerelateerde artikelen",
    ctaTitle: "Versterk je SEO met een controleerbare methode",
    ctaText: "Semantische architectuur, technische prioriteiten en E-E-A-T-bewijs voor strategische pagina's.",
    ctaButton: "Gratis audit van 30 min",
  },
}

function stringifyJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/<\//g, "<\\/")
}

function getLanguageAlternates(
  pair: Record<string, string | undefined> | null,
  fallbackSlug: string,
): Record<string, string> {
  const languages: Record<string, string> = {}
  if (pair) {
    for (const [lang, slug] of Object.entries(pair)) {
      if (slug && LANG_TAG_MAP[lang]) {
        const translatedArticle = getArticleBySlug(slug)
        const locale = translatedArticle?.locale ?? LANG_TAG_MAP[lang]
        languages[locale] = `https://seo-true.com/blog/${slug}`
      }
    }
  }
  if (Object.keys(languages).length === 0) {
    const fallbackArticle = getArticleBySlug(fallbackSlug)
    languages[fallbackArticle?.locale ?? LANG_TAG_MAP[fallbackArticle?.lang ?? "fr"] ?? LANG_TAG_MAP.fr] = `https://seo-true.com/blog/${fallbackSlug}`
    languages["x-default"] = `https://seo-true.com/blog/${fallbackSlug}`
    return languages
  }
  const fallback = pair?.fr ?? pair?.en ?? pair?.de ?? pair?.nl ?? fallbackSlug
  languages["x-default"] = `https://seo-true.com/blog/${fallback}`
  return languages
}

function labelFromUrl(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return url
  }
}

function usesGenericSeoImage(image?: string) {
  return !image || /(?:https:\/\/seo-true\.com)?\/og-image\.(jpg|png|webp)$/i.test(image)
}

function getRelatedArticles(current: Article, count = 3): Article[] {
  const all = getAllArticles()
  const myKw = new Set(
    (current.keywords || "").toLowerCase().split(/[\s,]+/).filter((w) => w.length > 3)
  )
  return all
    .filter((a) => a.slug !== current.slug && a.lang === current.lang)
    .map((a) => {
      const kw = new Set((a.keywords || "").toLowerCase().split(/[\s,]+/).filter((w) => w.length > 3))
      let score = 0
      for (const k of myKw) if (kw.has(k)) score++
      return { article: a, score }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((x) => x.article)
}

export const dynamicParams = false

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return { title: "Article not found" }

  const url = `https://seo-true.com/blog/${article.slug}`
  const canonicalUrl = CANONICAL_OVERRIDES[article.slug] ?? url
  // Locale mapping for OpenGraph by article language
  const localeMap: Record<string, string> = {
    en: "en_US",
    fr: "fr_FR",
    nl: "nl_NL",
    de: "de_DE",
  }
  const locale = (article.locale ?? localeMap[article.lang] ?? "fr_FR").replace("-", "_")

  const pair = getArticlePair(article.slug)
  // hreflang strategy:
  // - Paired articles (FR/EN): cross-link fr-FR <-> en-US with x-default -> FR
  // - Standalone articles (NL/DE/others): self-reference hreflang + x-default
  const articleLangTag = article.locale ?? LANG_TAG_MAP[article.lang] ?? "fr-FR"

  const alternates: Metadata["alternates"] = pair
    ? {
        canonical: canonicalUrl,
        languages: getLanguageAlternates(pair, article.slug),
      }
    : {
        canonical: canonicalUrl,
        languages: {
          [articleLangTag]: url,
          "x-default": url,
        },
      }

  const shouldNoindex = article.noindex === true || article.status !== "published"
  const displayTitle = article.seoTitle || article.title

  return {
    title: `${displayTitle} - SEO-True Blog`,
    description: article.meta,
    alternates,
    ...(shouldNoindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: displayTitle,
      description: article.meta,
      type: "article",
      url: canonicalUrl,
      siteName: "SEO-True",
      locale,
      publishedTime: article.date,
      ...(article.image ? { images: [{ url: article.image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: displayTitle,
      description: article.meta,
      ...(article.image ? { images: [article.image] } : {}),
    },
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  // The page header already provides the single public H1. Remove a legacy
  // Markdown H1 at the start of article bodies to avoid a duplicate heading.
  const html = renderMarkdownToHtml(article.body.replace(/^#\s+.+?(?:\r?\n){1,2}/, ""))
  const articleUrl = `https://seo-true.com/blog/${article.slug}`
  const canonical = CANONICAL_OVERRIDES[article.slug] ?? articleUrl
  const related = getRelatedArticles(article)
  const copy = UI_COPY[article.lang] ?? UI_COPY.fr
  const hasGenericSeoImage = usesGenericSeoImage(article.image)

  // schema.org types: keywords = string | string[]; using array for clarity.
  // Split on commas first, fall back to whitespace for legacy entries.
  const rawKw = (article.keywords || "").trim()
  const keywordsArray: string[] = rawKw.length === 0
    ? []
    : (rawKw.includes(",")
        ? rawKw.split(",").map((k) => k.trim()).filter(Boolean)
        : rawKw.split(/\s+/).map((k) => k.trim()).filter(Boolean))

  // ISO 8601 datetime. article.date is "YYYY-MM-DD"; append T00:00:00Z for full compliance.
  const isoDate = /^\d{4}-\d{2}-\d{2}$/.test(article.date)
    ? `${article.date}T00:00:00Z`
    : article.date

  const inLanguage = article.locale ?? LANG_TAG_MAP[article.lang] ?? "fr-FR"

  const imageUrl = article.image || "https://seo-true.com/og-image.png"
  // Google requires image as ImageObject (or array of URLs). Use ImageObject with dimensions.
  const imageObject = {
    "@type": "ImageObject",
    url: imageUrl,
    width: 1200,
    height: 630,
  }

  const pair = getArticlePair(article.slug)

  // Word count derived from raw markdown body (whitespace-split approximation).
  const wordCount = (article.body || "").split(/\s+/).filter(Boolean).length
  const readingTime = Math.ceil(wordCount / 250)

  const authorId = "https://seo-true.com#richard-cohen"
  const organizationId = "https://seo-true.com#org"

  // HowTo schema helpers.
  function extractHowToSteps(body: string): Array<{ name: string; text: string }> {
    const stepRegex = /^(##|###)\s+(étape\s*\d+|\d+[.:]\s)/i
    const lines = body.split("\n")
    const steps: Array<{ name: string; text: string }> = []
    let i = 0
    while (i < lines.length && steps.length < 10) {
      const line = lines[i].trim()
      if (stepRegex.test(line)) {
        const name = line.replace(/^#+\s*/, "").trim()
        let text = ""
        let j = i + 1
        while (j < lines.length && !/^#/.test(lines[j].trim())) {
          const para = lines[j].trim()
          if (para && !para.startsWith("- ") && !/^\d+\./.test(para)) {
            const cleaned = para
              .replace(/\*\*/g, "")
              .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
            text += (text ? " " : "") + cleaned
            if (text.split(/\s+/).length >= 40) break
          }
          j++
        }
        if (text.length > 20) steps.push({ name, text: text.trim().slice(0, 600) })
      }
      i++
    }
    return steps
  }

  const _howToStepsAll = extractHowToSteps(article.body)
  const _howToTitleMatch =
    /^(comment|how to|guide)/i.test(article.title) ||
    /guide|tutorial/i.test(article.category || "")
  const howToSteps =
    (_howToTitleMatch || _howToStepsAll.length >= 4) ? _howToStepsAll : []

  const howToNode =
    howToSteps.length >= 4
      ? {
          "@type": "HowTo",
          "@id": `${canonical}#howto`,
          name: article.seoTitle || article.title,
          description: article.meta,
          totalTime: "PT30M",
          step: howToSteps.map((s, idx) => ({
            "@type": "HowToStep",
            position: idx + 1,
            name: s.name,
            text: s.text,
          })),
        }
      : null

  // ItemList schema helpers.
  const isItemListArticle = /top\s*\d|\d+\s*(techniques|outils|meilleurs|best|essentiels)/i.test(article.title)

  function extractItemListItems(body: string): Array<{ name: string; position: number }> {
    const headingRegex = /^(##|###)\s+(.+)$/gm
    const items: Array<{ name: string; position: number }> = []
    let match: RegExpExecArray | null
    while ((match = headingRegex.exec(body)) !== null && items.length < 20) {
      const name = match[2].trim()
      if (!/introduction|conclusion|résumé|summary|overview|faq/i.test(name)) {
        items.push({ name, position: items.length + 1 })
      }
    }
    return items
  }

  const itemListItems = isItemListArticle ? extractItemListItems(article.body) : []
  const itemListNode =
    itemListItems.length >= 3
      ? {
          "@type": "ItemList",
          "@id": `${canonical}#itemlist`,
          name: article.seoTitle || article.title,
          numberOfItems: itemListItems.length,
          itemListElement: itemListItems.map((item) => ({
            "@type": "ListItem",
            position: item.position,
            name: item.name,
          })),
        }
      : null

  // Citation extraction.
  const trustedDomainRegex = /https?:\/\/(?:www\.)?(statista\.com|backlinko\.com|ahrefs\.com|moz\.com|google\.com|web\.dev|wikipedia\.org|hubspot\.com|semrush\.com|admin\.ch|kmu\.admin\.ch|seco\.admin\.ch|bfs\.admin\.ch|innosuisse\.admin\.ch|s-ge\.com|digitalswitzerland\.com|pwc\.ch|deloitte\.com|kpmg\.com|wuestpartner\.com|bak-economics\.com|gfsbern\.ch|kof\.ethz\.ch|zhaw\.ch|francenum\.gouv\.fr|cnil\.fr|w3\.org|mckinsey\.com|bcg\.com|business\.gov\.nl|english\.rvo\.nl|cbs\.nl|kvk\.nl|government\.nl|nldigitalgovernment\.nl|acm\.nl|dnb\.nl|portofrotterdam\.com|tno\.nl|pwc\.nl)/i
  const citationUrls: string[] = []
  const bodyForCitations = article.body || ""
  const extLinkRegex = /\[(?:[^\]]+)\]\((https?:\/\/(?!seo-true\.com)[^)]+)\)/g
  let linkMatch: RegExpExecArray | null
  while ((linkMatch = extLinkRegex.exec(bodyForCitations)) !== null) {
    const url = linkMatch[1]
    if (trustedDomainRegex.test(url) && !citationUrls.includes(url)) {
      citationUrls.push(url)
    }
  }

  // interactionStatistic from real views.
  const interactionStatistic =
    article.views > 0
      ? {
          "@type": "InteractionCounter",
          interactionType: { "@type": "ReadAction" },
          userInteractionCount: article.views,
        }
      : undefined

  const visibleFaq = visibleFaqEntries(html, article.faq)
  const faqNode =
    visibleFaq.length > 0
      ? {
          "@type": "FAQPage",
          "@id": `${canonical}#faq`,
          mainEntity: visibleFaq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null

  // For case-study articles: inject a Report node with structured KPI dataset.
  const caseStudyNode =
    article.category === "case-study"
      ? {
          "@type": "Report",
          "@id": `${canonical}#report`,
          name: article.title,
          url: canonical,
          inLanguage,
          datePublished: isoDate,
          author: { "@id": authorId },
          publisher: { "@id": organizationId },
          about: {
            "@type": "Dataset",
            name: article.lang === "en"
              ? "SEO Performance KPIs - Before / After"
              : "KPIs SEO - Avant / Après",
            description: article.meta,
            license: "https://creativecommons.org/licenses/by/4.0/",
          },
        }
      : null

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonical}#article`,
    headline: article.title,
    description: article.meta,
    url: canonical,
    datePublished: isoDate,
    dateModified: article.updatedDate ? (
      /^\d{4}-\d{2}-\d{2}$/.test(article.updatedDate)
        ? `${article.updatedDate}T00:00:00Z`
        : article.updatedDate
    ) : isoDate,
    inLanguage,
    keywords: keywordsArray.join(", "),
    wordCount,
    timeRequired: `PT${Math.ceil(wordCount / 250)}M`,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    image: imageObject,
    author: {
      "@type": "Person",
      "@id": authorId,
      name: "Richard Cohen",
      url: "https://seo-true.com/auteur/richard-cohen",
      sameAs: [
        "https://www.linkedin.com/in/richard-cohen-vault369/",
        "https://vocalis.pro",
        "https://trustly-ai.com",
        "https://master-seller.fr",
        "https://tesla-mag.ch",
      ],
      jobTitle: "Founder & SEO Strategist",
      worksFor: {
        "@id": organizationId,
        subOrganization: [
          { "@type": "Organization", name: "Vocalis", url: "https://vocalis.pro" },
          { "@type": "Organization", name: "Trustly-AI", url: "https://trustly-ai.com" },
          { "@type": "Organization", name: "Master-Seller", url: "https://master-seller.fr" },
          { "@type": "Organization", name: "Tesla-Mag", url: "https://tesla-mag.ch" },
        ],
      },
    },
    publisher: {
      "@type": "Organization",
      "@id": organizationId,
      name: "SEO-True",
      url: "https://seo-true.com",
      sameAs: [
        "https://vocalis.pro",
        "https://trustly-ai.com",
        "https://master-seller.fr",
        "https://tesla-mag.ch",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "London",
        addressCountry: "GB",
      },
      logo: {
        "@type": "ImageObject",
        url: "https://seo-true.com/icon-192.png",
        width: 192,
        height: 192,
      },
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".tldr", "h1", ".answer-box"],
    },
    ...(citationUrls.length > 0 ? { citation: citationUrls } : {}),
    ...(interactionStatistic ? { interactionStatistic } : {}),
    ...(pair
      ? {
          workTranslation: Object.entries(pair)
            .filter(([lang, pairSlug]) => Boolean(pairSlug) && lang !== article.lang)
            .map(([lang, pairSlug]) => ({
              "@type": "BlogPosting",
              "@id": `https://seo-true.com/blog/${pairSlug}#article`,
              url: `https://seo-true.com/blog/${pairSlug}`,
              inLanguage: LANG_TAG_MAP[lang] ?? lang,
            })),
        }
      : {}),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: copy.home,
        item: "https://seo-true.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://seo-true.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: canonical,
      },
    ],
  }

  return (
    <SeoTrueShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(breadcrumbSchema) }}
      />
      {faqNode && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: stringifyJsonLd({ "@context": "https://schema.org", ...faqNode }) }}
        />
      )}
      {caseStudyNode && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: stringifyJsonLd({ "@context": "https://schema.org", ...caseStudyNode }) }}
        />
      )}
      {howToNode && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: stringifyJsonLd({ "@context": "https://schema.org", ...howToNode }) }}
        />
      )}
      {itemListNode && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: stringifyJsonLd({ "@context": "https://schema.org", ...itemListNode }) }}
        />
      )}

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
        <ol className="flex min-w-0 items-center gap-2 text-sm text-slate-400">
          <li>
            <Link href="/" className="transition-colors hover:text-white">
              {copy.home}
            </Link>
          </li>
          <li aria-hidden="true" className="select-none">&rsaquo;</li>
          <li>
            <Link href="/blog" className="transition-colors hover:text-white">
              Blog
            </Link>
          </li>
          <li aria-hidden="true" className="select-none">&rsaquo;</li>
          <li className="truncate text-slate-300 max-w-[200px] sm:max-w-xs" aria-current="page">
            {article.title}
          </li>
        </ol>
      </nav>

      <Link
        href="/blog"
        className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-200/50 hover:text-white"
      >
        &larr;{" "}
        {copy.back}
      </Link>

      <article className="mx-auto max-w-4xl">
        <header
          className={`relative mb-8 overflow-hidden rounded-lg border border-white/10 bg-[#0b0f14] shadow-[0_18px_70px_rgba(0,0,0,0.22)] ${
            hasGenericSeoImage ? "p-6 sm:p-10" : "flex min-h-[360px] items-end p-6 sm:min-h-[460px] sm:p-10"
          }`}
        >
          {!hasGenericSeoImage && article.image ? (
            <>
              <Image
                src={article.image}
                alt=""
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 800px"
                unoptimized
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,8,13,0.94)_0%,rgba(4,8,13,0.68)_46%,rgba(4,8,13,0.16)_100%),linear-gradient(0deg,rgba(4,8,13,0.88)_0%,transparent_58%)]"
              />
            </>
          ) : (
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-cyan-200/60" />
          )}
          <div className="relative max-w-3xl">
            <span className="inline-flex rounded-lg border border-cyan-200/20 bg-cyan-200/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">
              {article.category}
            </span>
            <h1 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-normal text-white sm:text-5xl">
              {article.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400">
              <time dateTime={article.date}>{article.date}</time>
              <span>&middot;</span>
              <span>
                {readingTime}{" "}
                {copy.minRead}
              </span>
              <span>&middot;</span>
              <span>
                {copy.by}{" "}
                <Link href="/auteur/richard-cohen" className="font-medium text-cyan-100 transition hover:text-white">Richard Cohen</Link>
              </span>
            </div>
          </div>
        </header>

        <ArticleAuthorMeta
          publishedDate={article.date}
          updatedDate={article.updatedDate || article.date}
          readingTime={readingTime}
          lang={article.lang}
        />

        {hasGenericSeoImage ? (
          <SeoTrueArticleVisual
            title={article.title}
            label={article.category}
            className="mb-8 aspect-[16/9] min-h-[260px]"
          />
        ) : null}

        <div
          className="prose prose-invert max-w-none prose-headings:font-semibold prose-headings:tracking-normal prose-headings:text-white prose-a:text-cyan-200 prose-strong:text-white prose-blockquote:border-cyan-200/40 prose-blockquote:text-slate-300 [&_p]:text-base [&_p]:leading-8 [&_p]:text-slate-300 [&_li]:text-slate-300"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <ArticleCredentialsBox lang={article.lang} />

        <section className="mt-8 rounded-lg border border-white/10 bg-white/[0.03] p-5">
          <h2 className="mb-4 text-xl font-semibold text-white">
            {copy.sources}
          </h2>
          <ul className="grid gap-2 text-sm text-slate-400 sm:grid-cols-2">
            {(citationUrls.length > 0
              ? citationUrls.slice(0, 8)
              : [
                  "https://developers.google.com/search/docs",
                  "https://ahrefs.com/blog/",
                  "https://moz.com/blog",
                ]
            ).map((source) => (
              <li key={source} className="rounded-lg border border-white/10 bg-black/25 px-3 py-2">
                <a
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-100 transition hover:text-white"
                >
                  {labelFromUrl(source)}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <div className="mx-auto mt-10 flex max-w-4xl items-start gap-4 rounded-lg border border-white/10 bg-[#0b0f14]/85 p-5">
        <div className="flex size-12 flex-shrink-0 items-center justify-center rounded-lg bg-cyan-200 text-lg font-semibold text-black">RC</div>
        <div>
          <p className="text-white font-semibold text-sm">
            <a href="https://www.linkedin.com/in/richard-cohen-vault369" target="_blank" rel="noopener noreferrer" className="transition hover:text-cyan-100">Richard Cohen</a>
          </p>
          <p className="mt-1 text-sm leading-6 text-slate-400">
            {article.lang === "nl"
              ? "SEO-strateeg en AI-content specialist bij SEO-True. Focus op controleerbare contentarchitectuur, autoriteit en meertalige zoekstrategieën."
              : article.lang === "en"
              ? "SEO Strategist & AI Content Specialist at SEO-True. 8+ years in search marketing, specializing in AI-powered content strategies for high-authority domains."
              : article.lang === "de"
                ? "SEO-Stratege und Spezialist für KI-gestützte Inhalte bei SEO-True. Fokus auf prüfbare Content-Architekturen, Autorität und mehrsprachige Suchstrategien."
                : "Stratégiste SEO & Spécialiste Contenu IA chez SEO-True. 8+ ans en marketing digital, spécialisé dans les stratégies de contenu IA pour domaines haute autorité."}
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mx-auto mt-12 max-w-4xl">
          <h2 className="mb-4 text-lg font-semibold text-white">
            {copy.related}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="group block overflow-hidden rounded-lg border border-white/10 bg-[#0b0f14]/85 transition hover:border-cyan-200/45"
              >
                <div className="relative h-32 w-full overflow-hidden bg-black/30">
                  {!usesGenericSeoImage(r.image) ? (
                    <Image
                      src={r.image}
                      alt={r.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-300"
                      sizes="(max-width: 640px) 100vw, 33vw"
                      unoptimized
                    />
                  ) : (
                    <SeoTrueArticleVisual
                      title={r.title}
                      label={r.category}
                      compact
                      className="h-32 min-h-0 rounded-none border-0"
                    />
                  )}
                </div>
                <div className="p-3">
                  <p className="line-clamp-2 text-sm font-medium leading-snug text-white transition group-hover:text-cyan-100">
                    {r.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{r.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mx-auto mt-12 max-w-4xl rounded-lg border border-cyan-200/20 bg-cyan-200/10 p-6 text-center">
        <h2 className="mb-2 text-xl font-semibold text-white">
          {copy.ctaTitle}
        </h2>
        <p className="mb-4 text-sm leading-6 text-slate-300">
          {copy.ctaText}
        </p>
        <a
          href="/contact"
          className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-cyan-100"
        >
          {copy.ctaButton} &rarr;
        </a>
      </div>

      <EcosystemCrosslinks />
      </div>

    </SeoTrueShell>
  )
}

