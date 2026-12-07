"use client"

const SERVICES = [
  {
    icon: "\uD83D\uDD0D",
    name: "Audit SEO Complet",
    desc: "Analyse technique, mots-cles, concurrence et plan d'action detaille.",
    priceFR: "99", priceCHF: "96", priceCAD: "145", priceUSD: "149",
  },
  {
    icon: "\uD83D\uDCCA",
    name: "Audit Google Ads",
    desc: "Identifiez ou vous gaspillez votre budget publicitaire Google.",
    priceFR: "149", priceCHF: "145", priceCAD: "219", priceUSD: "199",
  },
  {
    icon: "\uD83D\uDCF1",
    name: "Audit Reseaux Sociaux",
    desc: "Instagram, LinkedIn, Facebook — diagnostic complet + plan 30 jours.",
    priceFR: "79", priceCHF: "77", priceCAD: "116", priceUSD: "99",
  },
  {
    icon: "\uD83E\uDD16",
    name: "Audit IA pour PME",
    desc: "3 taches que l'IA pourrait automatiser dans votre entreprise.",
    priceFR: "499", priceCHF: "484", priceCAD: "683", priceUSD: "539",
  },
  {
    icon: "\u270D\uFE0F",
    name: "Reecriture Site Web",
    desc: "Pages reecrites pour convertir plus de visiteurs. Pack 3 pages.",
    priceFR: "240", priceCHF: "233", priceCAD: "352", priceUSD: "258",
  },
  {
    icon: "\uD83D\uDCDD",
    name: "Blog SEO 30 articles/mois",
    desc: "Articles optimises SEO publies chaque jour sur votre site.",
    priceFR: "299/mois", priceCHF: "290/mois", priceCAD: "439/mois", priceUSD: "323/mois",
  },
  {
    icon: "\uD83D\uDCAC",
    name: "Chatbot IA pour Site Web",
    desc: "Repond aux FAQ, prend des RDV, capture des leads 24/7.",
    priceFR: "799", priceCHF: "775", priceCAD: "1 169", priceUSD: "999",
  },
  {
    icon: "\u2699\uFE0F",
    name: "CRM & Automatisation",
    desc: "Setup CRM + automatisation capture leads, follow-up, reporting.",
    priceFR: "799", priceCHF: "775", priceCAD: "1 169", priceUSD: "999",
  },
  {
    icon: "\uD83C\uDFA4",
    name: "Agent Vocal IA",
    desc: "Receptionniste IA qui repond au telephone et prend des RDV 24/7.",
    priceFR: "4 999", priceCHF: "4 849", priceCAD: "6 849", priceUSD: "5 399",
  },
]

export function AgenceServices() {
  return (
    <section id="services" className="py-24 px-4 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Nos{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              services
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Chaque service est propose, personnalise et vendu automatiquement par nos agents IA.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <div key={s.name} className="group relative bg-gray-900/50 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold mb-2">{s.name}</h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{s.desc}</p>
              <div className="grid grid-cols-2 gap-2 mb-5">
                <div className="bg-black/50 rounded-lg px-3 py-2 text-center">
                  <p className="text-xs text-gray-500">France</p>
                  <p className="text-cyan-400 font-bold">{s.priceFR}&euro;</p>
                </div>
                <div className="bg-black/50 rounded-lg px-3 py-2 text-center">
                  <p className="text-xs text-gray-500">Suisse</p>
                  <p className="text-cyan-400 font-bold">{s.priceCHF} CHF</p>
                </div>
                <div className="bg-black/50 rounded-lg px-3 py-2 text-center">
                  <p className="text-xs text-gray-500">Canada</p>
                  <p className="text-cyan-400 font-bold">{s.priceCAD} CAD</p>
                </div>
                <div className="bg-black/50 rounded-lg px-3 py-2 text-center">
                  <p className="text-xs text-gray-500">USA/UK</p>
                  <p className="text-cyan-400 font-bold">${s.priceUSD}</p>
                </div>
              </div>
              <a href="#contact" className="block w-full text-center py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 transition">
                Commander
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
