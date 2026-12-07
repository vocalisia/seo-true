"use client"

import { FormEvent, useState } from "react"
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react"

type FormStatus = "idle" | "submitting" | "success" | "error"

const initialValues = {
  name: "",
  email: "",
  phone: "",
  domain: "",
  message: "",
  company: "",
}

export function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [status, setStatus] = useState<FormStatus>("idle")
  const [feedback, setFeedback] = useState("")

  function updateValue(field: keyof typeof initialValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setStatus("submitting")
    setFeedback("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const payload = await response.json()

      if (!response.ok) {
        throw new Error(payload.error || "Votre demande n'a pas pu être envoyée.")
      }

      const gtag = (window as typeof window & {
        gtag?: (command: string, eventName: string, parameters: Record<string, string>) => void
      }).gtag
      if (gtag) {
        gtag("event", "generate_lead", {
          event_category: "lead",
          event_label: "contact_form_success",
          form_name: "contact",
          page_location: window.location.href,
        })
      }
      setStatus("success")
      setFeedback("Demande envoyée. Nous revenons vers vous rapidement.")
      setValues(initialValues)
    } catch (error) {
      setStatus("error")
      setFeedback(error instanceof Error ? error.message : "Votre demande n'a pas pu être envoyée.")
    }
  }

  return (
    <form
      className="rounded-lg border border-white/10 bg-[#0b0f14] p-5 shadow-[0_18px_70px_rgba(0,0,0,0.22)] sm:p-7"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-200">
          Votre nom
          <input
            value={values.name}
            onChange={(event) => updateValue("name", event.target.value)}
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            className="min-h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-base text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
            placeholder="Nom et prénom"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-200">
          Email professionnel
          <input
            value={values.email}
            onChange={(event) => updateValue("email", event.target.value)}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className="min-h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-base text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
            placeholder="vous@entreprise.fr"
          />
        </label>
      </div>

      <label className="mt-5 grid gap-2 text-sm font-medium text-slate-200">
        Téléphone
        <input value={values.phone} onChange={(event) => updateValue("phone", event.target.value)} name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={40} pattern={String.raw`\+?[0-9][0-9 \(\)\.\-]{6,38}[0-9]`} className="min-h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-base text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20" placeholder="+33 6 12 34 56 78" />
      </label>

      <label className="mt-5 grid gap-2 text-sm font-medium text-slate-200">
        Domaine à analyser
        <input
          value={values.domain}
          onChange={(event) => updateValue("domain", event.target.value)}
          name="domain"
          inputMode="url"
          maxLength={253}
          className="min-h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-base text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
          placeholder="exemple.fr"
        />
      </label>

      <label className="mt-5 grid gap-2 text-sm font-medium text-slate-200">
        Votre priorité
        <textarea
          value={values.message}
          onChange={(event) => updateValue("message", event.target.value)}
          name="message"
          required
          maxLength={3000}
          rows={5}
          className="resize-y rounded-lg border border-white/10 bg-black/25 px-3 py-2.5 text-base leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
          placeholder="Ex. pages non indexées, baisse de trafic, problème de sitemap..."
        />
      </label>

      <label className="sr-only" aria-hidden="true">
        Société
        <input
          value={values.company}
          onChange={(event) => updateValue("company", event.target.value)}
          name="company"
          tabIndex={-1}
          autoComplete="off"
        />
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-slate-500">Réponse par email avec les premières priorités.</p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-cyan-100 disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
        >
          {status === "submitting" ? <LoaderCircle className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
          {status === "submitting" ? "Envoi en cours" : "Envoyer la demande"}
        </button>
      </div>

      {feedback && (
        <p
          className={`mt-5 flex items-start gap-2 rounded-lg border px-3 py-2.5 text-sm leading-6 ${
            status === "success"
              ? "border-emerald-300/25 bg-emerald-300/10 text-emerald-100"
              : "border-red-300/25 bg-red-300/10 text-red-100"
          }`}
          role="status"
          aria-live="polite"
        >
          {status === "success" && <CheckCircle2 className="mt-0.5 size-4 shrink-0" />}
          {feedback}
        </p>
      )}
    </form>
  )
}
