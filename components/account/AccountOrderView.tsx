"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { OrderDetail } from "@/components/account/OrderDetail"
import { useAccount, useOrder } from "@/hooks/useAccount"
import type { Locale } from "@/lib/locale"

export function AccountOrderView({ id, locale }: { id: string; locale: Locale }) {
  const { ready, order } = useOrder(id)
  const { email } = useAccount()
  if (!ready) return <div className="min-h-[50vh]" aria-busy="true" />
  const mine = order && email === order.contact.email
  if (!mine) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
        <h1 className="text-3xl font-extrabold">Sign in to see this order</h1>
        <p className="text-ink-soft">Use the email you ordered with.</p>
        <Button size="lg" render={<Link href={`/${locale}/sign-in?next=/${locale}/account/orders/${id}`} />} nativeButton={false}>Sign in</Button>
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-6">
      <Link href={`/${locale}/account`} className="flex items-center gap-1.5 text-sm font-semibold"><ArrowLeft className="size-4" /> All orders</Link>
      <h1 className="text-4xl font-extrabold">Order <span className="font-mono">{order.number}</span></h1>
      <OrderDetail order={order} />
    </div>
  )
}
