import Link from "next/link";
import { ArrowRight, ExternalLink, Layers, Sparkles } from "lucide-react";
import {
  InsightPill,
  SeoTrueArticleVisual,
  SeoTrueShell,
  TrustBar,
} from "@/components/SeoTrueChrome";
import type { SeoGrowthPageData } from "@/lib/seo-growth-pages";

export function SeoGrowthPage({ page }: { page: SeoGrowthPageData }) {
  const pageUrl = `https://seo-true.com/${page.slug}`;
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#page`,
    name: page.title,
    description: page.description,
    url: pageUrl,
    inLanguage: "fr-FR",
    isPartOf: { "@id": "https://seo-true.com/#website" },
    about: page.sections.map((section) => section.title),
    dateModified: "2026-07-10",
  };

  const faqSchema =
    page.faq && page.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          mainEntity: page.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <SeoTrueShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
            <header>
              <Link
                href="/blog"
                className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-200/50 hover:text-white"
              >
                <span aria-hidden="true">&larr;</span>
                Blog SEO
              </Link>
              <InsightPill>{page.eyebrow}</InsightPill>
              <h1 className="mt-5 max-w-4xl text-3xl font-semibold leading-tight tracking-normal text-white sm:text-5xl">
                {page.title}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
                {page.description}
              </p>
              <div className="mt-6 rounded-lg border border-white/10 bg-[#0b0f14]/85 p-4 text-sm leading-6 text-slate-300 shadow-[0_24px_80px_rgba(0,0,0,0.25)]">
                {page.intent}
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-black transition hover:bg-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-300"
                >
                  Audit gratuit 30 min
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/simulateur-ctr-seo"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 px-5 text-sm font-semibold text-slate-200 transition hover:border-cyan-200/60 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300"
                >
                  Estimer les clics SEO
                </Link>
              </div>
            </header>

            <aside className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
              <SeoTrueArticleVisual
                title={page.title}
                label={page.eyebrow}
                compact
                className="mb-4 aspect-[16/10] min-h-0"
              />
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-cyan-200 text-black">
                  <Sparkles className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Lecture actionnable</p>
                  <p className="text-xs text-slate-400">Méthode, preuves, maillage</p>
                </div>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border border-white/10 bg-black/25 p-3">
                  <dt className="text-slate-400">Sections</dt>
                  <dd className="mt-1 text-2xl font-semibold text-white">
                    {page.sections.length}
                  </dd>
                </div>
                <div className="rounded-lg border border-white/10 bg-black/25 p-3">
                  <dt className="text-slate-400">FAQ</dt>
                  <dd className="mt-1 text-2xl font-semibold text-white">
                    {page.faq?.length ?? 0}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 rounded-lg border border-cyan-200/20 bg-cyan-200/10 p-3 text-sm leading-6 text-cyan-50">
                Une page doit donner la réponse, puis expliquer quoi mesurer et
                quelle action lancer.
              </div>
            </aside>
          </div>

          <div className="mt-10">
            <TrustBar />
          </div>
        </div>
      </section>

      {page.highlights ? (
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid gap-4 md:grid-cols-3">
            {page.highlights.map((item) => (
              <article
                key={item.title}
                className="rounded-lg border border-white/10 bg-[#0b0f14]/85 p-5 transition hover:border-cyan-200/35"
              >
                <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mx-auto grid max-w-6xl gap-5 px-4 pb-8 sm:px-6">
        {page.sections.map((section, index) => (
          <article
            key={section.title}
            className="rounded-lg border border-white/10 bg-[#0b0f14]/90 p-5 shadow-[0_18px_70px_rgba(0,0,0,0.22)] sm:p-6"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200/80">
                  Étape {index + 1}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-white">{section.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                  {section.body}
                </p>
              </div>
              <Layers className="hidden size-6 shrink-0 text-cyan-200/80 md:block" aria-hidden="true" />
            </div>

            {section.bullets ? (
              <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-300 sm:grid-cols-2">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="rounded-lg border border-white/10 bg-black/25 p-3">
                    {bullet}
                  </li>
                ))}
              </ul>
            ) : null}

            {section.links ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-cyan-200/25 bg-cyan-200/10 px-4 text-sm font-semibold text-cyan-50 transition hover:border-cyan-200/60 hover:bg-cyan-200/15"
                  >
                    {link.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </section>

      {page.faq ? (
        <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-white">Questions fréquentes</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {page.faq.map((item) => (
                <article key={item.question} className="rounded-lg border border-white/10 bg-black/25 p-4">
                  <h3 className="text-base font-semibold text-white">{item.question}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {page.sources ? (
        <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <div className="rounded-lg border border-white/10 bg-[#0b0f14]/85 p-5">
            <h2 className="text-lg font-semibold text-white">Sources utiles</h2>
            <div className="mt-3 grid gap-3 text-sm text-slate-400 md:grid-cols-2">
              {page.sources.map((source) => (
                <a
                  key={source.href}
                  href={source.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-cyan-100"
                >
                  {source.label}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {page.related ? (
        <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
          <div className="rounded-lg border border-cyan-200/20 bg-cyan-200/10 p-5">
            <h2 className="text-lg font-semibold text-white">Pour aller plus loin</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {page.related.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-black/25 px-4 text-sm font-semibold text-slate-200 transition hover:border-cyan-200/50 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </SeoTrueShell>
  );
}
