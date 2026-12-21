import Image from "next/image"
import Link from "next/link"
import { CoverArt } from "@/components/art/CoverArt"
import { InsideSpread, spreadsFor } from "@/components/art/InsideSpread"
import { AddToCartButton } from "@/components/product/AddToCartButton"
import { StockTag } from "@/components/product/StockTag"
import { formatMoney, type Locale } from "@/lib/locale"
import { WELL, type Product } from "@/lib/catalog"

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const cover = product.covers[0]
  const href = `/${locale}/p/${product.slug}`
  return (
    <article className="group flex flex-col rounded-[20px] bg-surface p-2.5 brutal brutal-hover">
      <Link href={href} tabIndex={-1} aria-hidden className="relative aspect-square overflow-hidden rounded-[14px]" style={{ backgroundColor: WELL[product.layout] }}>
        {product.image ? (
          <Image src={product.image} alt="" fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-contain p-[9%] transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
        ) : (
          <>
            <CoverArt product={product} cover={cover} className="absolute inset-0 bg-transparent transition-opacity duration-300 ease-out group-hover:opacity-0" />
            <div className="absolute inset-0 flex items-center justify-center p-5 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
              <InsideSpread kind={spreadsFor(product.layout)[0]} className="w-full drop-shadow-md" title={`Inside pages of ${product.name}`} />
            </div>
          </>
        )}
        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          {product.isNew && <span className="rotate-[-4deg] rounded-full border-[1.5px] border-foreground bg-doodle-yellow px-2.5 py-0.5 font-hand text-xs font-bold">new!</span>}
          <StockTag stock={product.stock} />
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-1 px-1.5 pt-3.5 pb-1.5">
        <h3 className="text-base leading-snug font-bold sm:text-lg">
          <Link href={href} className="hover:text-lilac-ink">{product.name}</Link>
        </h3>
        <p className="text-[13px] text-muted-foreground">{product.size} · {product.pages} pages · {product.covers.length} covers</p>
        <p className="tabular mt-1 mb-3 text-base font-bold">{formatMoney(product.price[locale], locale)}</p>
        <AddToCartButton slug={product.slug} coverId={cover.id} name={product.name} className="mt-auto" />
      </div>
    </article>
  )
}
