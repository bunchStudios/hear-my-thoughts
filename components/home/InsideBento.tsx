"use client"

import { useState } from "react"
import Link from "next/link"
import { InsideSpread, type SpreadKind } from "@/components/art/InsideSpread"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/home/Reveal"
import { cn } from "@/lib/utils"

type Callout = { label: string; x: string; y: string }
const TABS: { id: SpreadKind; title: string; line: string; href: string; callouts: Callout[] }[] = [
  {
    id: "weekly", title: "Weekly", href: "planners/weekly", line: "Seven days across two pages, with a notes column for the week ahead.",
    callouts: [
      { label: "Write your own dates", x: "12%", y: "8%" },
      { label: "Room per day", x: "8%", y: "44%" },
      { label: "Dot-grid notes", x: "62%", y: "82%" },
    ],
  },
  {
    id: "daily", title: "Daily", href: "planners/daily", line: "Hourly schedule on the left; top three, tasks and notes on the right.",
    callouts: [
      { label: "07:00 to 21:00", x: "6%", y: "30%" },
      { label: "Top 3", x: "56%", y: "10%" },
      { label: "Tick-box tasks", x: "60%", y: "40%" },
    ],
  },
  {
    id: "monthly", title: "Monthly", href: "planners/monthly", line: "A month to a spread for deadlines and the long view.",
    callouts: [
      { label: "Fill in any month", x: "8%", y: "6%" },
      { label: "One box per day", x: "42%", y: "48%" },
    ],
  },
  {
    id: "dot-grid", title: "Notebook", href: "notebooks", line: "Dot grid, lined or plain. Draw your own layout.",
    callouts: [{ label: "5 mm dot grid", x: "10%", y: "10%" }],
  },
  {
    id: "guided", title: "Diary", href: "diaries", line: "One short prompt a day and space to answer it.",
    callouts: [
      { label: "Daily prompt", x: "8%", y: "14%" },
      { label: "Let go of one thing", x: "58%", y: "8%" },
    ],
  },
]

export function InsideBento({ locale }: { locale: string }) {
  const [active, setActive] = useState(0)
  const tab = TABS[active]
  return (
    <section id="layouts" className="container-page scroll-mt-28 py-24">
      <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="font-hand text-lg font-semibold text-accent">pick your layout</p>
          <h2 className="text-4xl font-bold md:text-6xl">See the pages before you pick.</h2>
        </div>
        <div className="flex gap-1 overflow-x-auto rounded-full bg-surface p-1 brutal-sm" role="tablist" aria-label="Layouts">
          {TABS.map((t, i) => (
            <Button
              key={t.id}
              role="tab"
              aria-selected={i === active}
              variant="ghost"
              size="sm"
              onClick={() => setActive(i)}
              className={cn("px-4", i === active && "bg-foreground text-primary-foreground hover:bg-foreground")}
            >
              {t.title}
            </Button>
          ))}
        </div>
      </Reveal>
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]" role="tabpanel">
        <div className="relative rounded-xl bg-doodle-lime p-[5%] brutal">
          <InsideSpread key={tab.id} kind={tab.id} className="w-full animate-in fade-in-0 zoom-in-[0.98] drop-shadow-[5px_5px_0_var(--foreground)] duration-300" title={`${tab.title} pages`} />
          {tab.callouts.map((c, i) => (
            <span
              key={`${tab.id}-${c.label}`}
              className="eyebrow absolute hidden animate-in fade-in-0 slide-in-from-bottom-1 fill-mode-both rounded bg-foreground px-2 py-1 text-[10px] text-primary-foreground duration-300 sm:block"
              style={{ left: c.x, top: c.y, animationDelay: `${150 + i * 80}ms` }}
            >
              <span className="mr-1.5 inline-block size-1.5 rounded-full bg-accent align-middle" />
              {c.label}
            </span>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="flex flex-col justify-between gap-6 rounded-xl bg-accent p-6 text-accent-foreground brutal">
            <p className="eyebrow">{tab.title}</p>
            <p className="font-heading text-3xl leading-tight font-bold">{tab.line}</p>
            <Button variant="default" className="self-start" render={<Link href={`/${locale}/${tab.href}`} />} nativeButton={false}>
              Shop {tab.title.toLowerCase()}
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Spec value="Undated" label="Start any day" />
            <Spec value="Lay-flat" label="Opens flat on most products" />
            <Spec value="[200] gsm" label="Weight listed per product" />
            <Spec value="A5 · A6 · B5" label="Sizes in the range" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Spec({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl bg-surface p-4 brutal-sm">
      <span className="font-heading text-xl font-bold">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}
