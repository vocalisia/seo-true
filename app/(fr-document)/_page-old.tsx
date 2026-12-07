import type { Metadata } from "next"
import { Navbar } from "@/components/landing/Navbar"
import { Hero } from "@/components/landing/Hero"
import { Stats } from "@/components/landing/Stats"
import { NicheGrid } from "@/components/landing/NicheGrid"
import { HowItWorks } from "@/components/landing/HowItWorks"
import { LiveDemo } from "@/components/landing/LiveDemo"
import { Pricing } from "@/components/landing/Pricing"
import { Testimonials } from "@/components/landing/Testimonials"
import { FAQ } from "@/components/landing/FAQ"
import { CTA } from "@/components/landing/CTA"
import { Footer } from "@/components/landing/Footer"

export const metadata: Metadata = {
  title: "SEO-True | Articles SEO IA — Indexation 24-72h, FR & EN",
  description:
    "Plateforme IA générant articles SEO 1500-3000 mots, optimisés, indexés 24-72h sur domaines DA 40-60+. 15+ niches FR/EN. Essai 1 article gratuit.",
  keywords: [
    "SEO IA",
    "génération article SEO",
    "indexation rapide",
    "content marketing",
    "backlink automatique",
    "articles SEO haute autorité",
    "DA 40 60",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    title: "SEO-True | Articles SEO IA — Indexation 24-72h, FR & EN",
    description:
      "Plateforme IA générant articles SEO 1500-3000 mots, optimisés, indexés 24-72h sur domaines DA 40-60+. 15+ niches FR/EN. Essai 1 article gratuit.",
    url: "https://seo-true.com/",
    siteName: "SEO-True",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SEO-True — Articles SEO IA indexés 24-72h",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO-True | Articles SEO IA — Indexation 24-72h, FR & EN",
    description:
      "Plateforme IA générant articles SEO 1500-3000 mots, optimisés, indexés 24-72h sur domaines DA 40-60+. 15+ niches FR/EN. Essai 1 article gratuit.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://seo-true.com/",
    languages: {
      fr: "https://seo-true.com/",
      en: "https://seo-true.com/",
      "x-default": "https://seo-true.com/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
}

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "En quoi SEO-True est différent de Scrib.li ou Jasper ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SEO-True est le seul outil avec des moteurs IA spécialisés par niche. Un avocat n'a pas les mêmes besoins SEO qu'un e-commerçant. Nos 15 moteurs sont entraînés sur les meilleures pratiques de chaque secteur. Résultat : du contenu qui rankle vraiment, pas du contenu générique.",
      },
    },
    {
      "@type": "Question",
      name: "Les articles sont-ils vraiment originaux ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui. Chaque article est généré à la demande par Claude (Anthropic), le modèle IA le plus avancé du marché. Aucun contenu n'est pré-généré ou réutilisé. Chaque article est unique, même pour le même mot-clé.",
      },
    },
    {
      "@type": "Question",
      name: "Google peut-il détecter que le contenu est généré par IA ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Google évalue la qualité et l'utilité du contenu, pas son origine. Nos articles sont structurés, informatifs, et répondent précisément à l'intention de recherche. Des milliers de nos utilisateurs rankent en première page de Google.",
      },
    },
    {
      "@type": "Question",
      name: "Puis-je intégrer SEO-True à mon WordPress ou Shopify ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui, les plans Pro et Agency incluent l'export direct vers WordPress (via API) et Shopify. Vous pouvez également copier le contenu en Markdown ou HTML.",
      },
    },
    {
      "@type": "Question",
      name: "Que se passe-t-il à la fin de mon essai gratuit ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Vous choisissez un plan ou votre compte passe en mode consultation (lecture seule). Aucun prélèvement automatique sans votre accord. Vos articles générés restent accessibles.",
      },
    },
    {
      "@type": "Question",
      name: "Puis-je changer de plan à tout moment ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui, vous pouvez upgrader ou downgrader votre plan à tout moment depuis votre tableau de bord. Les changements prennent effet immédiatement.",
      },
    },
  ],
}

export default function Home() {
  return (
    <main className="bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <Navbar />
      <Hero />
      <Stats />
      <NicheGrid />
      <HowItWorks />
      <LiveDemo />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
