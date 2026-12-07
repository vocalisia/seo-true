import RootDocument, { siteMetadata } from "@/components/root-document";

export const metadata = siteMetadata;

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = locale === "de" || locale === "nl" ? locale : "fr";
  return <RootDocument lang={lang}>{children}</RootDocument>;
}
