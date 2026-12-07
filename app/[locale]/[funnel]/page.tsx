import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle2, SearchCheck } from "lucide-react"
import { FreeAuditForm } from "@/components/FreeAuditForm"
import { SeoTrueShell } from "@/components/SeoTrueChrome"
import {
  auditLocales,
  funnelImages,
  getFunnelCopy,
  localeFunnelHref,
  localeLabel,
  localizedAuditLocales,
  type AuditFunnel,
  type AuditLocale,
} from "@/lib/audit-funnel-i18n"

const funnels = ["free-seo-audit", "wordpress-seo-audit", "website-redesign-seo", "seo-for-south-african-businesses"] as const
const base = "https://seo-true.com"

function isLocale(value: string): value is AuditLocale {
  return auditLocales.includes(value as AuditLocale)
}

function isFunnel(value: string): value is AuditFunnel {
  return funnels.includes(value as AuditFunnel)
}

function pageUrl(locale: AuditLocale, funnel: AuditFunnel) {
  return `${base}${localeFunnelHref(locale, funnel)}`
}

export const dynamicParams = false

export async function generateStaticParams() {
  return localizedAuditLocales.flatMap((locale) => funnels.map((funnel) => ({ locale, funnel })))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; funnel: string }> }): Promise<Metadata> {
  const { locale, funnel } = await params
  if (!isLocale(locale) || locale === "en" || !isFunnel(funnel)) return {}
  const copy = getFunnelCopy(locale, funnel)
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: pageUrl(locale, funnel),
      languages: Object.fromEntries(auditLocales.map((lang) => [lang === "en" ? "en-US" : lang === "fr" ? "fr-FR" : lang === "de" ? "de-DE" : "nl-NL", pageUrl(lang, funnel)]).concat([["x-default", pageUrl("en", funnel)]])),
    },
    openGraph: { title: copy.title, description: copy.description, url: pageUrl(locale, funnel), type: "website", locale: locale === "fr" ? "fr_FR" : locale === "de" ? "de_DE" : "nl_NL", images: [{ url: funnelImages[funnel].src }] },
  }
}

export default async function LocalizedAuditFunnelPage({ params }: { params: Promise<{ locale: string; funnel: string }> }) {
  const { locale, funnel } = await params
  if (!isLocale(locale) || locale === "en" || !isFunnel(funnel)) notFound()
  const copy = getFunnelCopy(locale, funnel)
  const image = funnelImages[funnel]
  const languageLinks = auditLocales.map((lang) => ({ lang, href: localeFunnelHref(lang, funnel) }))

  return <SeoTrueShell><main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
    <nav aria-label="Languages" className="mb-8 flex flex-wrap gap-2">{languageLinks.map(({ lang, href }) => <Link key={lang} href={href} aria-current={lang === locale ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-lg border px-3 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 ${lang === locale ? "border-cyan-200/60 bg-cyan-200/15 text-white" : "border-white/10 text-slate-300 hover:border-cyan-200/50 hover:text-white"}`}>{localeLabel[lang]}</Link>)}</nav>
    <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">{copy.eyebrow}</p><h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">{copy.title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{copy.description}</p><div className="mt-8 rounded-2xl border border-cyan-200/20 bg-cyan-200/10 p-5"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">SEO-TRUE</p><p className="mt-3 text-base leading-7 text-white">{copy.answer}</p></div>{funnel !== "free-seo-audit" && <div className="mt-8 flex flex-wrap gap-3"><Link href={localeFunnelHref(locale, "free-seo-audit")} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-black transition hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200">{getFunnelCopy(locale, "free-seo-audit").formTitle}<ArrowRight className="size-4" /></Link><Link href="/contact" className="inline-flex min-h-12 items-center rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-200/60 hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200">SEO-TRUE</Link></div>}</div>
    <aside className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f14] shadow-[0_20px_70px_rgba(0,0,0,0.22)]"><div className="relative aspect-[16/10]"><Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" priority /></div>{funnel === "free-seo-audit" ? <div className="p-5"><h2 className="text-xl font-semibold text-white">{copy.formTitle}</h2><p className="mt-2 text-sm leading-6 text-slate-400">{copy.formIntro}</p><div className="mt-5"><FreeAuditForm locale={locale} /></div></div> : <div className="p-6"><SearchCheck className="size-8 text-cyan-200" aria-hidden="true" /><h2 className="mt-5 text-xl font-semibold text-white">SEO-TRUE</h2><ul className="mt-5 space-y-3">{copy.checks.map((check) => <li key={check} className="flex gap-3 text-sm leading-6 text-slate-300"><CheckCircle2 className="mt-1 size-4 shrink-0 text-cyan-200" aria-hidden="true" />{check}</li>)}</ul></div>}</aside></div>
    {copy.sections.length > 0 && <div className="mt-16 grid gap-7 lg:grid-cols-3">{copy.sections.map((section) => <section key={section.title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6"><h2 className="text-xl font-semibold text-white">{section.title}</h2><p className="mt-4 text-sm leading-7 text-slate-300">{section.text}</p></section>)}</div>}
  </main></SeoTrueShell>
}