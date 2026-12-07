"use client"

import { useState, useEffect } from "react"

const TYPING_WORDS = [
  "Audit SEO de votre site...",
  "Prospection PME en cours...",
  "Email envoye a 3 prospects...",
  "Analyse Google Ads terminee...",
  "Chatbot IA configure...",
]

export function AgenceHero() {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const word = TYPING_WORDS[wordIndex]
    if (typing) {
      if (displayed.length < word.length) {
        const t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 50)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), 2000)
        return () => clearTimeout(t)
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 25)
        return () => clearTimeout(t)
      } else {
        setWordIndex((i) => (i + 1) % TYPING_WORDS.length)
        setTyping(true)
      }
    }
  }, [displayed, typing, wordIndex])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black text-white px-4">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-600/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 rounded-full px-4 py-1.5 text-sm text-gray-400 mb-8 backdrop-blur">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          11 agents IA actifs 24/7
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.15] mb-6">
          Vos agents IA{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
            prospectent
          </span>
          <br />
          pendant que vous dormez
        </h1>

        <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto mb-8 px-2 sm:px-0">
          11 agents autonomes qui trouvent des PME, analysent leurs besoins, envoient des audits
          personnalises et generent des clients — sans intervention humaine.
        </p>

        <div className="bg-gray-900/60 border border-white/10 rounded-xl px-4 sm:px-6 py-4 inline-block mb-10 backdrop-blur max-w-full overflow-x-auto">
          <div className="flex items-center gap-2 sm:gap-3 text-sm text-gray-500 mb-1">
            <span className="w-3 h-3 rounded-full bg-red-500 flex-shrink-0" />
            <span className="w-3 h-3 rounded-full bg-yellow-500 flex-shrink-0" />
            <span className="w-3 h-3 rounded-full bg-green-500 flex-shrink-0" />
            <span className="ml-1 sm:ml-2 font-mono text-xs sm:text-sm truncate">agent-orchestrator.py</span>
          </div>
          <p className="font-mono text-cyan-400 text-sm sm:text-lg whitespace-nowrap">
            {">"} {displayed}
            <span className="animate-pulse">|</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
          <a
            href="#services"
            className="px-6 sm:px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 transition text-base sm:text-lg min-h-[48px] flex items-center justify-center"
          >
            Voir les services
          </a>
          <a
            href="#contact"
            className="px-6 sm:px-8 py-4 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/5 transition text-base sm:text-lg min-h-[48px] flex items-center justify-center"
          >
            Demander un audit gratuit
          </a>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto">
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-bold text-white">11</p>
            <p className="text-xs sm:text-sm text-gray-500">Agents IA</p>
          </div>
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-bold text-white">24/7</p>
            <p className="text-xs sm:text-sm text-gray-500">Prospection</p>
          </div>
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-bold text-white">4</p>
            <p className="text-xs sm:text-sm text-gray-500">Devises</p>
          </div>
        </div>
      </div>
    </section>
  )
}
