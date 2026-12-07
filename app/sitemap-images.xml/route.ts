import { getAllArticles } from "@/lib/articles"

const BASE = "https://seo-true.com"
export const revalidate = 3600

// Unsplash photos that have been removed (return 404) — exclude from sitemap
const BROKEN_UNSPLASH = [
  "photo-1553830591-fddf9c6e7c95",
  "photo-1520637836862-4d197d17c55a",
  "photo-1676299081847-c3c9b27cce11",
  "photo-1535082568858-5f4db3c93c9a",
  "photo-1677442135703-1d4a8f8f91c0",
]

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

function toAbsoluteImage(img: string): string {
  return img.startsWith("/") ? `${BASE}${img}` : img
}

function isSiteHostedImage(img: string): boolean {
  if (img.startsWith("/")) return true

  try {
    return new URL(img).origin === BASE
  } catch {
    return false
  }
}

export async function GET(): Promise<Response> {
  const seenImages = new Set<string>()
  const OG_FALLBACK = `${BASE}/og-image.png`

  const urlEntries = getAllArticles()
    .filter((a) => {
      if (!a.image || a.image.length === 0) return false
      // Image sitemaps must only reference durable, first-party assets.
      if (!isSiteHostedImage(a.image)) return false
      // Skip default OG fallback (not a real unique article image)
      if (a.image === OG_FALLBACK || a.image === "/og-image.png") return false
      // Skip known-broken Unsplash photos (removed, return 404)
      if (BROKEN_UNSPLASH.some((id) => a.image.includes(id))) return false
      const abs = toAbsoluteImage(a.image)
      // Skip duplicate image URLs — each unique image only once in sitemap
      if (seenImages.has(abs)) return false
      seenImages.add(abs)
      return true
    })
    .map((a) => {
      const loc = escapeXml(`${BASE}/blog/${a.slug}`)
      const imgLoc = escapeXml(toAbsoluteImage(a.image))
      const imgTitle = escapeXml(a.title)
      return `  <url>
    <loc>${loc}</loc>
    <image:image>
      <image:loc>${imgLoc}</image:loc>
      <image:title>${imgTitle}</image:title>
    </image:image>
  </url>`
    })
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries}
</urlset>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
