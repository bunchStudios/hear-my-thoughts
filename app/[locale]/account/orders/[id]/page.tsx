import type { Metadata } from "next"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import { AccountOrderView } from "@/components/account/AccountOrderView"
import { isLocale } from "@/lib/locale"

/** Orders are created at runtime; one placeholder id lets the route shell prerender. */
export function generateStaticParams() {
  return [{ id: "preview" }]
}

export const metadata: Metadata = { title: "Order", robots: { index: false } }

async function Inner({ params }: { params: PageProps<"/[locale]/account/orders/[id]">["params"] }) {
  const { locale, id } = await params
  if (!isLocale(locale)) notFound()
  return <AccountOrderView id={id} locale={locale} />
}

export default function AccountOrderPage({ params }: PageProps<"/[locale]/account/orders/[id]">) {
  return <section className="container-page pt-12 pb-28"><Suspense fallback={<div className="min-h-[50vh]" />}><Inner params={params} /></Suspense></section>
}
