"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LOCALES, LOCALE_INFO, type Locale } from "@/lib/locale"
import { useSwitchLocale } from "@/hooks/useSwitchLocale"

export function LocalePicker({ locale }: { locale: Locale }) {
  const switchLocale = useSwitchLocale()
  return (
    <Select value={locale} onValueChange={(v) => v && switchLocale(v as Locale)}>
      <SelectTrigger aria-label="Region and currency" className="h-10 rounded-full border-transparent px-2 sm:px-3 font-mono text-xs hover:bg-secondary">
        <SelectValue>{(v: Locale) => LOCALE_INFO[v].short}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {LOCALES.map((l) => (
          <SelectItem key={l} value={l}>
            {LOCALE_INFO[l].label} ({LOCALE_INFO[l].currency})
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
