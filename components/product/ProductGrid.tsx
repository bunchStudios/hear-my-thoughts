import { ProductCard } from "@/components/product/ProductCard"
import type { Product } from "@/lib/catalog"
import type { Locale } from "@/lib/locale"

export function ProductGrid({ products, locale }: { products: Product[]; locale: Locale }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {products.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} locale={locale} />
        </li>
      ))}
    </ul>
  )
}
