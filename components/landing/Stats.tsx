const STATS = [
  { value: "100K+", label: "Articles générés" },
  { value: "15", label: "Niches spécialisées" },
  { value: "30+", label: "Langues supportées" },
  { value: "98%", label: "Taux de satisfaction" },
]

export function Stats() {
  return (
    <section className="bg-black border-y border-white/10 py-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
