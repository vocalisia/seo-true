"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, MousePointerClick, RefreshCcw, TrendingUp } from "lucide-react";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("fr-FR").format(Math.round(value));
}

function formatDecimal(value: number) {
  return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 }).format(value);
}

export default function CtrSimulator() {
  const [impressions, setImpressions] = useState(12000);
  const [currentCtr, setCurrentCtr] = useState(1.2);
  const [targetCtr, setTargetCtr] = useState(2.8);
  const [pageCount, setPageCount] = useState(4);
  const [position, setPosition] = useState(8);

  const result = useMemo(() => {
    const cleanImpressions = clamp(impressions, 100, 1000000);
    const cleanCurrentCtr = clamp(currentCtr, 0.1, 30);
    const cleanTargetCtr = Math.max(cleanCurrentCtr, clamp(targetCtr, 0.1, 40));
    const cleanPageCount = clamp(pageCount, 1, 50);
    const cleanPosition = clamp(position, 1, 50);

    const currentClicks = cleanImpressions * (cleanCurrentCtr / 100);
    const targetClicks = cleanImpressions * (cleanTargetCtr / 100);
    const gain = Math.max(0, targetClicks - currentClicks);
    const gainByPage = gain / cleanPageCount;
    const effort =
      cleanPosition <= 3
        ? "Optimiser le snippet"
        : cleanPosition <= 10
          ? "Renforcer titre et contenu"
          : "Revoir intention et maillage";

    return {
      currentClicks,
      targetClicks,
      gain,
      gainByPage,
      effort,
      uplift: currentClicks > 0 ? (gain / currentClicks) * 100 : 0,
    };
  }, [currentCtr, impressions, pageCount, position, targetCtr]);

  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
      <form
        className="rounded-lg border border-white/10 bg-[#0b0f14]/90 p-5 shadow-[0_18px_70px_rgba(0,0,0,0.22)] sm:p-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="mb-6 flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-cyan-200 text-black">
            <Calculator aria-hidden="true" size={20} />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-white">Paramètres CTR</h2>
            <p className="mt-1 text-sm leading-6 text-slate-400">
              Entrez les impressions GSC, le CTR actuel et l&apos;objectif raisonnable après refresh.
            </p>
          </div>
        </div>

        <div className="grid gap-5">
          <label className="block text-sm font-medium text-slate-200">
            Impressions mensuelles
            <input
              type="number"
              min={100}
              max={1000000}
              value={impressions}
              onChange={(event) => setImpressions(clamp(Number(event.target.value), 100, 1000000))}
              className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-black/50 px-3 text-white outline-none transition focus:border-cyan-300"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-200">
              CTR actuel
              <div className="mt-2 flex items-center gap-3">
                <input
                  type="range"
                  min={0.1}
                  max={15}
                  step={0.1}
                  value={currentCtr}
                  onChange={(event) => setCurrentCtr(Number(event.target.value))}
                  className="w-full accent-cyan-300"
                />
                <span className="min-w-14 rounded-lg border border-white/10 bg-black/40 px-2 py-1 text-center text-sm text-slate-200">
                  {formatDecimal(currentCtr)}%
                </span>
              </div>
            </label>

            <label className="block text-sm font-medium text-slate-200">
              CTR visé
              <div className="mt-2 flex items-center gap-3">
                <input
                  type="range"
                  min={0.1}
                  max={20}
                  step={0.1}
                  value={targetCtr}
                  onChange={(event) => setTargetCtr(Number(event.target.value))}
                  className="w-full accent-emerald-300"
                />
                <span className="min-w-14 rounded-lg border border-white/10 bg-black/40 px-2 py-1 text-center text-sm text-slate-200">
                  {formatDecimal(targetCtr)}%
                </span>
              </div>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-200">
              Pages concernées
              <input
                type="number"
                min={1}
                max={50}
                value={pageCount}
                onChange={(event) => setPageCount(clamp(Number(event.target.value), 1, 50))}
                className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-black/50 px-3 text-white outline-none transition focus:border-cyan-300"
              />
            </label>

            <label className="block text-sm font-medium text-slate-200">
              Position moyenne
              <input
                type="number"
                min={1}
                max={50}
                value={position}
                onChange={(event) => setPosition(clamp(Number(event.target.value), 1, 50))}
                className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-black/50 px-3 text-white outline-none transition focus:border-cyan-300"
              />
            </label>
          </div>
        </div>
      </form>

      <aside className="rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6">
        <div className="mb-6 flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-200 text-black">
            <TrendingUp aria-hidden="true" size={20} />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-white">Projection</h2>
            <p className="mt-1 text-sm leading-6 text-slate-400" aria-live="polite">
              {result.effort} pour viser {formatNumber(result.gain)} clics mensuels en plus.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <MetricCard label="Clics actuels" value={formatNumber(result.currentClicks)} icon="click" />
          <MetricCard label="Clics visés" value={formatNumber(result.targetClicks)} icon="target" />
          <MetricCard label="Gain potentiel" value={formatNumber(result.gain)} icon="trend" />
          <MetricCard label="Par page" value={formatNumber(result.gainByPage)} icon="refresh" />
        </div>

        <div className="mt-6 rounded-lg border border-cyan-200/20 bg-cyan-200/10 p-4">
          <h3 className="text-base font-semibold text-white">Priorité recommandée</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Si le gain potentiel est important, commencez par les pages qui combinent impressions,
            position proche et intention claire. Un refresh léger suffit souvent pour tester.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Progression relative estimée : {formatDecimal(result.uplift)}%.
          </p>
          <Link
            href="/audit-search-console"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-black transition hover:bg-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-200"
          >
            Lire la méthode GSC
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </aside>
    </section>
  );
}

function MetricCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: "click" | "target" | "trend" | "refresh";
}) {
  const Icon =
    icon === "click"
      ? MousePointerClick
      : icon === "target"
        ? Calculator
        : icon === "trend"
          ? TrendingUp
          : RefreshCcw;

  return (
    <div className="rounded-lg border border-white/10 bg-black/25 p-4">
      <Icon aria-hidden="true" size={18} className="mb-3 text-cyan-200" />
      <div className="text-2xl font-semibold text-white">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-500">{label}</div>
    </div>
  );
}
