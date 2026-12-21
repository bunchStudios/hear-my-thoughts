import type { Metadata } from "next"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import { SignInView } from "@/components/account/SignInView"
import { isLocale } from "@/lib/locale"
import { ComingSoon } from "@/components/site/ComingSoon"
import { STORE_OPEN } from "@/lib/flags"

export const metadata: Metadata = { title: "Sign in", robots: { index: false } }

export default async function SignInPage({ params }: PageProps<"/[locale]/sign-in">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  if (!STORE_OPEN) return <section className="container-page"><ComingSoon locale={locale} title="accounts open with the shop" body="Sign-in and order tracking switch on when checkout opens. Nothing to track yet!" /></section>
  return (
    <section className="container-page py-16 md:py-24">
      <Suspense fallback={<div className="min-h-[50vh]" />}><SignInView locale={locale} /></Suspense>
    </section>
  )
}
