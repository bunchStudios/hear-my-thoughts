import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import type { CheckoutStep } from "@/stores/useCheckoutStore"

const STEPS: { id: CheckoutStep; label: string }[] = [
  { id: "contact", label: "Contact" },
  { id: "shipping", label: "Shipping" },
  { id: "payment", label: "Payment" },
]

export function Stepper({ step }: { step: CheckoutStep }) {
  const current = STEPS.findIndex((s) => s.id === step)
  return (
    <ol className="flex items-center gap-2 text-sm" aria-label="Checkout steps">
      {STEPS.map((s, i) => (
        <li key={s.id} className="flex items-center gap-2" aria-current={i === current ? "step" : undefined}>
          <span
            className={cn(
              "flex size-7 items-center justify-center rounded-full border-[1.5px] border-foreground font-hand text-sm font-extrabold transition-colors duration-200",
              i < current && "bg-foreground text-primary-foreground",
              i === current && "bg-doodle-yellow",
              i > current && "bg-surface text-muted-foreground",
            )}
          >
            {i < current ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
          </span>
          <span className={cn("font-semibold", i > current && "text-muted-foreground", i !== current && "sr-only sm:not-sr-only")}>{s.label}</span>
          {i < STEPS.length - 1 && <span aria-hidden className="mx-1 h-px w-6 bg-foreground/30 sm:w-10" />}
        </li>
      ))}
    </ol>
  )
}
