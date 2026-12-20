import type { Locale } from "@/lib/locale"
import type { Product } from "@/lib/catalog"

export const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "new", label: "Newest" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
] as const
export type Sort = (typeof SORTS)[number]["value"]

export function parseSort(v: string | string[] | undefined): Sort {
  return SORTS.some((s) => s.value === v) ? (v as Sort) : "featured"
}

export function sortProducts(products: Product[], sort: Sort, locale: Locale) {
  const list = [...products]
  if (sort === "new") list.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew))
  if (sort === "price-asc") list.sort((a, b) => a.price[locale] - b.price[locale])
  if (sort === "price-desc") list.sort((a, b) => b.price[locale] - a.price[locale])
  return list
}
