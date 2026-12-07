export const dynamic = "force-dynamic"

import { auth } from "@clerk/nextjs/server"
import { generateArticleStream, generateBrief, calculateSEOScore } from "@/lib/ai/pipeline"
import { db } from "@/lib/db"

export async function POST(request: Request) {
  const { userId } = await auth()
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 })

  const user = await db.user.findUnique({ where: { clerkId: userId } })
  if (!user) return Response.json({ error: "User not found" }, { status: 404 })

  const PLAN_LIMITS: Record<string, number> = { STARTER: 10, PRO: 50, AGENCY: 9999 }
  const limit = PLAN_LIMITS[user.plan]
  if (user.articlesUsed >= limit) {
    return Response.json({ error: "Article limit reached. Please upgrade your plan." }, { status: 403 })
  }

  const { niche, keyword, language = "fr", wordCount = 2000, siteId } = await request.json()
  if (!niche || !keyword) return Response.json({ error: "niche and keyword are required" }, { status: 400 })

  const brief = await generateBrief(niche, keyword, language)

  const encoder = new TextEncoder()
  let fullContent = ""

  const stream = new ReadableStream({
    async start(controller) {
      try {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "brief", brief })}\n\n`))

        const articleStream = await generateArticleStream(niche, keyword, brief, language, wordCount)

        for await (const chunk of articleStream) {
          if (chunk.type === "content_block_delta" && chunk.delta.type === "text_delta") {
            const text = chunk.delta.text
            fullContent += text
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "chunk", text })}\n\n`))
          }
        }

        const seoScore = calculateSEOScore(fullContent, keyword, brief.metaTitle, brief.metaDesc)
        const wc = fullContent.split(/\s+/).length

        const article = await db.article.create({
          data: {
            title: brief.title,
            content: fullContent,
            metaTitle: brief.metaTitle,
            metaDesc: brief.metaDesc,
            keyword,
            seoScore: seoScore.score,
            wordCount: wc,
            niche: niche as never,
            userId: user.id,
            siteId: siteId || null,
          },
        })

        await db.user.update({
          where: { id: user.id },
          data: { articlesUsed: { increment: 1 } },
        })

        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ type: "done", article, seoScore })}\n\n`)
        )
        controller.close()
      } catch (error) {
        console.error("Article generation error:", error)
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ type: "error", message: "Generation failed" })}\n\n`)
        )
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}
