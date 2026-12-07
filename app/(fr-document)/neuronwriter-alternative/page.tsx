import { SeoGrowthPage } from "@/components/SeoGrowthPage"
import { makeSeoGrowthMetadata, seoGrowthPages } from "@/lib/seo-growth-pages"

const page = seoGrowthPages.neuronWriterAlternative

export const metadata = makeSeoGrowthMetadata(page)

export default function NeuronWriterAlternativePage() {
  return <SeoGrowthPage page={page} />
}
