import type { Locale } from "@/lib/locale"

/*
 * SAMPLE CATALOGUE — product names, page counts and prices are placeholders
 * for the hi-fi review. Replace with Bunch's launch SKU list and price list
 * (later served from the backend/admin).
 */

export type Layout = "daily" | "weekly" | "monthly" | "dot-grid" | "lined" | "plain" | "guided"
export type Category = "planners" | "notebooks" | "diaries"

export type Cover = { id: string; name: string; hex: string; ink: "light" | "dark" }
export type PageMapRow = { label: string; count: number }

export type Product = {
  slug: string
  name: string
  category: Category
  layout: Layout
  size: string
  binding: string
  pages: number
  gsm: number
  covers: Cover[]
  price: Record<Locale, number>
  pageMap: PageMapRow[]
  blurb: string
  stock: number
  isNew?: boolean
  /** Product photo path (e.g. /products/<slug>.webp). Until real photos exist, the drawn cover is shown. */
  image?: string
}

/** Pastel image-well colour per layout, from the sticker-sheet palette. */
export const WELL: Record<Layout, string> = {
  weekly: "var(--peach)",
  daily: "var(--sky-soft)",
  monthly: "var(--butter-soft)",
  "dot-grid": "var(--lime-soft)",
  lined: "var(--lilac)",
  plain: "var(--peach)",
  guided: "#ffe3ec",
}

export const COVERS: Record<string, Cover> = {
  tomato: { id: "tomato", name: "Tomato", hex: "#ff5a36", ink: "dark" },
  ink: { id: "ink", name: "Ink", hex: "#1c1c1c", ink: "light" },
  oat: { id: "oat", name: "Oat", hex: "#e4d8c3", ink: "dark" },
  sage: { id: "sage", name: "Sage", hex: "#a9b8a0", ink: "dark" },
  sky: { id: "sky", name: "Sky", hex: "#a8c3e0", ink: "dark" },
  butter: { id: "butter", name: "Butter", hex: "#f4d56a", ink: "dark" },
}

const c = (...ids: string[]) => ids.map((id) => COVERS[id])

