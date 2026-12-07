import RootDocument, { siteMetadata } from "@/components/root-document";
import NotFound, { metadata as notFoundMetadata } from "./(fr-document)/not-found";

export const metadata = { ...siteMetadata, ...notFoundMetadata };

export default function GlobalNotFound() {
  return <RootDocument lang="fr"><NotFound /></RootDocument>;
}
