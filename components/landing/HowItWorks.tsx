const STEPS = [
  {
    number: "01",
    title: "Choisissez votre niche",
    desc: "Sélectionnez parmi 15 secteurs spécialisés. Chaque niche dispose de son propre moteur IA entraîné sur les meilleures pratiques SEO du secteur.",
    icon: "🎯",
  },
  {
    number: "02",
    title: "Entrez votre mot-clé",
    desc: "Notre IA recherche automatiquement 20 mots-clés connexes avec leur potentiel de trafic, puis génère un brief SEO complet en quelques secondes.",
    icon: "🔍",
  },
  {
    number: "03",
    title: "Publiez & Rankez",
    desc: "Récupérez votre article optimisé (1500-3000 mots), avec score SEO, méta-données et suggestions. Copiez-collez sur WordPress, Shopify, ou tout autre CMS.",
    icon: "🚀",
  },
]

export function HowItWorks() {
  return (
    <section className="bg-neutral-950 py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            3 étapes, 0 compétence requise
          </h2>
          <p className="text-gray-400 text-lg">De l&apos;idée à la publication en moins de 5 minutes</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {STEPS.map((step, i) => (
            <div key={i} className="relative">
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-violet-500/50 to-transparent z-0 -translate-y-0.5" />
              )}
              <div className="relative z-10 border border-white/10 bg-white/3 rounded-2xl p-8 h-full">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl">{step.icon}</span>
                  <span className="text-5xl font-black text-white/10">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
