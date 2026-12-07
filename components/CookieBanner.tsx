"use client";

import { useEffect, useState } from "react";

const CONSENT_KEY = "st_cookies";

type Gtag = {
  (
    command: "consent",
    action: "update",
    params: { analytics_storage: "granted" | "denied" },
  ): void;
  (
    command: "event",
    name: "page_view",
    params: { send_to: string; page_location: string; page_title: string },
  ): void;
};

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    window.requestAnimationFrame(() => {
      setVisible(!localStorage.getItem(CONSENT_KEY));
    });
  }, []);

  function handleAccept() {
    const alreadyAccepted = localStorage.getItem(CONSENT_KEY) === "accepted";
    localStorage.setItem(CONSENT_KEY, "accepted");
    const browserWindow = window as Window & {
      gtag?: Gtag;
    };
    if (typeof browserWindow.gtag === "function") {
      browserWindow.gtag("consent", "update", { analytics_storage: "granted" });
      if (!alreadyAccepted) {
        browserWindow.gtag("event", "page_view", {
          send_to: "G-GLPK1L2ZLF",
          page_location: window.location.href,
          page_title: document.title,
        });
      }
    }
    setVisible(false);
  }

  function handleDecline() {
    localStorage.setItem(CONSENT_KEY, "declined");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-28 left-3 right-3 z-50 rounded-lg border border-white/10 bg-[#0b0f14]/95 px-3 py-3 shadow-[0_18px_70px_rgba(0,0,0,0.35)] backdrop-blur sm:bottom-4 sm:left-1/2 sm:right-auto sm:w-[min(760px,calc(100vw-2rem))] sm:-translate-x-1/2 sm:px-4"
      style={{ fontFamily: '"DM Sans", Arial, Helvetica, sans-serif' }}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <p className="text-xs leading-5 text-slate-300 sm:text-sm">
          Nous utilisons des cookies analytiques pour améliorer votre expérience et
          mesurer les performances du site.{" "}
          <a href="/politique-de-confidentialite" className="font-medium text-white underline underline-offset-4">
            En savoir plus
          </a>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={handleDecline}
            className="min-h-10 flex-1 rounded-lg border border-white/10 bg-white/10 px-4 text-sm font-medium text-slate-200 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 sm:flex-none"
          >
            Refuser
          </button>
          <button
            onClick={handleAccept}
            className="min-h-10 flex-1 rounded-lg bg-white px-4 text-sm font-semibold text-black transition-colors hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 sm:flex-none"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
