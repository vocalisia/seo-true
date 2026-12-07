import { NextRequest, NextResponse } from "next/server"
import { geoInfoFromCountry, DEFAULT_GEO } from "@/lib/geo"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  // Vercel injects x-vercel-ip-country on all edge/serverless requests
  const country = (
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||      // Cloudflare fallback
    ""
  ).toUpperCase().trim()

  const geo = country ? geoInfoFromCountry(country) : DEFAULT_GEO

  return NextResponse.json(geo, {
    headers: {
      "Cache-Control": "private, max-age=300", // 5 min client cache
    },
  })
}
