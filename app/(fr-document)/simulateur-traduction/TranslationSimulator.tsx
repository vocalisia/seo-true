"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  Languages,
  LineChart,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react"

type PageType = "article" | "service" | "ecommerce" | "local" | "saas"
type TechnicalLayer = "none" | "canonical" | "html" | "sitemap"
type ReviewLevel = "ai" | "editor" | "seo"

const pageTypes: Array<{ value: PageType; label: string; impact: number }> = [
  { value: "article", label: "Articles", impact: 10 },
  { value: "service", label: "Pages services", impact: 16 },
  { value: "ecommerce", label: "Catégories e-commerce", impact: 18 },
  { value: "local", label: "Pages locales", impact: 15 },
  { value: "saas", label: "SaaS B2B", impact: 17 },
]

const sourceLanguages = ["fr", "en", "de", "nl"] as const

const targetLanguages = [
  { code: "en", label: "Anglais" },
  { code: "de", label: "Allemand" },
  { code: "nl", label: "Néerlandais" },
  { code: "fr", label: "Français" },
]

const technicalOptions: Array<{ value: TechnicalLayer; label: string; score: number }> = [
  { value: "none", label: "Aucun balisage prêt", score: 5 },
  { value: "canonical", label: "Canonicals uniquement", score: 14 },
  { value: "html", label: "Hreflang dans le HTML", score: 26 },
  { value: "sitemap", label: "Hreflang HTML + sitemap", score: 32 },
]

const reviewOptions: Array<{ value: ReviewLevel; label: string; score: number }> = [
  { value: "ai", label: "IA seule", score: 8 },
  { value: "editor", label: "IA + relecture éditoriale", score: 22 },
  { value: "seo", label: "Relecture + contrôle SEO", score: 32 },
]

function clamp(value: number, min = 0, max = 100) {
  return Math.min(max, Math.max(min, value))
}

