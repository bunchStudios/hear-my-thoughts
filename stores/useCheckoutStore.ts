"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Address, Contact, ShippingMethod } from "@/lib/commerce/types"

export type CheckoutStep = "contact" | "shipping" | "payment"

type CheckoutState = {
  step: CheckoutStep
  contact: Contact
  address: Address
  method: ShippingMethod
  setStep: (step: CheckoutStep) => void
  setContact: (patch: Partial<Contact>) => void
  setAddress: (patch: Partial<Address>) => void
  setMethod: (method: ShippingMethod) => void
  reset: () => void
}

const EMPTY_ADDRESS: Address = { name: "", line1: "", line2: "", city: "", region: "", postcode: "", country: "" }
const EMPTY_CONTACT: Contact = { email: "", phone: "", marketing: false }

/** Kept in session storage so a reload mid-checkout keeps what was typed, but nothing outlives the tab. */
export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      step: "contact",
      contact: EMPTY_CONTACT,
      address: EMPTY_ADDRESS,
      method: "standard",
      setStep: (step) => set({ step }),
      setContact: (patch) => set((s) => ({ contact: { ...s.contact, ...patch } })),
      setAddress: (patch) => set((s) => ({ address: { ...s.address, ...patch } })),
      setMethod: (method) => set({ method }),
      reset: () => set({ step: "contact", contact: EMPTY_CONTACT, address: EMPTY_ADDRESS, method: "standard" }),
    }),
    {
      name: "hmt-checkout",
      storage: {
        getItem: (k) => { try { const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : null } catch { return null } },
        setItem: (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)) } catch {} },
        removeItem: (k) => { try { sessionStorage.removeItem(k) } catch {} },
      },
    },
  ),
)
