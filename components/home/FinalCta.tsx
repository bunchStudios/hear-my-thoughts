import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Mascot } from "@/components/art/Mascot"
import { Sparkle, Star } from "@/components/art/Doodles"
import type { Locale } from "@/lib/locale"

export function FinalCta({ locale }: { locale: Locale }) {
  return (
    <section className="bg-accent text-accent-foreground">
      <div className="container-page relative flex flex-col items-center gap-6 py-24 text-center">
        <Star className="absolute top-12 left-[12%] w-12 rotate-12" />
        <Sparkle className="absolute right-[14%] bottom-16 w-8" />
        <Mascot pose="cheer" className="w-36 [--accent:var(--doodle-yellow)]" />
        <h2 className="max-w-[16ch] text-4xl font-bold md:text-6xl">Find the layout that fits your week.</h2>
        <Button size="lg" variant="outline" render={<Link href={`/${locale}/compare-layouts`} />} nativeButton={false}>Compare layouts</Button>
      </div>
    </section>
  )
}
