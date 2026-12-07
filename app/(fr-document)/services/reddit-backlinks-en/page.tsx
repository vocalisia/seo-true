import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/landing/Navbar"
import { Footer } from "@/components/landing/Footer"

export const metadata: Metadata = {
  title: "White-hat Reddit Backlinks 2026 | SEO-True - Reddit SEO agency",
  description:
    "White-hat Reddit Backlinks service 2026: karma farming, AMA posts, dofollow wiki/sidebar, AI-citation. Free 30-min audit and custom scope.",
  alternates: {
    canonical: "https://seo-true.com/services/reddit-backlinks-en",
    languages: {
      fr: "https://seo-true.com/services/reddit-backlinks",
      en: "https://seo-true.com/services/reddit-backlinks-en",
      "x-default": "https://seo-true.com/services/reddit-backlinks",
    },
  },
  openGraph: {
    title: "White-hat Reddit Backlinks 2026 | SEO-True",
    description:
      "White-hat Reddit SEO: karma farming, AMAs, dofollow wiki, generative AI citations. Free audit.",
    type: "website",
    url: "https://seo-true.com/services/reddit-backlinks-en",
    siteName: "SEO-True",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Reddit Backlinks SEO-True" }],
  },
}

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://seo-true.com/services/reddit-backlinks-en/#service",
  name: "White-hat Reddit Backlinks Service 2026 - SEO-True",
  url: "https://seo-true.com/services/reddit-backlinks-en",
  description:
    "White-hat Reddit SEO campaigns: organic karma farming, AMA posts, dofollow wiki/sidebar contributions, optimization for citation by ChatGPT, Perplexity and Google AI Overviews.",
  image: "https://seo-true.com/og-image.png",
  provider: { "@id": "https://seo-true.com#org" },
  areaServed: ["FR", "BE", "CH", "CA", "GB", "US"],
  serviceType: "Reddit SEO, link building, generative engine optimization",
  availableLanguage: ["French", "English"],
  offers: {
    "@type": "Offer",
    name: "Free Reddit Backlinks audit",
    availability: "https://schema.org/InStock",
    url: "https://seo-true.com/contact",
  },
}

const modules = [
  {
    name: "Subreddit audit",
    desc: "Community selection, moderation rules, risk level and contribution angles.",
  },
  {
    name: "Organic karma building",
    desc: "Gradual authority building through useful comments before any link contribution.",
  },
  {
    name: "Editorial placement",
    desc: "Posts, AMAs, wiki/sidebar or useful resources depending on what is natural in the niche.",
  },
  {
    name: "SEO + AI tracking",
    desc: "Referral traffic, brand mentions and citations across generative search engines.",
  },
]

const comparison = [
  { feature: "Approach", us: "White-hat only", market: "Bought upvotes or pre-aged accounts" },
  { feature: "Link type", us: "Contextual placement", market: "Standard comment link" },
  { feature: "AI citation", us: "ChatGPT / Perplexity optimization", market: "Rarely covered" },
  { feature: "Google risk", us: "Natural patterns", market: "Manipulative patterns" },
  { feature: "Reporting", us: "GA4 + Ahrefs + AI mentions", market: "Plain list of links delivered" },
]

export default function RedditBacklinksEN() {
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
            White-hat Reddit SEO service
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] mb-6">
            White-hat Reddit{" "}
            <span className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
              Backlinks
            </span>{" "}
            2026
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-3xl mx-auto mb-8 sm:mb-10 px-2 sm:px-0">
            Organic karma building, AMA posts, dofollow wiki/sidebar contributions. White-hat
            approach engineered for referral traffic and citation by ChatGPT, Perplexity and Google AI Overviews.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
            <a href="mailto:contact@seo-true.com?subject=Free%20Reddit%20Backlinks%20audit" className="px-6 sm:px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-xl hover:opacity-90 transition text-base sm:text-lg min-h-[48px] flex items-center justify-center">Free 30-min audit</a>
            <a href="#offer" className="px-6 sm:px-8 py-4 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/5 transition text-base sm:text-lg min-h-[48px] flex items-center justify-center">See the method</a>
          </div>
          <p className="mt-6 text-sm text-gray-500">Custom scope after niche analysis.</p>
        </div>
      </section>

      <section id="offer" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Reddit Backlinks method</h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Each campaign is scoped after audit to avoid artificial placements and choose useful communities.
          </p>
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
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">SEO-True vs standard Reddit services</h2>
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
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Why Reddit in 2026?</h2>
          <div className="text-left text-gray-300 leading-relaxed space-y-4">
            <p>Reddit appears heavily in AI Overviews, ChatGPT and Perplexity. It is no longer only a classic SEO channel; it is also a GEO channel.</p>
            <p>A useful Reddit thread can drive referral traffic and AI citations long after publication, especially in technical niches.</p>
            <p>To dig deeper, read our <Link href="/blog/reddit-backlinks-2026-how-to-build-dofollow-reddit-links-that-boost-seo" className="text-orange-400 hover:underline">full Reddit Backlinks 2026 guide</Link>.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 sm:py-24 px-4 bg-gray-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-4xl font-bold mb-6 leading-tight">Ready to scope your Reddit campaign?</h2>
          <p className="text-gray-400 text-base sm:text-lg mb-8 sm:mb-10">Free audit to identify target communities and define a natural campaign.</p>
          <a href="mailto:contact@seo-true.com?subject=Free%20Reddit%20Backlinks%20audit" className="inline-block px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-xl hover:opacity-90 transition text-base sm:text-lg min-h-[48px]">Book my free audit</a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
