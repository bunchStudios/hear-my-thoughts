export const LOCALES = ["in", "us", "eu"] as const
export type Locale = (typeof LOCALES)[number]
export type Currency = "INR" | "USD" | "EUR"

type LocaleInfo = {
  label: string
  short: string
  currency: Currency
  intl: string
  hreflang: string
  dutiesIncluded: boolean
  /** SAMPLE — replace with Shiprocket rates/thresholds */
  freeShippingFrom: number
  delivery: string
}

export const LOCALE_INFO: Record<Locale, LocaleInfo> = {
  in: { label: "India", short: "IN · ₹", currency: "INR", intl: "en-IN", hreflang: "en-IN", dutiesIncluded: false, freeShippingFrom: 999, delivery: "[3–6] working days" },
  us: { label: "United States", short: "US · $", currency: "USD", intl: "en-US", hreflang: "en-US", dutiesIncluded: true, freeShippingFrom: 60, delivery: "[7–12] working days" },
  eu: { label: "Europe", short: "EU · €", currency: "EUR", intl: "en-IE", hreflang: "en-GB", dutiesIncluded: true, freeShippingFrom: 55, delivery: "[7–12] working days" },
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value)
}

export function formatMoney(amount: number, locale: Locale) {
  const { intl, currency } = LOCALE_INFO[locale]
  return new Intl.NumberFormat(intl, {
    style: "currency",
    currency,
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount)
}

/** EU member states — used by the proxy to pick /eu. */
export const EU_COUNTRIES = new Set([
  "AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE",
])
