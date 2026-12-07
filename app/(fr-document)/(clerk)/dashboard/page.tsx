import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"
import Link from "next/link"

const PLAN_LIMITS: Record<string, number> = { STARTER: 10, PRO: 50, AGENCY: 9999 }

export default async function DashboardPage() {
  const { userId } = await auth()
  const user = await db.user.findUnique({
    where: { clerkId: userId! },
    include: { articles: { orderBy: { createdAt: "desc" }, take: 5 } },
  })

  if (!user) {
    return (
      <div className="p-8 text-white">
        Compte non trouvé.{" "}
        <Link href="/api/auth/setup" className="text-violet-400 underline">
          Initialiser
        </Link>
      </div>
    )
  }

  const limit = PLAN_LIMITS[user.plan]
  const usagePercent = Math.round((user.articlesUsed / limit) * 100)

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">Bonjour 👋</h1>
        <p className="text-gray-400">Voici un aperçu de votre activité AutoSEO</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Articles ce mois", value: user.articlesUsed, suffix: `/ ${limit === 9999 ? "∞" : limit}` },
          { label: "Articles total", value: user.articles.length, suffix: "" },
          { label: "Score SEO moyen", value: user.articles.length ? Math.round(user.articles.reduce((a: number, b: { seoScore: number }) => a + b.seoScore, 0) / user.articles.length) : 0, suffix: "/100" },
          { label: "Plan actuel", value: user.plan, suffix: "" },
        ].map((stat) => (
          <div key={stat.label} className="border border-white/10 bg-white/3 rounded-xl p-5">
            <div className="text-gray-500 text-xs mb-2">{stat.label}</div>
            <div className="text-2xl font-bold text-white">
              {stat.value}
              <span className="text-gray-500 text-sm font-normal ml-1">{stat.suffix}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Usage bar */}
      <div className="border border-white/10 bg-white/3 rounded-xl p-6 mb-8">
        <div className="flex justify-between text-sm mb-3">
          <span className="text-white font-medium">Utilisation mensuelle</span>
          <span className="text-gray-400">
            {user.articlesUsed} / {limit === 9999 ? "∞" : limit} articles
          </span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${usagePercent > 80 ? "bg-red-500" : "bg-violet-500"}`}
            style={{ width: `${Math.min(usagePercent, 100)}%` }}
          />
        </div>
        {user.plan === "STARTER" && (
          <Link href="/#pricing" className="text-violet-400 text-xs mt-2 inline-block hover:underline">
            Passer au plan Pro pour 50 articles/mois →
          </Link>
        )}
      </div>

      {/* Quick actions */}
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <Link
          href="/dashboard/articles/new"
          className="border border-violet-500/30 bg-violet-500/10 hover:bg-violet-500/20 rounded-xl p-6 flex items-center gap-4 transition-all"
        >
          <span className="text-3xl">✨</span>
          <div>
            <div className="text-white font-semibold">Générer un article</div>
            <div className="text-gray-400 text-sm">Créer un nouveau contenu SEO IA</div>
          </div>
        </Link>
        <Link
          href="/dashboard/keywords"
          className="border border-white/10 bg-white/3 hover:bg-white/8 rounded-xl p-6 flex items-center gap-4 transition-all"
        >
          <span className="text-3xl">🔍</span>
          <div>
            <div className="text-white font-semibold">Recherche de mots-clés</div>
            <div className="text-gray-400 text-sm">Explorer les opportunités SEO</div>
          </div>
        </Link>
      </div>

      {/* Recent articles */}
      {user.articles.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Articles récents</h2>
            <Link href="/dashboard/articles" className="text-violet-400 text-sm hover:underline">
              Voir tout →
            </Link>
          </div>
          <div className="space-y-3">
            {user.articles.map((article: { id: string; title: string; keyword: string; wordCount: number; createdAt: Date; seoScore: number }) => (
              <div key={article.id} className="border border-white/10 bg-white/3 rounded-xl px-5 py-4 flex items-center justify-between">
                <div>
                  <div className="text-white font-medium text-sm">{article.title}</div>
                  <div className="text-gray-500 text-xs mt-1">
                    {article.keyword} • {article.wordCount} mots •{" "}
                    {new Date(article.createdAt).toLocaleDateString("fr-FR")}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-sm font-bold ${
                      article.seoScore >= 80 ? "text-emerald-400" : article.seoScore >= 60 ? "text-yellow-400" : "text-red-400"
                    }`}
                  >
                    {article.seoScore}/100
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
