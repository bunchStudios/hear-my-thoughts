"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { useCartSummary } from "@/hooks/useCartSummary"
import { useCheckoutStore } from "@/stores/useCheckoutStore"
import { useOrderStore } from "@/stores/useOrderStore"
import { useAuthStore } from "@/stores/useAuthStore"
import { computeTotals, countriesFor } from "@/lib/commerce/shipping"
import { hasErrors, validateAddress, validateContact, type Errors } from "@/lib/commerce/validate"
import { confirmPayment, createOrder } from "@/lib/commerce/demoService"
import type { Address, Contact, Order } from "@/lib/commerce/types"
import type { Locale } from "@/lib/locale"

export type PayState = "idle" | "processing" | "failed"

export function useCheckout(locale: Locale) {
  const router = useRouter()
  const cart = useCartSummary(locale)
  const store = useCheckoutStore()
  const sessionEmail = useAuthStore((s) => s.email)
  const saveOrder = useOrderStore((s) => s.save)
  const [contactErrors, setContactErrors] = useState<Errors<Contact>>({})
  const [addressErrors, setAddressErrors] = useState<Errors<Address>>({})
  const [pay, setPay] = useState<PayState>("idle")

  const countries = useMemo(() => countriesFor(locale), [locale])
  const country = store.address.country || (countries.length === 1 ? countries[0].code : "")
  const address = { ...store.address, country }
  const contact = { ...store.contact, email: store.contact.email || sessionEmail || "" }
  const totals = computeTotals(locale, store.method, cart.subtotal)

  const submitContact = () => {
    const e = validateContact(contact, locale)
    setContactErrors(e)
    if (hasErrors(e)) return false
    store.setContact(contact)
    store.setStep("shipping")
    return true
  }

  const submitShipping = () => {
    const e = validateAddress(address, locale)
    setAddressErrors(e)
    if (hasErrors(e)) return false
    store.setAddress(address)
    store.setStep("payment")
    return true
  }

  const placeOrder = async (outcome: "success" | "failure" = "success") => {
    if (pay === "processing" || cart.items.length === 0) return
    setPay("processing")
    let order: Order | null = null
    try {
      order = await createOrder({
        locale, contact, address, method: store.method,
        lines: cart.items.map((i) => ({ slug: i.slug, coverId: i.coverId, name: i.product.name, coverName: i.cover.name, qty: i.qty, unitPrice: i.product.price[locale] })),
      })
      const paid = await confirmPayment(order, outcome)
      saveOrder(paid)
      router.push(`/${locale}/order/${paid.id}/thanks`)
    } catch {
      setPay("failed")
    }
  }

  return {
    cart, totals, countries, contact, address, step: store.step, method: store.method,
    setStep: store.setStep, setContact: store.setContact, setAddress: store.setAddress, setMethod: store.setMethod,
    contactErrors, addressErrors, submitContact, submitShipping, placeOrder, pay, signedInAs: sessionEmail,
  }
}
