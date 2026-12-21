import type { Metadata } from "next"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { HandTitle } from "@/components/home/HandTitle"
import { ProductGrid } from "@/components/product/ProductGrid"
import { searchProducts, SEARCH_SUGGESTIONS } from "@/lib/search"
import { isLocale, type Locale } from "@/lib/locale"

export const metadata: Metadata = { title: "Search", robots: { index: false } }

async function Results({ locale, searchParams }: { locale: Locale; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = (await searchParams).q
  const q = (Array.isArray(raw) ? raw[0] : raw ?? "").slice(0, 80)
  const results = searchProducts(q, 48)
  return (
    <>
      <form action={`/${locale}/search`} role="search" className="mx-auto mt-10 flex max-w-2xl gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
          <Input name="q" type="search" defaultValue={q} placeholder="Try weekly, dot grid, A6…" aria-label="Search products" className="h-12 rounded-full border-[1.5px] border-foreground pl-12 text-base" />
        </div>
        <Button type="submit" size="lg" className="h-12">Search</Button>
      </form>
      <div className="mt-12">
        {q && <p className="mb-6 text-muted-foreground" aria-live="polite">{results.length} {results.length === 1 ? "result" : "results"} for “{q}”</p>}
        {results.length > 0 ? (
          <ProductGrid products={results} locale={locale} />
        ) : (
          <div className="flex flex-col items-center gap-4 py-10 text-center">
            <p className="text-lg">{q ? "Nothing matches that yet." : "What are you looking for?"}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {SEARCH_SUGGESTIONS.map((s) => (
                <Button key={s} variant="outline" size="sm" className="rounded-full border-[1.5px]" render={<a href={`/${locale}/search?q=${encodeURIComponent(s)}`} />} nativeButton={false}>{s}</Button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default async function SearchPage({ params, searchParams }: PageProps<"/[locale]/search">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <section className="container-page pt-14 pb-28">
      <HandTitle>search</HandTitle>
      <Suspense fallback={<div className="mt-10 h-12" />}>
        <Results locale={locale} searchParams={searchParams} />
      </Suspense>
    </section>
  )
}
