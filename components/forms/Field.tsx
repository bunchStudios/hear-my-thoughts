import type { ComponentProps, ReactNode } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Props = Omit<ComponentProps<typeof Input>, "onChange"> & {
  id: string
  label: string
  error?: string
  hint?: ReactNode
  onValueChange: (value: string) => void
}

/** Labelled input with hint and inline error, wired for screen readers. */
export function Field({ id, label, error, hint, onValueChange, className, ...input }: Props) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id} className="text-sm font-semibold">{label}</Label>
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onChange={(e) => onValueChange(e.target.value)}
        className="h-12 rounded-xl border-[1.5px] border-foreground bg-surface px-4 text-base"
        {...input}
      />
      {hint && !error && <p id={`${id}-hint`} className="text-[13px] text-muted-foreground">{hint}</p>}
      {error && <p id={`${id}-error`} className="text-[13px] font-medium text-destructive">{error}</p>}
    </div>
  )
}
