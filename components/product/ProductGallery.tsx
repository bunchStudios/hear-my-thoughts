"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CoverArt } from "@/components/art/CoverArt"
import { InsideSpread, spreadsFor, type SpreadKind } from "@/components/art/InsideSpread"
import { useSelectedCover } from "@/hooks/useSelectedCover"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/catalog"

type Slide = { type: "spread"; kind: SpreadKind } | { type: "cover" }

const SPREAD_LABEL: Record<SpreadKind, string> = {
  weekly: "Weekly spread", daily: "Daily page", monthly: "Monthly spread", year: "Year at a glance",
  "dot-grid": "Notes, dot grid", lined: "Lined pages", plain: "Plain pages", guided: "Guided entry",
}

export function ProductGallery({ product }: { product: Product }) {
  const { cover } = useSelectedCover(product)
  const slides: Slide[] = [...spreadsFor(product.layout).map((kind) => ({ type: "spread" as const, kind })), { type: "cover" }]
  const [active, setActive] = useState(0)
  const slide = slides[active]

  return (
    <div className="flex flex-col gap-3 lg:sticky lg:top-28">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-doodle-sky p-[6%] brutal">
        {slide.type === "spread" ? (
          <InsideSpread key={slide.kind} kind={slide.kind} className="w-full animate-in fade-in-0 drop-shadow-[5px_5px_0_var(--foreground)] duration-200" title={`${product.name}: ${SPREAD_LABEL[slide.kind]}`} />
        ) : (
          <CoverArt product={product} cover={cover} className="absolute inset-0 animate-in fade-in-0 duration-200" />
        )}
        <span className="absolute top-4 left-4 -rotate-2 rounded-full border-2 border-foreground bg-doodle-yellow px-3 py-1 font-hand text-sm font-bold">
          {slide.type === "spread" ? SPREAD_LABEL[slide.kind] : `Cover · ${cover.name}`}
        </span>
      </div>
      <ul className="flex gap-3 overflow-x-auto p-1 pb-2" aria-label="Product images">
        {slides.map((s, i) => (
          <li key={i} className="shrink-0">
            <Button
              variant="ghost"
              onClick={() => setActive(i)}
              aria-label={s.type === "spread" ? SPREAD_LABEL[s.kind] : "Cover"}
              aria-current={i === active}
              className={cn(
                "h-16 w-24 rounded-md border-2 bg-surface-sunk p-1.5 transition hover:bg-surface-sunk",
                i === active ? "border-foreground shadow-[2px_2px_0_var(--foreground)]" : "border-foreground/25 opacity-75 hover:opacity-100",
              )}
            >
              {s.type === "spread" ? <InsideSpread kind={s.kind} className="size-full" /> : <CoverArt product={product} cover={cover} className="size-full bg-transparent" />}
            </Button>
          </li>
        ))}
      </ul>
      <p className="text-xs text-subtle-foreground">Inside pages shown first. Images are rendered from our print files.</p>
    </div>
  )
}
