import { Check } from "lucide-react"
import { STATUS_HELP, STATUS_LABEL, TIMELINE, type Order } from "@/lib/commerce/types"
import { cn } from "@/lib/utils"

const fmt = (iso: string, intl: string) => new Intl.DateTimeFormat(intl, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(iso))

export function StatusTimeline({ order, intl }: { order: Order; intl: string }) {
  const reached = Math.max(...order.events.map((e) => TIMELINE.indexOf(e.status)))
  return (
    <ol className="flex flex-col">
      {TIMELINE.map((s, i) => {
        const done = i <= reached
        const at = order.events.find((e) => e.status === s)?.at
        return (
          <li key={s} className="relative flex gap-4 pb-6 last:pb-0">
            {i < TIMELINE.length - 1 && <span aria-hidden className={cn("absolute top-8 left-[15px] h-[calc(100%-2rem)] w-[1.5px]", i < reached ? "bg-foreground" : "bg-foreground/20")} />}
            <span className={cn("relative flex size-8 shrink-0 items-center justify-center rounded-full border-[1.5px]", done ? "border-foreground bg-doodle-lime" : "border-foreground/30 bg-surface")}>
              {done && <Check className="size-4" strokeWidth={3} />}
            </span>
            <span className="flex flex-col pt-1">
              <span className={cn("font-bold", !done && "text-muted-foreground")}>{STATUS_LABEL[s]}</span>
              {done && <span className="text-sm text-ink-soft">{STATUS_HELP[s]}{at ? ` · ${fmt(at, intl)}` : ""}</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
