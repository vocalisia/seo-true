import type { Metadata } from "next"
import Link from "next/link"
import Script from "next/script"
import { Navbar } from "@/components/landing/Navbar"
import { Footer } from "@/components/landing/Footer"
import { EcosystemCrosslinks } from "@/components/EcosystemCrosslinks"

export const metadata: Metadata = {
  title: "À propos de SEO-True — Articles SEO IA + Backlinks DA40+",
  description:
    "SEO-True publie vos articles sur des domaines DA 40-60+ en 2 minutes. Backlinks dofollow inclus. 1 article gratuit sans CB. Fondé par Richard Cohen, 10+ ans d'expérience SEO.",
  alternates: {
    canonical: "https://seo-true.com/a-propos",
  },
  openGraph: {
    title: "À propos de SEO-True — Articles SEO IA + Backlinks DA40+",
    description:
      "Articles SEO publiés sur domaines DA 40-60+, backlinks inclus. Découvrez l'équipe et la méthodologie SEO-True.",
    url: "https://seo-true.com/a-propos",
    siteName: "SEO-True",
    type: "profile",
    locale: "fr_FR",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Richard Cohen — Fondateur SEO-True",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "À propos de SEO-True — Articles SEO IA + Backlinks DA40+",
    description:
      "Articles SEO publiés sur DA 40-60+, backlinks inclus. 1 article gratuit sans CB.",
    images: ["/og-image.png"],
  },
}

const ECOSYSTEM_URLS = [
  "https://vocalis.pro",
  "https://trustly-ai.com",
  "https://master-seller.fr",
  "https://tesla-mag.ch",
]

const SUBORGS = [
  { "@type": "Organization", name: "Vocalis", url: "https://vocalis.pro" },
  { "@type": "Organization", name: "Trustly-AI", url: "https://trustly-ai.com" },
  { "@type": "Organization", name: "Master-Seller", url: "https://master-seller.fr" },
  { "@type": "Organization", name: "Tesla-Mag", url: "https://tesla-mag.ch" },
]

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://seo-true.com#richard-cohen",
  name: "Richard Cohen",
  jobTitle: "Fondateur SEO-True",
  url: "https://seo-true.com/auteur/richard-cohen",
  image: "https://seo-true.com/richard-cohen.svg",
  sameAs: [
    "https://www.linkedin.com/in/richard-cohen-vault369/",
    ...ECOSYSTEM_URLS,
  ],
  knowsAbout: [
    "SEO",
    "Intelligence Artificielle",
    "Marketing de contenu",
    "Voice AI",
    "Entrepreneuriat digital",
  ],
  worksFor: {
    "@type": "Organization",
    "@id": "https://seo-true.com#org",
    name: "SEO-True",
    url: "https://seo-true.com",
    subOrganization: SUBORGS,
  },
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://seo-true.com#org",
  name: "SEO-True",
  url: "https://seo-true.com",
  logo: "https://seo-true.com/logo.png",
  foundingDate: "2025",
  email: "contact@seo-true.com",
  sameAs: ECOSYSTEM_URLS,
  founder: {
    "@type": "Person",
    name: "Richard Cohen",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "contact@seo-true.com",
    contactType: "customer support",
    availableLanguage: ["French", "English"],
  },
  brand: {
    "@type": "Brand",
    name: "SEO-True",
  },
  subOrganization: SUBORGS,
}

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "A propos de SEO-True",
  url: "https://seo-true.com/a-propos",
  description:
    "Page de presentation du fondateur Richard Cohen et de la mission de SEO-True, plateforme IA de generation de contenu SEO.",
  datePublished: "2025-01-01",
  dateModified: "2026-05-28",
  about: {
    "@type": "Person",
    name: "Richard Cohen",
  },
  publisher: {
    "@type": "Organization",
    name: "SEO-True",
  },
}

