const TESTIMONIALS = [
  {
    name: "Sarah M.",
    role: "Avocate, Paris",
    niche: "⚖️ Avocat",
    text: "J'ai enfin une présence web digne de ce nom. Avant AutoSEO, je passais des heures à rédiger des articles que personne ne lisait. Maintenant, mes articles ranke sur Google et j'ai +3 consultations par semaine grâce au SEO.",
    score: "+340% de trafic en 3 mois",
  },
  {
    name: "Thomas K.",
    role: "E-commerçant Shopify",
    niche: "🛒 E-commerce",
    text: "La spécialisation e-commerce c'est ce qui fait la différence. Les articles générés ciblent exactement les intentions d'achat. Mon taux de conversion SEO a doublé en 2 mois.",
    score: "+2100€ de CA mensuel via SEO",
  },
  {
    name: "Camille D.",
    role: "Coach de vie",
    niche: "🧠 Coach",
    text: "Le mode Coach comprend exactement mon secteur. Les articles parlent le bon langage, abordent les vraies problématiques de mes clients. J'ai arrêté de payer des rédacteurs freelance.",
    score: "-80% de coûts rédaction",
  },
  {
    name: "Marc B.",
    role: "Agent immobilier, Lyon",
    niche: "🏠 Immobilier",
    text: "Les articles de quartier et les analyses de marché sont bluffants. Mes prospects arrivent déjà informés et me font confiance. AutoSEO m'a positionné comme l'expert local incontestable.",
    score: "+5 mandats/mois via Google",
  },
]

export function Testimonials() {
  return (
    <section className="bg-black py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ils ont switché de Scrib.li
          </h2>
          <p className="text-gray-400 text-lg">
            Les résultats parlent d&apos;eux-mêmes quand le contenu est vraiment adapté à votre niche.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="border border-white/10 bg-white/3 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-violet-600/30 border border-violet-500/30 flex items-center justify-center text-lg font-bold text-white">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-gray-500 text-sm">{t.role}</div>
                </div>
                <div className="ml-auto text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-gray-400">
                  {t.niche}
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div className="text-emerald-400 text-sm font-semibold">✓ {t.score}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
