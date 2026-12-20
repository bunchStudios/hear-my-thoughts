"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Category } from "@/lib/catalog"
import type { ReactNode } from "react"

const TABS: { id: Category; label: string }[] = [
  { id: "planners", label: "Planners" },
  { id: "notebooks", label: "Notebooks" },
  { id: "diaries", label: "Diaries" },
]

/** Server-rendered grids are passed in per tab; this only switches between them. */
export function ProductTabs({ locale, grids }: { locale: string; grids: Record<Category, ReactNode> }) {
  const [active, setActive] = useState<Category>("planners")
  return (
    <section className="container-page py-24">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="text-4xl font-bold md:text-6xl">Start here</h2>
        <div className="flex items-center gap-4">
          <div className="flex gap-1 rounded-full border bg-surface p-1" role="tablist" aria-label="Product type">
            {TABS.map((t) => (
              <Button
                key={t.id}
                role="tab"
                aria-selected={t.id === active}
                variant="ghost"
                size="sm"
                onClick={() => setActive(t.id)}
                className={cn("px-4", t.id === active && "bg-foreground text-primary-foreground hover:bg-foreground")}
              >
                {t.label}
              </Button>
            ))}
          </div>
          <Link href={`/${locale}/${active}`} className="hidden items-center gap-1 text-sm font-medium md:flex">
            View all <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
      <div role="tabpanel" key={active} className="animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
        {grids[active]}
      </div>
    </section>
  )
}
