"use client"

import { useState, useRef } from "react"
import { NICHE_LIST } from "@/lib/ai/niches"

type Brief = {
  title: string
  metaTitle: string
  metaDesc: string
  h1: string
  outline: { level: number; text: string }[]
  wordCount: number
  intent: string
}

type SEOScore = {
  score: number
  suggestions: string[]
  details: {
    titleOptimized: boolean
    metaDescPresent: boolean
    keywordDensity: number
    headingsStructure: boolean
    wordCountOk: boolean
  }
}

export default function NewArticlePage() {
  const [niche, setNiche] = useState("ECOMMERCE")
  const [keyword, setKeyword] = useState("")
  const [language, setLanguage] = useState("fr")
  const [wordCount, setWordCount] = useState(2000)
  const [step, setStep] = useState<"form" | "generating" | "done">("form")
  const [brief, setBrief] = useState<Brief | null>(null)
  const [content, setContent] = useState("")
  const [seoScore, setSeoScore] = useState<SEOScore | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  async function generate() {
    if (!keyword.trim()) return
    setStep("generating")
    setContent("")
    setBrief(null)

    const res = await fetch("/api/articles/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ niche, keyword, language, wordCount }),
    })

    if (!res.body) return

    const reader = res.body.getReader()
    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      const lines = decoder.decode(value).split("\n")
      for (const line of lines) {
        if (!line.startsWith("data: ")) continue
        try {
          const data = JSON.parse(line.slice(6))
          if (data.type === "brief") setBrief(data.brief)
          if (data.type === "chunk") {
            setContent((prev) => prev + data.text)
            if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight
          }
          if (data.type === "done") {
            setSeoScore(data.seoScore)
            setStep("done")
          }
        } catch {
          // skip malformed lines
        }
      }
    }
  }

  function copyContent() {
    navigator.clipboard.writeText(content)
  }

  if (step === "form") {
    return (
      <div className="p-8 max-w-2xl">
        <h1 className="text-3xl font-bold text-white mb-2">Nouvel article SEO</h1>
        <p className="text-gray-400 mb-8">Notre IA génère un article optimisé pour votre niche en quelques secondes</p>

        <div className="space-y-6">
          {/* Niche */}
          <div>
            <label className="block text-white font-medium mb-3">Niche</label>
            <div className="grid grid-cols-3 gap-2">
              {NICHE_LIST.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setNiche(n.id)}
                  className={`text-left p-3 rounded-xl border transition-all text-sm ${
                    niche === n.id
                      ? "border-violet-500 bg-violet-500/15 text-white"
                      : "border-white/10 bg-white/3 text-gray-400 hover:border-white/30"
                  }`}
                >
                  <div>{n.icon} {n.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Keyword */}
          <div>
            <label className="block text-white font-medium mb-2">Mot-clé cible</label>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="ex: avocat divorce Lyon, meilleur vélo électrique..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white font-medium mb-2">Langue</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500"
              >
                <option value="fr">🇫🇷 Français</option>
                <option value="en">🇬🇧 English</option>
                <option value="es">🇪🇸 Español</option>
                <option value="de">🇩🇪 Deutsch</option>
              </select>
            </div>
            <div>
              <label className="block text-white font-medium mb-2">Nombre de mots</label>
              <select
                value={wordCount}
                onChange={(e) => setWordCount(Number(e.target.value))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500"
              >
                <option value={1000}>~1000 mots</option>
                <option value={1500}>~1500 mots</option>
                <option value={2000}>~2000 mots</option>
                <option value={3000}>~3000 mots</option>
              </select>
            </div>
          </div>

          <button
            onClick={generate}
            disabled={!keyword.trim()}
            className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all"
          >
            ✨ Générer l&apos;article
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">{brief?.title || "Génération en cours..."}</h1>
          <p className="text-gray-400 text-sm mt-1">Mot-clé : {keyword} • Niche : {NICHE_LIST.find((n) => n.id === niche)?.label}</p>
        </div>
        {step === "done" && (
          <div className="flex gap-3">
            <button onClick={copyContent} className="border border-white/20 text-white px-4 py-2 rounded-lg text-sm hover:bg-white/5 transition-all">
              📋 Copier
            </button>
            <button onClick={() => { setStep("form"); setContent(""); setBrief(null); setSeoScore(null) }} className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-lg text-sm transition-all">
              ✨ Nouvel article
            </button>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Article content */}
        <div className="lg:col-span-3">
          <div
            ref={contentRef}
            className="border border-white/10 bg-white/3 rounded-xl p-6 min-h-[500px] max-h-[70vh] overflow-auto"
          >
            {step === "generating" && !content && (
              <div className="flex flex-col gap-3 animate-pulse">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className={`h-4 bg-white/10 rounded ${i % 3 === 0 ? "w-2/3" : "w-full"}`} />
                ))}
              </div>
            )}
            <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap font-mono">
              {content}
              {step === "generating" && <span className="animate-pulse">▌</span>}
            </div>
          </div>
        </div>

        {/* SEO Panel */}
        <div className="space-y-4">
          {brief && (
            <div className="border border-white/10 bg-white/3 rounded-xl p-4">
              <div className="text-white font-semibold text-sm mb-3">Brief SEO</div>
              <div className="space-y-2 text-xs">
                <div>
                  <div className="text-gray-500">Meta title</div>
                  <div className="text-gray-300">{brief.metaTitle}</div>
                </div>
                <div>
                  <div className="text-gray-500">Meta desc</div>
                  <div className="text-gray-300">{brief.metaDesc}</div>
                </div>
                <div>
                  <div className="text-gray-500">Intention</div>
                  <div className="text-gray-300">{brief.intent}</div>
                </div>
              </div>
            </div>
          )}

          {seoScore && (
            <div className="border border-white/10 bg-white/3 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-white font-semibold text-sm">Score SEO</div>
                <div className={`text-xl font-black ${seoScore.score >= 80 ? "text-emerald-400" : seoScore.score >= 60 ? "text-yellow-400" : "text-red-400"}`}>
                  {seoScore.score}/100
                </div>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-4">
                <div
                  className={`h-full rounded-full ${seoScore.score >= 80 ? "bg-emerald-500" : seoScore.score >= 60 ? "bg-yellow-500" : "bg-red-500"}`}
                  style={{ width: `${seoScore.score}%` }}
                />
              </div>
              {seoScore.suggestions.length > 0 && (
                <div className="space-y-1">
                  <div className="text-gray-500 text-xs mb-2">Suggestions</div>
                  {seoScore.suggestions.map((s, i) => (
                    <div key={i} className="text-xs text-gray-400 flex gap-2">
                      <span className="text-yellow-400 shrink-0">→</span>
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
