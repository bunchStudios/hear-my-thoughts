"use client"

import Link from "next/link"
import type { FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Field } from "@/components/forms/Field"
import type { useCheckout } from "@/hooks/useCheckout"
import type { Locale } from "@/lib/locale"

type Co = ReturnType<typeof useCheckout>

export function ContactStep({ co, locale }: { co: Co; locale: Locale }) {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); co.submitContact() }
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {co.signedInAs ? (
        <p className="text-sm text-muted-foreground">Signed in as <span className="font-semibold text-foreground">{co.signedInAs}</span></p>
      ) : (
        <p className="text-sm text-muted-foreground">
          Have an account? <Link href={`/${locale}/sign-in?next=/${locale}/checkout`} className="font-semibold text-foreground underline">Sign in</Link>. Otherwise, check out as a guest.
        </p>
      )}
      <Field id="email" label="Email" type="email" autoComplete="email" inputMode="email" value={co.contact.email} error={co.contactErrors.email} onValueChange={(v) => co.setContact({ email: v })} hint="Your receipt and tracking link go here." />
      <Field id="phone" label="Phone" type="tel" autoComplete="tel" inputMode="tel" value={co.contact.phone} error={co.contactErrors.phone} onValueChange={(v) => co.setContact({ phone: v })} hint="For delivery updates from the courier." />
      <div className="flex items-start gap-3">
        <Checkbox id="marketing" checked={co.contact.marketing} onCheckedChange={(v) => co.setContact({ marketing: v === true })} className="mt-0.5" />
        <Label htmlFor="marketing" className="text-[15px] font-normal leading-snug">Email me about new planners. Unsubscribe anytime.</Label>
      </div>
      <Button type="submit" size="lg" className="self-start">Continue to shipping</Button>
    </form>
  )
}
