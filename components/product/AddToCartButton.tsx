"use client"

import { Button } from "@/components/ui/button"
import { useCartStore } from "@/stores/useCartStore"
import { cn } from "@/lib/utils"

export function AddToCartButton({ slug, coverId, name, className }: { slug: string; coverId: string; name: string; className?: string }) {
  const add = useCartStore((s) => s.add)
  return (
    <Button size="sm" onClick={() => add(slug, coverId)} aria-label={`Add ${name} to cart`} className={cn("h-10 w-full", className)}>
      Add to cart
    </Button>
  )
}
