import type { Metadata } from "next"
import Link from "next/link"
import TranslationSimulator from "./TranslationSimulator"

export const metadata: Metadata = {
  title: "Simulateur traduction SEO : prioriser vos pages",
  description:
    "Simulez une feuille de route de traduction SEO pour choisir les pages, langues et contrôles hreflang à prioriser.",
  alternates: {
    canonical: "https://seo-true.com/simulateur-traduction",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Simulateur traduction SEO | SEO-True",
    description:
      "Priorisez vos pages multilingues, vos contrôles hreflang et votre revue éditoriale avant traduction.",
    url: "https://seo-true.com/simulateur-traduction",
    siteName: "SEO-True",
    type: "website",
    locale: "fr_FR",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Simulateur traduction SEO SEO-True",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Simulateur traduction SEO | SEO-True",
    description:
      "Choisissez les pages et langues à traduire avec une méthode SEO multilingue claire.",
    images: ["/og-image.png"],
  },
}

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://seo-true.com/simulateur-traduction#page",
  name: "Simulateur traduction SEO",
  url: "https://seo-true.com/simulateur-traduction",
  inLanguage: "fr-FR",
  isPartOf: { "@id": "https://seo-true.com/#website" },
  about: [
    "traduction SEO",
    "SEO multilingue",
    "hreflang",
    "localisation de contenu",
  ],
}

export default function SimulateurTraductionPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 max-w-3xl">
          <Link
            href="/blog"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-indigo-300 transition hover:text-indigo-200"
          >
            <span aria-hidden="true">←</span>
            Blog SEO
          </Link>
          <p className="mb-3 text-sm font-semibold uppercase text-indigo-300">
            Outil SEO multilingue
          </p>
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl">
            Simulateur traduction SEO
          </h1>
          <p className="mt-4 text-base leading-7 text-gray-400 sm:text-lg">
            Priorisez les pages à traduire, les langues à lancer et les contrôles
            techniques avant de publier un cocon multilingue.
          </p>
        </div>

        <TranslationSimulator />

        <section className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Choisir les pages",
              text: "Commencez par les pages qui ont déjà une intention claire, une preuve solide et un rôle commercial évident.",
            },
            {
              title: "Adapter les requêtes",
              text: "Une bonne traduction SEO localise les mots-clés, les exemples, les titres et les objections du marché cible.",
            },
            {
              title: "Verifier le signal",
              text: "Les balises hreflang, canonicals, liens internes et extraits doivent rester cohérents dans chaque langue.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-white/10 bg-white/[0.03] p-5"
            >
              <h2 className="text-lg font-semibold text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-gray-400">{item.text}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 rounded-lg border border-white/10 bg-white/[0.02] p-5">
          <h2 className="text-lg font-semibold text-white">Sources de méthode</h2>
          <div className="mt-3 grid gap-3 text-sm text-gray-400 md:grid-cols-2">
            <a
              href="https://developers.google.com/search/docs/specialty/international/localized-versions"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-indigo-200"
            >
              Google Search Central : versions localisées et hreflang
            </a>
            <a
              href="https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-indigo-200"
            >
              Google Search Central : sites multi-régionaux
            </a>
            <a
              href="https://www.w3.org/International/i18n-drafts/nav/about"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-indigo-200"
            >
              W3C Internationalization : principes i18n
            </a>
            <a
              href="https://www.cnil.fr/fr/cookies-et-autres-traceurs"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-indigo-200"
            >
              CNIL : cookies, traceurs et consentement
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}
