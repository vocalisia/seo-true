import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, Mail, MessageCircle } from "lucide-react"
import { ContactForm } from "@/components/ContactForm"
import { SeoTrueShell } from "@/components/SeoTrueChrome"

export const metadata: Metadata = {
  title: "Contact SEO-True : audit SEO",
  description:
    "Contactez SEO-True pour un audit SEO, une analyse Search Console ou un plan d'indexation prioritaire.",
  alternates: { canonical: "https://seo-true.com/contact" },
  openGraph: {
    title: "Contact SEO-True : audit SEO",
    description:
      "Audit SEO, priorisation Search Console, maillage interne et corrections d'indexation.",
    url: "https://seo-true.com/contact",
    siteName: "SEO-True",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
}

const checks = [
  "Diagnostic Google Search Console",
  "Corrections robots, sitemap et canonicals",
  "Priorisation des pages à faire indexer",
  "Plan de maillage interne et refresh éditorial",
]

export default function ContactPage() {
  return (
    <SeoTrueShell>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <nav aria-label="Fil d'Ariane" className="text-sm text-slate-400">
          <Link href="/" className="transition hover:text-white">Accueil</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span className="text-slate-200">Contact</span>
        </nav>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">Audit SEO</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl">Parlons de votre visibilité.</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Décrivez le domaine et le point bloquant. Nous regardons les signaux d&apos;indexation,
              les pages prioritaires, le sitemap, les canonicals et les opportunités de contenu.
            </p>

            <div className="mt-8 space-y-3 border-y border-white/10 py-6">
              {checks.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-cyan-200" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="mailto:contact@seo-true.com?subject=Audit%20SEO-True"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan-200/60 hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
              >
                <Mail className="size-4" aria-hidden="true" />
                Email direct
              </a>
              <a
                href="https://wa.me/41799394222"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan-200/60 hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-semibold text-white">Envoyer une demande</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </SeoTrueShell>
  )
}
