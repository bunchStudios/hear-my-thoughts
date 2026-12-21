import type { Metadata } from "next"
import { notFound } from "next/navigation"
import "../globals.css"
import { bricolage, geist, geistMono, shantell } from "@/lib/fonts"
import { LOCALES, LOCALE_INFO, isLocale } from "@/lib/locale"
import { MainLayout } from "@/layouts/MainLayout"

export const metadata: Metadata = {
  title: { default: "Hear My Thoughts | Undated Planners, Notebooks & Diaries", template: "%s | Hear My Thoughts" },
  description:
    "Undated daily, weekly and monthly planners with the inside pages shown before you buy. Made in India, shipped to the US and EU with duties included.",
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <html lang={LOCALE_INFO[locale].hreflang} className={`${bricolage.variable} ${geist.variable} ${geistMono.variable} ${shantell.variable}`}>
      <body className="min-h-dvh">
        <MainLayout locale={locale}>{children}</MainLayout>
      </body>
    </html>
  )
}
