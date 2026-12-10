import type { Metadata } from "next"
import Link from "next/link"
import { SignUp } from "@clerk/nextjs"

export const metadata: Metadata = {
  title: "Créer un compte — SEO-True",
  description: "Créez votre compte SEO-True gratuitement. 1 article SEO offert sans carte bancaire, backlinks DA 40+ inclus.",
  robots: { index: false, follow: false },
}

export default function SignUpPage() {
  return (
    <main className="min-h-screen bg-[#030014] text-white relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-indigo-600/20 blur-3xl pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-purple-600/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-cyan-600/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 min-h-screen grid lg:grid-cols-2">
        {/* LEFT — Brand panel */}
        <aside className="hidden lg:flex flex-col justify-between p-12 border-r border-white/5">
          <Link href="/" className="flex items-center gap-2 group w-fit">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-lg shadow-purple-500/40">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </span>
            <span className="font-black text-2xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              SEO-True
            </span>
          </Link>

          <div className="max-w-md">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-semibold text-indigo-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              1 article gratuit · sans CB
            </div>

            <h1 className="text-4xl xl:text-5xl font-black leading-tight">
              Crée ton compte{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                en 30 secondes
              </span>
            </h1>
            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              Rejoins les utilisateurs qui automatisent leur stratégie de contenu SEO sur des domaines haute autorité.
            </p>

            <ul className="mt-10 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-md bg-indigo-500/20 border border-indigo-500/40">
                  <svg className="w-3 h-3 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-gray-300">1 article SEO offert sans carte bancaire</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-md bg-indigo-500/20 border border-indigo-500/40">
                  <svg className="w-3 h-3 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-gray-300">Articles 1500-3000 mots optimisés Hn + maillage</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-md bg-indigo-500/20 border border-indigo-500/40">
                  <svg className="w-3 h-3 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-gray-300">Publication automatique sur domaines DA 40-60+</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-md bg-indigo-500/20 border border-indigo-500/40">
                  <svg className="w-3 h-3 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-gray-300">Vérification de l'indexation après publication</span>
              </li>
            </ul>
          </div>

          <div className="text-xs text-gray-500">
            <p>
              Déjà un compte ?{" "}
              <Link href="/sign-in" className="text-indigo-400 hover:text-indigo-300 underline">
                Se connecter
              </Link>
            </p>
            <p className="mt-2">
              <Link href="/" className="hover:text-gray-300 transition">
                ← Retour à l&apos;accueil
              </Link>
            </p>
          </div>
        </aside>

        {/* RIGHT — Auth form */}
        <section className="flex flex-col items-center justify-center p-6 sm:p-12">
          <Link href="/" className="lg:hidden flex items-center gap-2 mb-10">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-lg shadow-purple-500/40">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </span>
            <span className="font-black text-xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              SEO-True
            </span>
          </Link>

          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold">Créer un compte</h2>
              <p className="mt-2 text-sm text-gray-400">
                1 article SEO offert · sans carte bancaire
              </p>
            </div>

            <SignUp
              routing="path"
              path="/sign-up"
              signInUrl="/sign-in"
              fallbackRedirectUrl="/dashboard"
              appearance={{
                variables: {
                  colorBackground: "#0b0b1a",
                  colorText: "#ffffff",
                  colorTextSecondary: "#94a3b8",
                  colorPrimary: "#6366f1",
                  colorDanger: "#ef4444",
                  colorSuccess: "#22c55e",
                  colorInputBackground: "#11112a",
                  colorInputText: "#ffffff",
                  colorNeutral: "#ffffff",
                  borderRadius: "0.75rem",
                  fontFamily: "Inter, system-ui, sans-serif",
                } as Record<string, string>, // older variable names, no longer in Clerk's types
                elements: {
                  rootBox: "w-full",
                  card: "bg-white/[0.03] border border-white/10 shadow-2xl shadow-indigo-500/5 backdrop-blur-xl",
                  headerTitle: "hidden",
                  headerSubtitle: "hidden",
                  socialButtonsBlockButton: "border border-white/10 hover:bg-white/5 transition",
                  dividerLine: "bg-white/10",
                  dividerText: "text-gray-500",
                  formFieldLabel: "text-gray-300 text-sm",
                  formFieldInput: "bg-[#11112a] border border-white/10 focus:border-indigo-500 text-white",
                  formButtonPrimary:
                    "bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 shadow-lg shadow-indigo-500/20 transition",
                  footerActionLink: "text-indigo-400 hover:text-indigo-300",
                  formResendCodeLink: "text-indigo-400 hover:text-indigo-300",
                },
              }}
            />

            <div className="lg:hidden mt-8 text-center text-xs text-gray-500 space-y-2">
              <p>
                Déjà inscrit ?{" "}
                <Link href="/sign-in" className="text-indigo-400 hover:text-indigo-300 underline">
                  Se connecter
                </Link>
              </p>
              <p>
                <Link href="/" className="hover:text-gray-300 transition">
                  ← Accueil
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
