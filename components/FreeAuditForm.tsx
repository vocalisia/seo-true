"use client"

import { FormEvent, useState } from "react"
import { ArrowRight, CheckCircle2, LoaderCircle, MessageCircle } from "lucide-react"

type FormStatus = "idle" | "submitting" | "success" | "error"
type Locale = "en" | "fr" | "de" | "nl"
type Props = { locale?: Locale }

const initialValues = { name: "", email: "", website: "", business: "", market: "", phone: "", priority: "" }

const copy: Record<Locale, Record<string, string>> = {
  en: { name: "Full name", email: "Work email", website: "Website to review", business: "Business name", market: "Main target market", phone: "WhatsApp number", priority: "What would you like to improve first?", submit: "Request my free audit", sending: "Sending your request", whatsapp: "Prefer WhatsApp? Start the audit there", success: "Request received. We will confirm your audit slot shortly.", namePlaceholder: "Your name", emailPlaceholder: "you@business.com", websitePlaceholder: "yourwebsite.com", businessPlaceholder: "Your company", marketPlaceholder: "Country or city", phonePlaceholder: "Country code + number", priorityPlaceholder: "For example: a slow website, low Google visibility, no enquiries or a WordPress rebuild.", whatsappPrefix: "Hi SEO-TRUE, I would like my free 30-minute website and SEO audit. My website is: " },
  fr: { name: "Nom complet", email: "Email professionnel", website: "Site à examiner", business: "Nom de l’entreprise", market: "Marché principal", phone: "Numéro WhatsApp", priority: "Que souhaitez-vous améliorer en premier ?", submit: "Demander mon audit gratuit", sending: "Envoi de votre demande", whatsapp: "Vous préférez WhatsApp ? Démarrez l’audit ici", success: "Demande reçue. Nous confirmerons votre créneau d’audit rapidement.", namePlaceholder: "Votre nom", emailPlaceholder: "vous@entreprise.com", websitePlaceholder: "votresite.com", businessPlaceholder: "Votre entreprise", marketPlaceholder: "Pays ou ville", phonePlaceholder: "Indicatif pays + numéro", priorityPlaceholder: "Par exemple : site lent, faible visibilité Google, peu de demandes ou refonte WordPress.", whatsappPrefix: "Bonjour SEO-TRUE, je souhaite un audit gratuit de 30 minutes. Mon site est : " },
  de: { name: "Vollständiger Name", email: "Geschäftliche E-Mail", website: "Zu prüfende Website", business: "Unternehmensname", market: "Wichtigster Zielmarkt", phone: "WhatsApp-Nummer", priority: "Was möchten Sie zuerst verbessern?", submit: "Mein kostenloses Audit anfragen", sending: "Ihre Anfrage wird gesendet", whatsapp: "Lieber WhatsApp? Starten Sie das Audit hier", success: "Anfrage erhalten. Wir bestätigen Ihren Audit-Termin in Kürze.", namePlaceholder: "Ihr Name", emailPlaceholder: "sie@unternehmen.de", websitePlaceholder: "ihrewebsite.de", businessPlaceholder: "Ihr Unternehmen", marketPlaceholder: "Land oder Stadt", phonePlaceholder: "Ländervorwahl + Nummer", priorityPlaceholder: "Zum Beispiel: langsame Website, geringe Google-Sichtbarkeit, wenige Anfragen oder WordPress-Relaunch.", whatsappPrefix: "Hallo SEO-TRUE, ich möchte ein kostenloses 30-Minuten-Website- und SEO-Audit. Meine Website ist: " },
  nl: { name: "Volledige naam", email: "Zakelijk e-mailadres", website: "Website om te beoordelen", business: "Bedrijfsnaam", market: "Belangrijkste doelmarkt", phone: "WhatsApp-nummer", priority: "Wat wil je als eerste verbeteren?", submit: "Mijn gratis audit aanvragen", sending: "Je aanvraag wordt verstuurd", whatsapp: "Liever WhatsApp? Start de audit hier", success: "Aanvraag ontvangen. We bevestigen je auditmoment binnenkort.", namePlaceholder: "Je naam", emailPlaceholder: "jij@bedrijf.nl", websitePlaceholder: "jouwwebsite.nl", businessPlaceholder: "Je bedrijf", marketPlaceholder: "Land of stad", phonePlaceholder: "Landcode + nummer", priorityPlaceholder: "Bijvoorbeeld: trage website, lage Google-zichtbaarheid, weinig aanvragen of een WordPress-redesign.", whatsappPrefix: "Hallo SEO-TRUE, ik wil graag een gratis website- en SEO-audit van 30 minuten. Mijn website is: " },
}

