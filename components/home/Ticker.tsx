import { Sparkle } from "@/components/art/Doodles"
import { LOCALE_INFO, type Locale } from "@/lib/locale"

export function Ticker({ locale }: { locale: Locale }) {
  const info = LOCALE_INFO[locale]
  const items = [
    "undated, start any day",
    "inside pages shown first",
    "paper weight on every product",
    info.dutiesIncluded ? "duties included at checkout" : "pay with UPI",
    "tracked from our studio to you",
    "made in India",
  ]
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-8 whitespace-nowrap font-hand text-2xl font-bold md:text-3xl">
          {t}
          <Sparkle className="size-6 text-accent" />
        </li>
      ))}
    </ul>
  )
  return (
    <section aria-label="Why Hear My Thoughts" className="-mx-2 my-4 -rotate-1 overflow-hidden border-y-2 border-foreground bg-doodle-yellow py-4">
      <div className="flex w-max animate-[marquee_40s_linear_infinite] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </section>
  )
}
