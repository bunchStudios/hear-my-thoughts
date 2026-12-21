import Link from "next/link"
import type { Product } from "@/lib/catalog"
import type { Locale } from "@/lib/locale"

export function PaperBlock({ product, locale }: { product: Product; locale: Locale }) {
  return (
    <section aria-labelledby="paper" className="flex flex-col gap-3 rounded-xl bg-doodle-lime p-6 brutal">
            <h2 id="paper" className="text-3xl font-bold">The paper: {product.gsm} gsm</h2>
      <p className="text-sm text-foreground/75">Tested with gel, ballpoint, fineliner and fountain pen. [Pen-test photo goes here.]</p>
      <Link href={`/${locale}/paper`} className="text-sm font-medium underline underline-offset-4">See the pen test</Link>
    </section>
  )
}
