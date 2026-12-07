import RootDocument, { siteMetadata } from "@/components/root-document";
import { getArticleBySlug } from "@/lib/articles";

export const metadata = siteMetadata;

export default async function ArticleDocument({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const language = getArticleBySlug(slug)?.lang;
  const lang = language === "en" || language === "de" || language === "nl" || language === "es"
    ? language
    : "fr";
  return <RootDocument lang={lang}>{children}</RootDocument>;
}
