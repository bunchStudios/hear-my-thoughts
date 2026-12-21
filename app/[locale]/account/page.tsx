import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { AccountView } from "@/components/account/AccountView"
import { isLocale } from "@/lib/locale"
import { ComingSoon } from "@/components/site/ComingSoon"
import { STORE_OPEN } from "@/lib/flags"

export const metadata: Metadata = { title: "Your account", robots: { index: false } }

export default async function AccountPage({ params }: PageProps<"/[locale]/account">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  if (!STORE_OPEN) return <section className="container-page"><ComingSoon locale={locale} title="accounts open with the shop" body="Sign-in and order tracking switch on when checkout opens. Nothing to track yet!" /></section>
  return <section className="container-page pt-12 pb-28"><AccountView locale={locale} /></section>
}
