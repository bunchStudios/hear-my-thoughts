"use client"

import type { FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Field } from "@/components/forms/Field"
import { METHOD_INFO, POSTCODE, REGION_LABEL, shippingCost } from "@/lib/commerce/shipping"
import { formatMoney, LOCALE_INFO, type Locale } from "@/lib/locale"
import type { ShippingMethod } from "@/lib/commerce/types"
import type { useCheckout } from "@/hooks/useCheckout"

type Co = ReturnType<typeof useCheckout>

export function ShippingStep({ co, locale }: { co: Co; locale: Locale }) {
  const a = co.address
  const e = co.addressErrors
  const onSubmit = (ev: FormEvent<HTMLFormElement>) => { ev.preventDefault(); co.submitShipping() }
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <p className="font-hand text-lg font-extrabold text-lilac-ink">where should we send it?</p>
      <Field id="name" label="Full name" autoComplete="name" value={a.name} error={e.name} onValueChange={(v) => co.setAddress({ name: v })} />
      <Field id="line1" label="Address" autoComplete="address-line1" value={a.line1} error={e.line1} onValueChange={(v) => co.setAddress({ line1: v })} />
      <Field id="line2" label="Apartment, floor, landmark (optional)" autoComplete="address-line2" value={a.line2} onValueChange={(v) => co.setAddress({ line2: v })} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="city" label="City" autoComplete="address-level2" value={a.city} error={e.city} onValueChange={(v) => co.setAddress({ city: v })} />
        <Field id="region" label={REGION_LABEL[locale]} autoComplete="address-level1" value={a.region} error={e.region} onValueChange={(v) => co.setAddress({ region: v })} />
        <Field id="postcode" label={POSTCODE[locale].label} autoComplete="postal-code" inputMode={locale === "eu" ? "text" : "numeric"} value={a.postcode} error={e.postcode} onValueChange={(v) => co.setAddress({ postcode: v })} />
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="country" className="text-sm font-semibold">Country</Label>
          <Select value={a.country || null} onValueChange={(v) => v && co.setAddress({ country: String(v) })} disabled={co.countries.length === 1}>
            <SelectTrigger id="country" aria-invalid={e.country ? true : undefined} className="h-12 w-full rounded-xl border-[1.5px] border-foreground bg-surface px-4 text-base">
              <SelectValue placeholder="Choose a country">{(v: string) => co.countries.find((c) => c.code === v)?.name ?? "Choose a country"}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {co.countries.map((c) => <SelectItem key={c.code} value={c.code}>{c.name}</SelectItem>)}
            </SelectContent>
          </Select>
          {e.country ? <p className="text-[13px] font-medium text-destructive">{e.country}</p> : (
            <p className="text-[13px] text-muted-foreground">This store ships to {LOCALE_INFO[locale].label}. Other countries: switch region in the header.</p>
          )}
        </div>
      </div>

      <fieldset className="mt-2 flex flex-col gap-3">
        <legend className="mb-3 text-sm font-semibold">Delivery</legend>
        <RadioGroup value={co.method} onValueChange={(v) => co.setMethod(v as ShippingMethod)}>
          {(["standard", "express"] as const).map((m) => {
            const cost = shippingCost(locale, m, co.cart.subtotal)
            return (
              <Label key={m} htmlFor={`m-${m}`} className="flex cursor-pointer items-center gap-4 rounded-2xl border-[1.5px] border-foreground bg-surface p-4 font-normal has-data-checked:bg-butter-soft">
                <RadioGroupItem id={`m-${m}`} value={m} />
                <span className="flex flex-1 flex-col">
                  <span className="font-semibold">{METHOD_INFO[locale][m].label}</span>
                  <span className="text-sm text-muted-foreground">{METHOD_INFO[locale][m].window}, tracked</span>
                </span>
                <span className="tabular font-bold">{cost === 0 ? "Free" : formatMoney(cost, locale)}</span>
              </Label>
            )
          })}
        </RadioGroup>
      </fieldset>
      <Button type="submit" size="lg" className="self-start">Continue to payment</Button>
    </form>
  )
}
