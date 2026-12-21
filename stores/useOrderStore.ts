"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Order } from "@/lib/commerce/types"

/** DEMO STORAGE — orders live in this browser only. Replaced by the orders API when the backend lands. */
type OrderState = { orders: Order[]; save: (order: Order) => void }

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      save: (order) => set((s) => ({ orders: [order, ...s.orders.filter((o) => o.id !== order.id)] })),
    }),
    { name: "hmt-orders" },
  ),
)
