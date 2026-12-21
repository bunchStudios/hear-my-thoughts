"use client"

import { ComingSoon } from "@/components/site/ComingSoon"
import { Stepper } from "@/components/checkout/Stepper"
import { StepCard } from "@/components/checkout/StepCard"
import { ContactStep } from "@/components/checkout/ContactStep"
import { ShippingStep } from "@/components/checkout/ShippingStep"
import { PaymentStep } from "@/components/checkout/PaymentStep"
import { OrderSummary } from "@/components/checkout/OrderSummary"
import { useCheckout } from "@/hooks/useCheckout"
import { useHydrated } from "@/hooks/useHydrated"
import { METHOD_INFO } from "@/lib/commerce/shipping"
import { formatMoney } from "@/lib/locale"
import { STORE_OPEN } from "@/lib/flags"
import type { Locale } from "@/lib/locale"

export function CheckoutView({ locale }: { locale: Locale }) {
  const co = useCheckout(locale)
  const hydrated = useHydrated()

  if (!STORE_OPEN) return <ComingSoon locale={locale} title="checkout opens soon!" body="We're getting the studio ready. Your cart is saved on this device until then." />
  if (!hydrated) return <div className="min-h-[60vh]" aria-busy="true" />
  if (co.cart.items.length === 0) return <ComingSoon locale={locale} title="your cart is empty" body="Add a planner, notebook or diary and come back here to check out." />

  const order = ["contact", "shipping", "payment"] as const
  const idx = order.indexOf(co.step)
  const state = (i: number) => (i < idx ? "done" : i === idx ? "open" : "upcoming") as "done" | "open" | "upcoming"
  const a = co.address

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12">
      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-extrabold md:text-5xl">Checkout</h1>
          <Stepper step={co.step} />
          <a href="#summary" className="flex items-center justify-between rounded-2xl bg-cream px-4 py-3 text-sm brutal lg:hidden">
            <span>{co.cart.count} {co.cart.count === 1 ? "item" : "items"} · see summary</span>
            <span className="tabular text-base font-extrabold">{formatMoney(co.totals.total, locale)}</span>
          </a>
        </div>
        <StepCard n={1} title="Contact" state={state(0)} onEdit={() => co.setStep("contact")} summary={<>{co.contact.email} · {co.contact.phone}</>}>
          <ContactStep co={co} locale={locale} />
        </StepCard>
        <StepCard n={2} title="Shipping" state={state(1)} onEdit={() => co.setStep("shipping")}
          summary={<>{a.name}, {a.line1}{a.line2 ? `, ${a.line2}` : ""}, {a.city} {a.postcode} · {METHOD_INFO[locale][co.method].label}</>}>
          <ShippingStep co={co} locale={locale} />
        </StepCard>
        <StepCard n={3} title="Payment" state={state(2)}>
          <PaymentStep co={co} locale={locale} />
        </StepCard>
      </div>
      <OrderSummary items={co.cart.items} totals={co.totals} locale={locale} />
    </div>
  )
}
