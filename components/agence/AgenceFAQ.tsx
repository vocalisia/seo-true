"use client"

import { useState } from "react"

const FAQS = [
  { q: "Comment les agents IA trouvent-ils des clients ?", a: "Nos agents utilisent Google Search, Google Maps et Apify pour scanner des milliers de PME. Ils analysent chaque site web, identifient les problemes et envoient un email personnalise avec un mini-audit gratuit." },
  { q: "Les emails sont-ils envoyes automatiquement ?", a: "Oui. Les agents recherchent les vrais emails de contact sur les sites web des entreprises. Seuls les emails verifies sont utilises — jamais d'adresses inventees." },
  { q: "Dans quels pays les agents prospectent-ils ?", a: "France, Suisse, Belgique, Canada et pays anglophones (UK, USA). Les emails sont envoyes en francais pour les pays francophones et en anglais pour les autres." },
  { q: "Quelles devises sont supportees ?", a: "EUR, CHF, CAD et USD. Chaque lien de paiement Stripe est cree dans la devise du prospect." },
  { q: "Combien de prospects sont contactes par jour ?", a: "En moyenne 30 a 50 prospects par cycle. Les agents tournent automatiquement toutes les 4 a 8 heures." },
  { q: "Est-ce du spam ?", a: "Non. Chaque email contient une analyse personnalisee du site web du prospect. Ce sont des emails de prospection B2B cibles, pas du spam de masse." },
]

export function AgenceFAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-16 sm:py-24 px-4 bg-black text-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-10 sm:mb-16">
          Questions{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            frequentes
          </span>
        </h2>
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div key={i} className="border border-white/10 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-4 sm:px-6 py-4 text-left hover:bg-white/5 transition min-h-[48px] gap-3"
              >
                <span className="font-semibold text-sm sm:text-base">{f.q}</span>
                <span className="text-cyan-400 text-xl flex-shrink-0">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <div className="px-4 sm:px-6 pb-4 text-gray-400 leading-relaxed text-sm sm:text-base">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
