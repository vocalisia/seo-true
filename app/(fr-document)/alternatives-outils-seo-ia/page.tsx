import { SeoGrowthPage } from "@/components/SeoGrowthPage"
import { makeSeoGrowthMetadata, seoGrowthPages } from "@/lib/seo-growth-pages"

const page = seoGrowthPages.alternativesHub

export const metadata = makeSeoGrowthMetadata(page)

export default function AlternativesOutilsSeoIaPage() {
  return <SeoGrowthPage page={page} />
}
