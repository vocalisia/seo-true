import Link from "next/link";
import { BarChart2, ExternalLink, ShieldCheck, TrendingUp } from "lucide-react";

interface ArticleCredentialsBoxProps {
  lang: string;
}

const copyByLang = {
  fr: {
    reviewed: "Article révisé par Richard Cohen, Fondateur SEO-True",
    experience: "10+ ans d'expérience SEO & marketing digital",
    portfolio: "Portefeuille de 7 domaines actifs - Domain Authority 40+",
    founder: "Fondateur de SEO-True, Vocalis, Trustly-AI, Master-Seller",
    bio: "Voir bio complète",
  },
  en: {
    reviewed: "Reviewed by Richard Cohen, Founder & SEO Strategist",
    experience: "10+ years SEO & digital marketing experience",
    portfolio: "Portfolio of 7 active domains - Domain Authority 40+",
    founder: "Founder of SEO-True, Vocalis, Trustly-AI, Master-Seller",
    bio: "View full bio",
  },
  de: {
    reviewed: "Geprüft von Richard Cohen, Gründer und SEO-Stratege",
    experience: "10+ Jahre Erfahrung in SEO und digitalem Marketing",
    portfolio: "Portfolio mit 7 aktiven Domains - Domain Authority 40+",
    founder: "Gründer von SEO-True, Vocalis, Trustly-AI, Master-Seller",
    bio: "Vollständige Bio ansehen",
  },
  nl: {
    reviewed: "Gereviewd door Richard Cohen, oprichter en SEO-strateeg",
    experience: "10+ jaar ervaring met SEO en digitale marketing",
    portfolio: "Portfolio van 7 actieve domeinen - Domain Authority 40+",
    founder: "Oprichter van SEO-True, Vocalis, Trustly-AI, Master-Seller",
    bio: "Volledige bio bekijken",
  },
};

export function ArticleCredentialsBox({ lang }: ArticleCredentialsBoxProps) {
  const copy = copyByLang[lang as keyof typeof copyByLang] ?? copyByLang.fr;

  return (
    <aside className="my-10 rounded-lg border border-cyan-200/20 bg-cyan-200/10 p-5">
      <div className="mb-4 flex items-center gap-2">
        <ShieldCheck size={16} className="flex-shrink-0 text-cyan-100" />
        <p className="text-sm font-semibold text-white">{copy.reviewed}</p>
      </div>

      <ul className="grid gap-2 text-sm text-slate-300 sm:grid-cols-3">
        <li className="rounded-lg border border-white/10 bg-black/25 p-3">
          <TrendingUp size={14} className="mb-2 text-cyan-200" />
          <span>{copy.experience}</span>
        </li>
        <li className="rounded-lg border border-white/10 bg-black/25 p-3">
          <BarChart2 size={14} className="mb-2 text-cyan-200" />
          <span>{copy.portfolio}</span>
        </li>
        <li className="rounded-lg border border-white/10 bg-black/25 p-3">
          <ShieldCheck size={14} className="mb-2 text-cyan-200" />
          <span>{copy.founder}</span>
        </li>
      </ul>

      <Link
        href="/auteur/richard-cohen"
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-100 transition-colors hover:text-white"
      >
        <ExternalLink size={12} />
        {copy.bio}
      </Link>
    </aside>
  );
}
