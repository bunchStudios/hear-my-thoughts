import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Bow, Butterfly, Flower, Heart, Sparkle, Sticker } from "@/components/art/Doodles"
import { DeskCalendar, Diary, Mug, Pencil, StickyNotes, WashiRoll } from "@/components/art/Props"
import { cn } from "@/lib/utils"
import type { Locale } from "@/lib/locale"

type Motion = { d: number; r?: number }
const vars = ({ d, r = 0 }: Motion) => ({ "--d": `${d}ms`, "--r": `${r}deg` }) as CSSProperties

/** Desk props rise from below the fold, one after another, and settle with a small overshoot. */
const PROPS: { node: ReactNode; className: string; motion: Motion }[] = [
  { node: <WashiRoll className="w-full" />, className: "left-[1%] bottom-[8%] w-[15%]", motion: { d: 420, r: -8 } },
  { node: <Diary className="w-full" />, className: "left-[14%] -bottom-[16%] w-[19%]", motion: { d: 480, r: -9 } },
  { node: <DeskCalendar className="w-full" />, className: "left-[35%] -bottom-[6%] w-[30%]", motion: { d: 540, r: 0 } },
  { node: <StickyNotes className="w-full" />, className: "left-[63%] -bottom-[4%] w-[22%]", motion: { d: 600, r: 5 } },
  { node: <Mug className="w-full" />, className: "left-[86%] bottom-[2%] w-[12%]", motion: { d: 660, r: 0 } },
  { node: <Pencil className="w-full" />, className: "left-[27%] bottom-[3%] w-[15%]", motion: { d: 720, r: -14 } },
]

const STICKERS: { text: string; color: string; className: string; motion: Motion; bob?: boolean }[] = [
  { text: "start any day!", color: "var(--doodle-yellow)", className: "left-[3%] top-[70%] size-16 md:left-[2%] md:top-[9%] md:size-30", motion: { d: 820, r: -12 }, bob: true },
  { text: "no wasted pages", color: "var(--doodle-pink)", className: "right-[3%] top-[71%] size-16 md:right-[3%] md:top-[12%] md:size-31", motion: { d: 900, r: 10 } },
  { text: "made in India", color: "var(--doodle-lime)", className: "left-[7%] top-[48%] hidden size-28 lg:grid", motion: { d: 980, r: 8 } },
  { text: "undated!", color: "var(--doodle-sky)", className: "right-[8%] top-[50%] hidden size-25 lg:grid", motion: { d: 1060, r: -8 } },
]

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="relative overflow-hidden border-b border-lilac-line bg-lilac">
      <div className="container-page relative flex flex-col items-center gap-5 pt-10 text-center md:pt-14">
        <p className="anim-rise flex items-center gap-2.5 font-hand text-xl font-extrabold text-lilac-ink md:text-2xl" style={vars({ d: 0 })}>
          <Sparkle className="anim-twinkle size-5 text-accent md:size-6" />
          planners with a little personality
          <Sparkle className="anim-twinkle size-5 text-accent md:size-6 [--d:1.4s]" />
        </p>
        <h1 className="max-w-[13ch] text-[clamp(2.7rem,7.4vw,5.1rem)] leading-[0.95] font-extrabold">
          <span className="anim-rise inline-block" style={vars({ d: 80 })}>The planner you&apos;ll</span>{" "}
          <span className="anim-rise inline-block" style={vars({ d: 160 })}>actually finish.</span>
        </h1>
        <p className="anim-rise max-w-[46ch] text-lg text-ink-soft" style={vars({ d: 260 })}>
          Undated planners, notebooks and diaries with the inside pages shown before you buy.
        </p>
        <div className="anim-rise flex flex-wrap justify-center gap-3" style={vars({ d: 340 })}>
          <Button size="lg" render={<Link href={`/${locale}/planners`} />} nativeButton={false}>Shop planners</Button>
          <Button size="lg" variant="outline" render={<Link href="#launched" />} nativeButton={false}>See what&apos;s new</Button>
        </div>

        <div className="relative mt-24 aspect-[1040/290] w-[140%] max-w-[1040px] shrink-0 sm:mt-8 sm:w-full md:mt-10" aria-label="A desk with a calendar, a diary, sticky notes, washi tape, a pencil and a mug" role="img">
          {PROPS.map((p, i) => (
            <div key={i} className={cn("anim-prop absolute", p.className)} style={vars(p.motion)}>
              {p.node}
            </div>
          ))}
        </div>

        {STICKERS.map((s) => (
          <div key={s.text} className={cn("anim-pop absolute grid", s.className)} style={vars(s.motion)}>
            <div className={cn("size-full", s.bob && "anim-bob [--d:1.6s]")}>
              <Sticker color={s.color} className="size-full">{s.text}</Sticker>
            </div>
          </div>
        ))}

        <Butterfly className="anim-pop absolute top-[6%] left-[20%] hidden w-14 lg:block" style={vars({ d: 1100, r: -14 })} />
        <Heart className="anim-pop absolute top-[7%] right-[22%] hidden w-9 lg:block" style={vars({ d: 1140, r: 12 })} />
        <Bow className="anim-pop absolute top-[40%] left-[24%] hidden w-14 lg:block" style={vars({ d: 1180, r: -6 })} />
        <Flower className="anim-pop absolute top-[40%] right-[24%] hidden w-10 lg:block" style={vars({ d: 1220, r: 10 })} />
      </div>
    </section>
  )
}
