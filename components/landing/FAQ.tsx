"use client"

import { useState } from "react"

const FAQS = [
  {
    q: "En quoi AutoSEO est différent de Scrib.li ou Jasper ?",
    a: "AutoSEO est le seul outil avec des moteurs IA spécialisés par niche. Un avocat n'a pas les mêmes besoins SEO qu'un e-commerçant. Nos 15 moteurs sont entraînés sur les meilleures pratiques de chaque secteur. Résultat : du contenu qui rankle vraiment, pas du contenu générique.",
  },
  {
    q: "Les articles sont-ils vraiment originaux ?",
    a: "Oui. Chaque article est généré à la demande par Claude (Anthropic), le modèle IA le plus avancé du marché. Aucun contenu n'est pré-généré ou réutilisé. Chaque article est unique, même pour le même mot-clé.",
  },
  {
    q: "Google peut-il détecter que le contenu est généré par IA ?",
    a: "Google évalue la qualité et l'utilité du contenu, pas son origine. Nos articles sont structurés, informatifs, et répondent précisément à l'intention de recherche. Des milliers de nos utilisateurs rankent en première page de Google.",
  },
  {
    q: "Puis-je intégrer AutoSEO à mon WordPress ou Shopify ?",
    a: "Oui, les plans Pro et Agency incluent l'export direct vers WordPress (via API) et Shopify. Vous pouvez également copier le contenu en Markdown ou HTML.",
  },
  {
    q: "Que se passe-t-il à la fin de mon essai gratuit ?",
    a: "Vous choisissez un plan ou votre compte passe en mode consultation (lecture seule). Aucun prélèvement automatique sans votre accord. Vos articles générés restent accessibles.",
  },
  {
    q: "Puis-je changer de plan à tout moment ?",
    a: "Oui, vous pouvez upgrader ou downgrader votre plan à tout moment depuis votre tableau de bord. Les changements prennent effet immédiatement.",
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="bg-neutral-950 py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Questions fréquentes</h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="border border-white/10 bg-white/3 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
              >
                <span className="text-white font-medium">{faq.q}</span>
                <span className={`text-gray-400 transition-transform ${open === i ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
