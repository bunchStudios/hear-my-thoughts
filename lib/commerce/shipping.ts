import { EU_COUNTRIES, LOCALE_INFO, type Locale } from "@/lib/locale"
import type { ShippingMethod, Totals } from "@/lib/commerce/types"

/*
 * SAMPLE RATES — replace with Shiprocket rates per region.
 * Duties for US/EU are prepaid at checkout (decision 2026-12-20) but the calculation isn't wired yet,
 * so `duties` is null and the UI shows it as "[calculated at launch]".
 */
const RATES: Record<Locale, Record<ShippingMethod, number>> = {
  in: { standard: 79, express: 149 },
  us: { standard: 8, express: 18 },
  eu: { standard: 8, express: 16 },
}

export const METHOD_INFO: Record<Locale, Record<ShippingMethod, { label: string; window: string }>> = {
  in: { standard: { label: "Standard", window: "[3–6] working days" }, express: { label: "Express", window: "[1–3] working days" } },
  us: { standard: { label: "Tracked", window: "[7–12] working days" }, express: { label: "Express", window: "[4–6] working days" } },
  eu: { standard: { label: "Tracked", window: "[7–12] working days" }, express: { label: "Express", window: "[4–6] working days" } },
}

const EU_NAMES: Record<string, string> = {
  AT: "Austria", BE: "Belgium", BG: "Bulgaria", HR: "Croatia", CY: "Cyprus", CZ: "Czechia", DK: "Denmark", EE: "Estonia", FI: "Finland", FR: "France",
  DE: "Germany", GR: "Greece", HU: "Hungary", IE: "Ireland", IT: "Italy", LV: "Latvia", LT: "Lithuania", LU: "Luxembourg", MT: "Malta", NL: "Netherlands",
  PL: "Poland", PT: "Portugal", RO: "Romania", SK: "Slovakia", SI: "Slovenia", ES: "Spain", SE: "Sweden",
}

/** Countries each storefront ships to. Anything else gets the "We don't ship to [country] yet" message. */
export function countriesFor(locale: Locale): { code: string; name: string }[] {
  if (locale === "in") return [{ code: "IN", name: "India" }]
  if (locale === "us") return [{ code: "US", name: "United States" }]
  return [...EU_COUNTRIES].map((code) => ({ code, name: EU_NAMES[code] ?? code })).sort((a, b) => a.name.localeCompare(b.name))
}

export function shippingCost(locale: Locale, method: ShippingMethod, items: number) {
  if (method === "standard" && items >= LOCALE_INFO[locale].freeShippingFrom) return 0
  return RATES[locale][method]
}

export function computeTotals(locale: Locale, method: ShippingMethod, items: number): Totals {
  const shipping = items > 0 ? shippingCost(locale, method, items) : 0
  const duties = LOCALE_INFO[locale].dutiesIncluded ? null : 0
  return { items, shipping, duties, total: items + shipping + (duties ?? 0) }
}

export const POSTCODE: Record<Locale, { label: string; pattern: RegExp; hint: string }> = {
  in: { label: "PIN code", pattern: /^[1-9]\d{5}$/, hint: "6 digits" },
  us: { label: "ZIP code", pattern: /^\d{5}(-\d{4})?$/, hint: "5 digits" },
  eu: { label: "Postcode", pattern: /^[A-Za-z0-9 -]{3,10}$/, hint: "" },
}

export const REGION_LABEL: Record<Locale, string> = { in: "State", us: "State", eu: "Region (optional)" }
