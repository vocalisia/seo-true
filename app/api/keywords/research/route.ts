export const dynamic = "force-dynamic"

import { auth } from "@clerk/nextjs/server"
import { researchKeywords } from "@/lib/ai/pipeline"

export async function POST(request: Request) {
  const { userId } = await auth()
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 })

  const { niche, topic, language = "fr" } = await request.json()
  if (!niche || !topic) return Response.json({ error: "niche and topic are required" }, { status: 400 })

  const keywords = await researchKeywords(niche, topic, language)
  return Response.json({ keywords })
}
