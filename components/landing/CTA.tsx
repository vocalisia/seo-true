import Link from "next/link"

export function CTA() {
  return (
    <section className="bg-black py-24 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <div className="border border-violet-500/30 bg-violet-500/5 rounded-3xl p-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Prêt à dominer Google dans votre niche ?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Rejoignez 2 000+ professionnels qui génèrent du trafic organique sans effort.
            À partir de 19€/mois.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-10 py-4 rounded-xl transition-all hover:scale-105 shadow-lg shadow-violet-500/25 text-lg"
            >
              Voir les tarifs
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          <p className="text-gray-600 text-sm mt-4">
            Paiement sécurisé Stripe • Résiliation en 1 clic • Support 7j/7
          </p>
        </div>
      </div>
    </section>
  )
}
