import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CategoryView } from "@/components/category/CategoryView"
import { CATEGORY_INFO, productsBy } from "@/lib/catalog"
import { isLocale } from "@/lib/locale"
import { plannerChips } from "@/lib/plannerChips"

export const metadata: Metadata = { title: "Undated Planners", description: CATEGORY_INFO.planners.intro }

export default async function PlannersPage({ params, searchParams }: PageProps<"/[locale]/planners">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <CategoryView
      locale={locale}
      title={CATEGORY_INFO.planners.title}
      intro={CATEGORY_INFO.planners.intro}
      chips={plannerChips(locale)}
      products={productsBy({ category: "planners" })}
      searchParams={searchParams}
    />
  )
}
