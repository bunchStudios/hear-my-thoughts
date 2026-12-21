import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { TrackView } from "@/components/account/TrackView"
import { isLocale } from "@/lib/locale"
import { ComingSoon } from "@/components/site/ComingSoon"
import { STORE_OPEN } from "@/lib/flags"

export const metadata: Metadata = { title: "Track an order", robots: { index: false } }

export default async function TrackPage({ params }: PageProps<"/[locale]/track">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  if (!STORE_OPEN) return <section className="container-page"><ComingSoon locale={locale} title="accounts open with the shop" body="Sign-in and order tracking switch on when checkout opens. Nothing to track yet!" /></section>
  return <section className="container-page py-16 md:py-20"><TrackView /></section>
}
