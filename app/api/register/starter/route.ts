import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

const PAID_PLANS_URL = "https://seo-true.com/#pricing"
const NOTION_TOKEN = process.env.NOTION_TOKEN!
const NOTION_DB_ID = process.env.NOTION_DATABASE_ID!
const BREVO_KEY = process.env.BREVO_API_KEY
const OWNER_EMAIL = process.env.OWNER_NOTIFICATION_EMAIL || "lidychic3@gmail.com"

async function notionQuery(filter: object) {
  const res = await fetch(`https://api.notion.com/v1/databases/${NOTION_DB_ID}/query`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${NOTION_TOKEN}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ filter }),
  })
  return res.json()
}

async function notionCreate(data: Record<string, string>) {
  const res = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${NOTION_TOKEN}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      parent: { database_id: NOTION_DB_ID },
      properties: {
        Email: { title: [{ text: { content: data.email } }] },
        Prenom: { rich_text: [{ text: { content: data.prenom } }] },
        Nom: { rich_text: [{ text: { content: data.nom } }] },
        Societe: { rich_text: [{ text: { content: data.societe || "" } }] },
        Telephone: { rich_text: [{ text: { content: data.telephone || "" } }] },
        SiteWeb: { rich_text: [{ text: { content: data.siteWeb } }] },
        Niches: { rich_text: [{ text: { content: data.niches } }] },
        Statut: { select: { name: "Gratuit" } },
        Date: { date: { start: new Date().toISOString().split("T")[0] } },
      },
    }),
  })
  return res.json()
}

async function sendBrevo(to: string, subject: string, html: string) {
  if (!BREVO_KEY) return
  await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": BREVO_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      sender: { name: "SEO-True", email: "seotrust369@gmail.com" },
      to: [{ email: to }],
      subject,
      htmlContent: html,
    }),
  })
}

export async function POST(req: Request) {
  try {
    const { nom, prenom, societe, email, telephone, siteWeb, niches } = await req.json()

    if (!nom || !prenom || !email || !siteWeb || !niches) {
      return NextResponse.json({ error: "Champs requis manquants." }, { status: 400 })
    }

    const emailLow = email.toLowerCase().trim()
    const normalizedSite = siteWeb.toLowerCase().replace(/^https?:\/\//, "").replace(/\/$/, "")

    const existing = await notionQuery({
      or: [
        { property: "Email", title: { equals: emailLow } },
        { property: "SiteWeb", rich_text: { contains: normalizedSite } },
      ],
    })

    if (existing.results && existing.results.length > 0) {
      return NextResponse.json({ redirect: PAID_PLANS_URL })
    }

    await notionCreate({
      email: emailLow,
      prenom,
      nom,
      societe: societe || "",
      telephone: telephone || "",
      siteWeb: normalizedSite,
      niches: Array.isArray(niches) ? niches.join(", ") : niches,
    })

    // Email de confirmation au client
    await sendBrevo(emailLow, "✅ Votre article SEO gratuit est en préparation — SEO-True", `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0a0a0f;color:#fff;border-radius:16px;overflow:hidden">
        <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6);padding:32px;text-align:center">
          <h1 style="margin:0;font-size:24px;font-weight:800">🎉 Votre article SEO est en route !</h1>
          <p style="margin:12px 0 0;opacity:.85;font-size:15px">Merci ${prenom}, on s'occupe de tout.</p>
        </div>
        <div style="padding:32px;background:#0f0f1a">
          <div style="background:#1a1a2e;border:1px solid rgba(99,102,241,0.2);border-radius:12px;padding:20px;margin-bottom:24px">
            <div style="display:flex;justify-content:space-between;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,0.05)">
              <span style="color:#94a3b8;font-size:13px">Site</span>
              <strong style="color:#fff;font-size:13px">${normalizedSite}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,0.05)">
              <span style="color:#94a3b8;font-size:13px">Niche(s)</span>
              <strong style="color:#fff;font-size:13px">${Array.isArray(niches) ? niches.join(", ") : niches}</strong>
            </div>
            <div style="display:flex;justify-content:space-between">
              <span style="color:#94a3b8;font-size:13px">Publication estimée</span>
              <strong style="color:#4ade80;font-size:13px">Dans les 48h</strong>
            </div>
          </div>
          <h3 style="color:#e2e8f0;font-size:15px;margin:0 0 12px">📋 Ce qui va se passer :</h3>
          <div style="space-y:8px">
            <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05)">
              <span style="background:#4ade80;color:#000;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0">1</span>
              <span style="color:#94a3b8;font-size:14px">Notre IA rédige un article SEO 1500+ mots sur votre niche</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05)">
              <span style="background:#6366f1;color:#fff;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0">2</span>
              <span style="color:#94a3b8;font-size:14px">L'article est publié sur un domaine DA 40+ avec un backlink vers ${normalizedSite}</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px;padding:10px 0">
              <span style="background:#8b5cf6;color:#fff;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0">3</span>
              <span style="color:#94a3b8;font-size:14px">Vous recevez le lien de l'article publié par email</span>
            </div>
          </div>
          <div style="margin-top:28px;text-align:center">
            <a href="https://seo-true.com/#pricing" style="background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;padding:14px 32px;border-radius:10px;text-decoration:none;font-weight:700;font-size:15px;display:inline-block">
              🚀 Voir les plans Pro (30 articles/mois)
            </a>
          </div>
          <p style="color:#475569;font-size:12px;text-align:center;margin-top:20px">SEO-True · contact@seo-true.com · <a href="https://seo-true.com" style="color:#6366f1">seo-true.com</a></p>
        </div>
      </div>`)

    // Notif interne owner
    await sendBrevo(OWNER_EMAIL, `Nouvelle inscription Starter — ${prenom} ${nom} (${normalizedSite})`, `
      <div style="font-family:sans-serif;padding:20px">
        <h2>Nouvelle inscription article gratuit</h2>
        <p><strong>Nom :</strong> ${prenom} ${nom}</p>
        <p><strong>Email :</strong> ${emailLow}</p>
        <p><strong>Site :</strong> ${normalizedSite}</p>
        <p><strong>Société :</strong> ${societe || "—"}</p>
        <p><strong>Niches :</strong> ${Array.isArray(niches) ? niches.join(", ") : niches}</p>
        <p style="color:#888;font-size:12px">À traiter dans les 48h.</p>
      </div>`)

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("Register error:", err)
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 })
  }
}
