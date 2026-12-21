"use client"

import Link from "next/link"
import { Loader2, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatMoney, type Locale } from "@/lib/locale"
import type { useCheckout } from "@/hooks/useCheckout"

type Co = ReturnType<typeof useCheckout>

export function PaymentStep({ co, locale }: { co: Co; locale: Locale }) {
  const amount = formatMoney(co.totals.total, locale)
  const busy = co.pay === "processing"
  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl border-[1.5px] border-dashed border-foreground bg-lilac p-4 text-sm">
        <p className="font-hand text-base font-extrabold text-lilac-ink">test checkout</p>
        <p className="mt-1 text-ink-soft">This preview uses a demo payment. No money is taken and no order is sent to the studio. At launch this button opens Razorpay{locale === "in" ? " with UPI first" : " for cards"}.</p>
      </div>
      {co.pay === "failed" && (
        <p role="alert" className="rounded-2xl border-[1.5px] border-destructive bg-accent-soft p-4 text-sm font-medium">
          Payment didn&apos;t go through. Your cart is saved. Try again or use another method.
        </p>
      )}
      <p className="text-[13px] text-muted-foreground">
        By paying you agree to our <Link href={`/${locale}/legal/terms`} className="underline">Terms</Link>, <Link href={`/${locale}/legal/privacy`} className="underline">Privacy</Link> and <Link href={`/${locale}/help/returns`} className="underline">Returns</Link> policies.
      </p>
      <Button size="lg" className="h-14 w-full text-base" disabled={busy || co.cart.items.length === 0} onClick={() => co.placeOrder("success")}>
        {busy ? <><Loader2 className="size-5 animate-spin" /> Processing payment</> : <><Lock className="size-4" /> Pay {amount}{locale === "in" ? " with UPI or card" : ""}</>}
      </Button>
      <Button variant="link" className="self-center text-muted-foreground" disabled={busy} onClick={() => co.placeOrder("failure")}>
        Test a failed payment
      </Button>
    </div>
  )
}
