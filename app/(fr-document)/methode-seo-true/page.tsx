import { SeoGrowthPage } from "@/components/SeoGrowthPage"
import { makeSeoGrowthMetadata, seoGrowthPages } from "@/lib/seo-growth-pages"

const page = seoGrowthPages.methodSeoTrue

export const metadata = makeSeoGrowthMetadata(page)

export default function MethodeSeoTruePage() {
  return <SeoGrowthPage page={page} />
}
