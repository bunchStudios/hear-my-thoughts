"use client"

import { useRouter } from "next/navigation"
import type { FormEvent } from "react"
import { ArrowRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { SearchResultRow } from "@/components/search/SearchResultRow"
import { useProductSearch } from "@/hooks/useProductSearch"
import { useSearchShortcut } from "@/hooks/useSearchShortcut"
import { useSearchStore } from "@/stores/useSearchStore"
import { SEARCH_SUGGESTIONS } from "@/lib/search"
import type { Locale } from "@/lib/locale"

export function SearchSheet({ locale }: { locale: Locale }) {
  const { isOpen, setOpen } = useSearchStore()
  const { query, setQuery, results, hasQuery } = useProductSearch()
  const router = useRouter()
  useSearchShortcut()

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!query.trim()) return
    setOpen(false)
    router.push(`/${locale}/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent side="top" className="border-b-[1.5px] border-foreground bg-background">
        <div className="container-page flex w-full max-w-3xl flex-col gap-4 py-6">
          <SheetHeader className="p-0">
            <SheetTitle className="font-hand text-2xl font-extrabold text-lilac-ink">find your planner</SheetTitle>
            <SheetDescription className="sr-only">Search planners, notebooks and diaries</SheetDescription>
          </SheetHeader>
          <form onSubmit={submit} role="search" className="flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                autoFocus
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try weekly, dot grid, A6…"
                aria-label="Search products"
                className="h-12 rounded-full border-[1.5px] border-foreground pl-12 text-base"
              />
            </div>
            <Button type="submit" size="lg" className="h-12">Search</Button>
          </form>

          {!hasQuery && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">Popular:</span>
              {SEARCH_SUGGESTIONS.map((s) => (
                <Button key={s} variant="outline" size="sm" className="rounded-full border-[1.5px]" onClick={() => setQuery(s)}>{s}</Button>
              ))}
            </div>
          )}

          {hasQuery && (
            <div aria-live="polite" className="flex flex-col gap-1">
              {results.length === 0 ? (
                <p className="py-4 text-muted-foreground">Nothing matches “{query}”. Try a layout like weekly or dot grid.</p>
              ) : (
                <>
                  {results.map((p) => <SearchResultRow key={p.slug} product={p} locale={locale} onPick={() => setOpen(false)} />)}
                  <Button type="button" variant="link" className="self-start px-2" onClick={() => { setOpen(false); router.push(`/${locale}/search?q=${encodeURIComponent(query.trim())}`) }}>
                    See all results <ArrowRight className="size-4" />
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
