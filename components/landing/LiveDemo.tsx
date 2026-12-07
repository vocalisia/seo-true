"use client"

import { useState } from "react"

const DEMO_NICHES = [
  { id: "AVOCAT", label: "Avocat", keyword: "avocat divorce Lyon" },
  { id: "ECOMMERCE", label: "E-commerce", keyword: "meilleur velo electrique urbain" },
  { id: "IMMOBILIER", label: "Immobilier", keyword: "achat appartement Paris 11eme" },
  { id: "COACH", label: "Coach", keyword: "surmonter le burn-out" },
]

const DEMO_RESULTS: Record<string, { title: string; excerpt: string; score: number }> = {
  AVOCAT: {
    title: "Divorce a Lyon : guide complet avocat, procedure et delais",
    excerpt: `## Qu'est-ce qu'un divorce a l'amiable ?

Le divorce par consentement mutuel est la procedure la plus rapide lorsque les deux epoux s'accordent sur les conditions de separation : garde des enfants, partage des biens et organisation pratique.

### Les etapes de la procedure

**1. Consultation initiale** - Rencontrez un avocat specialise en droit de la famille a Lyon pour evaluer votre situation, vos pieces et les points de vigilance.`,
    score: 94,
  },
  ECOMMERCE: {
    title: "Meilleur velo electrique urbain : comparatif et guide d'achat",
    excerpt: `## Pourquoi choisir un velo electrique urbain ?

Le VAE est devenu incontournable pour les trajets quotidiens, les deplacements mixtes et la mobilite douce. Le bon choix depend de l'autonomie, du confort, du poids et du service apres-vente.

### Criteres de selection

| Modele | Usage | Autonomie | Note |
|--------|-------|-----------|------|
| Modele urbain confort | Trajets quotidiens | Elevee | 9.2/10 |`,
    score: 91,
  },
  IMMOBILIER: {
    title: "Acheter un appartement a Paris 11eme : quartiers, risques et conseils",
    excerpt: `## L'etat du marche immobilier dans le 11eme arrondissement

Le 11eme arrondissement reste recherche pour son equilibre entre vie de quartier, accessibilite et dynamisme commercial. L'analyse doit comparer les micro-quartiers, la qualite de l'immeuble et le potentiel de revente.

### Points a verifier

**Oberkampf / Saint-Maur** : ambiance vivante, forte demande locative.
**Bastille / Ledru-Rollin** : centralite, transports et commerces.`,
    score: 89,
  },
  COACH: {
    title: "Surmonter le burn-out : guide pour retrouver energie et sens",
    excerpt: `## Comprendre le burn-out : au-dela de la simple fatigue

Le burn-out est une reponse physiologique et psychologique a un stress chronique. Il demande une prise en charge progressive : repos, limites, soutien professionnel et reconstruction du rythme.

### Les phases du burn-out

**Phase 1 - L'enthousiasme debordant** : vous travaillez beaucoup, vous vous surpassez, mais l'equilibre commence a se fragiliser.`,
    score: 96,
  },
}

export function LiveDemo() {
  const [selected, setSelected] = useState("AVOCAT")
  const [generating, setGenerating] = useState(false)
  const [shown, setShown] = useState(true)
  const demo = DEMO_RESULTS[selected]

  function handleSelect(id: string) {
    setShown(false)
    setGenerating(true)
    setSelected(id)
    setTimeout(() => {
      setGenerating(false)
      setShown(true)
    }, 1200)
  }

  return (
    <section id="demo" className="bg-black py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Voyez la difference en direct
          </h2>
          <p className="text-gray-400 text-lg">
            Chaque niche genere un contenu radicalement different, avec une intention SEO specifique.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-3">
            {DEMO_NICHES.map((n) => (
              <button
                key={n.id}
                onClick={() => handleSelect(n.id)}
                className={`text-left p-5 rounded-xl border transition-all ${
                  selected === n.id
                    ? "border-violet-500 bg-violet-500/10 text-white"
                    : "border-white/10 bg-white/3 text-gray-400 hover:border-white/30"
                }`}
              >
                <div className="font-medium">{n.label}</div>
                <div className="text-sm opacity-60 mt-1 font-mono">&quot;{n.keyword}&quot;</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 border border-white/10 bg-white/3 rounded-2xl overflow-hidden">
            <div className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">Score SEO</span>
                <span
                  className={`text-sm font-bold ${
                    demo.score >= 90
                      ? "text-emerald-400"
                      : demo.score >= 70
                      ? "text-yellow-400"
                      : "text-red-400"
                  }`}
                >
                  {demo.score}/100
                </span>
              </div>
            </div>

            <div className="p-6 min-h-[320px]">
              {generating ? (
                <div className="flex flex-col gap-3 animate-pulse">
                  <div className="h-6 bg-white/10 rounded w-4/5" />
                  <div className="h-4 bg-white/5 rounded w-full mt-4" />
                  <div className="h-4 bg-white/5 rounded w-5/6" />
                  <div className="h-4 bg-white/5 rounded w-full" />
                  <div className="h-4 bg-white/5 rounded w-3/4" />
                </div>
              ) : shown ? (
                <>
                  <h3 className="text-white font-bold text-lg mb-4 leading-tight">{demo.title}</h3>
                  <div className="text-gray-400 text-sm leading-relaxed font-mono whitespace-pre-wrap">
                    {demo.excerpt}
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
