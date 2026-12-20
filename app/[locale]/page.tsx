import { Hero } from "@/components/home/Hero"
import { LayoutPicker } from "@/components/home/LayoutPicker"
import { WhyUndated } from "@/components/home/WhyUndated"
import { PaperProof } from "@/components/home/PaperProof"
import { ShippingBand } from "@/components/home/ShippingBand"
import { FinalCta } from "@/components/home/FinalCta"
import { ProductGrid } from "@/components/product/ProductGrid"
import { PRODUCTS } from "@/lib/catalog"
import { isLocale } from "@/lib/locale"
import { notFound } from "next/navigation"

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <>
      <Hero locale={locale} />
      <LayoutPicker locale={locale} />
      <WhyUndated />
      <section className="container-page py-24">
        <h2 className="mb-10 text-4xl font-bold md:text-5xl">Start here</h2>
        <ProductGrid products={PRODUCTS.slice(0, 4)} locale={locale} />
      </section>
      <ShippingBand locale={locale} />
      <PaperProof locale={locale} />
      <FinalCta locale={locale} />
    </>
  )
}
