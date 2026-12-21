"use client"

import { useMemo } from "react"
import { getProduct, COVERS } from "@/lib/catalog"
import { LOCALE_INFO, type Locale } from "@/lib/locale"
import { useCartStore } from "@/stores/useCartStore"

export function useCartSummary(locale: Locale) {
  const lines = useCartStore((s) => s.lines)
  return useMemo(() => {
    const items = lines.flatMap((line) => {
      const product = getProduct(line.slug)
      const cover = COVERS[line.coverId]
      if (!product || !cover) return []
      return [{ ...line, product, cover, lineTotal: product.price[locale] * line.qty }]
    })
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0)
    const count = items.reduce((sum, i) => sum + i.qty, 0)
    const threshold = LOCALE_INFO[locale].freeShippingFrom
    const remaining = Math.max(0, threshold - subtotal)
    const progress = Math.min(1, subtotal / threshold)
    return { items, subtotal, count, remaining, progress }
  }, [lines, locale])
}
