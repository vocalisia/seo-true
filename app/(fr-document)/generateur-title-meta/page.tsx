import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckSquare, Heading1 } from "lucide-react";
import { InsightPill, SeoTrueShell, TrustBar } from "@/components/SeoTrueChrome";
import TitleMetaGenerator from "./TitleMetaGenerator";
import TitleMetaGuide from "./TitleMetaGuide";

export const metadata: Metadata = {
  title: "Générateur title, meta et URL SEO",
  description:
    "Créez des balises title, meta descriptions et URLs propres à partir d'une requête, puis vérifiez leur cohérence avant publication.",
  alternates: { canonical: "https://seo-true.com/generateur-title-meta" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Générateur title, meta et URL SEO",
    description:
      "Créez des titles SEO, meta descriptions et URLs propres avec une requête, un public et un angle.",
    url: "https://seo-true.com/generateur-title-meta",
    siteName: "SEO-True",
    type: "website",
    locale: "fr_FR",
    images: [{ url: "/images/seo-true-title-meta-tool.png", width: 1200, height: 630 }],
  },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": "https://seo-true.com/generateur-title-meta#app",
  name: "Générateur de balises title, meta et URL SEO",
  url: "https://seo-true.com/generateur-title-meta",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  inLanguage: "fr-FR",
  description:
    "Outil pour générer des titres SEO, meta descriptions et URLs propres à partir d'une requête, d'un public et d'un angle.",
};

export default function GenerateurTitleMetaPage() {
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
                href="/methode-seo-true"
                className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-200/50 hover:text-white"
              >
                <span aria-hidden="true">&larr;</span>
                Méthode SEO-True
              </Link>
              <InsightPill>Outil éditorial</InsightPill>
              <h1 className="mt-5 max-w-4xl text-3xl font-semibold leading-tight tracking-normal text-white sm:text-5xl">
                Générateur de balises title, meta et URL SEO
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
                Créez des balises title, des meta descriptions et une URL propre à partir d&apos;une
                requête, d&apos;un public et d&apos;un angle. Relisez toujours avant publication.
              </p>
              <div className="mt-6">
                <TrustBar />
              </div>
            </header>

            <aside className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-cyan-200 text-black">
                  <Heading1 className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Snippet utile</p>
                  <p className="text-xs text-slate-400">Court, clair, relisible</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                Le bon title donne une promesse précise, puis le contenu doit la tenir.
                Sinon les impressions montent sans transformer.
              </p>
              <Link
                href="/simulateur-ctr-seo"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-cyan-100"
              >
                Estimer le gain CTR
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <TitleMetaGenerator />

        <div className="mt-10 rounded-lg border border-white/10 bg-[#0b0f14]/85 p-5">
          <h2 className="text-lg font-semibold text-white">Règles de validation</h2>
          <ul className="mt-3 grid gap-3 text-sm leading-6 text-slate-400 md:grid-cols-3">
            <li className="rounded-lg border border-white/10 bg-black/25 p-3">
              Mettre la requête principale au début quand c&apos;est naturel.
            </li>
            <li className="rounded-lg border border-white/10 bg-black/25 p-3">
              Garder un titre court, lisible et centré sur une seule intention.
            </li>
            <li className="rounded-lg border border-white/10 bg-black/25 p-3">
              Faire correspondre title, H1, intro et contenu réellement présent.
            </li>
          </ul>
          <div className="mt-4 flex items-center gap-2 text-sm font-medium text-cyan-100">
            <CheckSquare className="size-4" aria-hidden="true" />
            Valider avec les données Search Console après publication.
          </div>
        </div>
        <TitleMetaGuide />
      </section>
    </SeoTrueShell>
  );
}