export default function TranslationSimulator() {
  const [pageType, setPageType] = useState<PageType>("service")
  const [sourceLanguage, setSourceLanguage] = useState("fr")
  const [targets, setTargets] = useState<string[]>(["en", "de"])
  const [pageCount, setPageCount] = useState(12)
  const [hasProofs, setHasProofs] = useState(true)
  const [technicalLayer, setTechnicalLayer] = useState<TechnicalLayer>("html")
  const [reviewLevel, setReviewLevel] = useState<ReviewLevel>("seo")

  const result = useMemo(() => {
    const cleanTargets = targets.filter((target) => target !== sourceLanguage)
    const targetCount = Math.max(1, cleanTargets.length)
    const typeImpact = pageTypes.find((type) => type.value === pageType)?.impact ?? 10
    const techScore =
      technicalOptions.find((option) => option.value === technicalLayer)?.score ?? 5
    const reviewScore =
      reviewOptions.find((option) => option.value === reviewLevel)?.score ?? 8
    const proofScore = hasProofs ? 18 : 4
    const volumeScore = Math.min(24, Math.round(pageCount * 0.7))
    const complexityPenalty = pageCount > 35 ? 10 : pageCount > 20 ? 5 : 0

    const priority = clamp(
      28 + typeImpact + volumeScore + targetCount * 8 + proofScore / 2 + techScore / 4,
    )
    const readiness = clamp(
      18 + proofScore + techScore + reviewScore + typeImpact / 2 - complexityPenalty,
    )
    const qaLoad = pageCount * targetCount
    const hreflangLinks = qaLoad * (targetCount + 1)
    const label =
      readiness >= 76
        ? "Prêt à lancer"
        : readiness >= 52
          ? "Cadrage nécessaire"
          : "Risque fort"

    const actions = [
      !hasProofs
        ? "Ajouter des sources, exemples et preuves avant traduction."
        : "Conserver les sources fortes et les adapter au marché cible.",
      technicalLayer === "none" || technicalLayer === "canonical"
        ? "Préparer une matrice hreflang avant publication."
        : "Vérifier la réciprocité hreflang après mise en ligne.",
      reviewLevel === "ai"
        ? "Ajouter une relecture humaine pour les titres, exemples et nuances locales."
        : "Documenter les corrections éditoriales pour stabiliser le glossaire.",
      pageCount > 30
        ? "Découper le lancement en lots thématiques pour garder le contrôle qualité."
        : "Lancer un premier lot cohérent, puis enrichir selon les signaux de recherche.",
    ]

    return {
      cleanTargets,
      hreflangLinks,
      label,
      priority: Math.round(priority),
      readiness: Math.round(readiness),
      qaLoad,
      actions,
    }
  }, [hasProofs, pageCount, pageType, reviewLevel, sourceLanguage, targets, technicalLayer])

  function toggleTarget(code: string) {
    setTargets((current) => {
      if (code === sourceLanguage) return current.filter((target) => target !== code)
      return current.includes(code)
        ? current.filter((target) => target !== code)
        : [...current, code]
    })
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
      <form
        className="rounded-lg border border-white/10 bg-white/[0.03] p-5 sm:p-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="mb-6 flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-indigo-400/30 bg-indigo-500/10 text-indigo-200">
            <SlidersHorizontal aria-hidden="true" size={20} />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-white">Paramètres</h2>
            <p className="mt-1 text-sm leading-6 text-gray-400">
              Ajustez le scénario pour obtenir une priorité et un plan de contrôle.
            </p>
          </div>
        </div>

        <div className="grid gap-5">
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-gray-200">Type de page</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {pageTypes.map((type) => (
                <label
                  key={type.value}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-gray-300 transition has-[:checked]:border-indigo-400/70 has-[:checked]:bg-indigo-500/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-indigo-300"
                >
                  <input
                    type="radio"
                    name="pageType"
                    value={type.value}
                    checked={pageType === type.value}
                    onChange={() => setPageType(type.value)}
                    className="h-4 w-4 accent-indigo-400"
                  />
                  {type.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-gray-200">
              Langue source
              <select
                value={sourceLanguage}
                onChange={(event) => {
                  setSourceLanguage(event.target.value)
                  setTargets((current) =>
                    current.filter((target) => target !== event.target.value),
                  )
                }}
                className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-black px-3 text-white outline-none transition focus:border-indigo-300"
              >
                {sourceLanguages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang.toUpperCase()}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-medium text-gray-200">
              Pages stratégiques
              <input
                type="number"
                min={1}
                max={80}
                value={pageCount}
                onChange={(event) => setPageCount(clamp(Number(event.target.value), 1, 80))}
                className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-black px-3 text-white outline-none transition focus:border-indigo-300"
              />
            </label>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-gray-200">Langues cibles</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {targetLanguages.map((language) => {
                const disabled = language.code === sourceLanguage
                return (
                  <label
                    key={language.code}
                    className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-gray-300 transition has-[:checked]:border-emerald-300/70 has-[:checked]:bg-emerald-500/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-emerald-200 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-45"
                  >
                    <input
                      type="checkbox"
                      checked={targets.includes(language.code)}
                      disabled={disabled}
                      onChange={() => toggleTarget(language.code)}
                      className="h-4 w-4 accent-emerald-300"
                    />
                    {language.label}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex min-h-11 items-center gap-3 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-gray-300">
              <input
                type="checkbox"
                checked={hasProofs}
                onChange={(event) => setHasProofs(event.target.checked)}
                className="h-4 w-4 accent-indigo-400"
              />
              Sources et preuves déjà disponibles
            </label>

            <label className="block text-sm font-medium text-gray-200">
              Couche technique
              <select
                value={technicalLayer}
                onChange={(event) => setTechnicalLayer(event.target.value as TechnicalLayer)}
                className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-black px-3 text-white outline-none transition focus:border-indigo-300"
              >
                {technicalOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-gray-200">
              Niveau de revue
            </legend>
            <div className="grid gap-2">
              {reviewOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-gray-300 transition has-[:checked]:border-indigo-400/70 has-[:checked]:bg-indigo-500/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-indigo-300"
                >
                  <input
                    type="radio"
                    name="review"
                    value={option.value}
                    checked={reviewLevel === option.value}
                    onChange={() => setReviewLevel(option.value)}
                    className="h-4 w-4 accent-indigo-400"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </form>

      <aside className="rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6">
        <div className="mb-6 flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-300/30 bg-emerald-500/10 text-emerald-200">
            <LineChart aria-hidden="true" size={20} />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-white">Simulation</h2>
            <p className="mt-1 text-sm leading-6 text-gray-400" aria-live="polite">
              {result.label} avec {result.cleanTargets.length || 1} langue(s) cible(s).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <MetricCard label="Priorité" value={`${result.priority}/100`} icon="priority" />
          <MetricCard label="Préparation" value={`${result.readiness}/100`} icon="shield" />
          <MetricCard label="Pages x langues" value={String(result.qaLoad)} icon="language" />
          <MetricCard label="Liens hreflang" value={String(result.hreflangLinks)} icon="check" />
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold uppercase text-gray-300">Plan recommandé</h3>
          <ol className="mt-3 space-y-3">
            {result.actions.map((action, index) => (
              <li
                key={action}
                className="grid grid-cols-[32px_1fr] gap-3 rounded-lg border border-white/10 bg-black/25 p-3 text-sm leading-6 text-gray-300"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-sm font-semibold text-indigo-200">
                  {index + 1}
                </span>
                <span>{action}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 rounded-lg border border-indigo-300/20 bg-indigo-500/10 p-4">
          <h3 className="text-base font-semibold text-white">Besoin d&apos;un cadrage réel ?</h3>
          <p className="mt-2 text-sm leading-6 text-gray-300">
            Envoyez votre site, vos langues cibles et vos pages prioritaires. On vous aide à
            transformer la simulation en feuille de route publiable.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-black transition hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          >
            Audit gratuit 30 min
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </aside>
    </section>
  )
}

function MetricCard({
  label,
  value,
  icon,
}: {
  label: string
  value: string
  icon: "priority" | "shield" | "language" | "check"
}) {
  const Icon =
    icon === "priority"
      ? LineChart
      : icon === "shield"
        ? ShieldCheck
        : icon === "language"
          ? Languages
          : CheckCircle2

  return (
    <div className="rounded-lg border border-white/10 bg-black/25 p-4">
      <Icon aria-hidden="true" size={18} className="mb-3 text-indigo-200" />
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="mt-1 text-xs uppercase text-gray-500">{label}</div>
    </div>
  )
}
