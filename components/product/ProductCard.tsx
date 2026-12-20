import Link from "next/link"
import { CoverArt } from "@/components/art/CoverArt"
import { InsideSpread, spreadsFor } from "@/components/art/InsideSpread"
import { PageMapIcon } from "@/components/product/PageMapIcon"
import { StockTag } from "@/components/product/StockTag"
import { formatMoney, type Locale } from "@/lib/locale"
import type { Product } from "@/lib/catalog"

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const cover = product.covers[0]
  return (
    <Link href={`/${locale}/p/${product.slug}`} className="group flex flex-col gap-3 rounded-xl bg-surface p-2 brutal brutal-hover">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg border-2 border-foreground bg-surface-sunk">
        <CoverArt product={product} cover={cover} className="absolute inset-0 transition-opacity duration-300 ease-out group-hover:opacity-0" />
        <div className="absolute inset-0 flex items-center justify-center p-4 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
          <InsideSpread kind={spreadsFor(product.layout)[0]} className="w-full drop-shadow-md" title={`Inside pages of ${product.name}`} />
        </div>
        <div className="absolute top-3 left-3 flex gap-1.5">
          {product.isNew && <span className="rotate-[-3deg] rounded-full border-2 border-foreground bg-doodle-yellow px-2.5 py-0.5 font-hand text-xs font-bold">new!</span>}
          <StockTag stock={product.stock} />
        </div>
      </div>
      <div className="flex flex-col gap-1 px-2 pb-2">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
          <h3 className="font-sans text-[15px] font-medium tracking-normal">{product.name}</h3>
          <span className="tabular text-[15px] font-semibold">{formatMoney(product.price[locale], locale)}</span>
        </div>
        <p className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
          <PageMapIcon layout={product.layout} />
          {product.pages} pages · {product.size} · {product.binding}
        </p>
        <div className="mt-1 flex gap-1.5" aria-label={`${product.covers.length} cover colours`}>
          {product.covers.map((c) => (
            <span key={c.id} title={c.name} className="size-4 rounded-full border-2 border-foreground" style={{ backgroundColor: c.hex }} />
          ))}
        </div>
      </div>
    </Link>
  )
}
