import Link from "next/link"
import { Button } from "@/components/ui/button"
import { InsideSpread } from "@/components/art/InsideSpread"
import { CoverArt } from "@/components/art/CoverArt"
import { Mascot } from "@/components/art/Mascot"
import { getProduct, COVERS } from "@/lib/catalog"
import { LOCALE_INFO, type Locale } from "@/lib/locale"

export function Hero({ locale }: { locale: Locale }) {
  const weekly = getProduct("undated-weekly-planner-a5")!
  const info = LOCALE_INFO[locale]
  return (
    <section className="container-page grid items-center gap-12 pt-12 pb-20 lg:grid-cols-[1fr_1.1fr] lg:pt-20">
      <div className="flex flex-col items-start gap-6">
        <p className="eyebrow text-muted-foreground">Planners, notebooks and diaries · Made in India</p>
        <h1 className="text-[clamp(3rem,7vw,6.25rem)] leading-[0.92] font-bold">The planner you&apos;ll actually finish.</h1>
        <p className="max-w-[44ch] text-lg text-muted-foreground">
          Undated planners with the inside pages shown before you buy, and the paper weight listed on every product.{" "}
          {info.dutiesIncluded ? "Shipped from India with duties included." : "Pay with UPI."}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" render={<Link href="#layouts" />} nativeButton={false}>Pick your layout</Button>
          <Button size="lg" variant="outline" render={<Link href={`/${locale}/compare-layouts`} />} nativeButton={false}>Compare layouts</Button>
        </div>
      </div>

      <div className="relative aspect-[5/4] w-full rounded-xl bg-surface-sunk">
        <InsideSpread kind="weekly" className="absolute top-[12%] left-[6%] w-[80%] -rotate-2 drop-shadow-xl" title="Weekly spread inside the Undated Weekly Planner" />
        <CoverArt product={weekly} cover={COVERS.tomato} className="absolute right-[3%] bottom-[6%] aspect-[3/4] w-[34%] rotate-3 bg-transparent" />
        <Mascot className="absolute -top-8 right-[16%] w-[22%]" title="Hear My Thoughts horse" />
        <span className="eyebrow absolute bottom-[8%] left-[6%] rounded-full bg-surface px-3 py-1.5 shadow-sm">Start any day</span>
      </div>
    </section>
  )
}
