"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HandTitle } from "@/components/home/HandTitle"
import { useCategoryTab } from "@/hooks/useCategoryTab"
import { cn } from "@/lib/utils"
import type { Category } from "@/lib/catalog"

const TABS: { id: Category; label: string }[] = [
  { id: "planners", label: "Planners" },
  { id: "notebooks", label: "Notebooks" },
  { id: "diaries", label: "Diaries" },
]

/** Server-rendered grids are passed in per tab; this only switches between them. */
export function ProductTabs({ locale, grids }: { locale: string; grids: Record<Category, ReactNode> }) {
  const { active, setActive } = useCategoryTab("planners")
  return (
    <section aria-labelledby="shop-title" className="bg-surface-sunk py-20 md:py-24">
      <div className="container-page">
        <HandTitle id="shop-title" tone="pink">shop by category</HandTitle>
        <div className="mt-10 mb-10 flex justify-center">
          <div className="flex gap-1 rounded-full bg-surface p-1.5 brutal" role="tablist" aria-label="Product type">
            {TABS.map((t) => (
              <Button
                key={t.id}
                role="tab"
                aria-selected={t.id === active}
                variant="ghost"
                onClick={() => setActive(t.id)}
                className={cn("rounded-full px-5 font-semibold", t.id === active && "bg-doodle-yellow hover:bg-doodle-yellow")}
              >
                {t.label}
              </Button>
            ))}
          </div>
        </div>
        <div role="tabpanel" key={active} className="animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
          {grids[active]}
        </div>
        <div className="mt-10 flex justify-center">
          <Button variant="outline" size="lg" render={<Link href={`/${locale}/${active}`} />} nativeButton={false}>
            View all {active} <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
