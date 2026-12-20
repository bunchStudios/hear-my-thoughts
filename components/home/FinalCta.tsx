import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Mascot } from "@/components/art/Mascot"
import type { Locale } from "@/lib/locale"

export function FinalCta({ locale }: { locale: Locale }) {
  return (
    <section className="container-page flex flex-col items-center gap-6 pt-28 text-center">
      <Mascot pose="cheer" className="w-32" />
      <h2 className="max-w-[16ch] text-4xl font-bold md:text-6xl">Find the layout that fits your week.</h2>
      <Button size="lg" render={<Link href={`/${locale}/compare-layouts`} />} nativeButton={false}>Compare layouts</Button>
    </section>
  )
}
