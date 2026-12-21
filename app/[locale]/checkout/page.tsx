import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CheckoutView } from "@/components/checkout/CheckoutView"
import { isLocale } from "@/lib/locale"

export const metadata: Metadata = { title: "Checkout", robots: { index: false } }

export default async function CheckoutPage({ params }: PageProps<"/[locale]/checkout">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <section className="container-page pt-10 pb-28">
      <CheckoutView locale={locale} />
    </section>
  )
}
