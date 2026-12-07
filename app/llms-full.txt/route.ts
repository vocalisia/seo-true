import { getAllArticles } from "@/lib/articles"

export const revalidate = 86400

const BASE = "https://seo-true.com"

export async function GET(): Promise<Response> {
  const articles = getAllArticles().filter(
    (a) => !a.noindex && (a.lang === "fr" || a.lang === "en" || a.lang === "de" || a.lang === "nl"),
  )

  const header = `# SEO-True

> SaaS IA de génération d'articles SEO longs, publiés sur domaines d'autorité, avec suivi d'indexation. Support FR, EN, DE & NL. 15+ niches.

- URL: ${BASE}
- Contact: contact@seo-true.com
- Articles: ${articles.length} articles publiés (FR + EN + DE + NL)

---

`

  const articleBlocks = articles
    .map((a) => {
      const metaBlock = [
        `- Title: ${a.title}`,
        `- URL: ${BASE}/blog/${a.slug}`,
        `- Lang: ${a.lang}`,
        `- Category: ${a.category}`,
        `- Date: ${a.date}`,
        a.meta ? `- Description: ${a.meta}` : null,
        a.keywords ? `- Keywords: ${a.keywords}` : null,
      ]
        .filter(Boolean)
        .join("\n")

      return `# ${a.title}\n\n${metaBlock}\n\n${a.body}\n\n---\n\n`
    })
    .join("")

  const content = header + articleBlocks

  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  })
}
