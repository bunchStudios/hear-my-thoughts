import { Mascot } from "@/components/art/Mascot"
import { REVIEWS, REVIEWS_ARE_REAL, type Review } from "@/lib/reviews"

export function Reviews() {
  const cols = [REVIEWS.filter((_, i) => i % 3 === 0), REVIEWS.filter((_, i) => i % 3 === 1), REVIEWS.filter((_, i) => i % 3 === 2)]
  return (
    <section className="container-page py-24">
      <div className="grid gap-10 overflow-hidden rounded-xl bg-doodle-pink p-6 brutal md:p-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-4">
            <p className="font-hand text-lg font-semibold">from people who plan with us</p>
            <h2 className="text-4xl font-bold md:text-5xl">Notes from the first pages.</h2>
            {!REVIEWS_ARE_REAL && (
              <p className="rounded-lg border-2 border-dashed border-foreground bg-surface/60 px-4 py-3 text-sm">
                Placeholder reviews for the design review. Replace with real customer reviews before launch.
              </p>
            )}
          </div>
          <Mascot pose="cheer" className="hidden w-36 lg:block" />
        </div>
        <div className="relative h-[34rem] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]">
          <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {cols.map((col, c) => (
              <div key={c} className={c === 1 ? "hidden sm:block" : c === 2 ? "hidden xl:block" : undefined}>
                <ul
                  className="flex flex-col gap-4 animate-[drift-up_linear_infinite] motion-reduce:animate-none hover:[animation-play-state:paused]"
                  style={{ animationDuration: `${36 + c * 8}s` }}
                >
                  {[...col, ...col].map((r, i) => (
                    <ReviewCard key={i} review={r} hidden={i >= col.length} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ReviewCard({ review, hidden }: { review: Review; hidden: boolean }) {
  const [before, after] = review.quote.split(review.highlight)
  return (
    <li aria-hidden={hidden || undefined} className="flex flex-col gap-4 rounded-lg bg-surface p-5 brutal-sm odd:rotate-[0.6deg] even:rotate-[-0.6deg]">
      <p className="text-[15px] leading-relaxed text-muted-foreground">
        {before}
        <strong className="bg-doodle-yellow px-0.5 font-semibold text-foreground">{review.highlight}</strong>
        {after}
      </p>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium">{review.name}, {review.place}</span>
        <span className="font-mono text-muted-foreground">{review.product}</span>
      </div>
      {!REVIEWS_ARE_REAL && <span className="eyebrow self-start rounded bg-secondary px-1.5 py-0.5 text-[9px]">Sample</span>}
    </li>
  )
}
