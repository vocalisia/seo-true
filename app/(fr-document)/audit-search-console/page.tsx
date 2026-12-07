import { SeoGrowthPage } from "@/components/SeoGrowthPage"
import { makeSeoGrowthMetadata, seoGrowthPages } from "@/lib/seo-growth-pages"

const page = seoGrowthPages.auditSearchConsole

export const metadata = makeSeoGrowthMetadata(page)

export default function AuditSearchConsolePage() {
  return <SeoGrowthPage page={page} />
}
