"use client"

import { create } from "zustand"

type ProductViewState = {
  coverBySlug: Record<string, string>
  setCover: (slug: string, coverId: string) => void
}

export const useProductViewStore = create<ProductViewState>()((set) => ({
  coverBySlug: {},
  setCover: (slug, coverId) => set((s) => ({ coverBySlug: { ...s.coverBySlug, [slug]: coverId } })),
}))
