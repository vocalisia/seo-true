"use client"

import { useState } from "react"

type RapportData = {
  domain: string
  score_global: number
  resume_executif: string
  points_forts: string[]
  faiblesses: string[]
  opportunites: string[]
  mots_cles_manques: { keyword: string; volume_estime: string; difficulte: string }[]
  concurrents_potentiels: string[]
  actions_prioritaires: { action: string; impact: string; effort: string }[]
  estimation_potentiel: {
    trafic_additionnel_mensuel: string
    leads_additionnels_mois: string
    valeur_estimee_mois: string
  }
}

export default function RapportConcurrentClient() {
  const [domain, setDomain] = useState("")
  const [niche, setNiche] = useState("")
  const [loading, setLoading] = useState(false)
  const [rapport, setRapport] = useState<RapportData | null>(null)
  const [error, setError] = useState("")

  async function genererRapport() {
    if (!domain.trim()) return
    setLoading(true)
    setRapport(null)
    setError("")

    try {
      const res = await fetch("/api/rapport-concurrent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain, niche, langue: "fr" }),
      })

      if (res.status === 401) {
        setError("Connexion requise. Veuillez vous connecter.")
        return
      }

      const reader = res.body?.getReader()
      const decoder = new TextDecoder()
      if (!reader) throw new Error("Pas de stream")

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const text = decoder.decode(value)
        for (const line of text.split("\n")) {
          if (!line.startsWith("data: ")) continue
          const json = JSON.parse(line.slice(6))
          if (json.type === "done") setRapport(JSON.parse(json.full) as RapportData)
          if (json.type === "error") setError(json.error)
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inattendue")
    } finally {
      setLoading(false)
    }
  }

  const scoreColor = (s: number) =>
    s >= 70 ? "#00D4AA" : s >= 40 ? "#FF6B35" : "#FF3B6B"

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0F", color: "#E8E8F0", fontFamily: "Inter, sans-serif" }} className="px-4 sm:px-6 py-8 sm:py-10">
      <div style={{ maxWidth: 860, margin: "0 auto" }}>

        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ display: "inline-block", background: "rgba(108,58,255,0.15)", border: "1px solid rgba(108,58,255,0.35)", color: "#A07AFF", padding: "6px 18px", borderRadius: 100, fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>
            Outil SEO IA
          </div>
          <h1 style={{ fontSize: "clamp(28px, 6vw, 42px)", fontWeight: 900, lineHeight: 1.2, marginBottom: 12 }}>
            Rapport Concurrent <span style={{ background: "linear-gradient(135deg,#6C3AFF,#00D4AA)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>IA</span>
          </h1>
          <p style={{ color: "#8888AA", fontSize: "clamp(15px, 2.5vw, 18px)" }}>Entrez un domaine — obtenez une analyse SEO complète en 30 secondes.</p>
        </div>

        <div style={{ background: "#12121A", border: "1px solid rgba(108,58,255,0.2)", borderRadius: 20, padding: "20px 20px 24px", marginBottom: 40 }}>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-[2] min-w-0">
              <label style={{ display: "block", fontSize: 12, color: "#8888AA", marginBottom: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Domaine concurrent</label>
              <input value={domain} onChange={e => setDomain(e.target.value)} onKeyDown={e => e.key === "Enter" && genererRapport()} placeholder="ex: monsite.fr ou concurrent.com"
                style={{ width: "100%", background: "#0A0A0F", border: "1px solid rgba(108,58,255,0.25)", borderRadius: 10, padding: "12px 16px", color: "#E8E8F0", fontSize: 16, outline: "none", boxSizing: "border-box" }} />
            </div>
            <div className="sm:flex-1 min-w-0">
              <label style={{ display: "block", fontSize: 12, color: "#8888AA", marginBottom: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Niche (optionnel)</label>
              <input value={niche} onChange={e => setNiche(e.target.value)} placeholder="ex: avocat Paris"
                style={{ width: "100%", background: "#0A0A0F", border: "1px solid rgba(108,58,255,0.25)", borderRadius: 10, padding: "12px 16px", color: "#E8E8F0", fontSize: 16, outline: "none", boxSizing: "border-box" }} />
            </div>
          </div>
          <button onClick={genererRapport} disabled={loading || !domain.trim()}
            style={{ marginTop: 20, width: "100%", background: loading ? "rgba(108,58,255,0.3)" : "linear-gradient(135deg,#6C3AFF,#9B5FFF)", color: "white", border: "none", borderRadius: 12, padding: "14px 24px", fontSize: 16, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", minHeight: 48 }}>
            {loading ? "⏳ Analyse en cours..." : "🔍 Générer le rapport SEO"}
          </button>
          {error && <p style={{ color: "#FF3B6B", marginTop: 12, fontSize: 14 }}>{error}</p>}
        </div>

        {loading && (
          <div style={{ textAlign: "center", padding: 60 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🤖</div>
            <p style={{ color: "#8888AA", fontSize: 16 }}>Claude analyse le domaine en temps réel...</p>
          </div>
        )}

        {rapport && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

            <div style={{ background: "#12121A", border: "1px solid rgba(108,58,255,0.2)", borderRadius: 20, padding: "20px 24px" }} className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              <div style={{ textAlign: "center", flexShrink: 0 }}>
                <div style={{ fontSize: "clamp(52px, 12vw, 72px)", fontWeight: 900, color: scoreColor(rapport.score_global), lineHeight: 1 }}>{rapport.score_global}</div>
                <div style={{ fontSize: 12, color: "#8888AA", textTransform: "uppercase", letterSpacing: 1, marginTop: 4 }}>Score SEO</div>
              </div>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: "clamp(18px, 4vw, 22px)", fontWeight: 800, marginBottom: 8 }}>{rapport.domain}</h2>
                <p style={{ color: "#AAABB8", fontSize: 15, lineHeight: 1.7 }}>{rapport.resume_executif}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "Trafic additionnel/mois", value: rapport.estimation_potentiel.trafic_additionnel_mensuel, icon: "📈" },
                { label: "Leads additionnels/mois", value: rapport.estimation_potentiel.leads_additionnels_mois, icon: "🎯" },
                { label: "Impact business estimé", value: rapport.estimation_potentiel.valeur_estimee_mois, icon: "📊" },
              ].map((item, i) => (
                <div key={i} style={{ background: "#1A1A28", border: "1px solid rgba(0,212,170,0.2)", borderRadius: 14, padding: 20, textAlign: "center" }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{item.icon}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#00D4AA", marginBottom: 4 }}>{item.value}</div>
                  <div style={{ fontSize: 11, color: "#8888AA", textTransform: "uppercase", letterSpacing: 1 }}>{item.label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "✅ Points forts", items: rapport.points_forts, color: "#00D4AA", bg: "rgba(0,212,170,0.05)" },
                { title: "⚠️ Faiblesses", items: rapport.faiblesses, color: "#FF6B35", bg: "rgba(255,107,53,0.05)" },
                { title: "🚀 Opportunités", items: rapport.opportunites, color: "#A07AFF", bg: "rgba(108,58,255,0.05)" },
                { title: "🔑 Mots-clés manqués", items: rapport.mots_cles_manques.map(k => `${k.keyword} (vol. ${k.volume_estime})`), color: "#FFD700", bg: "rgba(255,215,0,0.05)" },
              ].map((block, i) => (
                <div key={i} style={{ background: block.bg, border: `1px solid ${block.color}33`, borderRadius: 14, padding: 20 }}>
                  <div style={{ fontWeight: 700, color: block.color, marginBottom: 12, fontSize: 14 }}>{block.title}</div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                    {block.items.map((item, j) => (
                      <li key={j} style={{ fontSize: 14, color: "#AAABB8", display: "flex", gap: 8, alignItems: "flex-start" }}>
                        <span style={{ color: block.color, flexShrink: 0 }}>→</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div style={{ background: "#12121A", border: "1px solid rgba(108,58,255,0.2)", borderRadius: 20, padding: 28 }}>
              <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 20 }}>⚡ Actions prioritaires</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {rapport.actions_prioritaires.map((action, i) => (
                  <div key={i} style={{ background: "#1A1A28", borderRadius: 12, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                    <span style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(108,58,255,0.2)", color: "#A07AFF", fontWeight: 800, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</span>
                    <span style={{ flex: 1, fontSize: 15 }}>{action.action}</span>
                    <span style={{ padding: "3px 10px", borderRadius: 100, fontSize: 11, fontWeight: 600, background: action.impact === "élevé" ? "rgba(0,212,170,0.15)" : "rgba(255,107,53,0.15)", color: action.impact === "élevé" ? "#00D4AA" : "#FF6B35", border: `1px solid ${action.impact === "élevé" ? "rgba(0,212,170,0.3)" : "rgba(255,107,53,0.3)"}` }}>Impact {action.impact}</span>
                    <span style={{ padding: "3px 10px", borderRadius: 100, fontSize: 11, fontWeight: 600, background: "rgba(168,168,200,0.1)", color: "#8888AA", border: "1px solid rgba(168,168,200,0.2)" }}>Effort {action.effort}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "linear-gradient(135deg, rgba(108,58,255,0.1), rgba(0,212,170,0.05))", border: "1px solid rgba(108,58,255,0.3)", borderRadius: 20, padding: "24px 20px", textAlign: "center" }}>
              <h3 style={{ fontWeight: 900, fontSize: "clamp(18px, 4vw, 22px)", marginBottom: 12 }}>Passez du diagnostic à un plan SEO exécutable</h3>
              <p style={{ color: "#8888AA", marginBottom: 24, fontSize: 15, lineHeight: 1.6 }}>Vous voulez qu&apos;on implémente ces recommandations pour vous ?<br />Nos clients passent en page 1 Google en 45 jours en moyenne.</p>
              <a href="/contact" style={{ display: "inline-block", background: "linear-gradient(135deg,#6C3AFF,#9B5FFF)", color: "white", padding: "14px 28px", borderRadius: 12, fontWeight: 700, fontSize: 16, textDecoration: "none", minHeight: 48 }}>
                Demander un audit gratuit 30 min →
              </a>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}
