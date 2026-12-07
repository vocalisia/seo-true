import { SeoGrowthPage } from "@/components/SeoGrowthPage"
import { makeSeoGrowthMetadata, seoGrowthPages } from "@/lib/seo-growth-pages"

const page = seoGrowthPages.refreshGsc

export const metadata = makeSeoGrowthMetadata(page)

export default function PlanRefreshGscPage() {
  return <SeoGrowthPage page={page} />
}
