import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { InsideSpread, type SpreadKind } from "@/components/art/InsideSpread"
import { Button } from "@/components/ui/button"
import { isLocale } from "@/lib/locale"

export const metadata: Metadata = { title: "Compare planner layouts", description: "Daily, weekly, monthly or notebook: match the layout to how your week works." }

const ROWS: { kind: SpreadKind; title: string; good: string; less: string; space: string; href: string }[] = [
  { kind: "daily", title: "Daily", good: "Your days are packed with appointments or tasks.", less: "You plan a few things a week.", space: "A full page", href: "planners/daily" },
  { kind: "weekly", title: "Weekly", good: "You track classes, shifts and deadlines across the week.", less: "You write long notes every day.", space: "[measure] per day", href: "planners/weekly" },
  { kind: "monthly", title: "Monthly", good: "You want the long view and use a notebook alongside.", less: "You need daily detail.", space: "One box per day", href: "planners/monthly" },
  { kind: "dot-grid", title: "Notebook", good: "You like drawing your own spreads.", less: "You want structure ready-made.", space: "Yours to decide", href: "notebooks" },
]

export default async function CompareLayoutsPage({ params }: PageProps<"/[locale]/compare-layouts">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <div className="container-page pt-12 pb-28">
      <header className="mb-14 flex max-w-3xl flex-col gap-4">
        <h1 className="text-5xl font-bold md:text-7xl">Which layout fits how you plan?</h1>
        <p className="text-lg text-muted-foreground">A planner that fights how your week works is easy to give up on. Match the layout to your week first.</p>
      </header>
      <ul className="flex flex-col divide-y border-y">
        {ROWS.map((row) => (
          <li key={row.title} className="grid gap-6 py-10 md:grid-cols-[1fr_1.3fr] md:items-center md:gap-12">
            <div className="rounded-xl bg-surface-sunk p-6"><InsideSpread kind={row.kind} className="w-full" title={`${row.title} layout`} /></div>
            <div className="flex flex-col gap-4">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-4xl font-bold">{row.title}</h2>
                <span className="eyebrow text-muted-foreground">{row.space}</span>
              </div>
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <div><dt className="eyebrow mb-1 text-success">Good when</dt><dd>{row.good}</dd></div>
                <div><dt className="eyebrow mb-1 text-muted-foreground">Less good when</dt><dd>{row.less}</dd></div>
              </dl>
              <Button className="self-start" render={<Link href={`/${locale}/${row.href}`} />} nativeButton={false}>Shop {row.title.toLowerCase()}</Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
