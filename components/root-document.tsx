import PortfolioMotionScript from "next/script";
import "./portfolio-motion.css";
import type { Metadata } from "next"
import Script from "next/script"
import { Geist, Geist_Mono } from "next/font/google"
import { ClerkProvider } from "@clerk/nextjs"
import "@/app/globals.css"
import CookieBanner from "@/components/CookieBanner"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const siteMetadata: Metadata = {
  metadataBase: new URL("https://seo-true.com"),
  title: "SEO-True — Articles SEO Haute Autorité générés par IA",
  description:
    "Générez des articles SEO haute autorité en 2 min avec l'IA. Publiés sur domaines DA 40-60+, backlinks inclus. Pour blogueurs, e-commerçants et agences SEO.",
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "SEO-True | Articles SEO IA publiés sur DA 40-60+",
    description: "Créez des articles SEO de qualité premium publiés sur des domaines DA 40-60+. Backlinks, trafic, revenus — en automatique.",
    type: "website",
    url: "https://seo-true.com",
    siteName: "SEO-True",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SEO-True — Articles SEO IA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO-True — Articles SEO Haute Autorité par IA",
    description: "Générez des articles SEO publiés sur des domaines DA 40-60+. Backlinks inclus.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://seo-true.com",
    languages: {
      "fr": "https://seo-true.com",
      "x-default": "https://seo-true.com",
    },
  },
}

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://seo-true.com/#org",
  name: "SEO-True",
  url: "https://seo-true.com",
  logo: { "@type": "ImageObject", url: "https://seo-true.com/og-image.png", width: 1200, height: 630 },
  image: "https://seo-true.com/og-image.png",
  description: "Plateforme de génération d'articles SEO haute autorité par intelligence artificielle. Publiés sur domaines DA 40-60+.",
  foundingDate: "2025",
  areaServed: ["FR", "CH", "BE", "CA", "US", "GB"],
  knowsLanguage: ["fr", "en"],
  sameAs: [
    "https://www.linkedin.com/company/seo-true",
    "https://x.com/seotrue",
    "https://www.vocalis.pro",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "contact@seo-true.com",
    availableLanguage: ["French", "English"],
  },
}

const appSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://seo-true.com/#app",
  name: "SEO-True",
  url: "https://seo-true.com",
  description: "AI-powered SEO article generator that publishes high-authority content on DA 40-60+ domains with built-in backlinks.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  image: "https://seo-true.com/og-image.png",
  featureList: "AI article generation, High-authority backlinks, DA 40-60+ domains, Auto-publishing, SEO optimization, Multilingual support",
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://seo-true.com/#website",
  name: "SEO-True",
  url: "https://seo-true.com",
  inLanguage: ["fr", "en"],
}

export default function RootDocument({ children, lang }: { children: React.ReactNode; lang: "fr" | "en" | "de" | "nl" | "es" }) {
  return (
    <ClerkProvider>
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <body className="min-h-full bg-black">
        <Script id="consent-init" strategy="beforeInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          var _c = (typeof localStorage !== 'undefined') ? localStorage.getItem('st_cookies') : null;
          gtag('consent', 'default', { analytics_storage: _c === 'accepted' ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', wait_for_update: 500 });
        `}</Script>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-GLPK1L2ZLF" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-GLPK1L2ZLF', {
            send_page_view: _c === 'accepted',
            linker: { domains: ['seo-true.com', 'vocalis.pro', 'vocalis.blog'] }
          });
        `}</Script>
        <Script id="ga4-lead-conversion-tracking" strategy="afterInteractive">{`
          (function(){if(window.__ga4LeadTrackingInstalled)return;window.__ga4LeadTrackingInstalled=true;function send(n,p){if(typeof window.gtag!=='function')return;window.gtag('event',n,Object.assign({event_category:'lead',event_label:location.pathname,page_location:location.href},p||{}));}document.addEventListener('submit',function(e){var f=e.target;if(!f||f.tagName!=='FORM')return;var id=(f.id||f.getAttribute('name')||f.className||'form').toString();send('qualify_lead',{event_label:id,method:/newsletter/i.test(id)?'newsletter':'form'});},true);document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a'):null;if(!a)return;var h=a.getAttribute('href')||'';if(/wa\\.me|whatsapp/i.test(h)){send('close_convert_lead',{event_label:'whatsapp_click',method:'whatsapp'});}else if(/^tel:/i.test(h)){send('qualify_lead',{event_label:'phone_click',method:'phone'});}else if(/^mailto:/i.test(h)){send('qualify_lead',{event_label:'email_click',method:'email'});}else if(/contact|rdv|devis|quote|demo|booking|cal\\.com|calendly/i.test(h)){send('qualify_lead',{event_label:'contact_click',method:'contact'});}},true);})();
        `}</Script>
        {children}
        <CookieBanner />
        <a
          href="https://wa.me/41799394222"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter via WhatsApp"
          className="wa-float-btn"
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            zIndex: 9999,
            width: "70px",
            height: "70px",
            borderRadius: "50%",
            background: "#25D366",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 16px rgba(37,211,102,0.45)",
            transition: "transform 0.2s",
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="30" height="30" fill="white">
            <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.832 6.506L4 29l7.695-1.812A11.94 11.94 0 0 0 16 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10a9.94 9.94 0 0 1-5.07-1.383l-.36-.217-4.57 1.076 1.1-4.45-.234-.373A9.94 9.94 0 0 1 6 15c0-5.523 4.477-10 10-10zm-3.16 4.5c-.2 0-.52.075-.794.375-.274.3-1.045 1.02-1.045 2.488s1.07 2.887 1.22 3.087c.15.2 2.09 3.188 5.07 4.35 2.98 1.163 2.98.775 3.52.725s1.74-.7 1.987-1.375.247-1.25.173-1.375c-.075-.125-.274-.2-.574-.35-.3-.15-1.74-.862-2.012-.962-.274-.1-.473-.15-.673.15-.2.3-.773.962-.948 1.162-.175.2-.35.225-.648.075-.3-.15-1.265-.466-2.41-1.487-.89-.795-1.492-1.775-1.667-2.075-.175-.3-.019-.462.132-.61.135-.132.3-.35.45-.524.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.673-1.62-.923-2.212-.243-.578-.49-.5-.673-.51-.175-.008-.374-.01-.574-.01z"/>
          </svg>
        </a>
      <PortfolioMotionScript id="portfolio-motion" src="/portfolio-motion.js" strategy="afterInteractive" data-portfolio-site="seo-true.com" data-portfolio-kind="formulaire" />
</body>
    </html>
    </ClerkProvider>
  )
}
