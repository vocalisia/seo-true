import { SeoGrowthPage } from "@/components/SeoGrowthPage"
import { makeSeoGrowthMetadata, seoGrowthPages } from "@/lib/seo-growth-pages"

const page = seoGrowthPages.surferSeoAlternative

export const metadata = makeSeoGrowthMetadata(page)

export default function SurferSeoAlternativePage() {
  return <SeoGrowthPage page={page} />
}
