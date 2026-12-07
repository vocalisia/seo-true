import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import Script from "next/script"
import { Award, TrendingUp, Globe, FileText, BarChart2, ShieldCheck, Users } from "lucide-react"
import { getAllArticles } from "@/lib/articles"
import { Navbar } from "@/components/landing/Navbar"
import { Footer } from "@/components/landing/Footer"
import { EcosystemCrosslinks } from "@/components/EcosystemCrosslinks"

export const metadata: Metadata = {
  title: "Richard Cohen — Expert SEO & IA (10+ ans) | Auteur SEO-True",
  description:
    "Richard Cohen, fondateur SEO-True : 10+ ans d'expérience SEO, portefeuille DA 40+ (7 sites actifs), 116+ articles publiés. Stratégies SEO IA, automatisation contenu, link building.",
  alternates: {
    canonical: "https://seo-true.com/auteur/richard-cohen",
  },
  openGraph: {
    title: "Richard Cohen — Expert SEO & IA (10+ ans) | Auteur SEO-True",
    description:
      "Fondateur SEO-True. 10+ ans SEO. 7 domaines DA 40+. 116+ articles. Expert IA + automatisation contenu.",
    url: "https://seo-true.com/auteur/richard-cohen",
    siteName: "SEO-True",
    type: "profile",
    images: [{ url: "https://seo-true.com/richard-cohen.svg", width: 400, height: 400, alt: "Richard Cohen" }],
  },
}

const VAULT_ECOSYSTEM_URLS = [
  "https://vocalis.pro",
  "https://trustly-ai.com",
  "https://master-seller.fr",
  "https://tesla-mag.ch",
]

const ITEMS_PER_PAGE = 30

