import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Butterfly, Flower, Heart, Sparkle } from "@/components/art/Doodles"
import { DeskCalendar, Diary, StickyNotes } from "@/components/art/Props"
import { Reveal } from "@/components/home/Reveal"
import type { Locale } from "@/lib/locale"

const POINTS = [
  "Pick the planner layout that fits how you plan",
  "Pair it with a doodle desk calendar",
  "Bundle a notebook and diary for the full desk",
]

export function Edit2027({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="edit-title" className="container-page py-8 md:py-12">
      <Reveal>
        <div className="grid overflow-hidden rounded-[28px] brutal md:grid-cols-2">
          <div className="relative flex min-h-[300px] items-end justify-center overflow-hidden bg-peach px-6 pt-10 md:min-h-[440px]">
            <Sparkle className="absolute top-8 left-8 size-7 text-accent" />
            <Butterfly className="absolute top-10 right-10 w-14 -rotate-12" />
            <Flower className="absolute bottom-[45%] left-[10%] w-10" />
            <Heart className="absolute top-[30%] right-[18%] w-8 rotate-12" />
            <div className="relative flex w-full max-w-[460px] items-end justify-center">
              <Diary className="-mr-6 w-[30%] -rotate-6 transition-transform duration-500 ease-out hover:-translate-y-2" />
              <DeskCalendar className="relative z-10 w-[48%] transition-transform duration-500 ease-out hover:-translate-y-2" />
              <StickyNotes className="-ml-4 w-[32%] rotate-6 transition-transform duration-500 ease-out hover:-translate-y-2" />
            </div>
          </div>
          <div className="flex flex-col justify-center gap-5 border-t-[1.5px] border-foreground bg-cream p-8 md:border-t-0 md:border-l-[1.5px] md:p-14">
            <p className="font-hand text-xl font-extrabold text-lilac-ink">the 2027 edit</p>
            <h2 id="edit-title" className="text-[clamp(2rem,4vw,3.2rem)] leading-[1.02] font-extrabold">Make 2027 a little more you.</h2>
            <p className="max-w-[44ch] text-ink-soft">Undated pages mean you can start the year in January, March or whenever you get round to it.</p>
            <ul className="flex flex-col gap-2.5">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <Heart className="w-5 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
            <Button size="lg" className="self-start" render={<Link href={`/${locale}/planners`} />} nativeButton={false}>Shop the 2027 edit</Button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
