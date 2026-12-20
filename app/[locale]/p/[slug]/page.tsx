import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ProductGallery } from "@/components/product/ProductGallery"
import { BuyBox } from "@/components/product/BuyBox"
import { PageMap } from "@/components/product/PageMap"
import { PaperBlock } from "@/components/product/PaperBlock"
import { ProductDetails } from "@/components/product/ProductDetails"
import { ProductGrid } from "@/components/product/ProductGrid"
import { CATEGORY_INFO, PRODUCTS, getProduct } from "@/lib/catalog"
import { LOCALES, isLocale } from "@/lib/locale"

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => PRODUCTS.map((p) => ({ locale, slug: p.slug })))
}

export async function generateMetadata({ params }: PageProps<"/[locale]/p/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  return { title: `${product.name}, ${product.size}, ${product.binding}`, description: product.blurb }
}

export default async function ProductPage({ params }: PageProps<"/[locale]/p/[slug]">) {
  const { locale, slug } = await params
  const product = getProduct(slug)
  if (!isLocale(locale) || !product) notFound()
  const related = PRODUCTS.filter((p) => p.slug !== product.slug && p.category !== product.category).slice(0, 4)

  return (
    <div className="container-page pt-8 pb-28">
      <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-muted-foreground">
        <Link href={`/${locale}`} className="hover:text-foreground">Home</Link> /{" "}
        <Link href={`/${locale}/${product.category}`} className="hover:text-foreground">{CATEGORY_INFO[product.category].title}</Link> /{" "}
        <span>{product.name}</span>
      </nav>
      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="min-w-0"><ProductGallery product={product} /></div>
        <div className="flex min-w-0 flex-col gap-10">
          <BuyBox product={product} locale={locale} />
          <PageMap product={product} />
          <PaperBlock product={product} locale={locale} />
          <ProductDetails product={product} locale={locale} />
        </div>
      </div>
      <section className="pt-24">
        <h2 className="mb-8 text-3xl font-bold md:text-4xl">Pairs well with</h2>
        <ProductGrid products={related} locale={locale} />
      </section>
    </div>
  )
}
