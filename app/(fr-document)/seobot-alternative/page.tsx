import { SeoGrowthPage } from "@/components/SeoGrowthPage"
import { makeSeoGrowthMetadata, seoGrowthPages } from "@/lib/seo-growth-pages"

const page = seoGrowthPages.seobotAlternative

export const metadata = makeSeoGrowthMetadata(page)

export default function SeobotAlternativePage() {
  return <SeoGrowthPage page={page} />
}
