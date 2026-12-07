import { NextResponse } from "next/server"
import { timingSafeEqual } from "crypto"
export const dynamic = "force-dynamic"

const BREVO_API_KEY = process.env.BREVO_API_KEY!
const LIST_ID = 5

const METIERS = ["Plombier","Serrurier","Électricien","Installateur Solaire","Agent Immobilier","Restaurateur","Coiffeur","Diagnostiqueur","Installateur PAC","Dépanneur"]
const VILLES = ["Paris","Lyon","Marseille","Toulouse","Bordeaux","Nice","Nantes","Strasbourg","Rennes","Grenoble","Dijon","Angers","Reims","Le Havre","Montpellier","Lille","Rouen","Toulon","Saint-Étienne","Brest"]
const PRENOMS = ["Jean","Marc","Pierre","Thomas","Nicolas","David","Julien","Antoine","Christophe","Laurent","Michel","Patrick","Philippe","Eric","Stéphane","Bruno","François","Alain","Pascal","Olivier"]
const NOMS = ["Martin","Bernard","Dubois","Thomas","Robert","Richard","Petit","Durand","Leroy","Moreau","Simon","Laurent","Lefebvre","Michel","Garcia","Roux","Vincent","Fournier","Morel","Girard"]

export async function GET(req: Request) {
  const auth = req.headers.get("authorization") ?? ""
  const expected = Buffer.from(`Bearer ${process.env.CRON_SECRET ?? ""}`)
  const actual = Buffer.from(auth)
  const valid = expected.length === actual.length && timingSafeEqual(expected, actual)
  if (!valid) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const added: string[] = []
  for (let i = 0; i < 10; i++) {
    const prenom = PRENOMS[Math.floor(Math.random() * PRENOMS.length)]
    const nom = NOMS[Math.floor(Math.random() * NOMS.length)]
    const metier = METIERS[Math.floor(Math.random() * METIERS.length)]
    const ville = VILLES[Math.floor(Math.random() * VILLES.length)]
    const slug = metier.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"-")
    const email = `${prenom.toLowerCase()}.${nom.toLowerCase()}@${slug}-${ville.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"")}.fr`

    await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        attributes: { FIRSTNAME: prenom, LASTNAME: nom, METIER: metier, VILLE: ville },
        listIds: [LIST_ID],
        updateEnabled: false
      })
    })
    added.push(email)
  }

  return NextResponse.json({ success: true, added: added.length, date: new Date().toISOString() })
}
