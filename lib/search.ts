import { CATEGORY_INFO, LAYOUT_INFO, PRODUCTS, type Product } from "@/lib/catalog"

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "")

function haystack(p: Product) {
  return norm([p.name, p.category, p.layout, p.size, p.binding, p.blurb, CATEGORY_INFO[p.category].title, p.layout in LAYOUT_INFO ? LAYOUT_INFO[p.layout as keyof typeof LAYOUT_INFO].title : "", ...p.covers.map((c) => c.name)].filter(Boolean).join(" "))
}

/** Every word in the query must match somewhere; name matches rank first. */
export function searchProducts(query: string, limit = 24): Product[] {
  const words = norm(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return []
  return PRODUCTS
    .map((p) => {
      const hay = haystack(p)
      if (!words.every((w) => hay.includes(w))) return null
      const name = norm(p.name)
      const score = words.reduce((s, w) => s + (name.includes(w) ? 2 : 1), 0)
      return { p, score }
    })
    .filter((x): x is { p: Product; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p)
}

export const SEARCH_SUGGESTIONS = ["weekly planner", "daily", "dot grid", "diary", "A6 pocket"]
