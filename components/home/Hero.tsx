import Link from "next/link"
import { Button } from "@/components/ui/button"
import { InsideSpread } from "@/components/art/InsideSpread"
import { CoverArt } from "@/components/art/CoverArt"
import { Mascot } from "@/components/art/Mascot"
import { CurlyArrow, Heart, Scribble, Sparkle, Star, Sticker, Tape } from "@/components/art/Doodles"
import { getProduct, COVERS } from "@/lib/catalog"
import { LOCALE_INFO, type Locale } from "@/lib/locale"

export function Hero({ locale }: { locale: Locale }) {
  const weekly = getProduct("undated-weekly-planner-a5")!
  const info = LOCALE_INFO[locale]
  return (
    <section className="container-page grid items-center gap-14 pt-12 pb-20 lg:grid-cols-[1fr_1.1fr] lg:pt-16">
      <div className="relative flex flex-col items-start gap-6">
        <p className="rotate-[-1.5deg] rounded-full border-2 border-foreground bg-doodle-pink px-3 py-1 font-hand text-sm font-semibold">
          planners, notebooks & diaries · made in India
        </p>
        <h1 className="text-[clamp(3rem,7vw,6.25rem)] leading-[0.92] font-bold">
          The planner you&apos;ll <Scribble>actually</Scribble> finish.
        </h1>
        <p className="max-w-[44ch] text-lg text-muted-foreground">
          Undated planners with the inside pages shown before you buy, and the paper weight listed on every product.{" "}
          {info.dutiesIncluded ? "Shipped from India with duties included." : "Pay with UPI."}
        </p>
        <div className="flex flex-wrap gap-4">
          <Button size="lg" render={<Link href="#layouts" />} nativeButton={false}>Pick your layout</Button>
          <Button size="lg" variant="outline" render={<Link href={`/${locale}/compare-layouts`} />} nativeButton={false}>Compare layouts</Button>
        </div>
        <Star className="absolute -top-6 right-[8%] hidden w-10 animate-[wiggle_3s_ease-in-out_infinite] motion-reduce:animate-none md:block" />
      </div>

      <div className="relative aspect-[5/4] w-full rounded-xl bg-doodle-sky brutal">
        <div className="absolute top-[12%] left-[6%] w-[80%] -rotate-2 animate-[float-a_7s_ease-in-out_infinite] motion-reduce:animate-none">
          <Tape className="-top-3 left-[8%] -rotate-6" color="var(--doodle-pink)" />
          <Tape className="-top-3 right-[10%] rotate-3" />
          <InsideSpread kind="weekly" className="w-full drop-shadow-[6px_6px_0_var(--foreground)]" title="Weekly spread inside the Undated Weekly Planner" />
        </div>
        <CoverArt product={weekly} cover={COVERS.tomato} className="absolute right-[3%] bottom-[5%] aspect-[3/4] w-[34%] rotate-3 bg-transparent" />
        <Mascot className="absolute -top-10 right-[14%] w-[22%] animate-[bob_3.2s_ease-in-out_infinite] motion-reduce:animate-none" title="Hear My Thoughts horse" />
        <Sparkle className="absolute top-[4%] right-[42%] w-6 text-accent" />
        <Sparkle className="absolute top-[14%] right-[6%] w-4 text-foreground" />
        <Heart className="absolute bottom-[30%] left-[2%] w-8 -rotate-12" />
        <Sticker className="absolute -bottom-8 -left-6 size-28 md:size-32" spin>start any day!</Sticker>
        <p className="absolute right-[38%] -bottom-12 hidden rotate-[-4deg] font-hand text-lg font-semibold md:block">no wasted pages</p>
        <CurlyArrow className="absolute right-[30%] -bottom-6 hidden w-16 rotate-[200deg] md:block" />
      </div>
    </section>
  )
}
