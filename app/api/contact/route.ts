import { NextResponse } from "next/server"
import { Resend } from "resend"

export const runtime = "nodejs"

const MAX_MESSAGE_LENGTH = 3000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : ""
}

function normalizeDomain(value: string): string {
  return value.replace(/^https?:\/\//i, "").replace(/\/$/, "")
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>

  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: "Données de formulaire invalides." }, { status: 400 })
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ error: "Données de formulaire invalides." }, { status: 400 })
  }

  const name = clean(payload.name, 120)
  const email = clean(payload.email, 254).toLowerCase()
  const phone = clean(payload.phone, 40)
  const phoneDigits = phone.replace(/\D/g, "")
  const validPhone = typeof payload.phone === "string" && payload.phone.trim().length <= 40 && /^\+?[0-9][0-9 ().-]*[0-9]$/.test(phone) && phoneDigits.length >= 8 && phoneDigits.length <= 15 && !/^(\d)\1+$/.test(phoneDigits)
  const domain = normalizeDomain(clean(payload.domain, 253))
  const message = clean(payload.message, MAX_MESSAGE_LENGTH)
  const honeypot = clean(payload.company, 120)

  if (honeypot) {
    return NextResponse.json({ success: true })
  }

  if (!name || !EMAIL_PATTERN.test(email) || !validPhone || !message) {
    return NextResponse.json(
      { error: "Indiquez votre nom, un email valide, un téléphone valide et votre besoin prioritaire." },
      { status: 400 },
    )
  }

  if (domain && !/^[a-z0-9.-]+$/i.test(domain)) {
    return NextResponse.json({ error: "Le domaine indiqué n'est pas valide." }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: "L'envoi par email est temporairement indisponible." }, { status: 503 })
  }

  const resend = new Resend(apiKey)
  const recipient = process.env.OWNER_NOTIFICATION_EMAIL || "contact@seo-true.com"
  const from = process.env.CONTACT_FROM_EMAIL || "SEO-True <onboarding@resend.dev>"

  const { error } = await resend.emails.send({
    from,
    to: [recipient],
    replyTo: email,
    subject: `Nouvelle demande SEO - ${domain || name}`,
    text: [
      "Nouvelle demande depuis seo-true.com/contact",
      "",
      `Nom : ${name}`,
      `Email : ${email}`,
      `Téléphone : ${phone}`,
      `Domaine : ${domain || "Non renseigné"}`,
      "",
      "Priorité :",
      message,
    ].join("\n"),
  })

  if (error) {
    console.error("Contact email failed:", error.message)
    return NextResponse.json({ error: "L'envoi a échoué. Réessayez dans un instant." }, { status: 502 })
  }

  return NextResponse.json({ success: true })
}
