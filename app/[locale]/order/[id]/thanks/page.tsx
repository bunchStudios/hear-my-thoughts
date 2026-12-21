import type { Metadata } from "next"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import { ThanksView } from "@/components/order/ThanksView"
import { isLocale } from "@/lib/locale"

/** Orders are created at runtime; one placeholder id lets the route shell prerender. */
export function generateStaticParams() {
  return [{ id: "preview" }]
}

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } }

async function Inner({ params }: { params: PageProps<"/[locale]/order/[id]/thanks">["params"] }) {
  const { locale, id } = await params
  if (!isLocale(locale)) notFound()
  return <ThanksView id={id} locale={locale} />
}

export default function ThanksPage({ params }: PageProps<"/[locale]/order/[id]/thanks">) {
  return <section className="container-page pt-10 pb-28"><Suspense fallback={<div className="min-h-[50vh]" />}><Inner params={params} /></Suspense></section>
}
