"use client"

import { Minus, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CoverArt } from "@/components/art/CoverArt"
import { formatMoney, type Locale } from "@/lib/locale"
import type { Cover, Product } from "@/lib/catalog"
import { useCartStore } from "@/stores/useCartStore"

type Item = { slug: string; coverId: string; qty: number; product: Product; cover: Cover; lineTotal: number }

export function CartLineItem({ item, locale }: { item: Item; locale: Locale }) {
  const setQty = useCartStore((s) => s.setQty)
  const remove = useCartStore((s) => s.remove)
  return (
    <li className="flex gap-4 py-5">
      <CoverArt product={item.product} cover={item.cover} className="aspect-square w-20 shrink-0 rounded-md border-2 border-foreground" />
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex justify-between gap-2">
          <p className="font-medium leading-tight">{item.product.name}</p>
          <Button variant="ghost" size="icon-sm" aria-label={`Remove ${item.product.name}`} onClick={() => remove(item.slug, item.coverId)}>
            <X className="size-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">{item.cover.name} · {item.product.size} · {item.product.binding}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center rounded-full border-2 border-foreground">
            <Button variant="ghost" size="icon-sm" aria-label="Decrease quantity" disabled={item.qty <= 1} onClick={() => setQty(item.slug, item.coverId, item.qty - 1)}>
              <Minus className="size-3.5" />
            </Button>
            <span className="w-6 text-center font-mono text-sm" aria-live="polite">{item.qty}</span>
            <Button variant="ghost" size="icon-sm" aria-label="Increase quantity" disabled={item.qty >= 10} onClick={() => setQty(item.slug, item.coverId, item.qty + 1)}>
              <Plus className="size-3.5" />
            </Button>
          </div>
          <span className="tabular font-semibold">{formatMoney(item.lineTotal, locale)}</span>
        </div>
      </div>
    </li>
  )
}
