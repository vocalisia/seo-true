import { SeoGrowthPage } from "@/components/SeoGrowthPage"
import { makeSeoGrowthMetadata, seoGrowthPages } from "@/lib/seo-growth-pages"

const page = seoGrowthPages.caseStudies

export const metadata = makeSeoGrowthMetadata(page)

export default function CasSeoPage() {
  return <SeoGrowthPage page={page} />
}
