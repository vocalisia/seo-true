import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page introuvable | SEO-True",
  robots: { index: false, follow: false },
}

const POPULAR_ARTICLES = [
  {
    slug: "cas-client-312-trafic-organique-en-90-jours-pour-une-boutique-e-commerce",
    title: "Cas client : +312% trafic organique en 90 jours",
    category: "case-study",
    lang: "fr",
  },
  {
    slug: "ia-et-seo-la-revolution-du-contenu-en-2025",
    title: "IA et SEO : La Révolution du Contenu en 2025",
    category: "ia",
    lang: "fr",
  },
  {
    slug: "case-study-real-estate-agency-doubles-leads-in-6-months-through-seo-content",
    title: "Case Study: Real Estate Agency Doubles Leads in 6 Months",
    category: "case-study",
    lang: "en",
  },
  {
    slug: "ai-and-seo-in-2025-the-complete-content-revolution-guide",
    title: "AI and SEO in 2025: The Complete Content Revolution Guide",
    category: "ia",
    lang: "en",
  },
  {
    slug: "how-to-rank-1-on-google-in-2025-complete-step-by-step-strategy",
    title: "How to Rank #1 on Google in 2025: Complete Strategy",
    category: "seo",
    lang: "en",
  },
  {
    slug: "ai-content-pipeline-from-keyword-to-published-article-in-90-seconds",
    title: "AI Content Pipeline: Keyword to Published Article in 90s",
    category: "ia",
    lang: "en",
  },
]

const schema404 = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Page introuvable — 404",
  url: "https://seo-true.com/404",
  description: "Cette page n'existe pas ou a été déplacée.",
}

export default function NotFound() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema404) }}
      />
      <div className="min-h-screen bg-[#030014] text-white px-4 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-8xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            404
          </h1>
          <p className="mt-3 text-2xl font-bold text-white">Page introuvable</p>
          <p className="mt-3 text-gray-400 text-lg">
            Cette page n&apos;existe pas ou a &eacute;t&eacute; d&eacute;plac&eacute;e.
          </p>

          {/* Search */}
          <form
            action="/blog"
            method="GET"
            className="mt-8 flex items-center gap-2 max-w-md mx-auto"
            aria-label="Rechercher un article"
          >
            <input
              type="search"
              name="q"
              placeholder="Rechercher un article…"
              className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-3 text-sm font-bold text-white hover:opacity-90 transition"
            >
              Chercher
            </button>
          </form>

          {/* Nav links */}
          <div className="mt-6 flex gap-4 justify-center">
            <Link
              href="/"
              className="border border-white/10 text-gray-300 font-semibold px-5 py-2.5 rounded-xl hover:bg-white/5 transition text-sm"
            >
              &larr; Accueil
            </Link>
            <Link
              href="/blog"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition text-sm"
            >
              Blog SEO
            </Link>
          </div>

          {/* Popular articles */}
          <div className="mt-14 text-left">
            <h2 className="text-xl font-bold text-white mb-5">
              Articles populaires
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {POPULAR_ARTICLES.map((a) => (
                <Link
                  key={a.slug}
                  href={`/blog/${a.slug}`}
                  className="block rounded-xl border border-white/10 bg-white/[0.03] p-4 hover:border-indigo-500/50 transition"
                >
                  <span className="text-xs text-indigo-400 uppercase tracking-wider">
                    {a.category}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-white leading-snug">
                    {a.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
