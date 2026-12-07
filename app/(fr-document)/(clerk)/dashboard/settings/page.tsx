import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"
import Link from "next/link"

const PLAN_DETAILS: Record<string, { label: string; price: string; limit: string; color: string }> = {
  STARTER: { label: "Starter", price: "19€/mois", limit: "10 articles/mois", color: "text-gray-400" },
  PRO: { label: "Pro", price: "49€/mois", limit: "50 articles/mois", color: "text-violet-400" },
  AGENCY: { label: "Agence", price: "149€/mois", limit: "Illimité", color: "text-amber-400" },
}

export default async function SettingsPage() {
  const { userId } = await auth()
  const user = await db.user.findUnique({ where: { clerkId: userId! } })
  if (!user) return null

  const plan = PLAN_DETAILS[user.plan]

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-white mb-8">Paramètres</h1>

      <div className="space-y-6">
        {/* Account */}
        <div className="border border-white/10 bg-white/3 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-4">Compte</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Email</span>
              <span className="text-white">{user.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Membre depuis</span>
              <span className="text-white">
                {new Date(user.createdAt).toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
              </span>
            </div>
          </div>
        </div>

        {/* Plan */}
        <div className="border border-white/10 bg-white/3 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-4">Abonnement</h2>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className={`font-bold text-lg ${plan.color}`}>{plan.label}</div>
              <div className="text-gray-500 text-sm">{plan.price} • {plan.limit}</div>
            </div>
            {user.plan !== "AGENCY" && (
              <Link href="/#pricing" className="bg-violet-600 hover:bg-violet-500 text-white text-sm px-4 py-2 rounded-lg transition-all">
                Upgrader
              </Link>
            )}
          </div>
          <div className="text-gray-500 text-xs">
            Articles utilisés ce mois : {user.articlesUsed}
          </div>
        </div>
      </div>
    </div>
  )
}
