import { NextRequest, NextResponse } from "next/server"
import { geoInfoFromCountry } from "@/lib/geo"

export const dynamic = "force-dynamic"

// Geo-Tag price IDs from .env (trim to avoid \n from Vercel)
const GEO_PRICES = {
  "geo-5":  (process.env.STRIPE_GEO_5_PRICE_ID  || "price_1TINUfBJD1Ga5lmqlnbCnErx").trim(),
  "geo-10": (process.env.STRIPE_GEO_10_PRICE_ID || "price_1TINUfBJD1Ga5lmqjXEWR6Md").trim(),
  "geo-30": (process.env.STRIPE_GEO_30_PRICE_ID || "price_1TINUgBJD1Ga5lmqjmOrwNYb").trim(),
  "geo-60": (process.env.STRIPE_GEO_60_PRICE_ID || "price_1TINUhBJD1Ga5lmqo3NGmWf8").trim(),
} as const

/** Map price ID → billing mode */
const REDDIT_LINKS: Record<string,string> = {"price_1TaLcmBJD1Ga5lmqX3CqmKgE":"plink_1TaLdKBJD1Ga5lmqYo8jlsp3","price_1TaLciBJD1Ga5lmq2I19uVs6":"plink_1TaLdGBJD1Ga5lmqrn1D1ke1","price_1TaLcdBJD1Ga5lmqPNtRWOeE":"plink_1TaLdBBJD1Ga5lmql72P5iDD","price_1TaLcaBJD1Ga5lmqEtnZxBIr":"plink_1TaLd5BJD1Ga5lmqeFcBM0LY"}
const PRICES: Record<string, "subscription" | "payment"> = {
  // EUR — Dashboard plans
  "price_1TINUdBJD1Ga5lmqxZyCfezA": "subscription",  // Starter €19/mo
  "price_1TINUeBJD1Ga5lmqIsL6Ml01": "subscription",  // Pro €49/mo
  "price_1TINUeBJD1Ga5lmqlLktfK8r": "subscription",  // Agency €149/mo
  // EUR — Order page plans
  "price_1TINUhBJD1Ga5lmqTi1ySHEI": "subscription",  // SEO Pro €47/mo
  "price_1TINUiBJD1Ga5lmqSSLBBIUQ": "subscription",  // SEO Agency €147/mo
  "price_1TINUiBJD1Ga5lmqiTFTSX5f": "payment",       // SEO Lifetime €1497
  // USD — EN plans
  "price_1TINUkBJD1Ga5lmqbO95NWtQ": "subscription",  // Pro $47/mo
  "price_1TINUkBJD1Ga5lmqWAzJxRrw": "subscription",  // Agency $147/mo
  "price_1TINUjBJD1Ga5lmqvbjW63Po": "payment",       // Starter/Micro $19
  "price_1TINUlBJD1Ga5lmqw2CVlDx6": "payment",       // Lifetime $1497
  // USD — Extras
  "price_1TINUlBJD1Ga5lmqIgCdj8wL": "subscription",  // Newsletter $9.90/mo
  "price_1TINUmBJD1Ga5lmqjmMfjKN1": "payment",       // Ebook $49
  "price_1TINUnBJD1Ga5lmqSrg70tEJ": "payment",       // Coaching $500
  // CHF — Swiss plans
  "price_1Tb1prBJD1Ga5lmqaGyvgQRU": "subscription",  // SEO Pro CHF 47/mo
  "price_1Tb1psBJD1Ga5lmqWK1l23CW": "subscription",  // SEO Agency CHF 147/mo
  "price_1Tb1psBJD1Ga5lmq7Ga4PgZc": "payment",       // SEO Lifetime CHF 1497
  "price_1Tb1ptBJD1Ga5lmqJkFmeDK4": "subscription",  // GEO-Tag MICRO CHF 49/mo
  "price_1Tb1ptBJD1Ga5lmqhWxxq55W": "subscription",  // GEO-Tag LOCAL CHF 69/mo
  "price_1Tb1ptBJD1Ga5lmqrRim4xKA": "subscription",  // GEO-Tag REGIONAL CHF 149/mo
  "price_1Tb1puBJD1Ga5lmq2QpYQCTs": "subscription",  // GEO-Tag NATIONAL CHF 299/mo
}