export const PRODUCTS: Product[] = [
  {
    slug: "undated-weekly-planner-a5",
    name: "Undated Weekly Planner",
    category: "planners", layout: "weekly", size: "A5", binding: "Lay-flat", pages: 208, gsm: 200,
    covers: c("tomato", "ink", "oat", "sage"),
    price: { in: 899, us: 26, eu: 24 },
    pageMap: [
      { label: "Year-at-a-glance", count: 2 },
      { label: "Monthly spreads", count: 12 },
      { label: "Weekly spreads", count: 54 },
      { label: "Notes pages", count: 24 },
    ],
    blurb: "54 weeks of weekly spreads with a notes column on every page, plus monthly views for the long game. Undated, so you start whenever you're ready.",
    stock: 42, isNew: true,
  },
  {
    slug: "undated-daily-planner-a5",
    name: "Undated Daily Planner",
    category: "planners", layout: "daily", size: "A5", binding: "Lay-flat", pages: 384, gsm: 200,
    covers: c("ink", "sky", "butter"),
    price: { in: 1099, us: 32, eu: 29 },
    pageMap: [
      { label: "Monthly spreads", count: 6 },
      { label: "Daily pages", count: 180 },
      { label: "Weekly reviews", count: 26 },
      { label: "Notes pages", count: 12 },
    ],
    blurb: "A page for every day you plan: hourly schedule, top three, tasks and notes. Six months of days, and a skipped day costs nothing.",
    stock: 6,
  },
  {
    slug: "undated-monthly-planner-b5",
    name: "Undated Monthly Planner",
    category: "planners", layout: "monthly", size: "B5", binding: "Thread-sewn", pages: 96, gsm: 200,
    covers: c("sage", "oat"),
    price: { in: 699, us: 20, eu: 19 },
    pageMap: [
      { label: "Year goals", count: 2 },
      { label: "Monthly spreads", count: 24 },
      { label: "Monthly reviews", count: 12 },
      { label: "Notes pages", count: 20 },
    ],
    blurb: "Two years of month-to-a-spread planning for deadlines and the long view. Thin enough to carry next to a notebook.",
    stock: 18,
  },
  {
    slug: "undated-weekly-planner-a6",
    name: "Pocket Weekly Planner",
    category: "planners", layout: "weekly", size: "A6", binding: "Lay-flat", pages: 144, gsm: 200,
    covers: c("butter", "tomato", "sky"),
    price: { in: 599, us: 18, eu: 17 },
    pageMap: [
      { label: "Monthly spreads", count: 12 },
      { label: "Weekly spreads", count: 54 },
      { label: "Notes pages", count: 8 },
    ],
    blurb: "The weekly layout at pocket size, for bags, jacket pockets and desks with no room left.",
    stock: 30, isNew: true,
  },
  {
    slug: "dot-grid-notebook-a5",
    name: "Dot Grid Notebook",
    category: "notebooks", layout: "dot-grid", size: "A5", binding: "Lay-flat", pages: 192, gsm: 200,
    covers: c("ink", "tomato", "oat", "sage", "sky"),
    price: { in: 649, us: 19, eu: 18 },
    pageMap: [
      { label: "Numbered dot-grid pages", count: 188 },
      { label: "Index pages", count: 4 },
    ],
    blurb: "5 mm dot grid on numbered pages with an index up front. Draw your own spreads.",
    stock: 55,
  },
  {
    slug: "lined-notebook-a5",
    name: "Lined Notebook",
    category: "notebooks", layout: "lined", size: "A5", binding: "Thread-sewn", pages: 192, gsm: 200,
    covers: c("oat", "ink"),
    price: { in: 599, us: 18, eu: 17 },
    pageMap: [
      { label: "Numbered lined pages", count: 188 },
      { label: "Index pages", count: 4 },
    ],
    blurb: "7 mm ruled pages for lecture notes, lists and long-hand thinking.",
    stock: 3,
  },
  {
    slug: "plain-notebook-a5",
    name: "Plain Notebook",
    category: "notebooks", layout: "plain", size: "A5", binding: "Lay-flat", pages: 160, gsm: 200,
    covers: c("butter", "sage"),
    price: { in: 599, us: 18, eu: 17 },
    pageMap: [{ label: "Blank pages", count: 160 }],
    blurb: "Blank pages for sketches, mind maps and anything that doesn't fit on lines.",
    stock: 24,
  },
  {
    slug: "thought-diary-a5",
    name: "Thought Diary",
    category: "diaries", layout: "guided", size: "A5", binding: "Thread-sewn", pages: 240, gsm: 200,
    covers: c("tomato", "sky", "ink"),
    price: { in: 799, us: 24, eu: 22 },
    pageMap: [
      { label: "Guided daily entries", count: 200 },
      { label: "Monthly check-ins", count: 12 },
      { label: "Free pages", count: 28 },
    ],
    blurb: "One short prompt a day and room to answer it. For getting what's on your mind onto paper.",
    stock: 14, isNew: true,
  },
]

export const LAYOUT_INFO: Record<"daily" | "weekly" | "monthly", { title: string; line: string; space: string }> = {
  daily: { title: "Daily", line: "A full page for every day you use. Room for a schedule, tasks and notes.", space: "1 day / page" },
  weekly: { title: "Weekly", line: "Your whole week across two pages. Good for classes, shifts and deadlines.", space: "7 days / spread" },
  monthly: { title: "Monthly", line: "The big picture, a month to a spread. Pairs well with a notebook.", space: "1 month / spread" },
}

export const CATEGORY_INFO: Record<Category, { title: string; intro: string }> = {
  planners: { title: "Planners", intro: "Undated daily, weekly and monthly planners. Pick the layout that fits how your week actually runs." },
  notebooks: { title: "Notebooks", intro: "Dot grid, lined or plain. Make your own layout." },
  diaries: { title: "Diaries", intro: "Guided and free-form diaries for getting thoughts onto paper." },
}

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function productsBy(filter: { category?: Category; layout?: Layout }) {
  return PRODUCTS.filter(
    (p) => (!filter.category || p.category === filter.category) && (!filter.layout || p.layout === filter.layout),
  )
}

export const PLANNER_LAYOUTS = ["daily", "weekly", "monthly"] as const
export type PlannerLayout = (typeof PLANNER_LAYOUTS)[number]
export function isPlannerLayout(v: string): v is PlannerLayout {
  return (PLANNER_LAYOUTS as readonly string[]).includes(v)
}
