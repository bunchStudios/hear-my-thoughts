import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CategoryView } from "@/components/category/CategoryView"
import { CATEGORY_INFO, productsBy } from "@/lib/catalog"
import { isLocale } from "@/lib/locale"

export const metadata: Metadata = { title: "Notebooks", description: CATEGORY_INFO.notebooks.intro }

export default async function NotebooksPage({ params, searchParams }: PageProps<"/[locale]/notebooks">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <CategoryView
      locale={locale}
      title={CATEGORY_INFO.notebooks.title}
      intro={CATEGORY_INFO.notebooks.intro}
      products={productsBy({ category: "notebooks" })}
      searchParams={searchParams}
    />
  )
}
