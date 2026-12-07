import Anthropic from "@anthropic-ai/sdk"
import { getNicheConfig } from "./niches"

function getClient() {
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
}

export type KeywordResult = {
  keyword: string
  intent: "informational" | "commercial" | "transactional" | "navigational"
  difficulty: "easy" | "medium" | "hard"
  potentialTraffic: "low" | "medium" | "high"
}

export type ContentBrief = {
  title: string
  metaTitle: string
  metaDesc: string
  h1: string
  outline: { level: number; text: string }[]
  wordCount: number
  intent: string
}

export type SEOScore = {
  score: number
  details: {
    titleOptimized: boolean
    metaDescPresent: boolean
    keywordDensity: number
    headingsStructure: boolean
    wordCountOk: boolean
    readability: "easy" | "medium" | "hard"
  }
  suggestions: string[]
}

// Step 1: Keyword Research
export async function researchKeywords(
  niche: string,
  topic: string,
  language = "fr"
): Promise<KeywordResult[]> {
  const nicheConfig = getNicheConfig(niche)

  const response = await getClient().messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: `${nicheConfig.systemPrompt}\n\nTu es maintenant en mode recherche de mots-clés. Réponds uniquement en JSON valide.`,
    messages: [
      {
        role: "user",
        content: `Génère 20 mots-clés SEO en ${language === "fr" ? "français" : "anglais"} pour la niche "${nicheConfig.label}" autour du sujet : "${topic}".

Retourne un JSON array avec ce format exact :
[
  {
    "keyword": "mot-clé exact",
    "intent": "informational|commercial|transactional|navigational",
    "difficulty": "easy|medium|hard",
    "potentialTraffic": "low|medium|high"
  }
]`,
      },
    ],
  })

  const text = response.content[0].type === "text" ? response.content[0].text : ""
  const jsonMatch = text.match(/\[[\s\S]*\]/)
  if (!jsonMatch) return []

  try {
    return JSON.parse(jsonMatch[0]) as KeywordResult[]
  } catch {
    return []
  }
}

// Step 2: Content Brief
export async function generateBrief(
  niche: string,
  keyword: string,
  language = "fr"
): Promise<ContentBrief> {
  const nicheConfig = getNicheConfig(niche)

  const response = await getClient().messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: `${nicheConfig.systemPrompt}\n\nTu génères des briefs SEO. Réponds uniquement en JSON valide.`,
    messages: [
      {
        role: "user",
        content: `Crée un brief SEO complet en ${language === "fr" ? "français" : "anglais"} pour le mot-clé : "${keyword}" dans la niche ${nicheConfig.label}.

Retourne ce JSON exact :
{
  "title": "Titre accrocheur pour l'article",
  "metaTitle": "Meta title SEO (60 chars max)",
  "metaDesc": "Meta description (155 chars max)",
  "h1": "H1 principal de l'article",
  "outline": [
    {"level": 2, "text": "Titre H2"},
    {"level": 3, "text": "Titre H3 sous H2"},
    ...
  ],
  "wordCount": 2000,
  "intent": "Description de l'intention de recherche"
}`,
      },
    ],
  })

  const text = response.content[0].type === "text" ? response.content[0].text : ""
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error("Invalid brief response")

  return JSON.parse(jsonMatch[0]) as ContentBrief
}

// Step 3: Article Generation (streaming)
export async function generateArticleStream(
  niche: string,
  keyword: string,
  brief: ContentBrief,
  language = "fr",
  wordCount = 2000
) {
  const nicheConfig = getNicheConfig(niche)

  const outlineText = brief.outline
    .map((h) => `${"#".repeat(h.level)} ${h.text}`)
    .join("\n")

  return getClient().messages.stream({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: nicheConfig.systemPrompt,
    messages: [
      {
        role: "user",
        content: `Rédige un article SEO complet en ${language === "fr" ? "français" : "anglais"} de ${wordCount} mots pour le mot-clé cible : "${keyword}".

Titre : ${brief.h1}

Plan à suivre :
${outlineText}

Instructions :
- Utilise le mot-clé naturellement 4-6 fois dans le texte
- Inclus des sous-titres H2/H3 selon le plan
- Ajoute une section FAQ en fin d'article (3-5 questions)
- Termine par un CTA adapté à la niche
- Format Markdown
- Ton professionnel mais accessible
- Données et exemples concrets`,
      },
    ],
  })
}

// Step 4: SEO Score
export function calculateSEOScore(
  content: string,
  keyword: string,
  metaTitle?: string,
  metaDesc?: string
): SEOScore {
  const wordCount = content.split(/\s+/).length
  const keywordLower = keyword.toLowerCase()
  const contentLower = content.toLowerCase()

  const keywordMatches = (contentLower.match(new RegExp(keywordLower, "g")) || []).length
  const keywordDensity = (keywordMatches / wordCount) * 100

  const hasH2 = /^## /m.test(content)
  const hasH3 = /^### /m.test(content)

  const details = {
    titleOptimized: !!metaTitle && metaTitle.toLowerCase().includes(keywordLower),
    metaDescPresent: !!metaDesc && metaDesc.length > 50,
    keywordDensity: Math.round(keywordDensity * 10) / 10,
    headingsStructure: hasH2 && hasH3,
    wordCountOk: wordCount >= 1000,
    readability: wordCount > 2000 ? "easy" as const : wordCount > 1000 ? "medium" as const : "hard" as const,
  }

  let score = 0
  if (details.titleOptimized) score += 20
  if (details.metaDescPresent) score += 15
  if (keywordDensity >= 0.5 && keywordDensity <= 3) score += 20
  if (details.headingsStructure) score += 20
  if (details.wordCountOk) score += 15
  if (wordCount >= 1500) score += 10

  const suggestions: string[] = []
  if (!details.titleOptimized) suggestions.push("Inclure le mot-clé dans le meta title")
  if (!details.metaDescPresent) suggestions.push("Ajouter une meta description de 150-160 caractères")
  if (keywordDensity < 0.5) suggestions.push("Augmenter la densité du mot-clé (min 0.5%)")
  if (keywordDensity > 3) suggestions.push("Réduire la densité du mot-clé (max 3% pour éviter le sur-optimisation)")
  if (!details.headingsStructure) suggestions.push("Améliorer la structure avec des H2 et H3")
  if (!details.wordCountOk) suggestions.push("Augmenter le nombre de mots (minimum 1000)")

  return { score: Math.min(score, 100), details, suggestions }
}
