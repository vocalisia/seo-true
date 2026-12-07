import type { Metadata } from "next"
import RapportConcurrentClient from "./client"

export const metadata: Metadata = {
  title: "Rapport Concurrent | SEO-True — Analyse concurrentielle IA",
  description:
    "Obtenez un rapport concurrentiel complet généré par IA. Analysez vos concurrents SEO, identifiez leurs forces et faiblesses, et affinez votre stratégie.",
  alternates: {
    canonical: "https://seo-true.com/rapport-concurrent",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Rapport Concurrent | SEO-True — Analyse concurrentielle IA",
    description:
      "Rapport concurrentiel complet généré par IA. Analysez vos concurrents SEO et affinez votre stratégie.",
    url: "https://seo-true.com/rapport-concurrent",
    siteName: "SEO-True",
    type: "website",
    locale: "fr_FR",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rapport Concurrent SEO — SEO-True",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rapport Concurrent | SEO-True — Analyse concurrentielle IA",
    description:
      "Rapport concurrentiel complet généré par IA. Analysez vos concurrents SEO.",
    images: ["/og-image.png"],
  },
}

export default function RapportConcurrentPage() {
  return (
    <>
      <RapportConcurrentClient />

      <section className="mx-auto max-w-4xl px-4 py-16 text-slate-800 dark:text-slate-100">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold">Comment utiliser ce rapport concurrentiel SEO</h2>
            <p className="mt-3 leading-7">
              Saisissez le domaine d&apos;un concurrent et, si vous le souhaitez, sa niche ou sa zone de marché.
              Le rapport met en évidence les axes de visibilité à vérifier : contenu, mots-clés, structure des pages,
              opportunités éditoriales et actions susceptibles d&apos;avoir le meilleur impact. Il sert à préparer un
              diagnostic, pas à remplacer une analyse manuelle de vos données ou de vos objectifs commerciaux.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold">Ce que vous obtenez</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
                <li>Un résumé des forces et faiblesses SEO visibles.</li>
                <li>Des opportunités de contenu et de mots-clés à prioriser.</li>
                <li>Une liste d&apos;actions classées par impact et par effort.</li>
                <li>Une estimation indicative du potentiel de trafic et de leads.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold">Pour qui est cet outil ?</h2>
              <p className="mt-3 leading-7">
                Il est utile aux dirigeants de PME, équipes marketing, agences et consultants qui doivent comparer
                rapidement leur présence à celle d&apos;autres sites. Commencez avec deux ou trois concurrents directs,
                puis confrontez les recommandations à la Search Console, à vos conversions et à votre expertise métier.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold">Questions fréquentes</h2>
            <div className="mt-3 space-y-4 leading-7">
              <div>
                <h3 className="font-semibold">Le rapport remplace-t-il un audit SEO complet ?</h3>
                <p>Non. Il accélère le cadrage et les priorités, mais un audit complet vérifie aussi la technique, les données de performance, le marché et le parcours de conversion.</p>
              </div>
              <div>
                <h3 className="font-semibold">Les estimations sont-elles garanties ?</h3>
                <p>Non. Elles sont indicatives : les résultats dépendent notamment de la concurrence, du site, du budget, de l&apos;exécution et du temps nécessaire à Google pour réexplorer les pages.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
