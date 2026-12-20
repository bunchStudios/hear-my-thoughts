import Link from "next/link"
import { Suspense } from "react"
import { ProductGrid } from "@/components/product/ProductGrid"
import { SortSelect } from "@/components/category/SortSelect"
import { Mascot } from "@/components/art/Mascot"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/catalog"
import type { Locale } from "@/lib/locale"
import { parseSort, sortProducts } from "@/lib/sort"

type Chip = { href: string; label: string; active: boolean }

type Search = Promise<Record<string, string | string[] | undefined>>

export function CategoryView({
  locale, title, intro, chips, products, searchParams,
}: { locale: Locale; title: string; intro: string; chips?: Chip[]; products: Product[]; searchParams: Search }) {
  return (
    <div className="container-page pt-12">
      <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-muted-foreground">
        <Link href={`/${locale}`} className="hover:text-foreground">Home</Link> / <span>{title}</span>
      </nav>
      <header className="mb-10 flex flex-col gap-4">
        <h1 className="text-5xl font-bold md:text-7xl">{title}</h1>
        <p className="max-w-[56ch] text-lg text-muted-foreground">{intro}</p>
      </header>
      <Suspense fallback={<GridSkeleton />}>
        <CategoryBody locale={locale} chips={chips} products={products} searchParams={searchParams} />
      </Suspense>
    </div>
  )
}

async function CategoryBody({
  locale, chips, products: all, searchParams,
}: { locale: Locale; chips?: Chip[]; products: Product[]; searchParams: Search }) {
  const sort = parseSort((await searchParams).sort)
  const products = sortProducts(all, sort, locale)
  return (
    <>
      <div className="sticky top-[6.25rem] z-20 -mx-5 mb-8 flex items-center gap-3 border-y bg-background/95 px-5 py-3 backdrop-blur md:mx-0 md:rounded-full md:border md:px-3">
          {chips && (
            <ul className="flex flex-1 gap-1.5 overflow-x-auto" aria-label="Layout">
              {chips.map((chip) => (
                <li key={chip.href}>
                  <Link
                    href={chip.href}
                    aria-current={chip.active ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors",
                      chip.active ? "bg-foreground text-primary-foreground" : "hover:bg-secondary",
                    )}
                  >
                    {chip.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <span className="ml-auto hidden font-mono text-xs text-muted-foreground sm:block">{products.length} products</span>
          <SortSelect value={sort} />
        </div>
        {products.length ? (
          <ProductGrid products={products} locale={locale} />
        ) : (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <Mascot pose="sleep" className="w-40" />
            <p className="font-heading text-2xl font-bold">Nothing here yet.</p>
          </div>
        )}
    </>
  )
}

function GridSkeleton() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 pt-20 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6" aria-hidden>
      {Array.from({ length: 4 }, (_, i) => (
        <li key={i} className="aspect-[4/5] animate-pulse rounded-lg bg-surface-sunk" />
      ))}
    </ul>
  )
}
