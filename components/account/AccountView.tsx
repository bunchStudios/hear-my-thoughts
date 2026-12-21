"use client"

import Link from "next/link"
import { ChevronRight, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAccount } from "@/hooks/useAccount"
import { formatMoney, LOCALE_INFO, type Locale } from "@/lib/locale"
import { STATUS_LABEL } from "@/lib/commerce/types"

export function AccountView({ locale }: { locale: Locale }) {
  const { ready, email, orders, signOut } = useAccount()
  if (!ready) return <div className="min-h-[50vh]" aria-busy="true" />
  if (!email) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
        <h1 className="text-4xl font-extrabold">Your account</h1>
        <p className="text-ink-soft">Sign in with a one-time code to see your orders and track deliveries.</p>
        <Button size="lg" render={<Link href={`/${locale}/sign-in?next=/${locale}/account`} />} nativeButton={false}>Sign in</Button>
        <Link href={`/${locale}/track`} className="text-sm underline">Track an order without an account</Link>
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-hand text-xl font-extrabold text-lilac-ink">hello!</p>
          <h1 className="text-4xl font-extrabold md:text-5xl">Your orders</h1>
          <p className="mt-2 text-muted-foreground">Signed in as {email}</p>
        </div>
        <Button variant="outline" onClick={signOut}><LogOut className="size-4" /> Sign out</Button>
      </div>
      {orders.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-[20px] bg-surface-sunk p-12 text-center brutal">
          <p className="text-lg">No orders yet.</p>
          <Button render={<Link href={`/${locale}/planners`} />} nativeButton={false}>Pick your layout</Button>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {orders.map((o) => (
            <li key={o.id}>
              <Link href={`/${locale}/account/orders/${o.id}`} className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-[20px] bg-surface p-5 brutal brutal-hover">
                <span className="font-mono font-semibold">{o.number}</span>
                <span className="text-muted-foreground">{new Intl.DateTimeFormat(LOCALE_INFO[o.locale].intl, { day: "numeric", month: "short", year: "numeric" }).format(new Date(o.createdAt))}</span>
                <span className="text-muted-foreground">{(() => { const n = o.lines.reduce((s, l) => s + l.qty, 0); return `${n} ${n === 1 ? "item" : "items"}` })()}</span>
                <span className="rounded-full border-[1.5px] border-foreground bg-doodle-yellow px-2.5 py-0.5 text-sm font-semibold">{STATUS_LABEL[o.status]}</span>
                <span className="ml-auto flex items-center gap-2 font-bold tabular">{formatMoney(o.totals.total, o.locale)} <ChevronRight className="size-4" /></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
