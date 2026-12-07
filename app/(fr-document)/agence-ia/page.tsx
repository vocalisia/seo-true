import type { Metadata } from "next"
import { Navbar } from "@/components/landing/Navbar"
import { Footer } from "@/components/landing/Footer"
import { AgenceHero } from "@/components/agence/AgenceHero"
import { AgenceServices } from "@/components/agence/AgenceServices"
import { AgenceHow } from "@/components/agence/AgenceHow"
import { AgenceFAQ } from "@/components/agence/AgenceFAQ"
import { AgenceCTA } from "@/components/agence/AgenceCTA"

export const metadata: Metadata = {
  title: "Agence IA Marketing | Automatisez votre prospection avec l'IA",
  description:
    "Nos agents IA prospectent, envoient des audits personnalises et generent des clients pour votre PME. Audits SEO, Google Ads, reseaux sociaux, chatbots et plus.",
  alternates: {
    canonical: "https://seo-true.com/agence-ia",
    languages: {
      "fr": "https://seo-true.com/agence-ia",
      "x-default": "https://seo-true.com/agence-ia",
    },
  },
  openGraph: {
    title: "Agence IA Marketing | SEO-True",
    description: "11 agents IA autonomes qui prospectent et vendent pour vous 24/7.",
    type: "website",
    url: "https://seo-true.com/agence-ia",
    siteName: "SEO-True",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Agence IA Marketing — SEO-True" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agence IA Marketing | SEO-True",
    description: "11 agents IA autonomes qui prospectent et vendent pour vous 24/7.",
    images: ["/og-image.png"],
  },
}

const agenceServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://seo-true.com/agence-ia/#service",
  name: "SEO-True — Agence IA Marketing",
  url: "https://seo-true.com/agence-ia",
  description:
    "Agence IA spécialisée en prospection automatisée, audits SEO, Google Ads, réseaux sociaux et chatbots pour PME.",
  image: "https://seo-true.com/og-image.png",
  provider: { "@id": "https://seo-true.com#org" },
  areaServed: ["FR", "BE", "CH", "CA", "GB", "US"],
  serviceType: "SEO automation, AI content generation, link building",
  availableLanguage: ["French", "English"],
}

const agenceBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  name: "Agence IA — SEO-True",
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
      name: "Agence IA",
      item: "https://seo-true.com/agence-ia",
    },
  ],
}

const agenceFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
        {
          "@type": "Question",
          name: "Comment les agents IA trouvent-ils des clients ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nos agents utilisent Google Search, Google Maps et Apify pour scanner des milliers de PME. Ils analysent chaque site web, identifient les problemes et envoient un email personnalise avec un mini-audit gratuit.",
          },
        },
        {
          "@type": "Question",
          name: "Les emails sont-ils envoyes automatiquement ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui. Les agents recherchent les vrais emails de contact sur les sites web des entreprises. Seuls les emails verifies sont utilises — jamais d'adresses inventees.",
          },
        },
        {
          "@type": "Question",
          name: "Dans quels pays les agents prospectent-ils ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "France, Suisse, Belgique, Canada et pays anglophones (UK, USA). Les emails sont envoyes en francais pour les pays francophones et en anglais pour les autres.",
          },
        },
        {
          "@type": "Question",
          name: "Comment l'offre est-elle cadree ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "On commence par un audit gratuit pour evaluer la niche, les objectifs, les canaux et le niveau d'automatisation pertinent.",
          },
        },
        {
          "@type": "Question",
          name: "Combien de prospects sont contactes par jour ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Le volume depend du secteur, de la qualite des donnees disponibles et du niveau de personnalisation requis.",
          },
        },
        {
          "@type": "Question",
          name: "Est-ce du spam ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Non. Chaque email contient une analyse personnalisee du site web du prospect. Ce sont des emails de prospection B2B cibles, pas du spam de masse.",
          },
        },
  ],
}

export default function AgenceIA() {
  return (
    <main className="bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agenceServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agenceBreadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agenceFaqSchema) }}
      />
      <Navbar />
      <AgenceHero />
      <AgenceServices />
      <AgenceHow />
      <AgenceFAQ />
      <AgenceCTA />
      <Footer />
    </main>
  )
}
