import { ProductCard } from "@/components/product/ProductCard"
import type { Product } from "@/lib/catalog"
import type { Locale } from "@/lib/locale"

export function ProductGrid({ products, locale }: { products: Product[]; locale: Locale }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {products.map((p) => (
        <li key={p.slug} className="flex [&>*]:flex-1">
          <ProductCard product={p} locale={locale} />
        </li>
      ))}
    </ul>
  )
}
