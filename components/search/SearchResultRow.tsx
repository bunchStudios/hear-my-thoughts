import Link from "next/link"
import { CoverArt } from "@/components/art/CoverArt"
import { formatMoney, type Locale } from "@/lib/locale"
import { WELL, type Product } from "@/lib/catalog"

export function SearchResultRow({ product, locale, onPick }: { product: Product; locale: Locale; onPick?: () => void }) {
  return (
    <Link href={`/${locale}/p/${product.slug}`} onClick={onPick} className="flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-lilac focus-visible:bg-lilac">
      <span className="relative size-16 shrink-0 overflow-hidden rounded-xl border-[1.5px] border-foreground" style={{ backgroundColor: WELL[product.layout] }}>
        <CoverArt product={product} cover={product.covers[0]} className="absolute inset-0 bg-transparent" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-bold">{product.name}</span>
        <span className="text-sm text-muted-foreground">{product.size} · {product.pages} pages</span>
      </span>
      <span className="tabular font-bold">{formatMoney(product.price[locale], locale)}</span>
    </Link>
  )
}
