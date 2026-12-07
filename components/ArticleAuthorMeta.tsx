import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, Linkedin, RefreshCw } from "lucide-react";

interface ArticleAuthorMetaProps {
  publishedDate: string;
  updatedDate: string;
  readingTime: number;
  lang: string;
}

function formatDate(dateStr: string, lang: string): string {
  const date = new Date(dateStr);
  const locale = lang === "en" ? "en-US" : lang === "de" ? "de-DE" : lang === "nl" ? "nl-NL" : "fr-FR";
  return date.toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function ArticleAuthorMeta({
  publishedDate,
  updatedDate,
  readingTime,
  lang,
}: ArticleAuthorMetaProps) {
  const labels = lang === "en"
    ? { by: "By ", published: "Published ", updated: "Updated ", read: "min read" }
    : lang === "de"
      ? { by: "Von ", published: "Veröffentlicht am ", updated: "Aktualisiert am ", read: "Min. Lesezeit" }
      : lang === "nl"
        ? { by: "Door ", published: "Gepubliceerd op ", updated: "Bijgewerkt op ", read: "min leestijd" }
        : { by: "Par ", published: "Publié le ", updated: "Mis à jour le ", read: "min de lecture" };

  return (
    <div className="mb-8 rounded-lg border border-white/10 bg-white/[0.035] p-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-shrink-0 items-center gap-3">
          <div className="size-11 flex-shrink-0 overflow-hidden rounded-lg border border-cyan-200/25 bg-black/30">
            <Image
              src="/richard-cohen.svg"
              alt="Richard Cohen"
              width={44}
              height={44}
              className="size-full object-cover"
              unoptimized
            />
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight text-white">
              {labels.by}
              <Link
                href="/auteur/richard-cohen"
                className="text-cyan-100 transition hover:text-white"
              >
                Richard Cohen
              </Link>
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Founder &amp; SEO Strategist
            </p>
          </div>
        </div>

        <div className="hidden h-8 w-px bg-white/10 sm:block" />

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pr-20 text-xs text-slate-400 sm:pr-0">
          <span className="flex items-center gap-1.5">
            <Calendar size={13} className="flex-shrink-0 text-cyan-200/75" />
            <span>
              {labels.published}
              <time dateTime={publishedDate}>{formatDate(publishedDate, lang)}</time>
            </span>
          </span>

          <span className="flex items-center gap-1.5">
            <RefreshCw size={13} className="flex-shrink-0 text-cyan-200/75" />
            <span>
              {labels.updated}
              <time dateTime={updatedDate}>{formatDate(updatedDate, lang)}</time>
            </span>
          </span>

          <span className="flex items-center gap-1.5">
            <Clock size={13} className="flex-shrink-0 text-cyan-200/75" />
            <span>
              {readingTime} {labels.read}
            </span>
          </span>

          <a
            href="https://www.linkedin.com/in/richard-cohen-vault369/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-slate-400 transition-colors hover:text-cyan-100"
            aria-label="LinkedIn Richard Cohen"
          >
            <Linkedin size={13} className="flex-shrink-0" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </div>
  );
}
