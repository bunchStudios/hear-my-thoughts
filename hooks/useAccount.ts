"use client"

import { useAuthStore } from "@/stores/useAuthStore"
import { useOrderStore } from "@/stores/useOrderStore"
import { useHydrated } from "@/hooks/useHydrated"

export function useAccount() {
  const hydrated = useHydrated()
  const email = useAuthStore((s) => s.email)
  const signOut = useAuthStore((s) => s.signOut)
  const all = useOrderStore((s) => s.orders)
  const orders = email ? all.filter((o) => o.contact.email === email) : []
  return { ready: hydrated, email: hydrated ? email : null, orders, signOut }
}

export function useOrder(id: string) {
  const hydrated = useHydrated()
  const order = useOrderStore((s) => s.orders.find((o) => o.id === id))
  return { ready: hydrated, order: hydrated ? order : undefined }
}
