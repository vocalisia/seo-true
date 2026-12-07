export const revalidate = 3600

export function GET(): Response {
  return new Response("sitemap-news removed; use /sitemap.xml", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
