import { Star } from "lucide-react"
import { HandTitle } from "@/components/home/HandTitle"
import { Reveal } from "@/components/home/Reveal"
import { REVIEWS, REVIEWS_ARE_REAL } from "@/lib/reviews"
import { cn } from "@/lib/utils"

const TILT = ["-rotate-[1.5deg]", "rotate-[1deg] md:translate-y-4", "-rotate-[0.5deg]"]
const BG = ["bg-surface", "bg-doodle-pink/40", "bg-surface"]

export function Stories() {
  const picks = REVIEWS.slice(0, 3)
  return (
    <section aria-labelledby="stories-title" className="container-page py-20 md:py-24">
      <HandTitle id="stories-title" tone="pink" sub={REVIEWS_ARE_REAL ? undefined : "[Sample reviews for layout only. Real customer reviews go here before launch.]"}>
        stories from your desks
      </HandTitle>
      <ul className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
        {picks.map((r, i) => (
          <li key={r.quote}>
            <Reveal delay={i * 90}>
              <figure className={cn("flex h-full flex-col gap-4 rounded-[20px] p-6 brutal transition-transform duration-300 ease-out hover:rotate-0", TILT[i], BG[i])}>
                <div className="flex items-center justify-between">
                  <span className="flex gap-0.5" aria-hidden>
                    {Array.from({ length: 5 }, (_, s) => <Star key={s} className="size-4 fill-doodle-yellow text-foreground" />)}
                  </span>
                  {!REVIEWS_ARE_REAL && <span className="rounded-full border-[1.5px] border-foreground bg-surface px-2 py-0.5 font-mono text-[11px]">Sample</span>}
                </div>
                <blockquote className="text-lg leading-snug font-medium">“{r.quote}”</blockquote>
                <figcaption className="mt-auto text-sm text-muted-foreground">{r.name}, {r.place} · {r.product}</figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