export default function APropos() {
  return (
    <main className="bg-black">
      <Script
        id="schema-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Script
        id="schema-organization"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="schema-webpage"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      <Navbar />
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-20 lg:py-24 text-white">
        <Link
          href="/"
          className="mb-6 sm:mb-8 inline-block text-sm text-gray-400 hover:text-white transition"
        >
          &larr; Retour à l&apos;accueil
        </Link>

        <h1 className="mb-4 sm:mb-6 text-3xl sm:text-4xl font-bold">À propos de SEO-True</h1>
        <p className="mb-8 sm:mb-12 text-base sm:text-lg text-gray-300">
          La plateforme qui démocratise le SEO grâce à l&apos;intelligence
          artificielle.
        </p>

        {/* Notre histoire */}
        <h2 className="mb-4 mt-8 sm:mt-10 text-xl sm:text-2xl font-semibold">Notre histoire</h2>
        <p className="text-gray-300">
          Fondée en 2025, <strong className="text-white">SEO-True</strong> est
          née d&apos;un constat simple : créer du contenu SEO de qualité est
          chronophage, technique et coûteux. Nous avons développé une plateforme
          alimentée par l&apos;intelligence artificielle pour permettre à
          n&apos;importe quelle entreprise de générer des articles de blog
          optimisés pour le référencement naturel, en quelques clics.
        </p>

        {/* Notre mission */}
        <h2 className="mb-4 mt-8 sm:mt-10 text-xl sm:text-2xl font-semibold">Notre mission</h2>
        <p className="text-gray-300">
          Démocratiser le SEO. Nous croyons que chaque entreprise, quelle que
          soit sa taille ou son budget, mérite une visibilité optimale sur les
          moteurs de recherche. SEO-True rend la création de contenu SEO
          accessible, rapide et abordable grâce à la puissance de l&apos;IA
          générative.
        </p>

        {/* Chiffres cles */}
        <h2 className="mb-5 sm:mb-6 mt-8 sm:mt-10 text-xl sm:text-2xl font-semibold">
          SEO-True en chiffres
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 sm:grid-cols-4">
          <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 sm:p-6 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-white">70+</p>
            <p className="mt-2 text-xs sm:text-sm text-gray-400">Articles de blog</p>
          </div>
          <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 sm:p-6 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-white">15+</p>
            <p className="mt-2 text-xs sm:text-sm text-gray-400">Niches couvertes</p>
          </div>
          <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 sm:p-6 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-white">6</p>
            <p className="mt-2 text-xs sm:text-sm text-gray-400">Pays desservis</p>
          </div>
          <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 sm:p-6 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-white">2025</p>
            <p className="mt-2 text-xs sm:text-sm text-gray-400">Année de création</p>
          </div>
        </div>

        {/* Ecosysteme Vocalis */}
        <h2 className="mb-4 mt-8 sm:mt-10 text-xl sm:text-2xl font-semibold">
          L&apos;écosystème Vocalis
        </h2>
        <p className="text-gray-300">
          SEO-True fait partie de l&apos;écosystème{" "}
          <a
            href="https://vocalis.pro"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 underline hover:text-blue-300"
          >
            Vocalis
          </a>
          , un ensemble de solutions propulsées par l&apos;IA. Notre
          écosystème réunit des outils complémentaires pour aider les
          entreprises à automatiser leur marketing, leur prospection et leur
          création de contenu.
        </p>

        {/* Le fondateur */}
        <h2 className="mb-5 sm:mb-6 mt-8 sm:mt-10 text-xl sm:text-2xl font-semibold">Le fondateur</h2>
        <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-5 sm:p-8">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
            {/* Photo */}
            <div className="flex-shrink-0">
              <div className="h-32 w-32 overflow-hidden rounded-full border-2 border-gray-700">
                <img
                  src="/richard-cohen.svg"
                  alt="Richard Cohen, Fondateur SEO-True"
                  width={128}
                  height={128}
                  className="object-cover w-full h-full"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Infos */}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white">Richard Cohen</h3>
              <p className="mb-1 text-sm font-medium text-blue-400">
                Fondateur SEO-True &middot; SEO &amp; AI Strategist
              </p>

              {/* Liens sociaux */}
              <div className="mb-5 flex gap-4">
                <a
                  href="https://www.linkedin.com/in/richard-cohen-vault369/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gray-400 underline hover:text-white transition"
                  aria-label="LinkedIn de Richard Cohen"
                >
                  LinkedIn
                </a>
              </div>

              {/* Bio */}
              <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
                <p>
                  Richard Cohen cumule plus de 10 ans d&apos;expérience dans le
                  référencement naturel et le marketing digital. Ce qui a
                  commencé comme une obsession pour les algorithmes de Google
                  s&apos;est transformé en une conviction profonde : la
                  visibilité en ligne ne devrait pas être le privilège exclusif
                  des grandes entreprises dotées d&apos;équipes SEO
                  spécialisées.
                </p>
                <p>
                  Avant de fonder SEO-True, Richard a créé{" "}
                  <a
                    href="https://vocalis.pro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline hover:text-blue-300"
                  >
                    Vocalis
                  </a>
                  , une agence IA spécialisée dans la voice search et
                  l&apos;automatisation marketing. Ce travail de terrain
                  l&apos;a confronté quotidiennement à un goulot
                  d&apos;étranglement récurrent chez ses clients PME : produire
                  du contenu long format, anti-plagiat, structurellement solide
                  pour le SEO, coûtait trop cher et prenait trop de temps. Les
                  solutions existantes généraient soit du contenu générique
                  inutilisable, soit du contenu trop court pour peser dans les
                  SERPs.
                </p>
                <p>
                  C&apos;est ce constat qui a donné naissance à SEO-True en
                  2025 : une plateforme capable de générer des articles de 1500+
                  mots, véritablement optimisés par niche, indexés par Google en
                  24 à 72 heures, et sans risque de plagiat. L&apos;objectif
                  n&apos;était pas de créer un générateur de texte de plus, mais
                  un outil de production de contenu SEO industriel — précis,
                  fiable, multilingue — accessible à toute structure, du
                  solopreneur à la PME de 50 personnes.
                </p>
                <p>
                  Aujourd&apos;hui, Richard dirige depuis Londres un studio
                  entrepreneurial qui réunit plusieurs marques digitales
                  complémentaires : SEO-True pour le contenu SEO IA, Vocalis
                  pour la voix et l&apos;automatisation, Tesla-Mag pour le
                  média digital, et Master-Seller pour la formation en
                  marketing digital. Cette architecture multi-projets lui permet
                  de tester en conditions réelles les outils qu&apos;il
                  développe, et d&apos;affiner SEO-True selon les besoins
                  concrets du terrain.
                </p>
                <p>
                  Sa vision pour SEO-True est simple : dans un monde où les
                  moteurs de recherche et les IA génératives citent de plus en
                  plus les sources avec autorité, seules les marques qui
                  publient régulièrement du contenu substantiel et expert
                  survivront. SEO-True est l&apos;outil qui leur permet de le
                  faire — sans compromis sur la qualité, sans exploser les
                  budgets.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Ce qui nous differencie */}
        <h2 className="mb-4 mt-8 sm:mt-10 text-xl sm:text-2xl font-semibold">
          Ce qui nous différencie
        </h2>
        <ul className="list-disc space-y-3 pl-6 text-gray-300">
          <li>
            <strong className="text-white">IA de pointe</strong> : nos modèles
            sont entraînés pour produire du contenu SEO-friendly, structuré et
            pertinent
          </li>
          <li>
            <strong className="text-white">Multi-niches</strong> : nous couvrons
            plus de 15 secteurs d&apos;activité différents
          </li>
          <li>
            <strong className="text-white">Multi-langues</strong> : contenus
            générés dans plusieurs langues pour toucher une audience
            internationale
          </li>
          <li>
            <strong className="text-white">Simplicité</strong> : une interface
            intuitive qui ne nécessite aucune compétence technique
          </li>
          <li>
            <strong className="text-white">Rapidité</strong> : articles générés
            en quelques minutes, pas en quelques jours
          </li>
        </ul>

        {/* Contact */}
        <h2 className="mb-4 mt-8 sm:mt-10 text-xl sm:text-2xl font-semibold">Nous contacter</h2>
        <p className="text-gray-300">
          Une question, une suggestion ou une demande de partenariat ?
          Écrivez-nous à :{" "}
          <a
            href="mailto:contact@seo-true.com"
            className="text-blue-400 underline hover:text-blue-300"
          >
            contact@seo-true.com
          </a>
        </p>

        <EcosystemCrosslinks />
      </section>
      <Footer />
    </main>
  )
}
