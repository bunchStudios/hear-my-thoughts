import { LAYOUT_INFO, PLANNER_LAYOUTS, type PlannerLayout } from "@/lib/catalog"
import type { Locale } from "@/lib/locale"

export function plannerChips(locale: Locale, active?: PlannerLayout) {
  return [
    { href: `/${locale}/planners`, label: "All planners", active: !active },
    ...PLANNER_LAYOUTS.map((l) => ({ href: `/${locale}/planners/${l}`, label: LAYOUT_INFO[l].title, active: active === l })),
  ]
}
