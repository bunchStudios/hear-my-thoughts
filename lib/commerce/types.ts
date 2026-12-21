import type { Locale } from "@/lib/locale"

export type Contact = { email: string; phone: string; marketing: boolean }

export type Address = {
  name: string
  line1: string
  line2: string
  city: string
  region: string
  postcode: string
  country: string // ISO 3166-1 alpha-2
}

export type ShippingMethod = "standard" | "express"

export type OrderStatus = "pending" | "paid" | "packed" | "shipped" | "out_for_delivery" | "delivered" | "cancelled" | "refunded"

export type OrderLine = { slug: string; coverId: string; name: string; coverName: string; qty: number; unitPrice: number }

export type Totals = { items: number; shipping: number; duties: number | null; total: number }

export type Order = {
  id: string
  number: string
  locale: Locale
  createdAt: string
  status: OrderStatus
  contact: Contact
  address: Address
  method: ShippingMethod
  lines: OrderLine[]
  totals: Totals
  events: { status: OrderStatus; at: string }[]
  carrier?: { name: string; trackingUrl?: string }
}

export const STATUS_LABEL: Record<OrderStatus, string> = {
  pending: "Awaiting payment",
  paid: "Paid",
  packed: "Packed",
  shipped: "Shipped",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
}

export const STATUS_HELP: Partial<Record<OrderStatus, string>> = {
  paid: "We've got your order and will pack it soon.",
  packed: "Packed at our studio. Handing to the courier soon.",
  shipped: "On its way with the courier.",
  out_for_delivery: "Arriving today.",
  delivered: "Delivered. Happy planning!",
}

export const TIMELINE: OrderStatus[] = ["paid", "packed", "shipped", "delivered"]
