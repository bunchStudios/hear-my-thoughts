import { CalendarDays, CalendarRange, Calendar, Grip, AlignJustify, Square, MessageCircle } from "lucide-react"
import type { Layout } from "@/lib/catalog"

const ICONS = {
  daily: CalendarDays, weekly: CalendarRange, monthly: Calendar,
  "dot-grid": Grip, lined: AlignJustify, plain: Square, guided: MessageCircle,
} as const

export function PageMapIcon({ layout }: { layout: Layout }) {
  const Icon = ICONS[layout]
  return <Icon className="size-3.5" aria-hidden />
}
