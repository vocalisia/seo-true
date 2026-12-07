import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2, Newspaper, Search } from "lucide-react";
import {
  InsightPill,
  SeoTrueArticleVisual,
  SeoTrueShell,
  TrustBar,
} from "@/components/SeoTrueChrome";
import { getAllArticles, type Article } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Blog SEO : guides et stratégies 2026 | SEO-True",
  description:
    "Guides SEO 2026 : Search Console, contenu utile, maillage interne, SEO technique et stratégies pour améliorer votre visibilité.",
  alternates: {
    canonical: "https://seo-true.com/blog",
  },
  openGraph: {
    title: "Blog SEO : guides et stratégies 2026 | SEO-True",
    description:
      "Guides SEO 2026 : Search Console, contenu utile, maillage interne et SEO technique.",
    url: "https://seo-true.com/blog",
    siteName: "SEO-True",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Blog SEO - SEO-True" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog SEO : guides et stratégies 2026 | SEO-True",
    description: "Guides SEO 2026 : Search Console, contenu utile, maillage interne et SEO technique.",
    images: ["/og-image.png"],
  },
};

const blogCollectionPage = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://seo-true.com/blog#page",
  name: "Blog SEO-True",
  url: "https://seo-true.com/blog",
  description:
    "Guides SEO 2026 sur Search Console, le contenu utile, le maillage interne, les canoniques et le SEO technique.",
  inLanguage: ["fr", "en", "de", "nl"],
  datePublished: "2025-01-01",
  dateModified: "2026-08-08",
  isPartOf: { "@id": "https://seo-true.com/#website" },
};

const blogBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  name: "Blog SEO-True",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Accueil",
      item: "https://seo-true.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://seo-true.com/blog",
    },
  ],
};

const languageLabels: Record<string, string> = {
  fr: "Articles en français",
  en: "English articles",
  de: "Deutsche Artikel",
  nl: "Nederlandse artikelen",
};

function usesGenericSeoImage(image?: string) {
  return !image || /(?:https:\/\/seo-true\.com)?\/og-image\.(jpg|png|webp)$/i.test(image);
}

function ArticleThumbnail({ article, featured = false }: { article: Article; featured?: boolean }) {
  if (usesGenericSeoImage(article.image)) {
    return (
      <SeoTrueArticleVisual
        title={article.title}
        label={article.category}
        compact={!featured}
        className="aspect-[16/9] min-h-0 rounded-b-none border-0"
      />
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/35">
      <Image
        src={article.image}
        alt={article.imageAlt || article.title}
        fill
        className="object-cover transition duration-300 group-hover:scale-[1.03]"
        sizes={featured ? "(max-width: 1024px) 100vw, 33vw" : "(max-width: 1024px) 50vw, 33vw"}
        unoptimized
      />
    </div>
  );
}

function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group block overflow-hidden rounded-lg border border-white/10 bg-[#0b0f14]/85 transition hover:border-cyan-200/45 hover:bg-[#101821]"
    >
      <ArticleThumbnail article={article} featured={featured} />
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-lg border border-cyan-200/20 bg-cyan-200/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-100">
            {article.category}
          </span>
          <span className="text-xs text-slate-500">{article.date}</span>
        </div>
        <h3
          className={`mt-4 font-semibold leading-snug text-white transition group-hover:text-cyan-100 ${
            featured ? "text-xl sm:text-2xl" : "text-base"
          }`}
        >
          {article.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">{article.meta}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-100">
          Lire l&apos;article
          <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function LanguageSection({ lang, articles }: { lang: string; articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <section className="border-t border-white/10 py-10">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200/80">
            {lang.toUpperCase()}
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">{languageLabels[lang] ?? lang}</h2>
        </div>
        <p className="text-sm text-slate-400">{articles.length} guides publiés</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}

export default function BlogIndex() {
  const articles = getAllArticles();
  const featured = articles.slice(0, 3);
  const groups = ["fr", "en", "de", "nl"].map((lang) => ({
    lang,
    articles: articles.filter((article) => article.lang === lang),
  }));

  return (
    <SeoTrueShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogCollectionPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogBreadcrumb) }}
      />

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
            <header>
              <InsightPill>Bibliothèque SEO</InsightPill>
              <h1 className="mt-5 max-w-4xl text-3xl font-semibold leading-tight tracking-normal text-white sm:text-5xl">
                Blog SEO : guides, audits et stratégies pour améliorer votre visibilité.
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
                Des guides pratiques pour analyser Search Console, améliorer les pages
                existantes, renforcer le contenu et construire un maillage interne utile.
              </p>
              <div className="mt-6">
                <TrustBar />
              </div>
            </header>

            <aside className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-cyan-200 text-black">
                  <Newspaper className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Base éditoriale</p>
                  <p className="text-xs text-slate-400">Guides, outils et cas SEO</p>
                </div>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border border-white/10 bg-black/25 p-3">
                  <dt className="text-slate-400">Articles</dt>
                  <dd className="mt-1 text-2xl font-semibold text-white">{articles.length}</dd>
                </div>
                <div className="rounded-lg border border-white/10 bg-black/25 p-3">
                  <dt className="text-slate-400">Langues</dt>
                  <dd className="mt-1 text-2xl font-semibold text-white">
                    {groups.filter((group) => group.articles.length > 0).length}
                  </dd>
                </div>
              </dl>
              <Link
                href="/audit-search-console"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-cyan-100"
              >
                Lire la méthode d&apos;audit
                <Search className="size-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-5 flex items-center gap-3">
          <Globe2 className="size-5 text-cyan-200" aria-hidden="true" />
          <h2 className="text-2xl font-semibold text-white">À lire en priorité</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {featured.map((article) => (
            <ArticleCard key={article.id} article={article} featured />
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        {groups.map((group) => (
          <LanguageSection key={group.lang} lang={group.lang} articles={group.articles} />
        ))}
      </div>
    </SeoTrueShell>
  );
}
