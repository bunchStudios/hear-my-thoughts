import type { Address, Contact } from "@/lib/commerce/types"
import { POSTCODE, countriesFor } from "@/lib/commerce/shipping"
import type { Locale } from "@/lib/locale"

export type Errors<T> = Partial<Record<keyof T, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const isEmail = (v: string) => EMAIL.test(v.trim())

export function validateContact(c: Contact, locale: Locale): Errors<Contact> {
  const e: Errors<Contact> = {}
  if (!isEmail(c.email)) e.email = "Enter an email like name@example.com."
  const digits = c.phone.replace(/\D/g, "")
  if (locale === "in" ? !/^(91)?[6-9]\d{9}$/.test(digits) : digits.length < 7) e.phone = locale === "in" ? "Enter a 10-digit mobile number." : "Enter a phone number the courier can call."
  return e
}

export function validateAddress(a: Address, locale: Locale): Errors<Address> {
  const e: Errors<Address> = {}
  if (!a.name.trim()) e.name = "Enter the name for delivery."
  if (!a.line1.trim()) e.line1 = "Enter the street address."
  if (!a.city.trim()) e.city = "Enter the city."
  if (locale !== "eu" && !a.region.trim()) e.region = "Enter the state."
  const pc = POSTCODE[locale]
  if (!pc.pattern.test(a.postcode.trim())) e.postcode = `Enter a valid ${pc.label.toLowerCase()}${pc.hint ? ` (${pc.hint})` : ""}.`
  if (!countriesFor(locale).some((c) => c.code === a.country)) e.country = "Choose a country."
  return e
}

export const hasErrors = (e: object) => Object.keys(e).length > 0
