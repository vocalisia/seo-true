import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center text-white font-black text-xs">S</div>
              <span className="text-white font-bold">SEO-True</span>
            </div>
            <p className="text-gray-600 text-sm">Générateur d&apos;articles SEO haute autorité par IA. Publiés sur domaines DA 40-60+.</p>
          </div>
          <div>
            <div className="text-white font-semibold text-sm mb-4">Produit</div>
            <div className="space-y-2 text-sm text-gray-500">
              <Link href="#niches" className="block hover:text-gray-300 transition-colors">Niches</Link>
              <Link href="/contact" className="block hover:text-gray-300 transition-colors">Audit gratuit 30 min</Link>
              <Link href="#demo" className="block hover:text-gray-300 transition-colors">Démo</Link>
              <Link href="/blog" className="block hover:text-gray-300 transition-colors">Blog</Link>
              <Link href="/a-propos" className="block hover:text-gray-300 transition-colors">À propos</Link>
            </div>
          </div>
          <div>
            <div className="text-white font-semibold text-sm mb-4">Légal</div>
            <div className="space-y-2 text-sm text-gray-500">
              <Link href="/politique-de-confidentialite" className="block hover:text-gray-300 transition-colors">Confidentialité</Link>
              <Link href="/mentions-legales" className="block hover:text-gray-300 transition-colors">Mentions légales</Link>
            </div>
          </div>
          <div>
            <div className="text-white font-semibold text-sm mb-4">Contact</div>
            <div className="space-y-2 text-sm text-gray-500">
              <a href="mailto:contact@seo-true.com" className="block hover:text-gray-300 transition-colors">contact@seo-true.com</a>
              <a href="https://www.linkedin.com/company/seo-true" target="_blank" rel="noopener noreferrer" className="block hover:text-gray-300 transition-colors">LinkedIn</a>
              <a href="https://x.com/seotrue" target="_blank" rel="noopener noreferrer" className="block hover:text-gray-300 transition-colors">X / Twitter</a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-gray-600 text-xs">
          © 2026 SEO-True. Tous droits réservés. Propulsé par Claude (Anthropic).
        </div>
      </div>
    </footer>
  )
}
