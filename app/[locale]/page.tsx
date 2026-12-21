import { notFound } from "next/navigation"
import { Hero } from "@/components/home/Hero"
import { HeartStrip } from "@/components/home/HeartStrip"
import { JustLaunched } from "@/components/home/JustLaunched"
import { Edit2027 } from "@/components/home/Edit2027"
import { ProductTabs } from "@/components/home/ProductTabs"
import { Stories } from "@/components/home/Stories"
import { HowItWorks } from "@/components/home/HowItWorks"
import { Faq } from "@/components/home/Faq"
import { ProductGrid } from "@/components/product/ProductGrid"
import { PRODUCTS, productsBy } from "@/lib/catalog"
import { isLocale } from "@/lib/locale"

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const launched = [...PRODUCTS.filter((p) => p.isNew), ...PRODUCTS.filter((p) => !p.isNew)].slice(0, 4)
  const grids = {
    planners: <ProductGrid products={productsBy({ category: "planners" }).slice(0, 4)} locale={locale} />,
    notebooks: <ProductGrid products={productsBy({ category: "notebooks" }).slice(0, 4)} locale={locale} />,
    diaries: <ProductGrid products={productsBy({ category: "diaries" }).slice(0, 4)} locale={locale} />,
  }
  return (
    <>
      <Hero locale={locale} />
      <HeartStrip locale={locale} />
      <JustLaunched products={launched} locale={locale} />
      <Edit2027 locale={locale} />
      <ProductTabs locale={locale} grids={grids} />
      <Stories />
      <HowItWorks locale={locale} />
      <Faq locale={locale} />
    </>
  )
}
