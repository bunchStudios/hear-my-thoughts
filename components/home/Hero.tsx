import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Bow, Butterfly, Flower, Heart, Sparkle, Sticker } from "@/components/art/Doodles"
import { DeskCalendar, Diary, Mug, Pencil, StickyNotes, WashiRoll } from "@/components/art/Props"
import { cn } from "@/lib/utils"
import type { Locale } from "@/lib/locale"

/*
 * Hero build, slow and "constructed" (about 5s end to end, text readable by ~2.4s):
 *   1. Layers   0–1.3s   dotted paper, soft colour cut-outs, then the ruled desk mat wipes up
 *   2. Text   1.1–2.4s   eyebrow, headline lines unmask, sub, buttons
 *   3. Props  2.2–4.8s   each prop is drawn line by line, then coloured in (draw-in)
 *   4. Finish 3.9–4.9s   stickers stuck on, small doodles drawn around
 * Reduced motion: every step resolves to its end state immediately (globals.css).
 */

const vars = (d: number, r = 0) => ({ "--d": `${d}ms`, "--r": `${r}deg` }) as CSSProperties

const PROPS: { node: ReactNode; className: string; d: number; r: number }[] = [
  { node: <DeskCalendar className="w-full" />, className: "left-[35%] -bottom-[6%] w-[30%]", d: 2200, r: 0 },
  { node: <Diary className="w-full" />, className: "left-[14%] -bottom-[16%] w-[19%]", d: 2450, r: -9 },
  { node: <StickyNotes className="w-full" />, className: "left-[63%] -bottom-[4%] w-[22%]", d: 2700, r: 5 },
  { node: <WashiRoll className="w-full" />, className: "left-[1%] bottom-[8%] w-[15%]", d: 2950, r: -8 },
  { node: <Mug className="w-full" />, className: "left-[86%] bottom-[2%] w-[12%]", d: 3150, r: 0 },
  { node: <Pencil className="w-full" />, className: "left-[27%] bottom-[3%] w-[15%]", d: 3350, r: -14 },
]

const STICKERS: { text: string; color: string; className: string; d: number; r: number; bob?: boolean }[] = [
  { text: "start any day!", color: "var(--doodle-yellow)", className: "left-[3%] top-[70%] size-16 md:left-[2%] md:top-[9%] md:size-30", d: 3900, r: -12, bob: true },
  { text: "no wasted pages", color: "var(--doodle-pink)", className: "right-[3%] top-[71%] size-16 md:right-[3%] md:top-[12%] md:size-31", d: 4050, r: 10 },
  { text: "made in India", color: "var(--doodle-lime)", className: "left-[7%] top-[48%] hidden size-28 lg:grid", d: 4200, r: 8 },
  { text: "undated!", color: "var(--doodle-sky)", className: "right-[8%] top-[50%] hidden size-25 lg:grid", d: 4350, r: -8 },
]

const DOODLES: { node: ReactNode; className: string; d: number; r: number }[] = [
  { node: <Butterfly className="w-full" />, className: "top-[6%] left-[20%] w-14", d: 4300, r: -14 },
  { node: <Heart className="w-full" />, className: "top-[7%] right-[22%] w-9", d: 4400, r: 12 },
  { node: <Bow className="w-full" />, className: "top-[40%] left-[24%] w-14", d: 4500, r: -6 },
  { node: <Flower className="w-full" />, className: "top-[40%] right-[24%] w-10", d: 4600, r: 10 },
]

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-lilac-line bg-lilac">
      {/* Phase 1: layers */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="anim-fade absolute inset-0 bg-dots" style={vars(0)} />
        <div className="anim-layer absolute -top-24 -left-24 size-[22rem] rounded-full bg-peach" style={vars(150, 0)} />
        <div className="anim-layer absolute top-[30%] -right-28 size-[20rem] rounded-[42%] bg-butter-soft" style={vars(350, 18)} />
        <div className="anim-layer absolute -bottom-20 left-[38%] hidden size-[16rem] rounded-full bg-sky-soft md:block" style={vars(550, 0)} />
      </div>

      <div className="container-page relative flex flex-col items-center gap-4 pt-10 text-center md:pt-12">
        {/* Phase 2: text */}
        <p className="anim-fade flex items-center gap-2.5 font-hand text-lg font-extrabold text-lilac-ink md:text-2xl" style={vars(1100)}>
          <Sparkle className="anim-twinkle size-5 text-accent md:size-6 [--d:4.6s]" />
          planners with a little personality
          <Sparkle className="anim-twinkle size-5 text-accent md:size-6 [--d:5.8s]" />
        </p>
        <h1 className="max-w-[13ch] text-[clamp(2.7rem,7.2vw,5rem)] leading-[0.95] font-extrabold">
          <span className="block overflow-hidden pb-[0.1em]"><span className="anim-line" style={vars(1250)}>The planner you&apos;ll</span></span>
          <span className="-mt-[0.1em] block overflow-hidden pb-[0.1em]"><span className="anim-line" style={vars(1450)}>actually finish.</span></span>
        </h1>
        <p className="anim-rise max-w-[46ch] text-lg text-ink-soft" style={vars(1800)}>
          Undated planners, notebooks and diaries with the inside pages shown before you buy.
        </p>
        <div className="anim-rise flex flex-wrap justify-center gap-3" style={vars(2000)}>
          <Button size="lg" render={<Link href={`/${locale}/planners`} />} nativeButton={false}>Shop planners</Button>
          <Button size="lg" variant="outline" render={<Link href="#launched" />} nativeButton={false}>See what&apos;s new</Button>
        </div>

        <div className="relative mt-20 aspect-[1040/280] w-[140%] max-w-[1040px] shrink-0 sm:mt-8 sm:w-full" role="img" aria-label="A desk with a calendar, a diary, sticky notes, washi tape, a pencil and a mug">
          {/* Phase 1, last layer: the ruled desk mat */}
          <div aria-hidden className="anim-wipe absolute inset-x-[3%] top-[26%] -bottom-[40%] -rotate-1 rounded-[28px] border-[1.5px] border-foreground bg-surface bg-ruled" style={vars(700)} />
          {/* Phase 3: props drawn on */}
          {PROPS.map((p, i) => (
            <div key={i} className={cn("draw-in absolute", p.className)} style={{ ...vars(p.d), transform: `rotate(${p.r}deg)` }}>
              {p.node}
            </div>
          ))}
        </div>

        {/* Phase 4: stickers and doodles */}
        {STICKERS.map((s) => (
          <div key={s.text} className={cn("anim-pop absolute grid", s.className)} style={vars(s.d, s.r)}>
            <div className={cn("size-full", s.bob && "anim-bob [--d:5.2s]")}>
              <Sticker color={s.color} className="size-full">{s.text}</Sticker>
            </div>
          </div>
        ))}
        {DOODLES.map((dd, i) => (
          <div key={i} aria-hidden className={cn("draw-in absolute hidden lg:block", dd.className)} style={{ ...vars(dd.d), transform: `rotate(${dd.r}deg)` }}>
            {dd.node}
          </div>
        ))}
      </div>
    </section>
  )
}
