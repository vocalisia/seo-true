export function AgenceCTA() {
  return (
    <section id="contact" className="py-16 sm:py-24 px-4 bg-black text-white">
      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-white/10 rounded-3xl p-6 sm:p-10 lg:p-12">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold mb-5 sm:mb-6 leading-tight">
            Prêt à{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              automatiser
            </span>
            {" "}votre prospection ?
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mb-7 sm:mb-8 max-w-xl mx-auto">
            Contactez-nous pour un audit gratuit de votre entreprise. Nos agents IA commenceront à prospecter pour vous en 24h.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <a
              href="mailto:contact@seo-true.com"
              className="px-6 sm:px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 transition text-base sm:text-lg min-h-[48px] flex items-center justify-center"
            >
              Demander un audit gratuit
            </a>
            <a
              href="https://vocalis.pro"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-4 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/5 transition text-base sm:text-lg min-h-[48px] flex items-center justify-center"
            >
              Voir vocalis.pro
            </a>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Powered by Vocalis.pro — 11 agents IA autonomes
          </p>
        </div>
      </div>
    </section>
  )
}
