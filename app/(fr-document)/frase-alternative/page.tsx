import { SeoGrowthPage } from "@/components/SeoGrowthPage"
import { makeSeoGrowthMetadata, seoGrowthPages } from "@/lib/seo-growth-pages"

const page = seoGrowthPages.fraseAlternative

export const metadata = makeSeoGrowthMetadata(page)

export default function FraseAlternativePage() {
  return <SeoGrowthPage page={page} />
}