/** Supported Stripe locales */
const STRIPE_LOCALES = new Set(["fr","en","de","nl","es","it","pt","pl","da","sv","fi","nb","cs","sk","ro","hu","el","bg","hr","sl","et","lv","lt","mt","auto"])

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { priceId: rawId, metadata, lang: rawLang, country: rawCountry } = body

    // Resolve geo: use country from client (detected by /api/geo) or from Vercel headers
    const headerCountry = (
      request.headers.get("x-vercel-ip-country") ||
      request.headers.get("cf-ipcountry") ||
      ""
    ).toUpperCase().trim()

    const country = (rawCountry || headerCountry || "FR").toUpperCase().trim()
    const geo = geoInfoFromCountry(country)

    // Language: explicit > geo-detected
    const supportedLangs = ["fr", "en", "nl", "de"]
    const lang = supportedLangs.includes(rawLang) ? rawLang : geo.lang

    // Stripe locale
    const stripeLang = STRIPE_LOCALES.has(lang) ? lang : geo.stripeLang

    // Resolve geo-tag alias → real Stripe price ID
    const priceId = ((GEO_PRICES as Record<string, string>)[rawId?.trim()] || rawId?.trim() || "").trim()

    const allPrices: Record<string, "subscription" | "payment"> = {
      ...PRICES,
      ...Object.fromEntries(Object.keys(REDDIT_LINKS).map(id=>[id,"subscription" as const])),
      [GEO_PRICES["geo-5"]]:  "subscription",
      [GEO_PRICES["geo-10"]]: "subscription",
      [GEO_PRICES["geo-30"]]: "subscription",
      [GEO_PRICES["geo-60"]]: "subscription",
    }

    const mode = allPrices[priceId]
    if (!mode) return NextResponse.json({ error: "Invalid price" }, { status: 400 })

    const appUrl = "https://seo-true.com"
    const sk = process.env.STRIPE_SECRET_KEY!

    const params = new URLSearchParams({
      mode,
      "line_items[0][price]": priceId,
      "line_items[0][quantity]": "1",
      "phone_number_collection[enabled]": "true",
      "billing_address_collection": "required",
      "ui_mode": "embedded",
      "redirect_on_completion": "if_required",
      "return_url": `${appUrl}/checkout?session_id={CHECKOUT_SESSION_ID}&lang=${lang}`,
      "locale": stripeLang,
      ...(REDDIT_LINKS[priceId] ? {} : {"discounts[0][coupon]": "LAUNCH10"}),
    })

    params.set("metadata[site]", "seo-true.com")
    params.set(`${mode === "subscription" ? "subscription_data" : "payment_intent_data"}[metadata][site]`, "seo-true.com")
    if (REDDIT_LINKS[priceId]) params.set("metadata[source_payment_link]", REDDIT_LINKS[priceId])
    if (metadata?.email) params.set("customer_email", metadata.email)

    // Metadata: order fields
    if (metadata) {
      const keys = ["company","website","niche","cities","keywords","topics","audience","articleLang"] as const
      for (const key of keys) {
        if (metadata[key]) params.set(`metadata[${key}]`, String(metadata[key]).substring(0, 500))
      }
    }

    // Metadata: geo context (useful for analytics)
    params.set("metadata[country]", geo.country)
    params.set("metadata[detected_lang]", lang)
    params.set("metadata[currency]", geo.currency)

    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${sk}`,
        "Stripe-Version": "2026-02-25.clover",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    })

    const session = await res.json()
    if (!res.ok || !session.client_secret) throw new Error(session.error?.message || "Payment unavailable")

    return NextResponse.json({ url: `${appUrl}/checkout?session_id=${session.id}&lang=${lang}` })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Erreur serveur"
    console.error("Checkout error:", msg)
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