export default function AuthorPage() {
  const articles = getAllArticles()
  const totalPages = Math.ceil(articles.length / ITEMS_PER_PAGE)
  const paged = articles.slice(0, ITEMS_PER_PAGE)

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://seo-true.com#richard-cohen",
    name: "Richard Cohen",
    jobTitle: "Fondateur & CEO",
    url: "https://seo-true.com/auteur/richard-cohen",
    image: "https://seo-true.com/richard-cohen.svg",
    sameAs: [
      "https://www.linkedin.com/in/richard-cohen-vault369/",
      ...VAULT_ECOSYSTEM_URLS,
    ],
    knowsAbout: [
      "Search Engine Optimization",
      "AI Content Strategy",
      "Digital Marketing",
      "Link Building",
      "Technical SEO",
      "SaaS Marketing",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Experience",
        name: "10+ years SEO & Digital Marketing",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Portfolio",
        name: "Domain Authority 40+ portfolio — 7 active sites",
      },
    ],
    worksFor: {
      "@type": "Organization",
      "@id": "https://seo-true.com#org",
      name: "SEO-True",
      url: "https://seo-true.com",
      subOrganization: [
        { "@type": "Organization", name: "Vocalis", url: "https://vocalis.pro" },
        { "@type": "Organization", name: "Trustly-AI", url: "https://trustly-ai.com" },
        { "@type": "Organization", name: "Master-Seller", url: "https://master-seller.fr" },
        { "@type": "Organization", name: "Tesla-Mag", url: "https://tesla-mag.ch" },
      ],
    },
  }

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": "https://seo-true.com/auteur/richard-cohen#profilepage",
    name: "Richard Cohen — Articles SEO & IA",
    url: "https://seo-true.com/auteur/richard-cohen",
    datePublished: "2025-01-01",
    dateModified: "2026-05-28",
    about: { "@id": "https://seo-true.com#richard-cohen" },
    mainEntity: { "@id": "https://seo-true.com#richard-cohen" },
  }

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Articles par Richard Cohen",
    url: "https://seo-true.com/auteur/richard-cohen",
    numberOfItems: articles.length,
    itemListElement: paged.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://seo-true.com/blog/${a.slug}`,
      name: a.title,
    })),
  }

  return (
    <main className="bg-black">
      <Script
        id="schema-person-author"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Script
        id="schema-profilepage"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <Script
        id="schema-itemlist"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <Navbar />

      <section className="mx-auto max-w-4xl px-6 py-24 text-white">
        <Link
          href="/blog"
          className="mb-8 inline-block text-sm text-gray-400 hover:text-white transition"
        >
          &larr; Retour au blog
        </Link>

        {/* Trust signals */}
        <div className="mb-10 border border-indigo-500/30 bg-indigo-950/20 rounded-xl p-6">
          <h2 className="text-sm font-bold text-indigo-300 uppercase tracking-wider mb-4">
            Pourquoi me faire confiance
          </h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            <li className="flex items-start gap-3 text-sm text-gray-300">
              <TrendingUp size={15} className="text-indigo-400 flex-shrink-0 mt-0.5" />
              <span>10+ ans d&apos;expérience en SEO &amp; marketing digital</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-300">
              <Globe size={15} className="text-indigo-400 flex-shrink-0 mt-0.5" />
              <span>7 domaines actifs en production — Domain Authority 40+</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-300">
              <FileText size={15} className="text-indigo-400 flex-shrink-0 mt-0.5" />
              <span>116+ articles SEO publiés sur seo-true.com</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-300">
              <BarChart2 size={15} className="text-indigo-400 flex-shrink-0 mt-0.5" />
              <span>Stratégies SEO IA appliquées sur portefeuille multi-niche</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-300">
              <Award size={15} className="text-indigo-400 flex-shrink-0 mt-0.5" />
              <span>Bas&eacute; &agrave; Londres, UK — &eacute;cosyst&egrave;me 4 marques</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-300">
              <ShieldCheck size={15} className="text-indigo-400 flex-shrink-0 mt-0.5" />
              <span>Contenu vérifié &amp; mis à jour régulièrement selon les guidelines Google E-E-A-T</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-300">
              <Users size={15} className="text-indigo-400 flex-shrink-0 mt-0.5" />
              <span>Accompagnement de +50 clients en stratégie contenu IA &amp; SEO</span>
            </li>
          </ul>
        </div>

        {/* Author header */}
        <div className="flex flex-col sm:flex-row items-start gap-6 mb-12">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-700 flex-shrink-0">
            <Image
              src="/richard-cohen.svg"
              alt="Richard Cohen"
              width={80}
              height={80}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-1">Articles par Richard Cohen</h1>
            <p className="text-indigo-400 text-sm font-medium mb-3">
              Fondateur SEO-True &middot; SEO &amp; AI Strategist
            </p>
            {/* Bio courte */}
            <p className="text-gray-300 text-sm leading-relaxed max-w-2xl">
              Richard Cohen cumule plus de 10 ans d&apos;experience en SEO et marketing digital.
              Fondateur de SEO-True, il developpe des solutions IA pour automatiser la
              creation de contenu, la prospection et la visibilite web. Il dirige un
              ecosysteme de marques complementaires (Vocalis, Trustly-AI, Master-Seller,
              Tesla-Mag) depuis Londres.{" "}
              <Link href="/a-propos" className="text-indigo-400 hover:text-indigo-300 underline">
                Lire la bio complete &rarr;
              </Link>
            </p>
            <div className="mt-3 flex gap-4">
              <a
                href="https://www.linkedin.com/in/richard-cohen-vault369/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-400 hover:text-white underline transition"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Article count */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            {articles.length} article{articles.length > 1 ? "s" : ""} publi&eacute;{articles.length > 1 ? "s" : ""}
          </h2>
          {totalPages > 1 && (
            <span className="text-sm text-gray-400">
              Page 1 / {totalPages}
            </span>
          )}
        </div>

        {/* Article list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {paged.map((a) => (
            <Link
              key={a.id}
              href={`/blog/${a.slug}`}
              className="group block bg-white/[0.03] border border-white/10 rounded-xl p-5 hover:border-indigo-500/50 transition"
            >
              <span className="text-xs text-indigo-400 uppercase tracking-wider">
                {a.category}
              </span>
              <h3 className="text-white font-semibold mt-1 group-hover:text-indigo-300 transition line-clamp-2">
                {a.title}
              </h3>
              <p className="text-gray-500 text-sm mt-2 line-clamp-2">{a.meta}</p>
              <span className="text-gray-600 text-xs mt-3 block">{a.date}</span>
            </Link>
          ))}
        </div>

        {/* Pagination note */}
        {totalPages > 1 && (
          <p className="mt-8 text-center text-sm text-gray-500">
            Affichage des {paged.length} premiers articles sur {articles.length}.{" "}
            <Link href="/blog" className="text-indigo-400 hover:underline">
              Voir tous les articles &rarr;
            </Link>
          </p>
        )}

        <EcosystemCrosslinks />
      </section>

      <Footer />
    </main>
  )
}
