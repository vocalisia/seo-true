import Image from "next/image"
import type { Metadata } from "next"
import { CheckCircle2, Clock3, SearchCheck } from "lucide-react"
import { FreeAuditForm } from "@/components/FreeAuditForm"
import { SeoTrueShell } from "@/components/SeoTrueChrome"

export const metadata: Metadata = {
  title: "Free SEO Audit | Website Visibility Review",
  description: "Request a free 30-minute SEO and website audit. Get practical priorities for speed, indexation, Google visibility and conversions.",
  alternates: { canonical: "https://seo-true.com/free-seo-audit" },
  openGraph: { title: "Free SEO Audit | SEO-TRUE", description: "A practical 30-minute review of website speed, indexation, visibility and conversion blockers.", url: "https://seo-true.com/free-seo-audit", type: "website" },
}

const outcomes = ["A clear view of the technical and visibility blockers", "The priority pages or issues to address first", "A realistic next step: repair, content plan or rebuild"]

export default function FreeSeoAuditPage() {
  return <SeoTrueShell><section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16"><div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start"><div className="pt-2"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">SEO-TRUE free review</p><h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-[-0.045em] text-white sm:text-7xl">Find what is holding your website back.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">In 30 minutes, we review the signals that affect whether a website can be found, trusted and contacted: speed, crawlability, indexation, page focus and the path to enquiry.</p><div className="mt-8 grid gap-3 sm:grid-cols-3"><div className="rounded-xl border border-white/10 bg-white/[0.035] p-4"><Clock3 className="size-5 text-cyan-200" /><p className="mt-3 text-sm font-semibold text-white">30 minutes</p><p className="mt-1 text-xs leading-5 text-slate-400">Focused, practical review.</p></div><div className="rounded-xl border border-white/10 bg-white/[0.035] p-4"><SearchCheck className="size-5 text-cyan-200" /><p className="mt-3 text-sm font-semibold text-white">Your real website</p><p className="mt-1 text-xs leading-5 text-slate-400">Not a generic scorecard.</p></div><div className="rounded-xl border border-white/10 bg-white/[0.035] p-4"><CheckCircle2 className="size-5 text-cyan-200" /><p className="mt-3 text-sm font-semibold text-white">Clear priorities</p><p className="mt-1 text-xs leading-5 text-slate-400">Know what to fix first.</p></div></div><div className="mt-10 rounded-2xl border border-white/10 bg-[#0b0f14] p-6"><h2 className="text-xl font-semibold text-white">What you receive</h2><ul className="mt-5 space-y-3">{outcomes.map((outcome) => <li key={outcome} className="flex gap-3 text-sm leading-6 text-slate-300"><CheckCircle2 className="mt-1 size-4 shrink-0 text-cyan-200" />{outcome}</li>)}</ul><p className="mt-5 text-xs leading-5 text-slate-500">No ranking promise. The review identifies the evidence and actions worth validating.</p></div></div><div><div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f14]"><Image src="/images/audit/seo-true-free-audit-20260722.png" alt="SEO consultant and small business owner reviewing a website audit" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" priority /></div><p className="mb-4 text-sm font-semibold text-slate-200">Request your audit</p><FreeAuditForm /></div></div></section></SeoTrueShell>
}
