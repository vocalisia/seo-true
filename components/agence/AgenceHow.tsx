export function AgenceHow() {
  const steps = [
    { num: "01", title: "Recherche automatique", desc: "Nos agents IA scannent Google, Google Maps et les reseaux sociaux pour trouver des PME qui ont besoin de vos services." },
    { num: "02", title: "Analyse personnalisee", desc: "Chaque prospect recoit un mini-audit gratuit de son site web, son SEO ou ses reseaux sociaux." },
    { num: "03", title: "Email personnalise", desc: "Un email professionnel est envoye avec les resultats de l'analyse et un lien de paiement Stripe." },
    { num: "04", title: "Paiement & livraison", desc: "Le client paie en ligne. Vous recevez le paiement et livrez le service complet." },
  ]

  return (
    <section className="py-16 sm:py-24 px-4 bg-black text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-10 sm:mb-16">
          Comment{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            ca marche
          </span>
        </h2>
        <div className="space-y-5 sm:space-y-8">
          {steps.map((s) => (
            <div key={s.num} className="flex items-start gap-4 sm:gap-6 bg-gray-900/40 border border-white/10 rounded-2xl p-5 sm:p-6 hover:border-cyan-500/30 transition">
              <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-base sm:text-xl font-bold">
                {s.num}
              </div>
              <div className="min-w-0">
                <h3 className="text-lg sm:text-xl font-bold mb-1">{s.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm sm:text-base">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
