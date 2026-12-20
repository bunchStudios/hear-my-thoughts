"use client"

import { ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/stores/useCartStore"
import { useHydrated } from "@/hooks/useHydrated"

export function CartButton() {
  const count = useCartStore((s) => s.lines.reduce((n, l) => n + l.qty, 0))
  const open = useCartStore((s) => s.open)
  const hydrated = useHydrated()
  const shown = hydrated ? count : 0
  return (
    <Button variant="ghost" size="icon" onClick={open} aria-label={`Cart, ${shown} items`} className="relative">
      <ShoppingBag className="size-[18px]" />
      {shown > 0 && (
        <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-accent font-mono text-[10px] font-semibold text-accent-foreground">
          {shown}
        </span>
      )}
    </Button>
  )
}
