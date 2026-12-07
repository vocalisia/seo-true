"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { UserButton } from "@clerk/nextjs"

const NAV = [
  { href: "/dashboard", label: "Vue d'ensemble", icon: "◈" },
  { href: "/dashboard/articles", label: "Mes articles", icon: "📄" },
  { href: "/dashboard/articles/new", label: "Nouvel article", icon: "✨" },
  { href: "/dashboard/keywords", label: "Mots-clés", icon: "🔍" },
  { href: "/dashboard/settings", label: "Paramètres", icon: "⚙️" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 shrink-0 border-r border-white/10 bg-black h-screen sticky top-0 flex flex-col">
      <div className="p-5 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center text-white font-black text-xs">A</div>
          <span className="text-white font-bold">AutoSEO</span>
        </Link>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
              pathname === item.href
                ? "bg-violet-600/20 text-violet-300 border border-violet-500/30"
                : "text-gray-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <UserButton />
      </div>
    </aside>
  )
}
