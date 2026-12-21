"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Mascot } from "@/components/art/Mascot"
import { Sparkle } from "@/components/art/Doodles"
import { OrderDetail } from "@/components/account/OrderDetail"
import { useOrder } from "@/hooks/useAccount"
import { useAuthStore } from "@/stores/useAuthStore"
import { useFinishCheckout } from "@/hooks/useFinishCheckout"
import type { Locale } from "@/lib/locale"

export function ThanksView({ id, locale }: { id: string; locale: Locale }) {
  const { ready, order } = useOrder(id)
  const signedIn = useAuthStore((s) => s.email)
  useFinishCheckout(Boolean(order))
  if (!ready) return <div className="min-h-[60vh]" aria-busy="true" />
  if (!order) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold">We couldn&apos;t find that order here.</h1>
        <p className="text-ink-soft">Use the number from your confirmation email to track it.</p>
        <Button render={<Link href={`/${locale}/track`} />} nativeButton={false}>Track an order</Button>
      </div>
    )
  }
  const hasAccount = signedIn === order.contact.email
  return (
    <div className="flex flex-col gap-10">
      <div className="relative flex flex-col items-center gap-4 overflow-hidden rounded-[28px] bg-lilac px-6 py-14 text-center brutal">
        <Sparkle className="anim-pop absolute top-8 left-[12%] size-8 text-accent [--d:200ms]" />
        <Sparkle className="anim-pop absolute right-[14%] bottom-10 size-6 text-accent [--d:350ms]" />
        <Mascot pose="cheer" className="anim-pop h-20 w-auto" />
        <p className="anim-rise font-hand text-xl font-extrabold text-lilac-ink [--d:100ms]">yay, it&apos;s yours!</p>
        <h1 className="anim-rise text-4xl font-extrabold md:text-5xl [--d:180ms]">Order {order.number} is confirmed.</h1>
        <p className="anim-rise max-w-[48ch] text-ink-soft [--d:260ms]">We&apos;ve emailed a receipt to {order.contact.email}. We&apos;ll email again when it ships, with a tracking link.</p>
        <p className="anim-rise rounded-full border-[1.5px] border-dashed border-foreground bg-surface px-3 py-1 text-xs [--d:300ms]">Test order: no payment was taken and no email was sent.</p>
        <div className="anim-rise mt-2 flex flex-wrap justify-center gap-3 [--d:340ms]">
          {hasAccount ? (
            <Button size="lg" render={<Link href={`/${locale}/account/orders/${order.id}`} />} nativeButton={false}>View in your account</Button>
          ) : (
            <Button size="lg" render={<Link href={`/${locale}/sign-in?email=${encodeURIComponent(order.contact.email)}&next=/${locale}/account/orders/${order.id}`} />} nativeButton={false}>Track it in an account</Button>
          )}
          <Button size="lg" variant="outline" render={<Link href={`/${locale}/track`} />} nativeButton={false}>Track as guest</Button>
        </div>
        {!hasAccount && <p className="text-sm text-muted-foreground">Uses a one-time code sent to your email. No password.</p>}
      </div>
      <OrderDetail order={order} />
    </div>
  )
}
