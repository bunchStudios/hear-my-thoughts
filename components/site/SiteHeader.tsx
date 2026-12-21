import Link from "next/link"
import { Search, User } from "lucide-react"
import { LOCALE_INFO, formatMoney, type Locale } from "@/lib/locale"
import { NAV } from "@/lib/nav"
import { CartButton } from "@/components/cart/CartButton"
import { LocalePicker } from "@/components/site/LocalePicker"
import { MobileNav } from "@/components/site/MobileNav"
import { Wordmark } from "@/components/site/Wordmark"
import { cn } from "@/lib/utils"

export function SiteHeader({ locale }: { locale: Locale }) {
  const info = LOCALE_INFO[locale]
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-full bg-foreground px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <p className="bg-doodle-yellow px-4 py-2.5 text-center font-hand text-sm font-bold">
        free shipping over {formatMoney(info.freeShippingFrom, locale)} · {info.dutiesIncluded ? "duties included for US and EU" : "pay with UPI or card"}
      </p>
      <header className="sticky top-0 z-40 border-b border-lilac-line bg-background/95 backdrop-blur-md">
        <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center sm:h-20">
          <div className="flex items-center">
            <MobileNav locale={locale} />
            <Link href={`/${locale}/search`} aria-label="Search" className="hidden size-11 items-center justify-center rounded-full hover:bg-lilac lg:flex">
              <Search className="size-5" />
            </Link>
          </div>
          <Link href={`/${locale}`} aria-label="Hear My Thoughts home">
            <Wordmark />
          </Link>
          <div className="flex items-center justify-end">
            <div className="hidden sm:block"><LocalePicker locale={locale} /></div>
            <Link href={`/${locale}/account`} aria-label="Account" className="hidden size-11 items-center justify-center rounded-full hover:bg-lilac sm:flex">
              <User className="size-5" />
            </Link>
            <CartButton />
          </div>
        </div>
        <nav aria-label="Main" className="hidden border-t border-lilac-line lg:block">
          <ul className="flex justify-center gap-10 py-3.5 text-[15px] font-medium">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={`/${locale}/${item.href}`}
                  className={cn(
                    "decoration-accent decoration-wavy underline-offset-8 transition-colors hover:underline",
                    "highlight" in item && item.highlight && "text-lilac-ink",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  )
}
