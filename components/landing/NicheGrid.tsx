const NICHES = [
  { icon: "🛒", label: "E-commerce", desc: "Fiches produits & guides achat" },
  { icon: "⚖️", label: "Avocats / Notaires", desc: "Guides juridiques & SEO local" },
  { icon: "🏠", label: "Immobilier", desc: "Guides quartiers & prix m²" },
  { icon: "💻", label: "SaaS / Tech", desc: "Comparatifs & thought leadership" },
  { icon: "🏥", label: "Santé / Médecins", desc: "Guides patients & SEO médical" },
  { icon: "🚗", label: "Auto", desc: "Fiches modèles & comparatifs" },
  { icon: "✈️", label: "Tourisme", desc: "Guides destinations & itinéraires" },
  { icon: "💄", label: "Beauté", desc: "Routines & avis produits" },
  { icon: "💪", label: "Fitness / Nutrition", desc: "Programmes & recettes" },
  { icon: "📊", label: "Comptabilité", desc: "Guides fiscaux & conseils PME" },
  { icon: "👥", label: "Recrutement / RH", desc: "Fiches métier & conseils carrière" },
  { icon: "🔨", label: "BTP / Artisans", desc: "Guides travaux & devis" },
  { icon: "🎓", label: "E-learning", desc: "Formations & certifications" },
  { icon: "🧠", label: "Coaching", desc: "Développement personnel" },
  { icon: "🍽️", label: "Restaurants", desc: "Recettes & guides gastronomiques" },
]

export function NicheGrid() {
  return (
    <section id="niches" className="bg-black py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Un moteur IA par niche
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Chaque secteur a ses propres règles SEO, son vocabulaire, ses intentions de recherche.
            Nos 15 moteurs spécialisés savent exactement quoi écrire pour votre marché.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {NICHES.map((niche) => (
            <div
              key={niche.label}
              className="group border border-white/10 bg-white/3 hover:bg-white/8 hover:border-violet-500/50 rounded-2xl p-4 text-center transition-all cursor-default"
            >
              <div className="text-3xl mb-3">{niche.icon}</div>
              <div className="text-white font-medium text-sm mb-1">{niche.label}</div>
              <div className="text-gray-600 text-xs">{niche.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
