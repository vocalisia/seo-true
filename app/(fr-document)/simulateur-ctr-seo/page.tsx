import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Target } from "lucide-react";
import { InsightPill, SeoTrueShell, TrustBar } from "@/components/SeoTrueChrome";
import CtrSimulator from "./CtrSimulator";

export const metadata: Metadata = {
  title: "Simulateur CTR SEO : estimer les clics",
  description:
    "Simulateur CTR SEO gratuit pour estimer les clics à gagner avec un refresh title, meta, contenu et maillage interne.",
  alternates: { canonical: "https://seo-true.com/simulateur-ctr-seo" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Simulateur CTR SEO : estimer les clics",
    description:
      "Estimez le gain de clics potentiel à partir des impressions Search Console et du CTR actuel.",
    url: "https://seo-true.com/simulateur-ctr-seo",
    siteName: "SEO-True",
    type: "website",
    locale: "fr_FR",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": "https://seo-true.com/simulateur-ctr-seo#app",
  name: "Simulateur CTR SEO",
  url: "https://seo-true.com/simulateur-ctr-seo",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  inLanguage: "fr-FR",
  description:
    "Outil pour estimer les clics SEO potentiels selon impressions, CTR actuel, CTR visé et nombre de pages.",
};

export default function SimulateurCtrSeoPage() {
  return (
    <SeoTrueShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
            <header>
              <Link
                href="/audit-search-console"
                className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-200/50 hover:text-white"
              >
                <span aria-hidden="true">&larr;</span>
                Audit Search Console
              </Link>
              <InsightPill>Outil SEO</InsightPill>
              <h1 className="mt-5 max-w-4xl text-3xl font-semibold leading-tight tracking-normal text-white sm:text-5xl">
                Simulateur CTR SEO
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
                Estimez le nombre de clics que vous pouvez gagner en améliorant un
                title, une meta description, l&apos;introduction et le maillage interne.
              </p>
              <div className="mt-6">
                <TrustBar />
              </div>
            </header>

            <aside className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-cyan-200 text-black">
                  <Target className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Décision rapide</p>
                  <p className="text-xs text-slate-400">Mesurer avant de produire</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                Le bon refresh commence par les pages déjà visibles. Si le potentiel
                de clics est faible, mieux vaut renforcer une autre page.
              </p>
              <Link
                href="/generateur-title-meta"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-cyan-100"
              >
                Générer title et meta
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <CtrSimulator />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Prioriser",
              text: "Commencez par les pages avec beaucoup d'impressions et une position déjà proche.",
            },
            {
              title: "Tester",
              text: "Un changement title/meta doit être daté pour relire les effets dans Search Console.",
            },
            {
              title: "Renforcer",
              text: "Si la page manque de substance, ajoutez réponse courte, FAQ, exemples et liens internes.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-white/10 bg-[#0b0f14]/85 p-5"
            >
              <CalendarCheck className="mb-4 size-5 text-cyan-200" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </SeoTrueShell>
  );
}
