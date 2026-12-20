"use client"

import { useState } from "react"
import { Minus, Plus, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StockTag } from "@/components/product/StockTag"
import { useSelectedCover } from "@/hooks/useSelectedCover"
import { useCartStore } from "@/stores/useCartStore"
import { LOCALE_INFO, formatMoney, type Locale } from "@/lib/locale"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/catalog"

export function BuyBox({ product, locale }: { product: Product; locale: Locale }) {
  const { cover, setCover } = useSelectedCover(product)
  const add = useCartStore((s) => s.add)
  const [qty, setQty] = useState(1)
  const info = LOCALE_INFO[locale]
  const soldOut = product.stock === 0

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex gap-2"><StockTag stock={product.stock} /></div>
        <h1 className="text-4xl leading-[0.95] font-bold md:text-5xl">{product.name}</h1>
        <p className="font-mono text-sm text-muted-foreground tabular">{product.size} · {product.binding} · {product.pages} pages · {product.gsm} gsm</p>
        <p className="flex items-baseline gap-3">
          <span className="tabular font-heading text-4xl font-bold">{formatMoney(product.price[locale], locale)}</span>
          <span className="text-sm text-muted-foreground">{info.dutiesIncluded ? "Duties and taxes included" : "Inclusive of GST"}</span>
        </p>
      </div>

      <p className="max-w-[52ch] text-muted-foreground">{product.blurb}</p>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm">Cover: <span className="font-hand text-base font-bold">{cover.name}</span></legend>
        <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Cover colour">
          {product.covers.map((c) => (
            <Button
              key={c.id}
              variant="ghost"
              role="radio"
              aria-checked={c.id === cover.id}
              aria-label={c.name}
              onClick={() => setCover(c.id)}
              className={cn(
                "size-10 rounded-full border-2 border-foreground p-0 transition-transform hover:opacity-90",
                c.id === cover.id ? "-translate-y-0.5 shadow-[2px_3px_0_var(--foreground)]" : "",
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </fieldset>

      <div className="flex gap-3">
        <div className="flex items-center rounded-full border-2 border-foreground bg-surface">
          <Button variant="ghost" size="icon" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty((q) => q - 1)}>
            <Minus className="size-4" />
          </Button>
          <span className="w-8 text-center font-mono" aria-live="polite">{qty}</span>
          <Button variant="ghost" size="icon" aria-label="Increase quantity" disabled={qty >= Math.min(10, product.stock)} onClick={() => setQty((q) => q + 1)}>
            <Plus className="size-4" />
          </Button>
        </div>
        <Button size="lg" className="flex-1" disabled={soldOut} onClick={() => add(product.slug, cover.id, qty)}>
          {soldOut ? "Sold out" : `Add to cart · ${formatMoney(product.price[locale] * qty, locale)}`}
        </Button>
      </div>

      <p className="flex items-center gap-2 text-sm">
        <Truck className="size-4" aria-hidden />
        Ships in [2–3] days. Arrives in {info.delivery} to {info.label}. Tracked.
      </p>
      <p className="rounded-lg bg-doodle-yellow px-4 py-3 text-sm brutal-sm">
        <strong>Undated.</strong> You write the dates, so you can start in any month and skip weeks without wasting pages.
      </p>
    </div>
  )
}
