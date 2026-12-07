import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Meilleure Alternative a Oliverlist 2026 - SEO-True",
  description:
    "Comparatif Oliverlist vs SEO-True : prospection sortante, acquisition SEO entrante, conformite RGPD et actifs durables.",
  alternates: { canonical: "https://seo-true.com/oliverlist-alternative" },
  openGraph: {
    title: "Meilleure Alternative a Oliverlist 2026 - SEO-True",
    description:
      "Comparez Oliverlist et SEO-True pour generer des leads B2B avec une approche SEO durable.",
    url: "https://seo-true.com/oliverlist-alternative",
    siteName: "SEO-True",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
}

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Meilleure Alternative a Oliverlist 2026",
  description:
    "Comparatif Oliverlist vs SEO-True : acquisition entrante, contenu SEO, backlinks et generation de leads B2B.",
  url: "https://seo-true.com/oliverlist-alternative",
  datePublished: "2026-01-01",
  dateModified: "2026-06-03",
  mainEntity: {
    "@type": "ItemList",
    name: "Alternatives a Oliverlist",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SEO-True", url: "https://seo-true.com" },
      { "@type": "ListItem", position: 2, name: "Apollo.io" },
      { "@type": "ListItem", position: 3, name: "Lemlist" },
    ],
  },
}

const comparison = [
  { label: "Type d'acquisition", oliverlist: "Outbound", seoTrue: "Inbound SEO" },
  { label: "Actif durable", oliverlist: "Campagnes a relancer", seoTrue: "Contenus indexables" },
  { label: "Conformite RGPD", oliverlist: "A verifier selon usage", seoTrue: "Aucun cold contact force" },
  { label: "Signal IA", oliverlist: "Faible", seoTrue: "Pages citables par moteurs generatifs" },
  { label: "Suivi", oliverlist: "Pipeline commercial", seoTrue: "GSC, trafic, positions, leads" },
]

const cards = [
  {
    title: "Actif perenne",
    body: "Chaque article publie peut continuer a capter des impressions et des leads apres sa mise en ligne.",
  },
  {
    title: "Leads entrants",
    body: "Les prospects vous trouvent via Google, ChatGPT ou Perplexity avec une intention deja formulee.",
  },
  {
    title: "Moins de dependance",
    body: "Votre croissance ne repose pas uniquement sur la qualite d'un script de prospection ou d'un SDR.",
  },
  {
    title: "Audit avant production",
    body: "On cadre les pages, intentions et angles avant de publier, pour eviter la production generique.",
  },
]

export default function OliverlistAlternativePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="text-center py-16 px-4">
        <span className="inline-block bg-indigo-500/10 text-indigo-400 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
          Comparatif 2026
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 leading-tight">
          Meilleure alternative a{" "}
          <span className="text-red-400 line-through">Oliverlist</span>
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            pour des leads B2B entrants
          </span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
          SEO-True transforme la publication SEO en actif durable : articles, backlinks,
          maillage et suivi GSC, sans dependance a une prospection sortante permanente.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/contact"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Audit gratuit 30 min
          </Link>
          <Link
            href="/blog/oliverlist-avis-2026-test-et-alternatives"
            className="border border-white/20 hover:border-indigo-500/50 text-gray-300 hover:text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Lire l'avis complet Oliverlist
          </Link>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Oliverlist vs SEO-True : comparatif direct
        </h2>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <tbody>
              {comparison.map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="py-3 px-4 text-gray-300 font-medium">{row.label}</td>
                  <td className="py-3 px-4 text-center text-gray-400">{row.oliverlist}</td>
                  <td className="py-3 px-4 text-center text-white font-medium">{row.seoTrue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 mb-16">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">
          Pourquoi SEO-True travaille mieux sur le long terme
        </h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {cards.map((card) => (
            <div key={card.title} className="bg-white/[0.03] border border-white/10 rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-4 pb-16 text-center">
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-3">
            Validez le canal SEO avant de produire
          </h2>
          <p className="text-gray-400 mb-6">
            Audit gratuit 30 min : pages prioritaires, intentions, maillage et plan d'indexation.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-lg transition"
          >
            Demander l'audit
          </Link>
        </div>
      </section>
    </>
  )
}
