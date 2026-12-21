import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PaperProof } from "@/components/home/PaperProof"
import { Button } from "@/components/ui/button"
import { isLocale } from "@/lib/locale"

export const metadata: Metadata = { title: "Our paper", description: "Paper weight per product and a pen test with gel, ballpoint, fineliner and fountain pen." }

export default async function PaperPage({ params }: PageProps<"/[locale]/paper">) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <>
      <header className="container-page flex max-w-4xl flex-col gap-4 pt-12">
        <h1 className="text-5xl font-bold md:text-7xl">The paper, tested in front of you.</h1>
        <p className="text-lg text-muted-foreground">
          Paper weight differs by product, and each product page lists its own. Below is the back of the page after each pen in our test. Ink that shows through is shown.
        </p>
        <Button className="self-start" render={<Link href={`/${locale}/notebooks`} />} nativeButton={false}>Shop notebooks</Button>
      </header>
      <PaperProof locale={locale} />
    </>
  )
}
