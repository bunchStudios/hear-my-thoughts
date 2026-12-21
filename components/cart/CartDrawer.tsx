"use client"

import Link from "next/link"
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { STORE_OPEN } from "@/lib/flags"
import { Mascot } from "@/components/art/Mascot"
import { CartLineItem } from "@/components/cart/CartLineItem"
import { FreeShippingBar } from "@/components/cart/FreeShippingBar"
import { useCartStore } from "@/stores/useCartStore"
import { useCartSummary } from "@/hooks/useCartSummary"
import { useLocaleParam } from "@/hooks/useLocaleParam"
import { LOCALE_INFO, formatMoney } from "@/lib/locale"

export function CartDrawer() {
  const locale = useLocaleParam()
  const isOpen = useCartStore((s) => s.isOpen)
  const setOpen = useCartStore((s) => s.setOpen)
  const { items, subtotal, count, remaining, progress } = useCartSummary(locale)
  const info = LOCALE_INFO[locale]

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-full gap-0 border-l-2 border-foreground bg-background sm:max-w-md">
        <SheetHeader className="border-b-2 border-foreground px-6 py-5">
          <SheetTitle className="font-heading text-xl font-bold">
            Your cart {count > 0 && <span className="font-sans text-sm font-normal text-muted-foreground">({count})</span>}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <Mascot pose="sleep" className="w-40" />
            <p className="font-heading text-2xl font-bold">Your cart is empty.</p>
            <p className="-mt-2 font-hand text-base">the horse is napping until you pick something</p>
            <Button render={<Link href={`/${locale}/planners`} />} onClick={() => setOpen(false)} nativeButton={false}>
              Pick your layout
            </Button>
          </div>
        ) : (
          <>
            <FreeShippingBar remaining={remaining} progress={progress} locale={locale} />
            <ul className="flex-1 divide-y overflow-y-auto px-6">
              {items.map((item) => (
                <CartLineItem key={`${item.slug}-${item.coverId}`} item={item} locale={locale} />
              ))}
            </ul>
            <SheetFooter className="gap-3 border-t-2 border-foreground bg-surface px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm">Subtotal</span>
                <span className="tabular font-heading text-2xl font-bold">{formatMoney(subtotal, locale)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {info.dutiesIncluded ? "Shipping and duties calculated at checkout." : "Shipping calculated at checkout. Prices include GST."}
              </p>
              {STORE_OPEN ? (
                <Button size="lg" className="w-full" render={<Link href={`/${locale}/checkout`} />} nativeButton={false}>
                  Checkout
                </Button>
              ) : (
                <p className="rounded-2xl border-[1.5px] border-foreground bg-doodle-yellow px-4 py-3 text-center text-sm">
                  <span className="font-hand text-base font-extrabold">checkout opens soon!</span>
                  <br />
                  Your cart is saved on this device until then.
                </p>
              )}
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
