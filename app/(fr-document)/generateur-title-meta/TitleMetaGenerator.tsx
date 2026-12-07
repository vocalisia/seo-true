"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clipboard, Heading1, ListChecks, WandSparkles } from "lucide-react";

type PageKind = "service" | "article" | "comparatif" | "local";

const pageKinds: Array<{ value: PageKind; label: string }> = [
  { value: "service", label: "Page service" },
  { value: "article", label: "Article guide" },
  { value: "comparatif", label: "Comparatif" },
  { value: "local", label: "Page locale" },
];

function clean(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function sentence(value: string) {
  const text = clean(value);
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

function unique(items: string[]) {
  return Array.from(new Set(items.map(clean).filter(Boolean)));
}

function toSlug(value: string) {
  return clean(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/g, "");
}

export default function TitleMetaGenerator() {
  const [keyword, setKeyword] = useState("audit Search Console");
  const [audience, setAudience] = useState("site SaaS");
  const [angle, setAngle] = useState("prioriser les pages à corriger");
  const [pageKind, setPageKind] = useState<PageKind>("service");
  const [copied, setCopied] = useState("");

  const suggestions = useMemo(() => {
    const k = clean(keyword) || "requête SEO";
    const a = clean(audience) || "votre site";
    const g = clean(angle) || "améliorer les clics";
    const capitalKeyword = sentence(k);

    const titlesByKind: Record<PageKind, string[]> = {
      service: [
        `${capitalKeyword} : méthode et suivi`,
        `${capitalKeyword} pour ${a}`,
        `${capitalKeyword} : corriger les pages faibles`,
        `${capitalKeyword} avec plan d'action`,
      ],
      article: [
        `${capitalKeyword} : guide pratique`,
        `Comment ${g} avec ${k}`,
        `${capitalKeyword} : erreurs et méthode`,
        `${capitalKeyword} pour mieux décider`,
      ],
      comparatif: [
        `${capitalKeyword} : comparer les options`,
        `${capitalKeyword} alternative : méthode claire`,
        `${capitalKeyword} : preuves et suivi`,
        `Choisir ${k} sans perdre le contrôle`,
      ],
      local: [
        `${capitalKeyword} pour ${a}`,
        `${capitalKeyword} local : priorités SEO`,
        `${capitalKeyword} : visibilité locale`,
        `${capitalKeyword} avec suivi mensuel`,
      ],
    };

    const metas = [
      `${sentence(g)} avec ${k}. Méthode claire pour choisir les pages, renforcer le contenu et suivre les signaux Search Console.`,
      `Analysez ${k} pour ${a}, puis priorisez title, meta, FAQ et maillage interne selon les requêtes visibles.`,
      `Plan simple pour ${g} : diagnostic, corrections utiles, liens internes et suivi après publication.`,
    ];

    return {
      titles: unique(titlesByKind[pageKind]).slice(0, 4),
      metas: unique(metas).slice(0, 3),
      slug: toSlug(k) || "page-seo",
    };
  }, [angle, audience, keyword, pageKind]);

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      window.setTimeout(() => setCopied(""), 1600);
    } catch {
      setCopied("");
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
      <form
        className="rounded-lg border border-white/10 bg-[#0b0f14]/90 p-5 shadow-[0_18px_70px_rgba(0,0,0,0.22)] sm:p-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="mb-6 flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-cyan-200 text-black">
            <WandSparkles aria-hidden="true" size={20} />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-white">Brief rapide</h2>
            <p className="mt-1 text-sm leading-6 text-slate-400">
              Donnez la requête principale, le public et l&apos;angle. L&apos;outil propose
              des variantes à relire avant publication.
            </p>
          </div>
        </div>

        <div className="grid gap-5">
          <label className="block text-sm font-medium text-slate-200">
            Requête principale
            <input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-black/50 px-3 text-white outline-none transition focus:border-cyan-300"
            />
          </label>

          <label className="block text-sm font-medium text-slate-200">
            Public cible
            <input
              value={audience}
              onChange={(event) => setAudience(event.target.value)}
              className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-black/50 px-3 text-white outline-none transition focus:border-cyan-300"
            />
          </label>

          <label className="block text-sm font-medium text-slate-200">
            Angle utile
            <input
              value={angle}
              onChange={(event) => setAngle(event.target.value)}
              className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-black/50 px-3 text-white outline-none transition focus:border-cyan-300"
            />
          </label>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-slate-200">Type de page</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {pageKinds.map((kind) => (
                <label
                  key={kind.value}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-slate-300 transition has-[:checked]:border-cyan-300/70 has-[:checked]:bg-cyan-300/10"
                >
                  <input
                    type="radio"
                    name="kind"
                    checked={pageKind === kind.value}
                    onChange={() => setPageKind(kind.value)}
                    className="size-4 accent-cyan-300"
                  />
                  {kind.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </form>

      <aside aria-live="polite" className="rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6">
        <div className="mb-6 flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-200 text-black">
            <Heading1 aria-hidden="true" size={20} />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-white">Suggestions</h2>
            <p className="mt-1 text-sm leading-6 text-slate-400">
              Gardez le mot-clé au début et choisissez l&apos;angle le plus naturel.
            </p>
          </div>
        </div>

        <ResultList
          title="Titles SEO"
          items={suggestions.titles}
          copied={copied}
          onCopy={copyText}
        />

        <ResultList
          title="Meta descriptions"
          items={suggestions.metas}
          copied={copied}
          onCopy={copyText}
        />

        <div className="mt-6 rounded-lg border border-white/10 bg-black/25 p-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-300">
            Aperçu indicatif du résultat
          </h3>
          <div className="mt-3 rounded-lg border border-white/10 bg-[#0b0f14] p-4">
            <p className="break-all text-xs text-slate-300">{`exemple.com/${suggestions.slug}`}</p>
            <p className="mt-2 text-lg font-medium leading-6 text-cyan-200">
              {suggestions.titles[0]}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              {suggestions.metas[0]}
            </p>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-400">
            Google peut afficher un autre titre ou extrait. Vérifiez le rendu et les clics après publication.
          </p>
        </div>

        <div className="mt-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-slate-300">
            <ListChecks aria-hidden="true" size={16} />
            URL suggérée
          </h3>
          <button
            type="button"
            onClick={() => copyText(`/${suggestions.slug}`)}
            className="w-full rounded-lg border border-white/10 bg-black/25 p-3 text-left transition hover:border-cyan-300/60 hover:bg-black/35 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            <span className="block break-all text-sm leading-6 text-slate-100">{`/${suggestions.slug}`}</span>
            <span className="mt-2 flex items-center gap-2 text-xs text-slate-500">
              <Clipboard aria-hidden="true" size={14} />
              {`/${suggestions.slug}`.length} caractères
              {copied === `/${suggestions.slug}` ? " · Copié" : ""}
            </span>
          </button>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Gardez cette URL courte, stable et cohérente avec la page avant de publier.
          </p>
        </div>

        <div className="mt-6 rounded-lg border border-cyan-200/20 bg-cyan-200/10 p-4">
          <h3 className="text-base font-semibold text-white">Après la génération</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Validez dans Search Console : si les impressions montent sans clics,
            retravaillez le title, la meta et le premier paragraphe.
          </p>
          <Link
            href="/simulateur-ctr-seo"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-black transition hover:bg-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-200"
          >
            Estimer le gain CTR
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </aside>
    </section>
  );
}

function ResultList({
  title,
  items,
  copied,
  onCopy,
}: {
  title: string;
  items: string[];
  copied: string;
  onCopy: (text: string) => void;
}) {
  return (
    <div className="mt-5 first:mt-0">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-slate-300">
        <ListChecks aria-hidden="true" size={16} />
        {title}
      </h3>
      <div className="grid gap-3">
        {items.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onCopy(item)}
            className="rounded-lg border border-white/10 bg-black/25 p-3 text-left transition hover:border-cyan-300/60 hover:bg-black/35 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            <span className="block text-sm leading-6 text-slate-100">{item}</span>
            <span className="mt-2 flex items-center gap-2 text-xs text-slate-500">
              <Clipboard aria-hidden="true" size={14} />
              {item.length} caractères
              {copied === item ? " · Copié" : ""}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
