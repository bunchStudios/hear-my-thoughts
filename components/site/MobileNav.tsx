"use client"

import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { NAV } from "@/lib/nav"
import { LocalePicker } from "@/components/site/LocalePicker"
import type { Locale } from "@/lib/locale"

export function MobileNav({ locale }: { locale: Locale }) {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="ghost" size="icon" className="-ml-2 lg:hidden" aria-label="Open menu" />}>
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="bg-background">
        <SheetHeader>
          <SheetTitle className="font-heading text-lg">Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col px-4">
          {NAV.map((item) => (
            <SheetClose key={item.href} render={<Link href={`/${locale}/${item.href}`} />} className="border-b py-4 font-heading text-2xl font-bold">
              {item.label}
            </SheetClose>
          ))}
        </nav>
        <div className="flex items-center justify-between px-4 pt-6 sm:hidden">
          <span className="text-sm text-muted-foreground">Region and currency</span>
          <LocalePicker locale={locale} />
        </div>
      </SheetContent>
    </Sheet>
  )
}
