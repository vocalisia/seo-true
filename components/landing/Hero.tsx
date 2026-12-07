"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

const DEMO_WORDS = [
  "meilleur avocat divorce Paris",
  "prix m2 Lyon 2025",
  "formation Python CPF",
  "recette healthy prise de masse",
  "comparatif CRM PME",
]

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const word = DEMO_WORDS[wordIndex]
    if (typing) {
      if (displayed.length < word.length) {
        const t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 60)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), 1800)
        return () => clearTimeout(t)
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30)
        return () => clearTimeout(t)
      } else {
        setWordIndex((i) => (i + 1) % DEMO_WORDS.length)
        setTyping(true)
      }
    }
  }, [displayed, typing, wordIndex])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black text-white px-4">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]" />
      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 rounded-full px-4 py-1.5 text-sm text-gray-400 mb-8 backdrop-blur">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Meilleur que Scrib.li — 15 niches • IA Claude • Résultats prouvés
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
          Du contenu SEO qui{" "}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            convertit vraiment
          </span>
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Générez des articles SEO optimisés en quelques secondes pour{" "}
          <strong className="text-white">15 niches spécialisées</strong>. Avocats, e-commerce,
          immobilier, coaches... chaque secteur a son propre moteur IA.
        </p>

        {/* Typing demo */}
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-5 py-4 max-w-lg mx-auto mb-10 text-left backdrop-blur">
          <span className="text-gray-500 text-sm shrink-0">Mot-clé :</span>
          <span className="text-white font-mono">{displayed}</span>
          <span className="w-0.5 h-5 bg-violet-400 animate-pulse" />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-105 shadow-lg shadow-violet-500/25"
          >
            Commencer maintenant
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="#demo"
            className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-xl transition-all backdrop-blur"
          >
            Voir la démo live
          </Link>
        </div>

        <p className="text-gray-600 text-sm mt-6">
          Paiement sécurisé par Stripe • Résiliation en 1 clic
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
        <span className="text-xs">Scroll</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-gray-600 to-transparent" />
      </div>
    </section>
  )
}
