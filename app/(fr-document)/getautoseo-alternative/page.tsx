import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "GetAutoSEO : alternatives et audit SEO 2026",
  description:
    "GetAutoSEO : comparez les alternatives, le suivi GSC, les preuves éditoriales et le contrôle SEO avant de choisir.",
  alternates: { canonical: "https://seo-true.com/getautoseo-alternative" },
  openGraph: {
    title: "GetAutoSEO : alternatives et audit SEO 2026",
    description:
      "Comparez les alternatives à GetAutoSEO sur le suivi GSC, les preuves éditoriales et le contrôle SEO.",
    url: "https://seo-true.com/getautoseo-alternative",
    siteName: "SEO-True",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
}

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "GetAutoSEO : alternatives et audit SEO 2026",
  description:
    "Comparatif GetAutoSEO vs SEO-True : contenu IA, preuves, suivi GSC, support francophone et accompagnement SEO.",
  url: "https://seo-true.com/getautoseo-alternative",
  datePublished: "2026-01-01",
  dateModified: "2026-07-08",
  mainEntity: {
    "@type": "ItemList",
    name: "Alternatives a GetAutoSEO",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SEO-True", url: "https://seo-true.com" },
      { "@type": "ListItem", position: 2, name: "Outrank.so" },
      { "@type": "ListItem", position: 3, name: "SEObot" },
    ],
  },
}

const comparison = [
  { label: "Audit initial", getautoseo: "Processus peu documente", seoTrue: "Audit gratuit 30 min" },
  { label: "Backlinks DA40+", getautoseo: "Promesse generaliste", seoTrue: "Placement contextualise par article" },
  { label: "Langue FR", getautoseo: "Support francophone limite", seoTrue: "Accompagnement FR natif" },
  { label: "Preuve live", getautoseo: "Avis publics limites", seoTrue: "Articles publies et suivis GSC" },
  { label: "Strategie", getautoseo: "Automatisation standard", seoTrue: "Plan par niche, pages et intention" },
]

const problems = [
  {
    title: "Peu de transparence operationnelle",
    body: "Avant de lancer une production SEO, il faut comprendre la niche, les pages prioritaires et le niveau de concurrence.",
  },
  {
    title: "Support francophone limite",
    body: "Pour un site FR, CH ou BE, l'accompagnement editorial et le suivi GSC en francais font une vraie difference.",
  },
  {
    title: "Besoin de preuves",
    body: "Un bon systeme SEO doit montrer les pages publiees, les impressions, les positions et les correctifs appliques.",
  },
  {
    title: "Risque de contenu generique",
    body: "La production IA seule ne suffit pas : il faut des angles, des liens internes et une vraie logique d'indexation.",
  },
]

export default function GetAutoSEOAlternativePage() {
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
          GetAutoSEO :{" "}
          <span className="text-red-400 line-through">alternatives et audit</span>
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            pour publier avec contrôle SEO
          </span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
          SEO-True combine articles IA, backlinks contextualises et suivi GSC pour transformer
          la publication automatique en plan SEO pilotable.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/contact"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Audit gratuit 30 min
          </Link>
          <Link
            href="/blog/getautoseo-review-2026-honest-alternatives-and-limits"
            className="border border-white/20 hover:border-indigo-500/50 text-gray-300 hover:text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Lire l&apos;avis complet GetAutoSEO
          </Link>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Pourquoi comparer avant de lancer ?
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {problems.map((p) => (
            <div key={p.title} className="bg-red-500/5 border border-red-500/20 rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          GetAutoSEO vs SEO-True : comparatif direct
        </h2>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Critere</th>
                <th className="text-center py-3 px-4 text-red-400 font-semibold">GetAutoSEO</th>
                <th className="text-center py-3 px-4 text-indigo-400 font-semibold">SEO-True</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="py-3 px-4 text-gray-300 font-medium">{row.label}</td>
                  <td className="py-3 px-4 text-center text-gray-400">{row.getautoseo}</td>
                  <td className="py-3 px-4 text-center text-white font-medium">{row.seoTrue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-4 pb-16 text-center">
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-3">
            Validez la strategie avant de publier
          </h2>
          <p className="text-gray-400 mb-6">
            Audit gratuit 30 min : pages prioritaires, mots-cles, maillage interne et plan d&apos;indexation.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-lg transition"
          >
            Demander l&apos;audit
          </Link>
        </div>
      </section>
    </>
  )
}
