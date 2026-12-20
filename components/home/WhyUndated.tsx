"use client"

import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"

const WEEKS = ["Jan 6", "Jan 13", "Jan 20", "Jan 27", "Feb 3", "Feb 10", "Feb 17", "Feb 24"]
const SKIPPED = new Set([2, 3, 5])

export function WhyUndated() {
  return (
    <section className="bg-foreground py-20 text-primary-foreground">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-5">
          <h2 className="text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95] font-bold">Start on a Tuesday. Skip a week. Keep going.</h2>
          <p className="max-w-[46ch] text-lg text-primary-foreground/70">
            Write the date when you sit down to plan. A holiday, an exam month or a busy patch leaves no empty pages behind, and the planner picks up wherever you are.
          </p>
        </div>
        <div className="flex flex-col gap-8">
          <WeekStrip label="Dated planner" />
          <WeekStrip label="Hear My Thoughts" undated />
        </div>
      </div>
    </section>
  )
}

function WeekStrip({ label, undated = false }: { label: string; undated?: boolean }) {
  const { ref, inView } = useInView<HTMLOListElement>()
  const used = WEEKS.filter((_, i) => !SKIPPED.has(i))
  return (
    <div>
      <p className="eyebrow mb-3 text-primary-foreground/60">{label}</p>
      <ol ref={ref} className="grid grid-cols-8 gap-1.5">
        {(undated ? [...used, "", "", ""] : WEEKS).map((w, i) => {
          const blank = !undated && SKIPPED.has(i)
          const spare = undated && !w
          return (
            <li
              key={i}
              style={{ transitionDelay: `${i * 70 + (undated ? 400 : 0)}ms` }}
              className={cn("transition-[opacity,transform] duration-500 ease-out", inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0", 
                blank
                  ? "flex aspect-[3/4] items-end rounded-sm border border-dashed border-primary-foreground/30 p-1 font-mono text-[9px] text-primary-foreground/40"
                  : spare
                    ? "flex aspect-[3/4] items-end rounded-sm bg-primary-foreground/10 p-1 font-mono text-[9px] text-primary-foreground/40"
                    : "flex aspect-[3/4] items-end rounded-sm bg-accent p-1 font-mono text-[9px] text-accent-foreground",
              )}
            >
              {blank ? "empty" : spare ? "next" : w}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
