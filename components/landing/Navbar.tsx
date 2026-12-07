"use client"

import Link from "next/link"
import { useState, useEffect } from "react"

const NAV_LINKS = [
  { href: "#niches", label: "Niches" },
  { href: "#demo", label: "Démo" },
  { href: "/blog", label: "Blog" },
  { href: "#pricing", label: "Tarifs" },
]

/* ─────────────────────────────────────────────
   Logo SVG — inline replica of /public/icon.svg
   gradient cyan → indigo → violet
───────────────────────────────────────────── */
function LogoIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="nav-logo-g"
          x1="0"
          y1="0"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="10" fill="url(#nav-logo-g)" />
      <rect x="7" y="20" width="5" height="9" rx="1.5" fill="white" opacity="0.9" />
      <rect x="14" y="14" width="5" height="15" rx="1.5" fill="white" />
      <rect x="21" y="9" width="5" height="20" rx="1.5" fill="white" opacity="0.9" />
      <path
        d="M26 8 L29 12 L33 6"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ─────────────────────────────────────────────
   Hamburger — pure SVG lines, animated via
   Tailwind group classes passed as props
───────────────────────────────────────────── */
function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="14"
      viewBox="0 0 20 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className="overflow-visible"
    >
      {/* Top bar */}
      <line
        x1="0"
        y1="1"
        x2="20"
        y2="1"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        className={[
          "origin-center transition-all duration-200",
          open ? "[transform:translateY(6px)_rotate(45deg)]" : "",
        ].join(" ")}
      />
      {/* Middle bar */}
      <line
        x1="0"
        y1="7"
        x2="20"
        y2="7"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        className={[
          "transition-opacity duration-150",
          open ? "opacity-0" : "opacity-100",
        ].join(" ")}
      />
      {/* Bottom bar */}
      <line
        x1="0"
        y1="13"
        x2="20"
        y2="13"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        className={[
          "origin-center transition-all duration-200",
          open ? "[transform:translateY(-6px)_rotate(-45deg)]" : "",
        ].join(" ")}
      />
    </svg>
  )
}

/* ─────────────────────────────────────────────
   Arrow icon for CTA button
───────────────────────────────────────────── */
function ArrowIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2 6.5h9M7.5 3l3.5 3.5L7.5 10"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ─────────────────────────────────────────────
   User icon for mobile Connexion link
───────────────────────────────────────────── */
function UserIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7.5 1a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM2 13.5c0-2.485 2.462-4.5 5.5-4.5s5.5 2.015 5.5 4.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* ─────────────────────────────────────────────
   Main Navbar component
───────────────────────────────────────────── */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const navClass = [
    "transition-all duration-300",
    scrolled
      ? "bg-black/90 backdrop-blur-2xl border-b border-white/[0.07] shadow-[0_1px_40px_rgba(124,58,237,0.08)]"
      : "bg-black/60 backdrop-blur-xl border-b border-white/[0.04]",
  ].join(" ")

  // Extracted as typed string literals so ARIA linter accepts static values
  const ariaExpanded: "true" | "false" = menuOpen ? "true" : "false"
  const ariaHidden: "true" | "false" = menuOpen ? "false" : "true"

  return (
    <header className="fixed top-0 left-0 right-0 z-50">

      {/* ── Main bar ── */}
      <nav className={navClass} aria-label="Navigation principale">
        <div className="max-w-6xl mx-auto px-5 md:px-6 h-16 flex items-center justify-between gap-6">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="SEO-True — accueil"
          >
            <div className="relative flex-none">
              {/* Glow halo behind logo on hover */}
              <div
                className="absolute inset-0 rounded-[10px] blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-300 bg-[linear-gradient(135deg,#22d3ee,#7c3aed)]"
                aria-hidden="true"
              />
              <LogoIcon />
            </div>

            <div className="flex items-baseline gap-1.5">
              <span className="text-white font-bold text-[1.05rem] tracking-tight leading-none">
                SEO-True
              </span>
              <span className="inline-flex items-center text-[0.6rem] font-semibold tracking-wider uppercase leading-none px-1.5 py-0.5 rounded-full border border-violet-500/30 bg-violet-500/[0.12] text-violet-400">
                IA
              </span>
            </div>
          </Link>

          {/* Desktop nav links — plain list, no ARIA role override */}
          <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group relative flex items-center px-3.5 py-2 text-sm font-medium text-gray-400 rounded-md hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  {label}
                  {/* Sliding underline on hover */}
                  <span
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-px bg-violet-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <Link
              href="/sign-in"
              className="px-4 py-2 text-sm font-medium text-gray-400 rounded-lg hover:text-white hover:bg-white/[0.05] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              Connexion
            </Link>

            <Link
              href="/sign-up"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white rounded-lg bg-[linear-gradient(135deg,#7c3aed_0%,#6d28d9_100%)] shadow-[0_0_0_1px_rgba(124,58,237,0.5),0_0_18px_rgba(124,58,237,0.25)] hover:brightness-110 active:scale-[0.97] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <ArrowIcon />
              Essai gratuit
            </Link>
          </div>

          {/* Mobile: mini CTA + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/sign-up"
              className="px-3 py-1.5 text-xs font-semibold text-white rounded-lg bg-[linear-gradient(135deg,#7c3aed_0%,#6d28d9_100%)] shadow-[0_0_0_1px_rgba(124,58,237,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              Essai gratuit
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={ariaExpanded}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              className="relative w-10 h-10 flex items-center justify-center rounded-lg text-white hover:bg-white/[0.07] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <HamburgerIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile dropdown — max-h transition, no JS height calc ── */}
      <div
        id="mobile-menu"
        aria-hidden={ariaHidden}
        className={[
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
          "bg-[rgba(5,5,5,0.97)] backdrop-blur-2xl",
          menuOpen
            ? "max-h-[400px] opacity-100 border-b border-white/[0.06]"
            : "max-h-0 opacity-0 border-b border-transparent",
        ].join(" ")}
      >
        <nav aria-label="Menu mobile">
          <ul className="max-w-6xl mx-auto px-5 py-4 flex flex-col gap-1 list-none m-0 p-0">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-300 rounded-lg hover:text-white hover:bg-white/[0.05] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0 bg-violet-500/60"
                    aria-hidden="true"
                  />
                  {label}
                </Link>
              </li>
            ))}

            <li role="separator" aria-hidden="true">
              <div className="my-2 border-t border-white/[0.06]" />
            </li>

            <li>
              <Link
                href="/sign-in"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-400 rounded-lg hover:text-white hover:bg-white/[0.05] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <UserIcon />
                Connexion
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
