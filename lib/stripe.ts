import Stripe from "stripe"

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export const PLANS = {
  STARTER: {
    name: "Starter",
    price: 1900,
    priceId: process.env.STRIPE_STARTER_PRICE_ID!,
  },
  PRO: {
    name: "Pro",
    price: 4900,
    priceId: process.env.STRIPE_PRO_PRICE_ID!,
  },
  AGENCY: {
    name: "Agence",
    price: 14900,
    priceId: process.env.STRIPE_AGENCY_PRICE_ID!,
  },
}
