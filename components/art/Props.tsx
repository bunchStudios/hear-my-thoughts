import { useId } from "react"
import { cn } from "@/lib/utils"

/** Hand-drawn desk props for the hero. Original drawings, one consistent 3px ink line. */

const INK = "#141414"
const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const }
const hand = { fontFamily: "var(--font-shantell)", fontWeight: 800 }

export function DeskCalendar({ className }: { className?: string }) {
  const days = Array.from({ length: 28 }, (_, i) => i)
  return (
    <svg viewBox="0 0 260 230" className={cn("overflow-visible", className)} role="img" aria-label="Doodle of a 2027 desk calendar">
      <ellipse cx="130" cy="218" rx="112" ry="9" fill={INK} opacity=".12" />
      <path d="M44 206 L64 52 L196 52 L216 206 Z" fill="#CDB8FF" {...line} />
      <rect x="28" y="40" width="204" height="168" rx="14" fill="#FFFFFF" {...line} />
      <path d="M28 54 Q28 40 42 40 L218 40 Q232 40 232 54 L232 86 L28 86 Z" fill="#FF5A36" {...line} />
      <text x="130" y="75" textAnchor="middle" fontSize="28" fill={INK} {...hand}>2027</text>
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${48 + i * 20} 46 C${48 + i * 20} 30 ${58 + i * 20} 30 ${58 + i * 20} 46`} fill="none" {...line} strokeWidth={2.5} />
      ))}
      {days.map((d) => {
        const x = 44 + (d % 7) * 25
        const y = 98 + Math.floor(d / 7) * 25
        return <rect key={d} x={x} y={y} width="19" height="19" rx="4" fill={d === 9 ? "#FFE45C" : "#FAF7FF"} stroke={INK} strokeWidth={1.4} />
      })}
      <circle cx="152" cy="132" r="15" fill="none" stroke="#FF5A36" strokeWidth={3} />
      <path d="M152 140 C142 133 141 127 145 124 C148 122 151 124 152 127 C153 124 156 122 159 124 C163 127 162 133 152 140 Z" fill="#FFC2D1" stroke={INK} strokeWidth={1.4} />
    </svg>
  )
}

export function Diary({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "")
  return (
    <svg viewBox="0 0 180 230" className={cn("overflow-visible", className)} role="img" aria-label="Doodle of a gingham diary">
      <defs>
        <pattern id={`g${id}`} width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#FFE1D8" />
          <rect width="9" height="18" fill="#FF5A36" opacity=".35" />
          <rect width="18" height="9" fill="#FF5A36" opacity=".35" />
        </pattern>
      </defs>
      <ellipse cx="90" cy="222" rx="78" ry="7" fill={INK} opacity=".12" />
      <path d="M150 20 L162 26 L162 214 L150 210 Z" fill="#FFFFFF" {...line} />
      <rect x="14" y="14" width="140" height="198" rx="12" fill={`url(#g${id})`} {...line} />
      <rect x="120" y="14" width="14" height="198" fill="#C43F6B" {...line} strokeWidth={2.5} />
      <rect x="30" y="74" width="86" height="56" rx="10" fill="#FFFFFF" {...line} strokeWidth={2.5} />
      <text x="73" y="98" textAnchor="middle" fontSize="15" fill={INK} {...hand}>dear</text>
      <text x="73" y="118" textAnchor="middle" fontSize="15" fill={INK} {...hand}>diary</text>
      <path d="M44 212 L44 230 L52 222 L60 230 L60 212" fill="#9FD0FF" {...line} strokeWidth={2.5} />
    </svg>
  )
}

export function StickyNotes({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 230 210" className={cn("overflow-visible", className)} role="img" aria-label="Doodle of three sticky notes">
      <g transform="rotate(-12 80 90)">
        <rect x="20" y="30" width="120" height="120" rx="6" fill="#9FD0FF" {...line} />
      </g>
      <g transform="rotate(8 150 100)">
        <rect x="96" y="34" width="120" height="120" rx="6" fill="#FFC2D1" {...line} />
        <text x="112" y="74" fontSize="15" fill={INK} {...hand}>call mum</text>
        <path d="M112 92 H196 M112 112 H180" stroke={INK} strokeWidth={2} strokeLinecap="round" opacity=".45" />
      </g>
      <g transform="rotate(-3 110 130)">
        <path d="M46 72 L172 72 L172 168 L150 190 L46 190 Z" fill="#FFE45C" {...line} />
        <path d="M150 190 L150 168 L172 168" fill="#F2CF3B" {...line} strokeWidth={2.5} />
        <text x="62" y="108" fontSize="17" fill={INK} {...hand}>start any</text>
        <text x="62" y="132" fontSize="17" fill={INK} {...hand}>day</text>
        <path d="M100 124 L106 131 L120 114" fill="none" stroke="#FF5A36" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M62 152 H136" stroke={INK} strokeWidth={2} strokeLinecap="round" opacity=".45" />
      </g>
    </svg>
  )
}

export function WashiRoll({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "")
  return (
    <svg viewBox="0 0 170 120" className={cn("overflow-visible", className)} role="img" aria-label="Doodle of a washi tape roll">
      <defs>
        <pattern id={`w${id}`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="14" height="14" fill="#C9E46F" />
          <rect width="6" height="14" fill="#FFFFFF" />
        </pattern>
      </defs>
      <path d="M86 92 L160 104 L156 118 L82 106 Z" fill={`url(#w${id})`} {...line} strokeWidth={2.5} />
      <circle cx="56" cy="60" r="50" fill={`url(#w${id})`} {...line} />
      <circle cx="56" cy="60" r="22" fill="#FFFFFF" {...line} />
    </svg>
  )
}

export function Mug({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 150" className={cn("overflow-visible", className)} role="img" aria-label="Doodle of a mug of tea">
      <ellipse cx="62" cy="142" rx="52" ry="6" fill={INK} opacity=".12" />
      <path d="M50 30 C44 20 56 14 50 4 M70 30 C64 20 76 14 70 4" fill="none" {...line} strokeWidth={2.5} />
      <path d="M100 66 C128 66 128 106 100 106" fill="none" {...line} strokeWidth={5} />
      <path d="M14 42 H108 V112 C108 128 96 138 80 138 H42 C26 138 14 128 14 112 Z" fill="#FFFFFF" {...line} />
      <path d="M61 104 C44 93 42 84 47 79 C51 75 57 77 61 82 C65 77 71 75 75 79 C80 84 78 93 61 104 Z" fill="#FF5A36" stroke={INK} strokeWidth={2} />
    </svg>
  )
}

export function Pencil({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 40" className={cn("overflow-visible", className)} role="img" aria-label="Doodle of a pencil">
      <path d="M8 20 L34 6 L170 6 L170 34 L34 34 Z" fill="#9FD0FF" {...line} />
      <path d="M170 6 L192 6 L192 34 L170 34 Z" fill="#FFC2D1" {...line} />
      <path d="M8 20 L34 6 L34 34 Z" fill="#FFFFFF" {...line} />
      <path d="M8 20 L16 15.5 L16 24.5 Z" fill={INK} />
    </svg>
  )
}
