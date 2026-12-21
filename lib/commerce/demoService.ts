/*
 * DEMO COMMERCE SERVICE — runs in the browser so the flow can be reviewed end to end.
 * Production replaces each function with a server call:
 *   createOrder   → POST /api/orders (server re-prices the cart, locks the amount, creates the Razorpay order)
 *   confirmPayment → Razorpay Checkout + signature check + webhook (never trusted from the browser alone)
 *   sendCode / verifyCode → email one-time code (no passwords stored)
 * Nothing here takes money or sends email.
 */
import type { Order, OrderLine, Address, Contact, ShippingMethod } from "@/lib/commerce/types"
import { computeTotals } from "@/lib/commerce/shipping"
import type { Locale } from "@/lib/locale"

export const DEMO_CODE = "123456"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

function orderNumber() {
  const n = Math.floor(10000 + Math.random() * 89999)
  return `HMT-${n}`
}

export async function createOrder(input: { locale: Locale; contact: Contact; address: Address; method: ShippingMethod; lines: OrderLine[] }): Promise<Order> {
  await wait(500)
  const items = input.lines.reduce((s, l) => s + l.unitPrice * l.qty, 0)
  const now = new Date().toISOString()
  return {
    id: crypto.randomUUID(),
    number: orderNumber(),
    locale: input.locale,
    createdAt: now,
    status: "pending",
    contact: { ...input.contact, email: input.contact.email.trim().toLowerCase() },
    address: input.address,
    method: input.method,
    lines: input.lines,
    totals: computeTotals(input.locale, input.method, items),
    events: [{ status: "pending", at: now }],
  }
}

export async function confirmPayment(order: Order, outcome: "success" | "failure"): Promise<Order> {
  await wait(1200)
  if (outcome === "failure") throw new Error("payment_failed")
  const at = new Date().toISOString()
  return { ...order, status: "paid", events: [...order.events, { status: "paid", at }] }
}

export async function sendCode(email: string) {
  await wait(600)
  return { sentTo: email.trim().toLowerCase() }
}

export async function verifyCode(code: string) {
  await wait(500)
  return code.trim() === DEMO_CODE
}
