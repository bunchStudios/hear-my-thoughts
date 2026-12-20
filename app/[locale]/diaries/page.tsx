import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CategoryView } from "@/components/category/CategoryView"
import { CATEGORY_INFO, productsBy } from "@/lib/catalog"
import { isLocale } from "@/lib/locale"

export const metadata: Metadata = { title: "Diaries", description: CATEGORY_INFO.diaries.intro }

export default async function DiariesPage({ params, searchParams }: PageProps<"/[locale]/diaries">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <CategoryView
      locale={locale}
      title={CATEGORY_INFO.diaries.title}
      intro={CATEGORY_INFO.diaries.intro}
      products={productsBy({ category: "diaries" })}
      searchParams={searchParams}
    />
  )
}
