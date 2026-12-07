import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/landing/Navbar"
import { Footer } from "@/components/landing/Footer"

export const metadata: Metadata = {
  title: "Politique de Confidentialite | SEO-True",
  description:
    "Politique de confidentialite de SEO-True. Decouvrez comment nous collectons, utilisons et protegeons vos donnees personnelles conformement au RGPD.",
  alternates: {
    canonical: "https://seo-true.com/politique-de-confidentialite",
  },
}

export default function PolitiqueDeConfidentialite() {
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

        <h1 className="mb-12 text-4xl font-bold">
          Politique de Confidentialité
        </h1>

        <p className="mb-8 text-gray-300">
          La présente politique de confidentialité décrit la manière dont{" "}
          <strong className="text-white">VAULT 369 LTD</strong> (ci-après
          &laquo;&nbsp;SEO-True&nbsp;&raquo;) collecte, utilise et protège les
          données personnelles des utilisateurs du site{" "}
          <strong className="text-white">seo-true.com</strong>, conformément
          au Règlement Général sur la Protection des Données (RGPD).
        </p>

        {/* Responsable du traitement */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          1. Responsable du traitement
        </h2>
        <div className="space-y-1 text-gray-300">
          <p>
            <strong className="text-white">VAULT 369 LTD</strong>
          </p>
          <p>Email : contact@seo-true.com</p>
          <p>Site web : seo-true.com</p>
        </div>

        {/* Donnees collectees */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          2. Données collectées
        </h2>
        <p className="mb-4 text-gray-300">
          Nous collectons les catégories de données suivantes :
        </p>
        <ul className="list-disc space-y-2 pl-6 text-gray-300">
          <li>
            <strong className="text-white">Données d&apos;identification</strong>{" "}
            : nom, prénom, adresse email (lors de l&apos;inscription via Clerk)
          </li>
          <li>
            <strong className="text-white">Données de paiement</strong> :
            informations de carte bancaire traitées de manière sécurisée par
            Stripe (nous ne stockons pas vos données bancaires)
          </li>
          <li>
            <strong className="text-white">Données d&apos;usage</strong> :
            pages visitées, durée de session, actions effectuées sur la
            plateforme (via Google Analytics 4)
          </li>
          <li>
            <strong className="text-white">Données techniques</strong> :
            adresse IP, type de navigateur, système d&apos;exploitation
          </li>
        </ul>

        {/* Finalites du traitement */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          3. Finalités du traitement
        </h2>
        <ul className="list-disc space-y-2 pl-6 text-gray-300">
          <li>Fournir et améliorer nos services de génération de contenu SEO</li>
          <li>Gérer votre compte utilisateur et votre abonnement</li>
          <li>Traiter les paiements de manière sécurisée</li>
          <li>Analyser l&apos;utilisation du site pour améliorer l&apos;expérience utilisateur</li>
          <li>Communiquer avec vous concernant votre compte ou nos services</li>
          <li>Respecter nos obligations légales</li>
        </ul>

        {/* Base legale */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          4. Base légale du traitement
        </h2>
        <ul className="list-disc space-y-2 pl-6 text-gray-300">
          <li>
            <strong className="text-white">Exécution du contrat</strong> :
            traitement nécessaire à la fourniture de nos services
          </li>
          <li>
            <strong className="text-white">Consentement</strong> : cookies
            analytiques et communications marketing
          </li>
          <li>
            <strong className="text-white">Intérêt légitime</strong> :
            amélioration de nos services et sécurité de la plateforme
          </li>
        </ul>

        {/* Sous-traitants et tiers */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          5. Sous-traitants et services tiers
        </h2>
        <p className="mb-4 text-gray-300">
          Vos données peuvent être partagées avec les prestataires suivants,
          dans le cadre strict de la fourniture de nos services :
        </p>
        <ul className="list-disc space-y-2 pl-6 text-gray-300">
          <li>
            <strong className="text-white">Stripe</strong> : traitement des
            paiements (certifié PCI-DSS)
          </li>
          <li>
            <strong className="text-white">Clerk</strong> : authentification et
            gestion des comptes utilisateurs
          </li>
          <li>
            <strong className="text-white">Vercel</strong> : hébergement de la
            plateforme
          </li>
          <li>
            <strong className="text-white">Google Analytics (GA4)</strong> :
            mesure d&apos;audience et analyse du trafic
          </li>
        </ul>
        <p className="mt-4 text-gray-300">
          Chacun de ces prestataires s&apos;engage à respecter les normes de
          protection des données applicables.
        </p>

        {/* Duree de conservation */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          6. Durée de conservation
        </h2>
        <p className="text-gray-300">
          Les données personnelles sont conservées pendant la durée de votre
          utilisation du service, puis pendant une durée maximale de 3 ans après
          la dernière activité sur votre compte. Les données de facturation sont
          conservées conformément aux obligations légales (10 ans).
        </p>

        {/* Droits des utilisateurs */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          7. Vos droits
        </h2>
        <p className="mb-4 text-gray-300">
          Conformément au RGPD, vous disposez des droits suivants :
        </p>
        <ul className="list-disc space-y-2 pl-6 text-gray-300">
          <li>
            <strong className="text-white">Droit d&apos;accès</strong> :
            obtenir une copie de vos données personnelles
          </li>
          <li>
            <strong className="text-white">Droit de rectification</strong> :
            corriger des données inexactes ou incomplètes
          </li>
          <li>
            <strong className="text-white">Droit de suppression</strong> :
            demander l&apos;effacement de vos données personnelles
          </li>
          <li>
            <strong className="text-white">Droit à la portabilité</strong> :
            recevoir vos données dans un format structuré et lisible
          </li>
          <li>
            <strong className="text-white">Droit d&apos;opposition</strong> :
            vous opposer au traitement de vos données à des fins de prospection
          </li>
          <li>
            <strong className="text-white">Droit à la limitation</strong> :
            limiter le traitement de vos données dans certains cas
          </li>
        </ul>
        <p className="mt-4 text-gray-300">
          Pour exercer ces droits, contactez-nous à :{" "}
          <a
            href="mailto:contact@seo-true.com"
            className="text-blue-400 underline hover:text-blue-300"
          >
            contact@seo-true.com
          </a>
        </p>

        {/* Securite */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          8. Sécurité des données
        </h2>
        <p className="text-gray-300">
          Nous mettons en oeuvre des mesures techniques et organisationnelles
          appropriées pour protéger vos données personnelles contre l&apos;accès
          non autorisé, la perte, la destruction ou l&apos;altération. Les
          connexions au site sont chiffrées via le protocole HTTPS.
        </p>

        {/* Transferts internationaux */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          9. Transferts internationaux
        </h2>
        <p className="text-gray-300">
          Certains de nos sous-traitants (Vercel, Stripe, Clerk, Google) peuvent
          traiter des données en dehors de l&apos;Espace Économique Européen.
          Ces transferts sont encadrés par des clauses contractuelles types
          approuvées par la Commission européenne ou par des mécanismes de
          certification adéquats.
        </p>

        {/* Modification */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">
          10. Modification de la politique
        </h2>
        <p className="text-gray-300">
          Nous nous réservons le droit de modifier la présente politique de
          confidentialité à tout moment. Toute modification sera publiée sur
          cette page avec une date de mise à jour. Nous vous invitons à
          consulter régulièrement cette page.
        </p>

        {/* Contact */}
        <h2 className="mb-4 mt-10 text-2xl font-semibold">11. Contact</h2>
        <p className="text-gray-300">
          Pour toute question relative à cette politique de confidentialité ou à
          vos données personnelles, contactez-nous à :{" "}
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
