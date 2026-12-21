"use client"

import { useEffect } from "react"
import { useCartStore } from "@/stores/useCartStore"
import { useCheckoutStore } from "@/stores/useCheckoutStore"

/** Runs once on the confirmation page: empties the cart and the checkout form, so checkout never flashes an empty state mid-redirect. */
export function useFinishCheckout(active: boolean) {
  const clear = useCartStore((s) => s.clear)
  const reset = useCheckoutStore((s) => s.reset)
  useEffect(() => {
    if (!active) return
    clear()
    reset()
  }, [active, clear, reset])
}
