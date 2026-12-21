"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type CartLine = { slug: string; coverId: string; qty: number }

type CartState = {
  lines: CartLine[]
  isOpen: boolean
  add: (slug: string, coverId: string, qty?: number) => void
  setQty: (slug: string, coverId: string, qty: number) => void
  remove: (slug: string, coverId: string) => void
  clear: () => void
  open: () => void
  setOpen: (open: boolean) => void
}

const same = (l: CartLine, slug: string, coverId: string) => l.slug === slug && l.coverId === coverId

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      add: (slug, coverId, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => same(l, slug, coverId))
          const lines = existing
            ? s.lines.map((l) => (same(l, slug, coverId) ? { ...l, qty: Math.min(l.qty + qty, 10) } : l))
            : [...s.lines, { slug, coverId, qty }]
          return { lines, isOpen: true }
        }),
      setQty: (slug, coverId, qty) =>
        set((s) => ({
          lines: s.lines.map((l) => (same(l, slug, coverId) ? { ...l, qty: Math.max(1, Math.min(qty, 10)) } : l)),
        })),
      remove: (slug, coverId) => set((s) => ({ lines: s.lines.filter((l) => !same(l, slug, coverId)) })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      setOpen: (isOpen) => set({ isOpen }),
    }),
    { name: "hmt-cart", partialize: (s) => ({ lines: s.lines }) },
  ),
)
