import { SeoGrowthPage } from "@/components/SeoGrowthPage"
import { makeSeoGrowthMetadata, seoGrowthPages } from "@/lib/seo-growth-pages"

const page = seoGrowthPages.outrankAlternative

export const metadata = makeSeoGrowthMetadata(page)

export default function OutrankAlternativePage() {
  return <SeoGrowthPage page={page} />
}
