import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/landing/Navbar"
import { Footer } from "@/components/landing/Footer"

export const metadata: Metadata = {
  title: "Reddit Backlinks White-hat 2026 | SEO-True - Agence Reddit SEO",
  description:
    "Service Reddit Backlinks white-hat 2026 : karma farming, AMA posts, wiki/sidebar dofollow, AI-citation. Audit gratuit 30 min et proposition personnalisee.",
  alternates: {
    canonical: "https://seo-true.com/services/reddit-backlinks",
    languages: {
      fr: "https://seo-true.com/services/reddit-backlinks",
      en: "https://seo-true.com/services/reddit-backlinks-en",
      "x-default": "https://seo-true.com/services/reddit-backlinks",
    },
  },
  openGraph: {
    title: "Reddit Backlinks White-hat 2026 | SEO-True",
    description:
      "Reddit SEO white-hat : karma farming, AMA, wiki dofollow, citations IA generative. Audit gratuit.",
    type: "website",
    url: "https://seo-true.com/services/reddit-backlinks",
    siteName: "SEO-True",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Reddit Backlinks SEO-True" }],
  },
}

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://seo-true.com/services/reddit-backlinks/#service",
  name: "Service Reddit Backlinks White-hat 2026 - SEO-True",
  url: "https://seo-true.com/services/reddit-backlinks",
  description:
    "Campagnes Reddit SEO white-hat : karma farming organique, AMA posts, contributions wiki/sidebar dofollow, optimisation citation par ChatGPT, Perplexity et Google AI Overviews.",
  image: "https://seo-true.com/og-image.png",
  provider: { "@id": "https://seo-true.com#org" },
  areaServed: ["FR", "BE", "CH", "CA", "GB", "US"],
  serviceType: "Reddit SEO, link building, generative engine optimization",
  availableLanguage: ["French", "English"],
  offers: {
    "@type": "Offer",
    name: "Audit gratuit Reddit Backlinks",
    availability: "https://schema.org/InStock",
    url: "https://seo-true.com/contact",
  },
}

const modules = [
  {
    name: "Audit subreddit",
    desc: "Identification des communautes, regles de moderation, niveau de risque et angles de contribution.",
  },
  {
    name: "Karma farming organique",
    desc: "Construction progressive d'autorite via commentaires utiles avant toute contribution avec lien.",
  },
  {
    name: "Placement editorial",
    desc: "Posts, AMA, wiki/sidebar ou ressources utiles selon ce qui reste naturel pour la niche.",
  },
  {
    name: "Suivi SEO + IA",
    desc: "Controle du trafic referral, des mentions de marque et des citations dans moteurs generatifs.",
  },
]

const comparison = [
  { feature: "Approche", us: "White-hat uniquement", market: "Upvotes ou comptes pre-vieillis" },
  { feature: "Type de lien", us: "Placement contextualise", market: "Commentaire standard" },
  { feature: "Citation IA", us: "Optimisation ChatGPT / Perplexity", market: "Rarement couverte" },
  { feature: "Risque Google", us: "Patterns naturels", market: "Patterns de manipulation" },
  { feature: "Reporting", us: "GA4 + Ahrefs + mentions IA", market: "Liste de liens livree" },
]

export default function RedditBacklinksFR() {
  return (
    <main className="bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Navbar />

      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-orange-600/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 rounded-full px-4 py-1.5 text-sm text-gray-400 mb-6 backdrop-blur">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            Service Reddit SEO white-hat
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] mb-6">
            Reddit{" "}
            <span className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">Backlinks</span>{" "}
            White-hat 2026
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-3xl mx-auto mb-8 sm:mb-10 px-2 sm:px-0">
            Karma farming organique, AMA posts, contributions wiki/sidebar dofollow. Approche white-hat concue pour le trafic referral et la citation par ChatGPT, Perplexity et Google AI Overviews.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
            <a href="mailto:contact@seo-true.com?subject=Audit%20gratuit%20Reddit%20Backlinks" className="px-6 sm:px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-xl hover:opacity-90 transition text-base sm:text-lg min-h-[48px] flex items-center justify-center">Audit gratuit 30 min</a>
            <a href="#offer" className="px-6 sm:px-8 py-4 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/5 transition text-base sm:text-lg min-h-[48px] flex items-center justify-center">Voir la methode</a>
          </div>
          <p className="mt-6 text-sm text-gray-500">Proposition personnalisee apres analyse de votre niche.</p>
        </div>
      </section>

      <section id="offer" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Methode Reddit Backlinks</h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">Chaque campagne est cadree apres audit pour eviter les placements artificiels et choisir les subreddits utiles.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module) => (
              <div key={module.name} className="bg-gray-900/50 border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-3">{module.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{module.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-950/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">SEO-True vs services Reddit standards</h2>
          <div className="overflow-x-auto">
            <table className="w-full border border-white/10 rounded-xl overflow-hidden">
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.feature} className="border-t border-white/5">
                    <td className="px-4 py-4 text-gray-300 font-medium">{row.feature}</td>
                    <td className="px-4 py-4 text-gray-200">{row.us}</td>
                    <td className="px-4 py-4 text-gray-500">{row.market}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Pourquoi Reddit en 2026 ?</h2>
          <div className="text-left text-gray-300 leading-relaxed space-y-4">
            <p>Reddit apparait massivement dans AI Overviews, ChatGPT et Perplexity. Ce n'est plus juste un canal SEO classique, c'est aussi un canal GEO.</p>
            <p>Un thread Reddit utile peut generer du trafic et des citations IA longtemps apres publication, surtout dans les niches techniques.</p>
            <p>Pour creuser, lis notre <Link href="/blog/reddit-backlinks-2026-comment-obtenir-des-liens-reddit-dofollow-pour-booster-son-seo" className="text-orange-400 hover:underline">guide complet Reddit Backlinks 2026</Link>.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 sm:py-24 px-4 bg-gray-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-4xl font-bold mb-6 leading-tight">Pret a cadrer votre campagne Reddit ?</h2>
          <p className="text-gray-400 text-base sm:text-lg mb-8 sm:mb-10">Audit gratuit pour identifier les meilleurs subreddits cibles et definir une campagne naturelle.</p>
          <a href="mailto:contact@seo-true.com?subject=Audit%20gratuit%20Reddit%20Backlinks" className="inline-block px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-xl hover:opacity-90 transition text-base sm:text-lg min-h-[48px]">Reserver mon audit gratuit</a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
