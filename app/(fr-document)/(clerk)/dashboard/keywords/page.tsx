"use client"

import { useState } from "react"
import { NICHE_LIST } from "@/lib/ai/niches"

type KeywordResult = {
  keyword: string
  intent: string
  difficulty: string
  potentialTraffic: string
}

const INTENT_COLORS: Record<string, string> = {
  informational: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  commercial: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  transactional: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  navigational: "text-gray-400 bg-gray-400/10 border-gray-400/20",
}

const DIFFICULTY_DOTS: Record<string, string> = {
  easy: "bg-emerald-400",
  medium: "bg-yellow-400",
  hard: "bg-red-400",
}

export default function KeywordsPage() {
  const [niche, setNiche] = useState("ECOMMERCE")
  const [topic, setTopic] = useState("")
  const [language, setLanguage] = useState("fr")
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<KeywordResult[]>([])

  async function research() {
    if (!topic.trim()) return
    setLoading(true)
    try {
      const res = await fetch("/api/keywords/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ niche, topic, language }),
      })
      const data = await res.json()
      setResults(data.keywords || [])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-white mb-2">Recherche de mots-clés</h1>
      <p className="text-gray-400 mb-8">Découvrez 20 opportunités SEO pour votre niche</p>

      <div className="border border-white/10 bg-white/3 rounded-2xl p-6 mb-8">
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-white text-sm font-medium mb-2">Niche</label>
            <select
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500"
            >
              {NICHE_LIST.map((n) => (
                <option key={n.id} value={n.id}>{n.icon} {n.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-white text-sm font-medium mb-2">Sujet / Thème</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && research()}
              placeholder="ex: divorce, vélo électrique, coaching..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500"
            />
          </div>
          <div>
            <label className="block text-white text-sm font-medium mb-2">Langue</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500"
            >
              <option value="fr">🇫🇷 Français</option>
              <option value="en">🇬🇧 English</option>
            </select>
          </div>
        </div>
        <button
          onClick={research}
          disabled={!topic.trim() || loading}
          className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
        >
          {loading ? "Recherche en cours..." : "🔍 Rechercher 20 mots-clés"}
        </button>
      </div>

      {loading && (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-14 bg-white/5 rounded-xl animate-pulse" />
          ))}
        </div>
      )}

      {results.length > 0 && !loading && (
        <div>
          <div className="text-gray-400 text-sm mb-4">{results.length} mots-clés trouvés</div>
          <div className="space-y-2">
            {results.map((kw, i) => (
              <div key={i} className="border border-white/10 bg-white/3 hover:bg-white/5 rounded-xl px-5 py-4 flex items-center justify-between gap-4 transition-all group">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span className="text-gray-600 text-sm w-6 shrink-0">{i + 1}</span>
                  <span className="text-white font-medium truncate">{kw.keyword}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-xs border px-2 py-0.5 rounded-full capitalize ${INTENT_COLORS[kw.intent] || INTENT_COLORS.informational}`}>
                    {kw.intent}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${DIFFICULTY_DOTS[kw.difficulty] || "bg-gray-400"}`} />
                    <span className="text-gray-400 text-xs capitalize">{kw.difficulty}</span>
                  </div>
                  <span className="text-gray-500 text-xs hidden md:block capitalize">
                    trafic {kw.potentialTraffic}
                  </span>
                  <a
                    href={`/dashboard/articles/new?keyword=${encodeURIComponent(kw.keyword)}&niche=${niche}`}
                    className="text-violet-400 text-xs opacity-0 group-hover:opacity-100 transition-opacity hover:underline"
                  >
                    Générer →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
