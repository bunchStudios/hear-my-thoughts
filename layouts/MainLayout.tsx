import type { ReactNode } from "react"
import type { Locale } from "@/lib/locale"
import { SiteHeader } from "@/components/site/SiteHeader"
import { SiteFooter } from "@/components/site/SiteFooter"
import { CartDrawer } from "@/components/cart/CartDrawer"
import { Toaster } from "@/components/ui/sonner"

export function MainLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main" className="overflow-x-clip">{children}</main>
      <SiteFooter locale={locale} />
      <CartDrawer />
      <Toaster position="bottom-center" />
    </>
  )
}
