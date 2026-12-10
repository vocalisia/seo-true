import type { Article } from "./articles"

type Candidate = Pick<Article, "slug" | "lang" | "keywords" | "category" | "status" | "noindex">

function keywordSet(article: Candidate): Set<string> {
  return new Set((article.keywords || "").toLowerCase().split(/[\s,]+/).filter((w) => w.length > 3))
}

/**
 * Related links = the most relevant articles, plus the next article of the same
 * language in list order. That last "ring" link guarantees that every indexable
 * article receives at least one internal link.
 */
export function pickRelatedArticles<T extends Candidate>(all: T[], current: Candidate, count = 3): T[] {
  const pool = all.filter(
    (a) => a.lang === current.lang && (a.slug === current.slug || (a.status === "published" && a.noindex !== true))
  )
  const position = pool.findIndex((a) => a.slug === current.slug)
  const others = pool.filter((a) => a.slug !== current.slug)
  if (others.length === 0 || count < 1) return []

  const next = position >= 0 ? pool[(position + 1) % pool.length] : others[0]
  const mine = keywordSet(current)
  const relevant = others
    .filter((a) => a.slug !== next.slug)
    .map((article) => {
      const theirs = keywordSet(article)
      const shared = [...mine].filter((k) => theirs.has(k)).length
      return { article, score: shared * 2 + (article.category === current.category ? 1 : 0) }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count - 1)
    .map((x) => x.article)

  return [...relevant, next]
}
