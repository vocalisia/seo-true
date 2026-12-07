"use client"

const PLANS = [
  {
    name: "Starter",
    price: "19",
    priceId: "price_1TINUdBJD1Ga5lmqxZyCfezA",
    desc: "Pour les indépendants et freelances",
    features: [
      "10 articles SEO / mois",
      "1 domaine / projet",
      "5 niches au choix",
      "FR + EN",
      "Score SEO automatique",
      "Export Markdown / HTML",
    ],
    cta: "Commencer — 19€/mois",
    highlight: false,
  },
  {
    name: "Pro",
    price: "49",
    priceId: "price_1TINUeBJD1Ga5lmqIsL6Ml01",
    desc: "Pour les PME et agences digitales",
    features: [
      "50 articles SEO / mois",
      "3 domaines / projets",
      "Toutes les 15 niches",
      "30+ langues",
      "Score SEO + suggestions",
      "Export WordPress / Shopify",
      "Recherche de mots-clés IA",
      "Support prioritaire",
    ],
    cta: "Choisir Pro — 49€/mois",
    highlight: true,
  },
  {
    name: "Agence",
    price: "149",
    priceId: "price_1TINUeBJD1Ga5lmqlLktfK8r",
    desc: "Pour les agences et créateurs de contenu",
    features: [
      "Articles SEO illimités",
      "Domaines illimités",
      "Toutes les niches",
      "30+ langues",
      "White-label (votre marque)",
      "Accès API",
      "Dashboard multi-clients",
      "Onboarding dédié",
    ],
    cta: "Choisir Agence — 149€/mois",
    highlight: false,
  },
]

async function handleCheckout(priceId: string) {
  try {
    const res = await fetch("/api/checkout/public", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priceId }),
    })
    const { url } = await res.json()
    if (url) window.location.href = url
  } catch (e) {
    console.error(e)
  }
}

export function Pricing() {
  return (
    <section id="pricing" className="bg-neutral-950 py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Des tarifs transparents
          </h2>
          <p className="text-gray-400 text-lg">
            Pas de surprise, pas de frais cachés. Paiement sécurisé par Stripe.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 border flex flex-col ${
                plan.highlight
                  ? "border-violet-500 bg-violet-500/10"
                  : "border-white/10 bg-white/3"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                  LE PLUS POPULAIRE
                </div>
              )}

              <div className="mb-6">
                <div className="text-white font-bold text-xl mb-1">{plan.name}</div>
                <div className="text-gray-500 text-sm mb-4">{plan.desc}</div>
                <div className="flex items-end gap-1">
                  <span className="text-5xl font-black text-white">{plan.price}€</span>
                  <span className="text-gray-500 mb-2">/mois</span>
                </div>
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-gray-300 text-sm">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleCheckout(plan.priceId)}
                className={`w-full text-center font-semibold py-3 px-6 rounded-xl transition-all ${
                  plan.highlight
                    ? "bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/25"
                    : "border border-white/20 hover:border-white/40 text-white hover:bg-white/5"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-600 text-sm mt-8">
          Résiliation en 1 clic • Paiement 100% sécurisé par Stripe
        </p>
      </div>
    </section>
  )
}
