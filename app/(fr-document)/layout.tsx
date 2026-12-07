import RootDocument, { siteMetadata } from "@/components/root-document";

export const metadata = siteMetadata;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="fr">{children}</RootDocument>;
}