export function FreeAuditForm({ locale = "en" }: Props) {
  const [values, setValues] = useState(initialValues)
  const [status, setStatus] = useState<FormStatus>("idle")
  const [feedback, setFeedback] = useState("")
  const text = copy[locale]
  const update = (field: keyof typeof initialValues, value: string) => setValues((current) => ({ ...current, [field]: value }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setStatus("submitting")
    setFeedback("")
    const message = ["Free 30-minute audit request", `Business: ${values.business}`, `Target market: ${values.market}`, `WhatsApp: ${values.phone}`, `Priority: ${values.priority}`].join("\n")
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: values.name, email: values.email, phone: values.phone, domain: values.website, message, company: "" }) })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.error || "Your request could not be sent.")
      const gtag = (window as typeof window & { gtag?: (command: string, eventName: string, parameters: Record<string, string>) => void }).gtag
      gtag?.("event", "generate_lead", { event_category: "lead", event_label: "free_seo_audit_form_success", form_name: "free_seo_audit", page_location: window.location.href })
      setStatus("success")
      setFeedback(text.success)
      setValues(initialValues)
    } catch (error) {
      setStatus("error")
      setFeedback(error instanceof Error ? error.message : "Your request could not be sent.")
    }
  }

  const whatsappUrl = `https://wa.me/41799394222?text=${encodeURIComponent(`${text.whatsappPrefix}${values.website || "[website URL]"}`)}`
  const inputClass = "min-h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-base text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"

  return <form id="free-seo-audit" className="rounded-2xl border border-white/10 bg-[#0b0f14] p-5 shadow-[0_24px_90px_rgba(0,0,0,0.3)] sm:p-7" onSubmit={submit}>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-medium text-slate-200">{text.name}<input value={values.name} onChange={(event) => update("name", event.target.value)} name="name" autoComplete="name" required maxLength={120} className={inputClass} placeholder={text.namePlaceholder} /></label>
      <label className="grid gap-2 text-sm font-medium text-slate-200">{text.email}<input value={values.email} onChange={(event) => update("email", event.target.value)} name="email" type="email" autoComplete="email" required maxLength={254} className={inputClass} placeholder={text.emailPlaceholder} /></label>
    </div>
    <label className="mt-5 grid gap-2 text-sm font-medium text-slate-200">{text.website}<input value={values.website} onChange={(event) => update("website", event.target.value)} name="website" inputMode="url" required maxLength={253} className={inputClass} placeholder={text.websitePlaceholder} /></label>
    <div className="mt-5 grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-medium text-slate-200">{text.business}<input value={values.business} onChange={(event) => update("business", event.target.value)} name="business" required maxLength={120} className={inputClass} placeholder={text.businessPlaceholder} /></label>
      <label className="grid gap-2 text-sm font-medium text-slate-200">{text.market}<input value={values.market} onChange={(event) => update("market", event.target.value)} name="market" required maxLength={120} className={inputClass} placeholder={text.marketPlaceholder} /></label>
    </div>
    <label className="mt-5 grid gap-2 text-sm font-medium text-slate-200">{text.phone}<input value={values.phone} onChange={(event) => update("phone", event.target.value)} name="phone" type="tel" autoComplete="tel" pattern={String.raw`\+?[0-9][0-9 \(\)\.\-]{6,38}[0-9]`} inputMode="tel" required maxLength={40} className={inputClass} placeholder={text.phonePlaceholder} /></label>
    <label className="mt-5 grid gap-2 text-sm font-medium text-slate-200">{text.priority}<textarea value={values.priority} onChange={(event) => update("priority", event.target.value)} name="priority" required maxLength={1200} rows={4} className={`resize-y ${inputClass} py-2.5 leading-6`} placeholder={text.priorityPlaceholder} /></label>
    <div className="mt-6 flex flex-col gap-3">
      <button type="submit" disabled={status === "submitting"} className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-black transition hover:bg-cyan-100 disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200">{status === "submitting" ? <LoaderCircle className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}{status === "submitting" ? text.sending : text.submit}</button>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-emerald-300/70 hover:bg-emerald-300/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"><MessageCircle className="size-4 text-emerald-300" />{text.whatsapp}</a>
    </div>
    {feedback && <p className={`mt-5 flex items-start gap-2 rounded-lg border px-3 py-2.5 text-sm leading-6 ${status === "success" ? "border-emerald-300/25 bg-emerald-300/10 text-emerald-100" : "border-red-300/25 bg-red-300/10 text-red-100"}`} role="status" aria-live="polite">{status === "success" && <CheckCircle2 className="mt-0.5 size-4 shrink-0" />}{feedback}</p>}
  </form>
}