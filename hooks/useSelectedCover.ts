"use client"

import type { Product } from "@/lib/catalog"
import { useProductViewStore } from "@/stores/useProductViewStore"

export function useSelectedCover(product: Product) {
  const id = useProductViewStore((s) => s.coverBySlug[product.slug])
  const setCover = useProductViewStore((s) => s.setCover)
  const cover = product.covers.find((c) => c.id === id) ?? product.covers[0]
  return { cover, setCover: (coverId: string) => setCover(product.slug, coverId) }
}
