import type { CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Hand-drawn doodle kit for the "doodle, slightly brutalist" direction. All original drawings. */

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path d="M20 3 C21 14 26 19 37 20 C26 21 21 26 20 37 C19 26 14 21 3 20 C14 19 19 14 20 3 Z" fill="currentColor" />
    </svg>
  )
}

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M24 4 L29 18 L44 18 L32 27 L37 42 L24 33 L11 42 L16 27 L4 18 L19 18 Z" {...stroke} fill="var(--doodle-yellow)" />
    </svg>
  )
}

export function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 24" className={className} aria-hidden>
      <path d="M3 14 C13 2 21 2 27 12 C33 22 41 22 47 12 C53 2 61 2 67 12 C73 22 81 22 87 12 C93 2 101 2 107 12 C111 18 114 18 117 14" {...stroke} />
    </svg>
  )
}

export function CurlyArrow({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 90 70" className={className} style={style} aria-hidden>
      <path d="M6 10 C30 4 52 14 48 30 C45 42 28 38 34 28 C42 16 70 28 78 58" {...stroke} />
      <path d="M66 52 L78 60 L82 46" {...stroke} />
    </svg>
  )
}

export function Heart({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 40 36" className={className} aria-hidden style={style}>
      <path d="M20 33 C6 23 2 16 4 10 C6 3 15 2 20 10 C25 2 34 3 36 10 C38 16 34 23 20 33 Z" {...stroke} fill="var(--doodle-pink)" />
    </svg>
  )
}

/** Hand-drawn underline that sits under a word. */
export function Scribble({ children, color = "var(--accent)" }: { children: ReactNode; color?: string }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="absolute -bottom-[0.12em] left-[-2%] h-[0.32em] w-[104%]" aria-hidden>
        <path d="M4 15 C60 6 120 5 180 9 C220 12 260 10 296 6 M30 20 C90 14 170 15 250 16" fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" />
      </svg>
    </span>
  )
}

/** Scalloped sticker badge. */
export function Sticker({
  children, className, color = "var(--doodle-yellow)", spin = false,
}: { children: ReactNode; className?: string; color?: string; spin?: boolean }) {
  const points = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2
    const r = i % 2 === 0 ? 48 : 43
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`
  }).join(" ")
  return (
    <div className={cn("relative grid place-items-center", className)}>
      <svg viewBox="0 0 100 100" className={cn("absolute inset-0 size-full", spin && "animate-[spin-slow_18s_linear_infinite] motion-reduce:animate-none")} aria-hidden>
        <polygon points={points} fill={color} stroke="var(--foreground)" strokeWidth={2.5} strokeLinejoin="round" />
      </svg>
      <span className="relative px-3 text-center font-hand text-sm leading-tight font-bold">{children}</span>
    </div>
  )
}

/** Strip of washi tape. */
export function Tape({ className, color = "var(--doodle-yellow)" }: { className?: string; color?: string }) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute z-10 h-6 w-24 opacity-90 [clip-path:polygon(3%_0,97%_4%,100%_100%,0_94%)]", className)}
      style={{ backgroundColor: color, backgroundImage: "repeating-linear-gradient(90deg, rgba(20,20,20,.06) 0 6px, transparent 6px 12px)" }}
    />
  )
}

/** Wavy edge between colour bands. `from` is the colour above, `to` the colour below. */
export function WavyEdge({ from, to, flip = false, className }: { from: string; to: string; flip?: boolean; className?: string }) {
  return (
    <div aria-hidden className={cn("relative h-12 w-full md:h-16", className)} style={{ backgroundColor: from }}>
      <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className={cn("absolute inset-0 size-full", flip && "rotate-180")}>
        <path
          d="M0 40 C60 10 120 10 180 34 C240 58 300 58 360 34 C420 10 480 10 540 34 C600 58 660 58 720 34 C780 10 840 10 900 34 C960 58 1020 58 1080 34 C1140 10 1200 10 1260 34 C1320 58 1380 58 1440 34 L1440 64 L0 64 Z"
          fill={to}
          stroke="var(--foreground)"
          strokeWidth={2.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}

const ink = { stroke: "var(--foreground)", strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const }

export function Butterfly({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 64 52" className={className} style={style} aria-hidden>
      <path d="M32 26 C20 4 4 6 6 20 C8 30 20 30 32 26 Z" fill="var(--doodle-lilac)" {...ink} />
      <path d="M32 26 C44 4 60 6 58 20 C56 30 44 30 32 26 Z" fill="var(--doodle-lilac)" {...ink} />
      <path d="M32 28 C22 34 14 46 22 48 C28 49 31 40 32 28 Z" fill="var(--doodle-pink)" {...ink} />
      <path d="M32 28 C42 34 50 46 42 48 C36 49 33 40 32 28 Z" fill="var(--doodle-pink)" {...ink} />
      <path d="M32 14 V40 M32 14 L27 6 M32 14 L37 6" fill="none" {...ink} />
    </svg>
  )
}

export function Bow({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 64 44" className={className} style={style} aria-hidden>
      <path d="M32 20 C20 6 6 6 6 18 C6 30 20 30 32 20 Z" fill="var(--doodle-pink)" {...ink} />
      <path d="M32 20 C44 6 58 6 58 18 C58 30 44 30 32 20 Z" fill="var(--doodle-pink)" {...ink} />
      <path d="M30 22 L20 40 M34 22 L44 40" fill="none" {...ink} />
      <circle cx="32" cy="20" r="5" fill="var(--accent)" {...ink} />
    </svg>
  )
}

export function Flower({ className, style }: { className?: string; style?: CSSProperties }) {
  const petals = Array.from({ length: 6 }, (_, i) => (i * 360) / 6)
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      {petals.map((a) => (
        <ellipse key={a} cx="24" cy="12" rx="6.5" ry="9" fill="var(--doodle-yellow)" transform={`rotate(${a} 24 24)`} {...ink} />
      ))}
      <circle cx="24" cy="24" r="6" fill="var(--accent)" {...ink} />
    </svg>
  )
}
