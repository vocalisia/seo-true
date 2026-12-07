"use client"

import { Suspense, useState, useRef, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import type { GeoInfo } from "@/lib/geo"

/* ─── PLAN DEFINITIONS ─── */

type PlanType = "geo" | "seo"
type Lang = "fr" | "en" | "nl" | "de"

interface Plan {
  type: PlanType
  lang: Lang
  name: string
  desc: string
  price: string
  period: string
  emoji: string
  features: string[]
  stripeId: string
}

const PLANS: Record<string, Plan> = {
  // ── GEO-TAG (FR, EUR) ──
  "geo-5":  { type:"geo", lang:"fr", name:"Geo-Tag MICRO",    desc:"5 articles SEO géo-ciblés + 5 villes",   price:"49€",   period:"/mois", emoji:"📍", features:["5 articles SEO géo-ciblés","5 villes au choix","1 article unique par ville","Backlinks DA 40+ inclus","Maillage SEO local"], stripeId:"geo-5" },
  "geo-10": { type:"geo", lang:"fr", name:"Geo-Tag LOCAL",    desc:"10 articles SEO géo-ciblés + 10 villes", price:"69€",   period:"/mois", emoji:"📍", features:["10 articles SEO géo-ciblés","10 villes au choix","1 article unique par ville","Backlinks DA 45+ inclus","Maillage SEO local"], stripeId:"geo-10" },
  "geo-30": { type:"geo", lang:"fr", name:"Geo-Tag RÉGIONAL", desc:"30 articles SEO géo-ciblés + 30 villes", price:"149€",  period:"/mois", emoji:"📍", features:["30 articles SEO géo-ciblés","30 villes au choix","1 article unique par ville","Backlinks DA 50+ inclus","Maillage SEO local + national"], stripeId:"geo-30" },
  "geo-60": { type:"geo", lang:"fr", name:"Geo-Tag NATIONAL", desc:"60 articles SEO géo-ciblés + 60 villes", price:"299€",  period:"/mois", emoji:"📍", features:["60 articles SEO géo-ciblés","60 villes au choix","1 article unique par ville","Backlinks DA 55+ inclus","Couverture nationale complète"], stripeId:"geo-60" },
  // ── GEO-TAG (EN, USD) ──
  "geo-5-en":  { type:"geo", lang:"en", name:"Geo-Tag MICRO",    desc:"5 geo-targeted SEO articles + 5 cities",   price:"$49",  period:"/month", emoji:"📍", features:["5 geo-targeted SEO articles","5 cities of your choice","1 unique article per city","DA 40+ backlinks included","Local SEO interlinking"], stripeId:"geo-5" },
  "geo-10-en": { type:"geo", lang:"en", name:"Geo-Tag LOCAL",    desc:"10 geo-targeted SEO articles + 10 cities", price:"$69",  period:"/month", emoji:"📍", features:["10 geo-targeted SEO articles","10 cities of your choice","1 unique article per city","DA 45+ backlinks included","Local SEO interlinking"], stripeId:"geo-10" },
  "geo-30-en": { type:"geo", lang:"en", name:"Geo-Tag REGIONAL", desc:"30 geo-targeted SEO articles + 30 cities", price:"$149", period:"/month", emoji:"📍", features:["30 geo-targeted SEO articles","30 cities of your choice","1 unique article per city","DA 50+ backlinks included","Local + national SEO mesh"], stripeId:"geo-30" },
  "geo-60-en": { type:"geo", lang:"en", name:"Geo-Tag NATIONAL", desc:"60 geo-targeted SEO articles + 60 cities", price:"$299", period:"/month", emoji:"📍", features:["60 geo-targeted SEO articles","60 cities of your choice","1 unique article per city","DA 55+ backlinks included","Full English-speaking coverage"], stripeId:"geo-60" },
  // ── GEO-TAG (NL, EUR) ──
  "geo-5-nl":  { type:"geo", lang:"nl", name:"Geo-Tag MICRO",    desc:"5 geo-gerichte SEO-artikelen + 5 steden",   price:"49€",  period:"/maand", emoji:"📍", features:["5 geo-gerichte SEO-artikelen","5 steden naar keuze","1 uniek artikel per stad","DA 40+ backlinks inbegrepen","Lokale SEO-interlinking"], stripeId:"geo-5" },
  "geo-10-nl": { type:"geo", lang:"nl", name:"Geo-Tag LOCAL",    desc:"10 geo-gerichte SEO-artikelen + 10 steden", price:"69€",  period:"/maand", emoji:"📍", features:["10 geo-gerichte SEO-artikelen","10 steden naar keuze","1 uniek artikel per stad","DA 45+ backlinks inbegrepen","Lokale SEO-interlinking"], stripeId:"geo-10" },
  "geo-30-nl": { type:"geo", lang:"nl", name:"Geo-Tag RÉGIONAL", desc:"30 geo-gerichte SEO-artikelen + 30 steden", price:"149€", period:"/maand", emoji:"📍", features:["30 geo-gerichte SEO-artikelen","30 steden naar keuze","1 uniek artikel per stad","DA 50+ backlinks inbegrepen","Lokale + nationale SEO-interlinking"], stripeId:"geo-30" },
  "geo-60-nl": { type:"geo", lang:"nl", name:"Geo-Tag NATIONAL", desc:"60 geo-gerichte SEO-artikelen + 60 steden", price:"299€", period:"/maand", emoji:"📍", features:["60 geo-gerichte SEO-artikelen","60 steden naar keuze","1 uniek artikel per stad","DA 55+ backlinks inbegrepen","Volledige nationale dekking"], stripeId:"geo-60" },
  // ── GEO-TAG (CH, CHF) ──
  "geo-5-ch":  { type:"geo", lang:"fr", name:"Geo-Tag MICRO",    desc:"5 articles SEO géo-ciblés + 5 villes",   price:"CHF 49",   period:"/mois", emoji:"📍", features:["5 articles SEO géo-ciblés","5 villes au choix","1 article unique par ville","Backlinks DA 40+ inclus","Maillage SEO local"], stripeId:"price_1Tb1ptBJD1Ga5lmqJkFmeDK4" },
  "geo-10-ch": { type:"geo", lang:"fr", name:"Geo-Tag LOCAL",    desc:"10 articles SEO géo-ciblés + 10 villes", price:"CHF 69",   period:"/mois", emoji:"📍", features:["10 articles SEO géo-ciblés","10 villes au choix","1 article unique par ville","Backlinks DA 45+ inclus","Maillage SEO local"], stripeId:"price_1Tb1ptBJD1Ga5lmqhWxxq55W" },
  "geo-30-ch": { type:"geo", lang:"fr", name:"Geo-Tag RÉGIONAL", desc:"30 articles SEO géo-ciblés + 30 villes", price:"CHF 149",  period:"/mois", emoji:"📍", features:["30 articles SEO géo-ciblés","30 villes au choix","1 article unique par ville","Backlinks DA 50+ inclus","Maillage SEO local + national"], stripeId:"price_1Tb1ptBJD1Ga5lmqrRim4xKA" },
  "geo-60-ch": { type:"geo", lang:"fr", name:"Geo-Tag NATIONAL", desc:"60 articles SEO géo-ciblés + 60 villes", price:"CHF 299",  period:"/mois", emoji:"📍", features:["60 articles SEO géo-ciblés","60 villes au choix","1 article unique par ville","Backlinks DA 55+ inclus","Couverture nationale complète"], stripeId:"price_1Tb1puBJD1Ga5lmq2QpYQCTs" },
  // ── GEO-TAG (DE, EUR) ──
  "geo-5-de":  { type:"geo", lang:"de", name:"Geo-Tag MICRO",    desc:"5 geo-gezielte SEO-Artikel + 5 Städte",   price:"49€",  period:"/Monat", emoji:"📍", features:["5 geo-gezielte SEO-Artikel","5 Städte nach Wahl","1 einzigartiger Artikel pro Stadt","DA 40+ Backlinks inklusive","Lokale SEO-Verlinkung"], stripeId:"geo-5" },
  "geo-10-de": { type:"geo", lang:"de", name:"Geo-Tag LOCAL",    desc:"10 geo-gezielte SEO-Artikel + 10 Städte", price:"69€",  period:"/Monat", emoji:"📍", features:["10 geo-gezielte SEO-Artikel","10 Städte nach Wahl","1 einzigartiger Artikel pro Stadt","DA 45+ Backlinks inklusive","Lokale SEO-Verlinkung"], stripeId:"geo-10" },
  "geo-30-de": { type:"geo", lang:"de", name:"Geo-Tag RÉGIONAL", desc:"30 geo-gezielte SEO-Artikel + 30 Städte", price:"149€", period:"/Monat", emoji:"📍", features:["30 geo-gezielte SEO-Artikel","30 Städte nach Wahl","1 einzigartiger Artikel pro Stadt","DA 50+ Backlinks inklusive","Lokale + nationale SEO-Verlinkung"], stripeId:"geo-30" },
  "geo-60-de": { type:"geo", lang:"de", name:"Geo-Tag NATIONAL", desc:"60 geo-gezielte SEO-Artikel + 60 Städte", price:"299€", period:"/Monat", emoji:"📍", features:["60 geo-gezielte SEO-Artikel","60 Städte nach Wahl","1 einzigartiger Artikel pro Stadt","DA 55+ Backlinks inklusive","Vollständige nationale Abdeckung"], stripeId:"geo-60" },
  // ── SEO ARTICLES (FR, EUR) ──
  "seo-micro-fr":    { type:"seo", lang:"fr", name:"Micro",    desc:"5 articles SEO/mois pour démarrer",                price:"17€",    period:"/mois",     emoji:"⚡", features:["5 articles SEO/mois","1 niche","Backlinks DA 35+","Publication sous 48h"], stripeId:"price_1TINUjBJD1Ga5lmqvbjW63Po" },
  "seo-pro-fr":      { type:"seo", lang:"fr", name:"Pro",      desc:"30 articles SEO/mois sur domaines haute autorité", price:"47€",    period:"/mois",     emoji:"🚀", features:["30 articles/mois","Toutes les niches","Backlinks DA 40+","Publication en 24h","Liens vers votre site","Support prioritaire"], stripeId:"price_1TINUhBJD1Ga5lmqTi1ySHEI" },
  "seo-agency-fr":   { type:"seo", lang:"fr", name:"Agency",   desc:"100 articles SEO/mois + white-label + API",       price:"147€",   period:"/mois",     emoji:"🏢", features:["100 articles/mois","Multi-niches illimité","Backlinks DA 60+","Publication en 1h","White-label","Accès API","Account manager"], stripeId:"price_1TINUiBJD1Ga5lmqSSLBBIUQ" },
  "seo-lifetime-fr": { type:"seo", lang:"fr", name:"Lifetime", desc:"Accès à vie — 30 articles/mois pour toujours",    price:"1 497€", period:" une fois", emoji:"♾️", features:["30 articles/mois à vie","Toutes les niches","Backlinks DA 50+","Mises à jour incluses","Communauté privée","Accès bêta features"], stripeId:"price_1TINUiBJD1Ga5lmqiTFTSX5f" },
  // ── SEO ARTICLES (EN, USD) ──
  "seo-starter-en":  { type:"seo", lang:"en", name:"Starter",  desc:"5 SEO articles to get started",                   price:"$19",    period:" one-time", emoji:"⚡", features:["5 SEO articles","1 niche","Basic backlinks","Published in 48h"], stripeId:"price_1TINUjBJD1Ga5lmqvbjW63Po" },
  "seo-pro-en":      { type:"seo", lang:"en", name:"Pro",      desc:"30 SEO articles/month on high-authority domains",  price:"$47",    period:"/month",    emoji:"🚀", features:["30 articles/month","All niches","DA 40+ backlinks","Published in 24h","Links to your site","Priority support"], stripeId:"price_1TINUkBJD1Ga5lmqbO95NWtQ" },
  "seo-agency-en":   { type:"seo", lang:"en", name:"Agency",   desc:"100 SEO articles/month + white-label + API",      price:"$147",   period:"/month",    emoji:"🏢", features:["100 articles/month","Unlimited multi-niche","DA 60+ backlinks","Published in 1h","White-label","API access","Account manager"], stripeId:"price_1TINUkBJD1Ga5lmqWAzJxRrw" },
  "seo-lifetime-en": { type:"seo", lang:"en", name:"Lifetime", desc:"Lifetime access — 15 articles/month forever",     price:"$1,497", period:" one-time", emoji:"♾️", features:["15 articles/month forever","All niches","DA 50+ backlinks","Updates included","Private community","Beta features access"], stripeId:"price_1TINUlBJD1Ga5lmqw2CVlDx6" },
  // ── SEO ARTICLES (NL, EUR) ──
  "seo-pro-nl":      { type:"seo", lang:"nl", name:"Pro",      desc:"30 SEO-artikelen/maand op hoogwaardige domeinen",  price:"47€",    period:"/maand",    emoji:"🚀", features:["30 artikelen/maand","Alle niches","DA 40+ backlinks","Gepubliceerd in 24u","Links naar uw site","Prioriteitsondersteuning"], stripeId:"price_1TINUhBJD1Ga5lmqTi1ySHEI" },
  "seo-agency-nl":   { type:"seo", lang:"nl", name:"Agency",   desc:"100 SEO-artikelen/maand + white-label + API",      price:"147€",   period:"/maand",    emoji:"🏢", features:["100 artikelen/maand","Onbeperkt multi-niche","DA 60+ backlinks","Gepubliceerd in 1u","White-label","API-toegang","Account manager"], stripeId:"price_1TINUiBJD1Ga5lmqSSLBBIUQ" },
  "seo-lifetime-nl": { type:"seo", lang:"nl", name:"Lifetime", desc:"Levenslange toegang — 30 artikelen/maand voor altijd", price:"1 497€", period:" eenmalig", emoji:"♾️", features:["30 artikelen/maand levenslang","Alle niches","DA 50+ backlinks","Updates inbegrepen","Privé community","Beta features toegang"], stripeId:"price_1TINUiBJD1Ga5lmqiTFTSX5f" },
  // ── SEO ARTICLES (CH, CHF) ──
  "seo-pro-ch":      { type:"seo", lang:"fr", name:"Pro",      desc:"30 articles SEO/mois sur domaines haute autorité", price:"CHF 47",    period:"/mois",     emoji:"🚀", features:["30 articles/mois","Toutes les niches","Backlinks DA 40+","Publication en 24h","Liens vers votre site","Support prioritaire"], stripeId:"price_1Tb1prBJD1Ga5lmqaGyvgQRU" },
  "seo-agency-ch":   { type:"seo", lang:"fr", name:"Agency",   desc:"100 articles SEO/mois + white-label + API",       price:"CHF 147",   period:"/mois",     emoji:"🏢", features:["100 articles/mois","Multi-niches illimité","Backlinks DA 60+","Publication en 1h","White-label","Accès API","Account manager"], stripeId:"price_1Tb1psBJD1Ga5lmqWK1l23CW" },
  "seo-lifetime-ch": { type:"seo", lang:"fr", name:"Lifetime", desc:"Accès à vie — 30 articles/mois pour toujours",    price:"CHF 1 497", period:" une fois", emoji:"♾️", features:["30 articles/mois à vie","Toutes les niches","Backlinks DA 50+","Mises à jour incluses","Communauté privée","Accès bêta features"], stripeId:"price_1Tb1psBJD1Ga5lmq7Ga4PgZc" },
  // ── SEO ARTICLES (DE, EUR) ──
  "seo-pro-de":      { type:"seo", lang:"de", name:"Pro",      desc:"30 SEO-Artikel/Monat auf hochautoritativen Domains", price:"47€",    period:"/Monat",    emoji:"🚀", features:["30 Artikel/Monat","Alle Nischen","DA 40+ Backlinks","Veröffentlicht in 24h","Links zu Ihrer Website","Prioritätssupport"], stripeId:"price_1TINUhBJD1Ga5lmqTi1ySHEI" },
  "seo-agency-de":   { type:"seo", lang:"de", name:"Agency",   desc:"100 SEO-Artikel/Monat + White-Label + API",         price:"147€",   period:"/Monat",    emoji:"🏢", features:["100 Artikel/Monat","Unbegrenzt Multi-Nische","DA 60+ Backlinks","Veröffentlicht in 1h","White-Label","API-Zugang","Account Manager"], stripeId:"price_1TINUiBJD1Ga5lmqSSLBBIUQ" },
  "seo-lifetime-de": { type:"seo", lang:"de", name:"Lifetime", desc:"Lebenslanger Zugang — 30 Artikel/Monat für immer",  price:"1 497€", period:" einmalig", emoji:"♾️", features:["30 Artikel/Monat auf Lebenszeit","Alle Nischen","DA 50+ Backlinks","Updates inklusive","Private Community","Beta-Features-Zugang"], stripeId:"price_1TINUiBJD1Ga5lmqiTFTSX5f" },
}

/* ─── NICHES ─── */

const NICHES_FR = [
  { icon:"🏠", label:"Immobilier" }, { icon:"🛒", label:"E-commerce" }, { icon:"💊", label:"Santé" },
  { icon:"💰", label:"Finance" }, { icon:"🤖", label:"Tech & IA" }, { icon:"✈️", label:"Voyage" },
  { icon:"👗", label:"Mode" }, { icon:"🍕", label:"Restauration" }, { icon:"🚗", label:"Auto" },
  { icon:"💪", label:"Sport" }, { icon:"⚖️", label:"Juridique" }, { icon:"🎓", label:"Formation" },
]
const NICHES_EN = [
  { icon:"🏠", label:"Real Estate" }, { icon:"🛒", label:"E-commerce" }, { icon:"💊", label:"Health" },
  { icon:"💰", label:"Finance" }, { icon:"🤖", label:"Tech & AI" }, { icon:"✈️", label:"Travel" },
  { icon:"👗", label:"Fashion" }, { icon:"🍕", label:"Restaurant" }, { icon:"🚗", label:"Automotive" },
  { icon:"💪", label:"Fitness" }, { icon:"⚖️", label:"Legal" }, { icon:"🎓", label:"Education" },
]
const NICHES_NL = [
  { icon:"🏠", label:"Vastgoed" }, { icon:"🛒", label:"E-commerce" }, { icon:"💊", label:"Gezondheid" },
  { icon:"💰", label:"Financiën" }, { icon:"🤖", label:"Tech & AI" }, { icon:"✈️", label:"Reizen" },
  { icon:"👗", label:"Mode" }, { icon:"🍕", label:"Horeca" }, { icon:"🚗", label:"Auto" },
  { icon:"💪", label:"Sport" }, { icon:"⚖️", label:"Juridisch" }, { icon:"🎓", label:"Onderwijs" },
]
const NICHES_DE = [
  { icon:"🏠", label:"Immobilien" }, { icon:"🛒", label:"E-Commerce" }, { icon:"💊", label:"Gesundheit" },
  { icon:"💰", label:"Finanzen" }, { icon:"🤖", label:"Tech & KI" }, { icon:"✈️", label:"Reisen" },
  { icon:"👗", label:"Mode" }, { icon:"🍕", label:"Gastronomie" }, { icon:"🚗", label:"Auto" },
  { icon:"💪", label:"Sport" }, { icon:"⚖️", label:"Rechtswesen" }, { icon:"🎓", label:"Bildung" },
]

/* ─── TRANSLATIONS ─── */

const T = {
  fr: {
    stepDone: "Plan choisi", step2: "Votre commande", step3: "Paiement",
    detailsTitle: "Détails de votre commande", step12: "Étape 1 / 2", step22: "Étape 2 / 2",
    company: "Nom de la société", companyPh: "Ex: Dupont Marketing SAS",
    email: "Votre email *", emailPh: "contact@masociete.fr",
    website: "Nom du site web *", websitePh: "Ex: mon-blog-seo.com",
    urlLabel: "URL du site", urlPh: "https://mon-blog-seo.com",
    niche: "Niche / Thématique *", nichePh: "Ou saisissez votre niche personnalisée...",
    cities: "Villes à cibler", citiesPh: "Tapez une ville et appuyez sur Entrée...",
    citiesHint: "Ex: Paris · Lyon · Marseille · Bordeaux",
    keywords: "Mots-clés principaux (optionnel)", keywordsPh: "Ex: avocat divorce Paris, consultant SEO Lyon...",
    articleTopics: "Sujets des articles (optionnel)", articleTopicsPh: "Ex: guide achat immobilier, meilleur CRM 2026...",
    targetAudience: "Audience cible", audiencePh: "Ex: PME françaises, particuliers, agences...",
    language: "Langue des articles", langFr: "Français", langEn: "Anglais", langBoth: "Les deux",
    paymentTitle: "Récapitulatif & paiement",
    recap: { company:"Société", site:"Site", niche:"Niche", cities:"Villes", articles:"Articles", total:"Total" },
    confirm: "Confirmer et payer",
    loading: "Redirection en cours...",
    errEmail: "Email requis", errNiche: "Choisissez une niche",
    errConnect: "Erreur de connexion",
    ssl: "SSL 256-bit", secure: "3D Secure", refund: "Remboursement 14j",
    securedBy: "Paiement sécurisé par",
  },
  en: {
    stepDone: "Plan chosen", step2: "Your order", step3: "Payment",
    detailsTitle: "Order details", step12: "Step 1 / 2", step22: "Step 2 / 2",
    company: "Company name", companyPh: "Ex: Acme Marketing Inc.",
    email: "Your email *", emailPh: "contact@mycompany.com",
    website: "Website name *", websitePh: "Ex: my-seo-blog.com",
    urlLabel: "Website URL", urlPh: "https://my-seo-blog.com",
    niche: "Niche / Industry *", nichePh: "Or type your custom niche...",
    cities: "Target cities", citiesPh: "Type a city and press Enter...",
    citiesHint: "Ex: New York · Los Angeles · Chicago · Miami",
    keywords: "Main keywords (optional)", keywordsPh: "Ex: real estate agent NYC, best CRM software...",
    articleTopics: "Article topics (optional)", articleTopicsPh: "Ex: home buying guide, best CRM 2026...",
    targetAudience: "Target audience", audiencePh: "Ex: small businesses, consumers, agencies...",
    language: "Article language", langFr: "French", langEn: "English", langBoth: "Both",
    paymentTitle: "Summary & payment",
    recap: { company:"Company", site:"Website", niche:"Niche", cities:"Cities", articles:"Articles", total:"Total" },
    confirm: "Confirm and pay",
    loading: "Redirecting...",
    errEmail: "Email required", errNiche: "Please select a niche",
    errConnect: "Connection error",
    ssl: "SSL 256-bit", secure: "3D Secure", refund: "14-day refund",
    securedBy: "Secured by",
  },
  nl: {
    stepDone: "Plan gekozen", step2: "Uw bestelling", step3: "Betaling",
    detailsTitle: "Details van uw bestelling", step12: "Stap 1 / 2", step22: "Stap 2 / 2",
    company: "Bedrijfsnaam", companyPh: "Bijv: Dupont Marketing BV",
    email: "Uw e-mail *", emailPh: "contact@mijnbedrijf.nl",
    website: "Website-naam *", websitePh: "Bijv: mijn-seo-blog.com",
    urlLabel: "Website-URL", urlPh: "https://mijn-seo-blog.com",
    niche: "Niche / Thema *", nichePh: "Of typ uw aangepaste niche...",
    cities: "Doelsteden", citiesPh: "Typ een stad en druk op Enter...",
    citiesHint: "Bijv: Amsterdam · Rotterdam · Utrecht · Den Haag",
    keywords: "Zoekwoorden (optioneel)", keywordsPh: "Bijv: makelaar Amsterdam, beste CRM...",
    articleTopics: "Artikelonderwerpen (optioneel)", articleTopicsPh: "Bijv: gids woning kopen, beste CRM 2026...",
    targetAudience: "Doelgroep", audiencePh: "Bijv: MKB, particulieren, marketingbureaus...",
    language: "Artikeltaal", langFr: "Frans", langEn: "Engels", langBoth: "Beide",
    paymentTitle: "Overzicht & betaling",
    recap: { company:"Bedrijf", site:"Website", niche:"Niche", cities:"Steden", articles:"Artikelen", total:"Totaal" },
    confirm: "Bevestigen en betalen",
    loading: "Doorsturen...",
    errEmail: "E-mail vereist", errNiche: "Selecteer een niche",
    errConnect: "Verbindingsfout",
    ssl: "SSL 256-bit", secure: "3D Secure", refund: "14 dagen terugbetaling",
    securedBy: "Beveiligd door",
  },
  de: {
    stepDone: "Plan gewählt", step2: "Ihre Bestellung", step3: "Zahlung",
    detailsTitle: "Details Ihrer Bestellung", step12: "Schritt 1 / 2", step22: "Schritt 2 / 2",
    company: "Firmenname", companyPh: "Bsp: Dupont Marketing GmbH",
    email: "Ihre E-Mail *", emailPh: "kontakt@meinefirma.de",
    website: "Website-Name *", websitePh: "Bsp: mein-seo-blog.com",
    urlLabel: "Website-URL", urlPh: "https://mein-seo-blog.com",
    niche: "Nische / Thema *", nichePh: "Oder geben Sie Ihre eigene Nische ein...",
    cities: "Zielstädte", citiesPh: "Stadt eingeben und Enter drücken...",
    citiesHint: "Bsp: Berlin · München · Hamburg · Köln",
    keywords: "Keywords (optional)", keywordsPh: "Bsp: Immobilienmakler Berlin, beste CRM...",
    articleTopics: "Artikelthemen (optional)", articleTopicsPh: "Bsp: Hauskauf-Leitfaden, beste CRM 2026...",
    targetAudience: "Zielgruppe", audiencePh: "Bsp: KMU, Privatkunden, Agenturen...",
    language: "Artikelsprache", langFr: "Französisch", langEn: "Englisch", langBoth: "Beide",
    paymentTitle: "Zusammenfassung & Zahlung",
    recap: { company:"Firma", site:"Website", niche:"Nische", cities:"Städte", articles:"Artikel", total:"Gesamt" },
    confirm: "Bestätigen und bezahlen",
    loading: "Weiterleitung...",
    errEmail: "E-Mail erforderlich", errNiche: "Bitte Nische auswählen",
    errConnect: "Verbindungsfehler",
    ssl: "SSL 256-Bit", secure: "3D Secure", refund: "14 Tage Rückerstattung",
    securedBy: "Gesichert durch",
  },
}

/* ─── SVG ICONS ─── */

function IconCheck({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function IconLock({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

function IconShield({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function IconRefresh({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="1 4 1 10 7 10" />
      <path d="M3.51 15a9 9 0 1 0 .49-3.51" />
    </svg>
  )
}

function IconLoader({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={`${className} animate-spin`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.2" />
      <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function IconX({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function IconMapPin({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function IconStar({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

/* ─── GLASS INPUT ─── */

function GlassInput({ id, label, value, onChange, placeholder, type = "text", required = false }: {
  id: string; label: string; value: string; onChange: (v: string) => void
  placeholder: string; type?: string; required?: boolean
}) {
  return (
    <div className="group">
      <label htmlFor={id} className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
        {label}
      </label>
      <input
        id={id} type={type} value={value} required={required}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3.5 bg-white/[0.06] border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 focus:bg-white/[0.08] outline-none transition-all duration-200"
      />
    </div>
  )
}

/* ─── ORDER CONTENT ─── */

function OrderContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const planId = searchParams.get("plan") || "geo-5"
  const langParam = (searchParams.get("lang") || "").toLowerCase()
  const zoneParam = searchParams.get("zone") || ""

  // ── Geo detection ────────────────────────────────────────────────────────────
  const [geo, setGeo] = useState<GeoInfo | null>(null)

  useEffect(() => {
    // Only auto-redirect if no explicit lang param in URL
    if (langParam) return
    fetch("/api/geo")
      .then(r => r.json())
      .then((g: GeoInfo) => {
        setGeo(g)
        const params = new URLSearchParams(searchParams.toString())
        params.set("lang", g.lang)
        if (g.priceZone === "chf") params.set("zone", "chf")
        router.replace(`/order?${params.toString()}`)
      })
      .catch(() => {/* keep default */})
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ── Plan resolution ──────────────────────────────────────────────────────────
  const basePlan = PLANS[planId] || PLANS["geo-5"]
  let plan = basePlan
  // CHF zone (Switzerland) → use -ch variant
  if (zoneParam === "chf") {
    const chKey = `${planId}-ch`
    if (PLANS[chKey]) plan = PLANS[chKey]
  } else if (langParam === "nl" || langParam === "de" || langParam === "en" || langParam === "fr") {
    const langKey = `${planId}-${langParam}`
    if (PLANS[langKey]) plan = PLANS[langKey]
    else if (basePlan.lang !== langParam) plan = { ...basePlan, lang: langParam as Lang }
  }
  const t = T[plan.lang]
  const niches = plan.lang === "fr" ? NICHES_FR : plan.lang === "nl" ? NICHES_NL : plan.lang === "de" ? NICHES_DE : NICHES_EN
  const isGeo = plan.type === "geo"

  // Currency symbol from geo (fallback to plan's own symbol based on lang)
  const detectedCountry = geo?.country ?? ""

  const [company, setCompany] = useState("")
  const [email, setEmail] = useState("")
  const [website, setWebsite] = useState("")
  const [url, setUrl] = useState("")
  const [niche, setNiche] = useState("")
  const [nicheCustom, setNicheCustom] = useState("")
  const [cities, setCities] = useState<string[]>([])
  const [cityInput, setCityInput] = useState("")
  const [keywords, setKeywords] = useState("")
  const [topics, setTopics] = useState("")
  const [audience, setAudience] = useState("")
  const [articleLang, setArticleLang] = useState<"fr" | "en" | "both">(plan.lang === "fr" ? "fr" : "en")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const cityRef = useRef<HTMLInputElement>(null)

  const effectiveNiche = nicheCustom || niche

  function addCity(city: string) {
    const trimmed = city.trim()
    if (trimmed && !cities.includes(trimmed)) setCities([...cities, trimmed])
    setCityInput("")
  }
  function removeCity(idx: number) { setCities(cities.filter((_, i) => i !== idx)) }

  async function handleSubmit() {
    if (!email) return setError(t.errEmail)
    if (!effectiveNiche) return setError(t.errNiche)
    setError("")
    setLoading(true)
    try {
      const meta: Record<string, string> = { company, email, website, url, niche: effectiveNiche, keywords }
      if (isGeo) meta.cities = cities.join(", ")
      else { meta.topics = topics; meta.audience = audience; meta.articleLang = articleLang }
      const res = await fetch("/api/checkout/public", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId: plan.stripeId,
          metadata: meta,
          lang: plan.lang,
          country: detectedCountry,
        }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
      else { setError(data.error || "Payment error"); setLoading(false) }
    } catch {
      setError(t.errConnect)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#050810] relative overflow-x-hidden">
      <style>{`
        @media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
        .glow-indigo{box-shadow:0 0 60px -10px rgba(99,102,241,.35)}
        .btn-glow:hover{box-shadow:0 0 40px -8px rgba(99,102,241,.6)}
        .glass-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);backdrop-filter:blur(12px)}
        .glass-input{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);transition:all .2s}
        .glass-input:focus{background:rgba(255,255,255,.08);border-color:rgba(99,102,241,.5);box-shadow:0 0 0 3px rgba(99,102,241,.15)}
      `}</style>

      {/* Ambient blobs */}
      <div className="fixed top-[-120px] left-[-80px] w-[500px] h-[500px] bg-indigo-600/[0.12] rounded-full blur-[130px] pointer-events-none" aria-hidden="true" />
      <div className="fixed bottom-[-80px] right-[-60px] w-[400px] h-[400px] bg-violet-600/[0.10] rounded-full blur-[110px] pointer-events-none" aria-hidden="true" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-900/[0.08] rounded-full blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center px-4 sm:px-6 lg:px-8 pt-8 pb-16">

        {/* Top bar */}
        <div className="w-full max-w-[1100px] flex items-center justify-between mb-10">
          <Link href="/" className="text-xl font-bold text-white tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 rounded cursor-pointer">
            SEO<span className="text-indigo-400">-True</span>
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <IconLock className="w-3 h-3 text-green-400" />
            <span>Paiement sécurisé</span>
          </div>
        </div>

        {/* Progress stepper */}
        <div className="flex items-center gap-2 mb-10">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center">
              <IconCheck className="w-3.5 h-3.5 text-green-400" />
            </div>
            <span className="text-green-400 text-xs font-medium hidden sm:block">{t.stepDone}</span>
          </div>
          <div className="w-12 h-px bg-gradient-to-r from-green-500/40 to-indigo-500/40" />
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-indigo-600 border border-indigo-400/40 flex items-center justify-center shadow-[0_0_12px_rgba(99,102,241,0.5)]">
              <span className="text-white text-xs font-bold">2</span>
            </div>
            <span className="text-white text-xs font-semibold hidden sm:block">{t.step2}</span>
          </div>
          <div className="w-12 h-px bg-white/10" />
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <span className="text-white/30 text-xs">3</span>
            </div>
            <span className="text-white/30 text-xs hidden sm:block">{t.step3}</span>
          </div>
        </div>

        {/* Main grid */}
        <div className="w-full max-w-[1100px] flex flex-col lg:flex-row gap-6 items-start">

          {/* ── LEFT: Plan summary card ─────────────────────────────── */}
          <aside className="lg:w-[320px] lg:sticky lg:top-8 flex-shrink-0 w-full">
            <div className="glass-card rounded-2xl p-6 glow-indigo">
              {/* Plan type badge */}
              <div className="inline-flex items-center gap-1.5 bg-indigo-500/15 border border-indigo-500/25 text-indigo-300 text-xs font-semibold px-3 py-1 rounded-full mb-5">
                {isGeo ? <IconMapPin className="w-3 h-3" /> : <IconCheck className="w-3 h-3" />}
                {isGeo ? "Géo-ciblage local" : "Articles SEO IA"}
              </div>

              <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold mb-1">Votre plan</p>
              <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">{plan.name}</h2>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">{plan.desc}</p>

              {/* Price */}
              <div className="mb-6 pb-6 border-b border-white/[0.07]">
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-5xl font-black text-white tracking-tight">{plan.price}</span>
                  <span className="text-slate-400 text-sm mb-1.5">{plan.period}</span>
                </div>
                {geo && (
                  <div className="inline-flex items-center gap-1.5 bg-white/[0.04] border border-white/[0.07] rounded-full px-2.5 py-1 text-xs text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    {geo.country} · {geo.priceZone === "usd" ? "USD" : geo.priceZone === "chf" ? "CHF" : "EUR"}
                  </div>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 text-indigo-400">
                      <IconCheck className="w-3 h-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Satisfaction guarantee */}
              <div className="flex items-center gap-2.5 bg-green-500/[0.08] border border-green-500/20 rounded-xl px-4 py-3 text-green-400 text-xs font-medium">
                <IconShield className="w-4 h-4 flex-shrink-0" />
                Satisfait ou remboursé 14 jours
              </div>

              {/* Social proof */}
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <div className="flex">
                  {[0,1,2,3,4].map(i => <IconStar key={i} className="w-3 h-3 text-amber-400" />)}
                </div>
                <span>4.9/5 · 847 clients satisfaits</span>
              </div>
            </div>
          </aside>

          {/* ── RIGHT: Form ─────────────────────────────────────────── */}
          <div className="flex-1 flex flex-col gap-5 min-w-0">

            {/* Card 1: Details */}
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-7 pb-5 border-b border-white/[0.07]">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-0.5">{t.step12}</p>
                  <h3 className="text-base font-semibold text-white">{t.detailsTitle}</h3>
                </div>
                <div className="w-9 h-9 bg-indigo-500/15 border border-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400 flex-shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                  </svg>
                </div>
              </div>

              {/* Company + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <GlassInput id="company" label={t.company} value={company} onChange={setCompany} placeholder={t.companyPh} />
                <GlassInput id="email" label={t.email} value={email} onChange={setEmail} placeholder={t.emailPh} type="email" required />
              </div>

              {/* Website + URL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <GlassInput id="website" label={t.website} value={website} onChange={setWebsite} placeholder={t.websitePh} required />
                <GlassInput id="url" label={t.urlLabel} value={url} onChange={setUrl} placeholder={t.urlPh} type="url" />
              </div>

              {/* Niche */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">{t.niche}</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {niches.map((n) => (
                    <button key={n.label} type="button"
                      onClick={() => { setNiche(n.label); setNicheCustom("") }}
                      className={`px-3.5 py-2 rounded-full text-sm border transition-all duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 ${
                        niche === n.label && !nicheCustom
                          ? "bg-indigo-600 border-indigo-500 text-white font-semibold shadow-[0_0_16px_rgba(99,102,241,0.35)]"
                          : "border-white/10 bg-white/[0.04] text-slate-400 hover:border-indigo-500/50 hover:text-white hover:bg-indigo-500/10"
                      }`}>
                      <span className="mr-1">{n.icon}</span>{n.label}
                    </button>
                  ))}
                </div>
                <input
                  id="niche-custom" type="text" value={nicheCustom}
                  onChange={(e) => { setNicheCustom(e.target.value); setNiche("") }}
                  placeholder={t.nichePh}
                  className="w-full px-4 py-3.5 bg-white/[0.06] border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 focus:bg-white/[0.08] outline-none transition-all duration-200"
                />
              </div>

              {/* GEO: Cities tag input */}
              {isGeo && (
                <div className="mb-6">
                  <label htmlFor="cities-input" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    {t.cities}
                  </label>
                  <div
                    className="bg-white/[0.06] border border-white/10 rounded-xl p-3 min-h-[52px] flex flex-wrap gap-2 items-center cursor-text focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all"
                    onClick={() => cityRef.current?.focus()}
                  >
                    {cities.map((c, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 rounded-full px-3 py-1 text-xs font-medium">
                        <IconMapPin className="w-3 h-3 flex-shrink-0" />
                        {c}
                        <button
                          type="button" aria-label={`Retirer ${c}`}
                          onClick={(e) => { e.stopPropagation(); removeCity(i) }}
                          className="text-indigo-400 hover:text-white cursor-pointer focus-visible:outline-none transition-colors"
                        >
                          <IconX className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                    <input
                      id="cities-input" ref={cityRef} type="text" value={cityInput}
                      onChange={(e) => setCityInput(e.target.value)}
                      onKeyDown={(e) => {
                        if ((e.key === "Enter" || e.key === ",") && cityInput.trim()) { e.preventDefault(); addCity(cityInput) }
                        if (e.key === "Backspace" && cityInput === "" && cities.length > 0) removeCity(cities.length - 1)
                      }}
                      placeholder={cities.length === 0 ? t.citiesPh : ""}
                      className="flex-1 min-w-[140px] outline-none border-none bg-transparent text-sm py-1 text-white placeholder-slate-500"
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2 flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-indigo-500 inline-block" />
                    {t.citiesHint}
                  </p>
                </div>
              )}

              {/* SEO: Topics + Audience + Language */}
              {!isGeo && (
                <>
                  <div className="mb-5">
                    <label htmlFor="topics" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{t.articleTopics}</label>
                    <textarea
                      id="topics" value={topics} onChange={(e) => setTopics(e.target.value)}
                      placeholder={t.articleTopicsPh}
                      className="w-full px-4 py-3.5 bg-white/[0.06] border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all duration-200 resize-y min-h-[80px]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                    <GlassInput id="audience" label={t.targetAudience} value={audience} onChange={setAudience} placeholder={t.audiencePh} />
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{t.language}</label>
                      <div className="flex gap-2">
                        {(["fr", "en", "both"] as const).map((l) => (
                          <button key={l} type="button" onClick={() => setArticleLang(l)}
                            className={`flex-1 py-3.5 rounded-xl text-sm font-medium border transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 ${
                              articleLang === l
                                ? "bg-indigo-600 border-indigo-500/60 text-white shadow-[0_0_16px_rgba(99,102,241,0.35)]"
                                : "bg-white/[0.04] border-white/10 text-slate-400 hover:border-indigo-500/40 hover:text-white"
                            }`}>
                            {l === "fr" ? t.langFr : l === "en" ? t.langEn : t.langBoth}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Keywords */}
              <div>
                <label htmlFor="keywords" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{t.keywords}</label>
                <textarea
                  id="keywords" value={keywords} onChange={(e) => setKeywords(e.target.value)}
                  placeholder={t.keywordsPh}
                  className="w-full px-4 py-3.5 bg-white/[0.06] border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all duration-200 resize-y min-h-[70px]"
                />
              </div>
            </div>

            {/* Card 2: Payment recap */}
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-7 pb-5 border-b border-white/[0.07]">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-0.5">{t.step22}</p>
                  <h3 className="text-base font-semibold text-white">{t.paymentTitle}</h3>
                </div>
                <div className="w-9 h-9 bg-indigo-500/15 border border-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400 flex-shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                </div>
              </div>

              {/* Recap box */}
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 mb-6 space-y-3.5 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">{t.recap.company}</span>
                  <span className="font-medium text-slate-200 text-right max-w-[200px] truncate">{company || "—"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">{t.recap.site}</span>
                  <span className="font-medium text-slate-200 text-right max-w-[200px] truncate">{website || "—"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">{t.recap.niche}</span>
                  <span className="font-medium text-slate-200 text-right max-w-[200px] truncate">{effectiveNiche || "—"}</span>
                </div>
                {isGeo && (
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-slate-500 flex-shrink-0">{t.recap.cities}</span>
                    <span className="font-medium text-slate-200 text-right">{cities.length > 0 ? cities.join(" · ") : "—"}</span>
                  </div>
                )}
                <div className="pt-4 border-t border-white/[0.07] flex justify-between items-center">
                  <span className="font-semibold text-slate-300">{t.recap.total}</span>
                  <div className="text-right">
                    <span className="font-black text-2xl text-white tracking-tight">{plan.price}</span>
                    <span className="text-slate-400 text-sm ml-1">{plan.period}</span>
                  </div>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div role="alert" className="flex items-center gap-2.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl px-4 py-3 mb-5 text-sm font-medium">
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {error}
                </div>
              )}

              {/* CTA */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className={`btn-glow w-full py-4 rounded-xl text-white font-bold text-base flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400 ${
                  loading
                    ? "bg-indigo-700/60 cursor-not-allowed opacity-70"
                    : "bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-[0_4px_24px_rgba(99,102,241,0.3)]"
                }`}
              >
                {loading ? (
                  <>
                    <IconLoader className="w-5 h-5" />
                    {t.loading}
                  </>
                ) : (
                  <>
                    <IconLock className="w-4 h-4" />
                    {t.confirm} — {plan.price}{plan.period}
                  </>
                )}
              </button>

              {/* Trust badges */}
              <div className="flex items-center justify-center gap-6 mt-5 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <IconLock className="w-3.5 h-3.5 text-slate-400" />{t.ssl}
                </span>
                <span className="flex items-center gap-1.5">
                  <IconShield className="w-3.5 h-3.5 text-slate-400" />{t.secure}
                </span>
                <span className="flex items-center gap-1.5">
                  <IconRefresh className="w-3.5 h-3.5 text-slate-400" />{t.refund}
                </span>
              </div>

              {/* Stripe */}
              <div className="flex items-center justify-center gap-2 mt-3.5 text-xs text-slate-500">
                {t.securedBy}
                <span className="bg-[#635BFF] text-white text-[10px] font-extrabold px-2 py-0.5 rounded tracking-wide">stripe</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── EXPORT ─── */

export default function OrderPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#050810] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-slate-400 text-sm">Chargement...</span>
        </div>
      </div>
    }>
      <OrderContent />
    </Suspense>
  )
}