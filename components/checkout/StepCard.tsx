import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** One checkout step: open (form), done (summary + Edit) or upcoming (title only). */
export function StepCard({ n, title, state, summary, onEdit, children }: {
  n: number
  title: string
  state: "open" | "done" | "upcoming"
  summary?: ReactNode
  onEdit?: () => void
  children?: ReactNode
}) {
  return (
    <section aria-labelledby={`step-${n}`} className={cn("rounded-[20px] bg-surface p-5 brutal sm:p-7", state === "upcoming" && "border-foreground/25 bg-surface-sunk")}>
      <div className="flex items-center justify-between gap-4">
        <h2 id={`step-${n}`} className={cn("text-xl font-bold sm:text-2xl", state === "upcoming" && "text-muted-foreground")}>
          <span className="mr-2 font-hand text-lilac-ink">{n}.</span>{title}
        </h2>
        {state === "done" && onEdit && <Button variant="link" className="px-0" onClick={onEdit}>Edit</Button>}
      </div>
      {state === "done" && summary && <div className="mt-2 text-[15px] text-ink-soft">{summary}</div>}
      {state === "open" && <div className="mt-6 animate-in fade-in-0 duration-200">{children}</div>}
    </section>
  )
}
