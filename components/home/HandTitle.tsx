import type { ReactNode } from "react"
import { Star } from "@/components/art/Doodles"
import { cn } from "@/lib/utils"

/** Handwritten section title with outline stars and a drawn underline (sticker-sheet direction). */
export function HandTitle({ children, sub, tone = "lilac", className, id }: { children: ReactNode; sub?: ReactNode; tone?: "lilac" | "pink"; className?: string; id?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-3 text-center", className)}>
      <h2 id={id} className={cn("relative flex items-center gap-3 font-hand text-[clamp(2.2rem,5vw,3.4rem)] leading-none font-extrabold tracking-normal", tone === "lilac" ? "text-lilac-ink" : "text-pink-ink")}>
        <Star className="size-6 text-star-ink md:size-7" />
        <span className="relative">
          {children}
          <svg viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-2.5 w-full text-accent" aria-hidden>
            <path d="M3 8 C40 2 80 11 120 5 C150 1 180 7 197 4" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" />
          </svg>
        </span>
        <Star className="size-6 text-star-ink md:size-7" />
      </h2>
      {sub && <p className="mt-2 max-w-[52ch] text-[17px] text-ink-soft">{sub}</p>}
    </div>
  )
}
