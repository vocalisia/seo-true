export const dynamic = "force-dynamic"

import { auth } from "@clerk/nextjs/server"
import { PLANS } from "@/lib/stripe"
import Stripe from "stripe"

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) throw new Error("STRIPE_SECRET_KEY is required")
  return new Stripe(key)
}
import { db } from "@/lib/db"

export async function POST(request: Request) {
  const { userId } = await auth()
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 })

  const { plan } = await request.json()
  if (!PLANS[plan as keyof typeof PLANS]) {
    return Response.json({ error: "Invalid plan" }, { status: 400 })
  }

  const user = await db.user.findUnique({ where: { clerkId: userId } })
  if (!user) return Response.json({ error: "User not found" }, { status: 404 })

  const planConfig = PLANS[plan as keyof typeof PLANS]
  const appUrl = "https://seo-true.com"

  const session = await getStripe().checkout.sessions.create({
    customer: user.stripeCustomerId || undefined,
    customer_email: user.stripeCustomerId ? undefined : user.email,
    mode: "subscription",
    ui_mode: "embedded",
    redirect_on_completion: "if_required",
    line_items: [{ price: planConfig.priceId, quantity: 1 }],
    return_url: `${appUrl}/checkout?session_id={CHECKOUT_SESSION_ID}`,
    subscription_data: {metadata:{site:"seo-true.com"}},
    metadata: { site: "seo-true.com", priceId: planConfig.priceId, userId: user.id },
  })

  return Response.json({ url: `${appUrl}/checkout?session_id=${session.id}` })
}
