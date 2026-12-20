import Link from "next/link"
import { Search } from "lucide-react"
import { LOCALE_INFO, formatMoney, type Locale } from "@/lib/locale"
import { NAV } from "@/lib/nav"
import { CartButton } from "@/components/cart/CartButton"
import { LocalePicker } from "@/components/site/LocalePicker"
import { MobileNav } from "@/components/site/MobileNav"
import { Wordmark } from "@/components/site/Wordmark"

export function SiteHeader({ locale }: { locale: Locale }) {
  const info = LOCALE_INFO[locale]
  return (
    <header className="sticky top-0 z-40 border-b-2 border-foreground bg-background/95 backdrop-blur-md">
      <p className="border-b-2 border-foreground bg-doodle-yellow py-2 text-center font-hand text-sm font-semibold">
        {info.dutiesIncluded ? "Duties and taxes included · " : "Pay with UPI · "}
        Free shipping over {formatMoney(info.freeShippingFrom, locale)}
      </p>
      <div className="container-page flex h-16 items-center gap-2 md:gap-6">
        <MobileNav locale={locale} />
        <Link href={`/${locale}`} aria-label="Hear My Thoughts home" className="shrink-0">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden flex-1 items-center gap-7 text-sm lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={`/${locale}/${item.href}`} className="text-foreground/80 transition-colors hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center">
          <Link href={`/${locale}/search`} aria-label="Search" className="hidden size-10 items-center justify-center rounded-full hover:bg-secondary sm:flex">
            <Search className="size-[18px]" />
          </Link>
          <LocalePicker locale={locale} />
          <CartButton />
        </div>
      </div>
    </header>
  )
}
