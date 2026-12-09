import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Gauge,
  Search,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/free-seo-audit", label: "Free SEO Audit" },
  { href: "/blog", label: "Articles" },
  { href: "/audit-search-console", label: "Audit GSC" },
  { href: "/simulateur-ctr-seo", label: "Simulateur CTR" },
  { href: "/generateur-title-meta", label: "Titles & metas" },
];

export function SeoTrueLogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient
          id="seo-true-logo-gradient"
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
      <rect width="36" height="36" rx="10" fill="url(#seo-true-logo-gradient)" />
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
  );
}

export function SeoTrueBrandLockup({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="relative flex-none">
        <span
          className="absolute inset-0 rounded-[10px] bg-[linear-gradient(135deg,#22d3ee,#7c3aed)] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-60"
          aria-hidden="true"
        />
        <SeoTrueLogoIcon />
      </span>
      <span className="flex items-baseline">
        <span className="text-[1.05rem] font-bold leading-none tracking-tight text-white">
          SEO-True
        </span>
      </span>
    </span>
  );
}

export function SeoTrueLogo() {
  return (
    <Link href="/" className="group inline-flex items-center" aria-label="SEO-True - accueil">
      <SeoTrueBrandLockup />
    </Link>
  );
}

export function SeoTrueArticleVisual({
  title,
  label = "Guide SEO",
  compact = false,
  className = "",
}: {
  title: string;
  label?: string;
  compact?: boolean;
  className?: string;
}) {
  const bars = compact ? [42, 66, 50, 82, 62] : [34, 58, 45, 76, 54, 88, 70];

  return (
    <div
      className={`relative w-full min-h-[150px] overflow-hidden rounded-lg border border-white/10 bg-[#070a0f] ${className}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(103,232,249,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(103,232,249,0.08)_1px,transparent_1px)] bg-[size:42px_42px] opacity-55" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-300/80 via-violet-300/60 to-transparent" />
      <div className="relative flex h-full flex-col justify-between gap-4 p-4 sm:p-5">
        <SeoTrueBrandLockup compact className="origin-left scale-90" />
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100/85">
            {label}
          </p>
          <p
            className={`mt-2 line-clamp-3 font-semibold leading-tight text-white ${
              compact ? "text-base" : "text-xl sm:text-2xl"
            }`}
          >
            {title}
          </p>
        </div>
        <div className="grid h-10 grid-cols-7 items-end gap-1.5 sm:h-14">
          {bars.map((height, index) => (
            <span
              key={`${height}-${index}`}
              className="rounded-t bg-cyan-200/75"
              style={{ height: `${height}%`, opacity: 0.5 + index * 0.055 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SeoTrueHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050607]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <SeoTrueLogo />
          <Link
            href="/free-seo-audit"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-black transition hover:bg-cyan-100 lg:hidden"
          >
            Audit
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <nav className="flex flex-wrap gap-1 text-xs text-slate-300 sm:text-sm lg:items-center">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-2 transition hover:bg-white/8 hover:text-white sm:px-3"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/free-seo-audit"
            className="hidden shrink-0 items-center gap-2 rounded-lg bg-white px-4 py-2 font-semibold text-black transition hover:bg-cyan-100 lg:inline-flex"
          >
            Audit gratuit
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SeoTrueShell({ children }: { children: ReactNode }) {
  return (
    <main
      className="min-h-screen bg-[#050607] text-white"
      style={{ fontFamily: '"DM Sans", Arial, Helvetica, sans-serif' }}
    >
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] opacity-35" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-72 bg-gradient-to-b from-cyan-500/10 via-transparent to-transparent" />
      <SeoTrueHeader />
      <div className="relative">{children}</div>
      <SeoTrueFooter />
    </main>
  );
}

const footerExtraLinks = [
  { href: "/oliverlist-alternative", label: "Alternative Oliverlist" },
  { href: "/seo-for-south-african-businesses", label: "SEO South Africa" },
  {
    href: "/blog/estrategias-link-building-2025-guia-completa-para-posicionar-en-google",
    label: "Link building (ES)",
  },
];

export function SeoTrueFooter() {
  return (
    <footer className="relative border-t border-white/10 bg-black/30">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 text-sm text-slate-400 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <SeoTrueLogo />
          <p className="mt-3 max-w-2xl leading-6">
            SEO-True transforme Search Console, contenu et maillage interne en
            actions lisibles. Le design reste simple, rapide et construit pour
            inspirer confiance.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 md:justify-end">
          {navItems.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border border-white/10 px-3 py-2 text-slate-300 transition hover:border-cyan-200/50 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          {footerExtraLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border border-white/10 px-3 py-2 text-slate-300 transition hover:border-cyan-200/50 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

export function InsightPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-cyan-200/25 bg-cyan-200/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100">
      <CheckCircle2 className="size-4" aria-hidden="true" />
      {children}
    </span>
  );
}

export function TrustBar() {
  const items = [
    { icon: Search, label: "Search Console" },
    { icon: FileText, label: "Contenu utile" },
    { icon: Gauge, label: "Priorites claires" },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {items.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-medium text-slate-200"
        >
          <Icon className="size-4 text-cyan-200" aria-hidden="true" />
          {label}
        </div>
      ))}
    </div>
  );
}
