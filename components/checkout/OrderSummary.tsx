import { CoverArt } from "@/components/art/CoverArt"
import { formatMoney, LOCALE_INFO, type Locale } from "@/lib/locale"
import type { Totals } from "@/lib/commerce/types"
import type { useCartSummary } from "@/hooks/useCartSummary"

type Items = ReturnType<typeof useCartSummary>["items"]

export function OrderSummary({ items, totals, locale }: { items: Items; totals: Totals; locale: Locale }) {
  const info = LOCALE_INFO[locale]
  const row = "flex justify-between gap-4"
  return (
    <aside id="summary" aria-label="Order summary" className="scroll-mt-28 flex flex-col gap-5 rounded-[20px] bg-cream p-5 brutal sm:p-7 lg:sticky lg:top-[7.5rem]">
      <h2 className="font-hand text-2xl font-extrabold">your order</h2>
      <ul className="flex flex-col gap-4">
        {items.map((i) => (
          <li key={`${i.slug}-${i.coverId}`} className="flex items-center gap-3">
            <span className="relative">
              <CoverArt product={i.product} cover={i.cover} className="size-16 rounded-xl border-[1.5px] border-foreground bg-surface" />
              <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full border-[1.5px] border-foreground bg-surface text-xs font-bold tabular">{i.qty}</span>
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate font-semibold">{i.product.name}</span>
              <span className="text-sm text-muted-foreground">{i.cover.name} · {i.product.size}</span>
            </span>
            <span className="tabular font-semibold">{formatMoney(i.lineTotal, locale)}</span>
          </li>
        ))}
      </ul>
      <dl className="flex flex-col gap-2 border-t-[1.5px] border-dashed border-foreground/40 pt-4 text-[15px]">
        <div className={row}><dt>Items</dt><dd className="tabular">{formatMoney(totals.items, locale)}</dd></div>
        <div className={row}><dt>Shipping</dt><dd className="tabular">{totals.shipping === 0 ? "Free" : formatMoney(totals.shipping, locale)}</dd></div>
        {info.dutiesIncluded ? (
          <div className={row}><dt>Duties and taxes</dt><dd className="text-muted-foreground">[calculated at launch]</dd></div>
        ) : (
          <div className={row}><dt>GST</dt><dd className="text-muted-foreground">Included in prices</dd></div>
        )}
        <div className="mt-2 flex items-baseline justify-between gap-4 border-t-[1.5px] border-foreground pt-3">
          <dt className="text-lg font-bold">Total</dt>
          <dd className="tabular text-2xl font-extrabold">{formatMoney(totals.total, locale)}</dd>
        </div>
      </dl>
    </aside>
  )
}
