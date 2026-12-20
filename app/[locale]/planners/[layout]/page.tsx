import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CategoryView } from "@/components/category/CategoryView"
import { LAYOUT_INFO, PLANNER_LAYOUTS, isPlannerLayout, productsBy } from "@/lib/catalog"
import { LOCALES, isLocale } from "@/lib/locale"
import { plannerChips } from "@/lib/plannerChips"

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => PLANNER_LAYOUTS.map((layout) => ({ locale, layout })))
}

export async function generateMetadata({ params }: PageProps<"/[locale]/planners/[layout]">): Promise<Metadata> {
  const { layout } = await params
  if (!isPlannerLayout(layout)) return {}
  return { title: `Undated ${LAYOUT_INFO[layout].title} Planners`, description: LAYOUT_INFO[layout].line }
}

export default async function LayoutPage({ params, searchParams }: PageProps<"/[locale]/planners/[layout]">) {
  const { locale, layout } = await params
  if (!isLocale(locale) || !isPlannerLayout(layout)) notFound()
  return (
    <CategoryView
      locale={locale}
      title={`${LAYOUT_INFO[layout].title} planners`}
      intro={LAYOUT_INFO[layout].line}
      chips={plannerChips(locale, layout)}
      products={productsBy({ category: "planners", layout })}
      searchParams={searchParams}
    />
  )
}
