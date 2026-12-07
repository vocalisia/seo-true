import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/landing/Navbar"
import { Footer } from "@/components/landing/Footer"

export const metadata: Metadata = {
  title: "Mentions Legales | SEO-True",
  description:
    "Mentions legales de SEO-True, plateforme de generation d'articles SEO par intelligence artificielle. VAULT 369 LTD, editeur du site seo-true.com. Hebergement Vercel.",
  alternates: {
    canonical: "https://seo-true.com/mentions-legales",
  },
}

export default function MentionsLegales() {
  return (
    <main className="bg-black">
      <Navbar />
      <section className="mx-auto max-w-4xl px-6 py-24 text-white">
        <Link
          href="/"
          className="mb-8 inline-block text-sm text-gray-400 hover:text-white transition"
        >
          &larr; Retour à l&apos;accueil
        </Link>

        <h1 className="mb-12 text-4xl font-bold">Mentions Légales</h1>

        {/* Editeur */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          1. Éditeur du site
        </h2>
        <div className="space-y-1 text-gray-300">
          <p>
            Le site <strong className="text-white">seo-true.com</strong> est
            édité par :
          </p>
          <p>
            <strong className="text-white">VAULT 369 LTD</strong>
          </p>
          <p>Email : contact@seo-true.com</p>
          <p>Site web : seo-true.com</p>
        </div>

        {/* Directeur de publication */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          2. Directeur de la publication
        </h2>
        <p className="text-gray-300">
          Le directeur de la publication est le représentant légal de VAULT 369
          LTD.
        </p>

        {/* Hebergement */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">3. Hébergement</h2>
        <div className="space-y-1 text-gray-300">
          <p>Le site est hébergé par :</p>
          <p>
            <strong className="text-white">Vercel Inc.</strong>
          </p>
          <p>440 N Barranca Ave #4133, Covina, CA 91723, États-Unis</p>
          <p>Site web : vercel.com</p>
        </div>

        {/* Propriete intellectuelle */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          4. Propriété intellectuelle
        </h2>
        <p className="text-gray-300">
          L&apos;ensemble des contenus présents sur le site seo-true.com
          (textes, images, logos, icônes, logiciels, base de données) est
          protégé par les dispositions du Code de la propriété intellectuelle et
          par les conventions internationales. Toute reproduction, totale ou
          partielle, est strictement interdite sans autorisation préalable
          écrite de VAULT 369 LTD.
        </p>

        {/* Donnees personnelles */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          5. Données personnelles
        </h2>
        <p className="text-gray-300">
          Les données personnelles collectées sur ce site sont traitées
          conformément au Règlement Général sur la Protection des Données
          (RGPD). Pour en savoir plus, consultez notre{" "}
          <Link
            href="/politique-de-confidentialite"
            className="text-blue-400 underline hover:text-blue-300"
          >
            Politique de Confidentialité
          </Link>
          .
        </p>

        {/* Cookies */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">6. Cookies</h2>
        <p className="text-gray-300">
          Le site utilise des cookies à des fins de mesure d&apos;audience
          (Google Analytics) et de fonctionnement (authentification via Clerk).
          L&apos;utilisateur peut configurer son navigateur pour refuser les
          cookies. Le refus de cookies peut limiter l&apos;accès à certaines
          fonctionnalités du site.
        </p>

        {/* Limitation de responsabilite */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          7. Limitation de responsabilité
        </h2>
        <p className="text-gray-300">
          VAULT 369 LTD s&apos;efforce de fournir des informations exactes et à
          jour sur le site. Toutefois, elle ne peut garantir l&apos;exactitude,
          la complétude ou l&apos;actualité des informations diffusées. Les
          contenus générés par intelligence artificielle sont fournis à titre
          indicatif et ne sauraient engager la responsabilité de VAULT 369 LTD.
        </p>

        {/* Droit applicable */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          8. Droit applicable
        </h2>
        <p className="text-gray-300">
          Les présentes mentions légales sont régies par le droit applicable au
          siège de VAULT 369 LTD. Tout litige sera soumis à la compétence
          exclusive des tribunaux compétents.
        </p>

        {/* Contact */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">9. Contact</h2>
        <p className="text-gray-300">
          Pour toute question relative aux présentes mentions légales, vous
          pouvez nous contacter à l&apos;adresse :{" "}
          <a
            href="mailto:contact@seo-true.com"
            className="text-blue-400 underline hover:text-blue-300"
          >
            contact@seo-true.com
          </a>
        </p>

        <p className="mt-16 text-sm text-gray-500">
          Dernière mise à jour : mars 2026
        </p>
      </section>
      <Footer />
    </main>
  )
}
