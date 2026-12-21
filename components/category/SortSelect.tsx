"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SORTS, type Sort } from "@/lib/sort"

export function SortSelect({ value }: { value: Sort }) {
  const router = useRouter()
  const pathname = usePathname()
  const search = useSearchParams()
  const onChange = (next: Sort | null) => {
    if (!next) return
    const params = new URLSearchParams(search)
    if (next === "featured") params.delete("sort")
    else params.set("sort", next)
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label="Sort products" className="h-9 rounded-full border-[1.5px] border-foreground bg-surface text-sm font-medium">
        <SelectValue>{(v: Sort) => `Sort: ${SORTS.find((s) => s.value === v)?.label}`}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {SORTS.map((s) => (
          <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
