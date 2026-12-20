import { notFound } from "next/navigation"
import { Hero } from "@/components/home/Hero"
import { Ticker } from "@/components/home/Ticker"
import { ProblemCards } from "@/components/home/ProblemCards"
import { WhyUndated } from "@/components/home/WhyUndated"
import { InsideBento } from "@/components/home/InsideBento"
import { ProductTabs } from "@/components/home/ProductTabs"
import { HowItWorks } from "@/components/home/HowItWorks"
import { Reviews } from "@/components/home/Reviews"
import { PaperProof } from "@/components/home/PaperProof"
import { Faq } from "@/components/home/Faq"
import { FinalCta } from "@/components/home/FinalCta"
import { WavyEdge } from "@/components/art/Doodles"
import { ProductGrid } from "@/components/product/ProductGrid"
import { productsBy } from "@/lib/catalog"
import { isLocale } from "@/lib/locale"

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const grids = {
    planners: <ProductGrid products={productsBy({ category: "planners" }).slice(0, 4)} locale={locale} />,
    notebooks: <ProductGrid products={productsBy({ category: "notebooks" }).slice(0, 4)} locale={locale} />,
    diaries: <ProductGrid products={productsBy({ category: "diaries" }).slice(0, 4)} locale={locale} />,
  }
  return (
    <>
      <Hero locale={locale} />
      <Ticker locale={locale} />
      <ProblemCards />
      <WavyEdge from="var(--background)" to="var(--foreground)" />
      <WhyUndated />
      <WavyEdge from="var(--foreground)" to="var(--background)" />
      <InsideBento locale={locale} />
      <ProductTabs locale={locale} grids={grids} />
      <WavyEdge from="var(--background)" to="var(--doodle-lime)" />
      <HowItWorks locale={locale} />
      <WavyEdge from="var(--doodle-lime)" to="var(--background)" />
      <Reviews />
      <PaperProof locale={locale} />
      <Faq locale={locale} />
      <WavyEdge from="var(--background)" to="var(--accent)" />
      <FinalCta locale={locale} />
    </>
  )
}
