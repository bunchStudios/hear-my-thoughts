import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { InsideSpread, type SpreadKind } from "@/components/art/InsideSpread"
import type { Locale } from "@/lib/locale"

const CARDS: { kind: SpreadKind; title: string; line: string; href: string; meta: string }[] = [
  { kind: "daily", title: "Daily", line: "A full page for every day you use. Room for a schedule, tasks and notes.", href: "planners/daily", meta: "1 day / page" },
  { kind: "weekly", title: "Weekly", line: "Your whole week across two pages. Good for classes, shifts and deadlines.", href: "planners/weekly", meta: "7 days / spread" },
  { kind: "monthly", title: "Monthly", line: "The big picture, a month to a spread. Pairs well with a notebook.", href: "planners/monthly", meta: "1 month / spread" },
  { kind: "dot-grid", title: "Notebook", line: "Dot grid, lined or blank. Make your own layout.", href: "notebooks", meta: "Your rules" },
]

export function LayoutPicker({ locale }: { locale: Locale }) {
  return (
    <section id="layouts" className="container-page scroll-mt-28 py-16">
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 className="text-4xl font-bold md:text-5xl">Pick your layout</h2>
        <p className="max-w-[40ch] text-muted-foreground">Shop by how you plan. Every product shows its inside pages first.</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((card) => (
          <li key={card.title}>
            <Link href={`/${locale}/${card.href}`} className="group flex h-full flex-col gap-5 rounded-xl border bg-surface p-5 transition-colors hover:border-foreground">
              <div className="rounded-lg bg-surface-sunk p-4">
                <InsideSpread kind={card.kind} className="w-full transition-transform duration-300 ease-out group-hover:-translate-y-1" title={`${card.title} layout`} />
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">{card.title}</h3>
                  <span className="eyebrow text-muted-foreground">{card.meta}</span>
                </div>
                <p className="text-sm text-muted-foreground">{card.line}</p>
                <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-medium">
                  Shop {card.title.toLowerCase()} <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
