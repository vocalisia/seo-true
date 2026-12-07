import { SeoGrowthPage } from "@/components/SeoGrowthPage"
import { makeSeoGrowthMetadata, seoGrowthPages } from "@/lib/seo-growth-pages"

const page = seoGrowthPages.seopitalAlternative

export const metadata = makeSeoGrowthMetadata(page)

export default function SeopitalAlternativePage() {
  return <SeoGrowthPage page={page} />
}
