"use client"

import { Button } from "@/components/ui/button"
import { Field } from "@/components/forms/Field"
import { OrderDetail } from "@/components/account/OrderDetail"
import { useTrackOrder } from "@/hooks/useTrackOrder"

export function TrackView() {
  const t = useTrackOrder()
  return (
    <div className="flex flex-col gap-10">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 rounded-[28px] bg-surface p-7 brutal sm:p-10">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold">Track an order</h1>
          <p className="mt-2 text-ink-soft">No account needed. Use the details from your confirmation email.</p>
        </div>
        <form onSubmit={t.submit} noValidate className="flex flex-col gap-5">
          <Field id="track-number" label="Order number" placeholder="HMT-12345" autoComplete="off" value={t.number} onValueChange={t.setNumber} className="[&_input]:font-mono [&_input]:uppercase" />
          <Field id="track-email" label="Email" type="email" autoComplete="email" value={t.email} onValueChange={t.setEmail} error={t.error ?? undefined} />
          <Button type="submit" size="lg">Find my order</Button>
        </form>
      </div>
      {t.found && <OrderDetail order={t.found} />}
    </div>
  )
}
