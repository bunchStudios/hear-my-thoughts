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
        <span key={shown} className="absolute top-0.5 right-0.5 flex animate-in zoom-in-75 duration-200 ease-out size-[18px] items-center justify-center rounded-full border-2 border-foreground bg-accent text-[10px] font-bold text-accent-foreground tabular">
          {shown}
        </span>
      )}
    </Button>
  )
}
