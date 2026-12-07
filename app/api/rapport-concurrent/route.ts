export const dynamic = "force-dynamic"

import OpenAI from "openai"
import { auth } from "@clerk/nextjs/server"

function getClient() {
  return new OpenAI({
    apiKey: process.env.MAMMOUTH_API_KEY,
    baseURL: "https://api.mammouth.ai/v1",
  })
}

export async function POST(request: Request) {
  const { userId } = await auth()
  if (!userId) {
    return Response.json({ error: "Connexion requise" }, { status: 401 })
  }

  const { domain, niche, langue = "fr" } = await request.json()

  if (!domain) {
    return Response.json({ error: "domain requis" }, { status: 400 })
  }

  const rawClean = domain.replace(/^https?:\/\//, "").replace(/\/$/, "").trim()
  // Validate: hostname only (letters, digits, hyphens, dots) — reject injection attempts
  if (!/^[a-zA-Z0-9.\-]{1,253}$/.test(rawClean)) {
    return Response.json({ error: "Domaine invalide" }, { status: 400 })
  }
  const cleanDomain = rawClean

  const prompt = `Tu es un expert SEO senior. Génère un rapport d'analyse concurrentielle complet pour le domaine "${cleanDomain}" dans la niche "${niche || "non précisée"}".

Le rapport doit être structuré en JSON avec EXACTEMENT ce format :

{
  "domain": "${cleanDomain}",
  "score_global": <nombre 0-100>,
  "resume_executif": "<2-3 phrases résumant la situation SEO du site>",
  "points_forts": ["<point 1>", "<point 2>", "<point 3>"],
  "faiblesses": ["<faiblesse 1>", "<faiblesse 2>", "<faiblesse 3>"],
  "opportunites": ["<opportunité 1>", "<opportunité 2>", "<opportunité 3>"],
  "mots_cles_manques": [
    {"keyword": "<mot clé>", "volume_estime": "<faible/moyen/élevé>", "difficulte": "<faible/moyen/élevé>"},
    {"keyword": "<mot clé>", "volume_estime": "<faible/moyen/élevé>", "difficulte": "<faible/moyen/élevé>"},
    {"keyword": "<mot clé>", "volume_estime": "<faible/moyen/élevé>", "difficulte": "<faible/moyen/élevé>"}
  ],
  "concurrents_potentiels": ["<domaine concurrent 1>", "<domaine concurrent 2>", "<domaine concurrent 3>"],
  "actions_prioritaires": [
    {"action": "<action concrète>", "impact": "élevé", "effort": "faible"},
    {"action": "<action concrète>", "impact": "élevé", "effort": "moyen"},
    {"action": "<action concrète>", "impact": "moyen", "effort": "faible"}
  ],
  "estimation_potentiel": {
    "trafic_additionnel_mensuel": "<fourchette ex: 500-2000>",
    "leads_additionnels_mois": "<fourchette ex: 10-40>",
    "valeur_estimee_mois": "<impact business qualifie ex: faible, moyen, eleve>"
  }
}

Langue du rapport : ${langue === "fr" ? "Français" : "English"}
Réponds UNIQUEMENT avec le JSON valide, sans markdown, sans explication.`

  const client = getClient()
  const encoder = new TextEncoder()
  let fullContent = ""

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const anthropicStream = await client.chat.completions.create({
          model: "gpt-4.1",
          max_tokens: 2000,
          messages: [{ role: "user", content: prompt }],
          stream: true,
        })

        for await (const chunk of anthropicStream) {
          const text = chunk.choices[0]?.delta?.content ?? ""
          if (text) {
            fullContent += text
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ type: "chunk", text })}\n\n`
              )
            )
          }
        }

        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ type: "done", full: fullContent })}\n\n`
          )
        )
        controller.close()
      } catch (err) {
        const message = err instanceof Error ? err.message : "Erreur inconnue"
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ type: "error", error: message })}\n\n`
          )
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
