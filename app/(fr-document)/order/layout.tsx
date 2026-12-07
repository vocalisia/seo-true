import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Commander | SEO-True — Articles SEO Haute Autorité par IA",
  description:
    "Finalisez votre commande SEO-True. Choisissez votre plan, renseignez vos informations et accédez à vos articles SEO haute autorité générés par IA en quelques minutes.",
  alternates: {
    canonical: "https://seo-true.com/order",
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Commander | SEO-True — Articles SEO Haute Autorité par IA",
    description:
      "Choisissez votre plan SEO-True et accédez à vos articles SEO haute autorité générés par IA.",
    url: "https://seo-true.com/order",
    siteName: "SEO-True",
    type: "website",
    locale: "fr_FR",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Commander SEO-True — Plans SEO IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commander | SEO-True — Articles SEO Haute Autorité par IA",
    description:
      "Choisissez votre plan SEO-True et accédez à vos articles SEO haute autorité générés par IA.",
    images: ["/og-image.png"],
  },
}

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
