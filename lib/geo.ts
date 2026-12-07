/**
 * Geo mapping: country code → { lang, currency, symbol, locale, stripeLocale }
 * Used by /api/geo and the order page client.
 */

export type SupportedLang = "fr" | "en" | "nl" | "de"
export type SupportedCurrency = "EUR" | "USD" | "GBP" | "CHF" | "CAD" | "AUD"

export interface GeoInfo {
  country: string        // ISO 3166-1 alpha-2
  lang: SupportedLang
  currency: SupportedCurrency
  symbol: string         // €, $, £, CHF
  locale: string         // fr-FR, en-US, nl-NL, de-DE …
  stripeLang: string     // Stripe checkout locale
  /** Which price variant to use: "eur" | "usd" | "chf" */
  priceZone: "eur" | "usd" | "chf"
}

// Countries where we use EUR prices (Eurozone + CH + others billed EUR)
const EUR_ZONE = new Set([
  "FR","BE","LU","MC","RE","MQ","GP","GF","PM","MF","BL","YT","NC","PF","WF","TF",
  "DE","AT","LI","CH",
  "NL","SR",
  "ES","PT","AD","GI",
  "IT","SM","VA",
  "IE",
  "FI","EE","LV","LT",
  "SK","SI","CY","MT","HR","GR",
  "PL","CZ","HU","RO","BG","SE","DK","NO","IS",
])

// Countries where we prefer French
const FR_COUNTRIES = new Set([
  "FR","MC","RE","MQ","GP","GF","PM","MF","BL","YT","NC","PF","WF","TF",
  "BE","LU","CH","CD","CI","CM","SN","ML","BJ","BF","NE","TG","GA","CG","MG","MU","SC","KM","DJ","CF","TD","RW","BI","HT",
])

// Countries where we prefer Dutch
const NL_COUNTRIES = new Set(["NL","SR","AW","CW","SX","BQ"])

// Countries where we prefer German
const DE_COUNTRIES = new Set(["DE","AT","LI"])
// CH: split between FR/DE/IT — default FR
const CH_FR = new Set(["CH"])

function detectLang(country: string): SupportedLang {
  if (FR_COUNTRIES.has(country) || CH_FR.has(country)) return "fr"
  if (NL_COUNTRIES.has(country)) return "nl"
  if (DE_COUNTRIES.has(country)) return "de"
  return "en"
}

function detectCurrency(country: string): { currency: SupportedCurrency; symbol: string } {
  if (country === "CH") return { currency: "CHF", symbol: "Fr." }
  if (country === "GB") return { currency: "GBP", symbol: "£" }
  if (country === "CA") return { currency: "CAD", symbol: "CA$" }
  if (country === "AU" || country === "NZ") return { currency: "AUD", symbol: "A$" }
  if (EUR_ZONE.has(country)) return { currency: "EUR", symbol: "€" }
  // Default for US and everywhere else → USD
  return { currency: "USD", symbol: "$" }
}

function detectLocale(country: string, lang: SupportedLang): string {
  const map: Record<string, string> = {
    FR: "fr-FR", BE: "fr-BE", CH: "fr-CH", LU: "fr-LU",
    DE: "de-DE", AT: "de-AT",
    NL: "nl-NL",
    GB: "en-GB", US: "en-US", CA: "en-CA", AU: "en-AU", NZ: "en-NZ",
  }
  return map[country] ?? `${lang}-${country}`
}

/** Returns which Stripe price zone to use */
function detectPriceZone(currency: SupportedCurrency): "eur" | "usd" | "chf" {
  if (currency === "CHF") return "chf"
  return (["USD","CAD","AUD","GBP"] as string[]).includes(currency) ? "usd" : "eur"
}

export function geoInfoFromCountry(country: string): GeoInfo {
  const lang = detectLang(country)
  const { currency, symbol } = detectCurrency(country)
  const locale = detectLocale(country, lang)
  const priceZone = detectPriceZone(currency)

  // Stripe supports: auto, bg, cs, da, de, el, en, en-GB, es, es-419, et, fi, fil, fr,
  //   hr, hu, id, it, ja, ko, lt, lv, ms, mt, nb, nl, pl, pt, pt-BR, ro, ru, sk, sl, sv, th, tr, vi, zh, zh-HK, zh-TW
  const stripeLocale = lang === "nl" ? "nl" : lang === "de" ? "de" : lang === "fr" ? "fr" : "en"

  return { country, lang, currency, symbol, locale, stripeLang: stripeLocale, priceZone }
}

/** Fallback for unknown / missing country */
export const DEFAULT_GEO: GeoInfo = geoInfoFromCountry("FR")
