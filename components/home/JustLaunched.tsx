import { HandTitle } from "@/components/home/HandTitle"
import { Reveal } from "@/components/home/Reveal"
import { ProductCard } from "@/components/product/ProductCard"
import type { Product } from "@/lib/catalog"
import type { Locale } from "@/lib/locale"

export function JustLaunched({ products, locale }: { products: Product[]; locale: Locale }) {
  return (
    <section id="launched" aria-labelledby="launched-title" className="container-page scroll-mt-32 py-20 md:py-24">
      <HandTitle id="launched-title" sub="Fresh off the press for 2027. Small batches, so grab yours early.">just launched!</HandTitle>
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        {products.map((p, i) => (
          <li key={p.slug} className="flex [&>*]:flex-1">
            <Reveal delay={i * 70} className="flex [&>*]:flex-1">
              <ProductCard product={p} locale={locale} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
