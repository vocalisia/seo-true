import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"
import Link from "next/link"
import { NICHES } from "@/lib/ai/niches"

export default async function ArticlesPage() {
  const { userId } = await auth()
  const user = await db.user.findUnique({ where: { clerkId: userId! } })
  if (!user) return null

  const articles = await db.article.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      keyword: true,
      wordCount: true,
      createdAt: true,
      seoScore: true,
      status: true,
      niche: true,
      content: true,
    },
  })

  return (
    <div className="p-8 max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Mes articles</h1>
          <p className="text-gray-400 mt-1">{articles.length} articles générés</p>
        </div>
        <Link
          href="/dashboard/articles/new"
          className="bg-violet-600 hover:bg-violet-500 text-white font-medium px-5 py-2.5 rounded-xl transition-all"
        >
          ✨ Nouvel article
        </Link>
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-20 border border-white/10 bg-white/3 rounded-2xl">
          <div className="text-5xl mb-4">📄</div>
          <div className="text-white font-semibold mb-2">Aucun article encore</div>
          <div className="text-gray-500 mb-6">Générez votre premier article SEO en quelques secondes</div>
          <Link href="/dashboard/articles/new" className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-xl transition-all">
            Créer mon premier article
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {articles.map((article: { id: string; title: string; keyword: string; wordCount: number; createdAt: Date; seoScore: number; status: string; niche: string; content: string }) => {
            const nicheConfig = NICHES[article.niche]
            return (
              <div key={article.id} className="border border-white/10 bg-white/3 hover:bg-white/5 rounded-xl px-6 py-5 transition-all">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{nicheConfig?.icon}</span>
                      <span className="text-gray-500 text-xs border border-white/10 px-2 py-0.5 rounded-full">
                        {nicheConfig?.label}
                      </span>
                    </div>
                    <h3 className="text-white font-semibold truncate">{article.title}</h3>
                    <div className="text-gray-500 text-xs mt-1">
                      🔑 {article.keyword} • {article.wordCount} mots •{" "}
                      {new Date(article.createdAt).toLocaleDateString("fr-FR", {
                        day: "numeric", month: "long", year: "numeric",
                      })}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 flex-wrap">
                    <div className={`text-lg font-black ${article.seoScore >= 80 ? "text-emerald-400" : article.seoScore >= 60 ? "text-yellow-400" : "text-red-400"}`}>
                      {article.seoScore}
                      <span className="text-xs font-normal text-gray-500">/100</span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full border ${
                      article.status === "PUBLISHED"
                        ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
                        : "border-white/10 text-gray-500"
                    }`}>
                      {article.status === "PUBLISHED" ? "Publié" : "Brouillon"}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
