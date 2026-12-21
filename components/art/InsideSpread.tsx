import { cn } from "@/lib/utils"

export type SpreadKind = "weekly" | "daily" | "monthly" | "year" | "dot-grid" | "lined" | "plain" | "guided"

const INK = "currentColor"
const W = 600
const H = 400
const PAGE = { l: 24, r: 312, w: 264, top: 24, bottom: 376 }

function Label({ x, y, children, size = 9 }: { x: number; y: number; children: string; size?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fontFamily="var(--font-mono)" fill={INK} letterSpacing=".06em">
      {children}
    </text>
  )
}

function Lines({ x, y, w, h, gap = 14 }: { x: number; y: number; w: number; h: number; gap?: number }) {
  const n = Math.floor(h / gap)
  return (
    <g stroke={INK} strokeOpacity={0.18} strokeWidth={0.8}>
      {Array.from({ length: n }, (_, i) => (
        <line key={i} x1={x} x2={x + w} y1={y + (i + 1) * gap} y2={y + (i + 1) * gap} />
      ))}
    </g>
  )
}

function Dots({ x, y, w, h, gap = 12 }: { x: number; y: number; w: number; h: number; gap?: number }) {
  const cols = Math.floor(w / gap)
  const rows = Math.floor(h / gap)
  const dots = []
  for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) dots.push(<circle key={`${r}-${c}`} cx={x + c * gap} cy={y + r * gap} r={0.9} />)
  return <g fill={INK} fillOpacity={0.35}>{dots}</g>
}

function Weekly() {
  const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
  const rowH = (PAGE.bottom - PAGE.top - 24) / 4
  return (
    <g>
      <Label x={PAGE.l} y={PAGE.top + 8}>WEEK OF ______</Label>
      {days.slice(0, 4).map((d, i) => {
        const y = PAGE.top + 18 + i * rowH
        return (
          <g key={d}>
            <line x1={PAGE.l} x2={PAGE.l + PAGE.w} y1={y} y2={y} stroke={INK} strokeWidth={1} />
            <Label x={PAGE.l} y={y + 12}>{`${d}  __`}</Label>
            <Lines x={PAGE.l} y={y + 10} w={PAGE.w} h={rowH - 12} gap={14} />
          </g>
        )
      })}
      {days.slice(4).map((d, i) => {
        const y = PAGE.top + 18 + i * rowH
        return (
          <g key={d}>
            <line x1={PAGE.r} x2={PAGE.r + PAGE.w} y1={y} y2={y} stroke={INK} strokeWidth={1} />
            <Label x={PAGE.r} y={y + 12}>{`${d}  __`}</Label>
            <Lines x={PAGE.r} y={y + 10} w={PAGE.w} h={rowH - 12} gap={14} />
          </g>
        )
      })}
      <line x1={PAGE.r} x2={PAGE.r + PAGE.w} y1={PAGE.top + 18 + 3 * rowH} y2={PAGE.top + 18 + 3 * rowH} stroke={INK} strokeWidth={1} />
      <Label x={PAGE.r} y={PAGE.top + 30 + 3 * rowH}>NOTES</Label>
      <Dots x={PAGE.r + 4} y={PAGE.top + 44 + 3 * rowH} w={PAGE.w - 8} h={rowH - 36} />
    </g>
  )
}

function Daily() {
  const hours = Array.from({ length: 15 }, (_, i) => i + 7)
  const gap = (PAGE.bottom - PAGE.top - 30) / hours.length
  return (
    <g>
      <Label x={PAGE.l} y={PAGE.top + 8}>DATE ______   M T W T F S S</Label>
      {hours.map((h, i) => {
        const y = PAGE.top + 26 + i * gap
        return (
          <g key={h}>
            <Label x={PAGE.l} y={y + 9} size={8}>{String(h).padStart(2, "0")}</Label>
            <line x1={PAGE.l + 22} x2={PAGE.l + PAGE.w} y1={y + gap} y2={y + gap} stroke={INK} strokeOpacity={0.18} />
          </g>
        )
      })}
      <Label x={PAGE.r} y={PAGE.top + 8}>TOP 3</Label>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={PAGE.r + 8} cy={PAGE.top + 28 + i * 20} r={5} stroke={INK} fill="none" />
          <line x1={PAGE.r + 20} x2={PAGE.r + PAGE.w} y1={PAGE.top + 33 + i * 20} y2={PAGE.top + 33 + i * 20} stroke={INK} strokeOpacity={0.25} />
        </g>
      ))}
      <Label x={PAGE.r} y={PAGE.top + 108}>TASKS</Label>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <rect x={PAGE.r} y={PAGE.top + 120 + i * 16} width={8} height={8} stroke={INK} fill="none" strokeWidth={0.8} />
          <line x1={PAGE.r + 16} x2={PAGE.r + PAGE.w} y1={PAGE.top + 128 + i * 16} y2={PAGE.top + 128 + i * 16} stroke={INK} strokeOpacity={0.18} />
        </g>
      ))}
      <Label x={PAGE.r} y={PAGE.top + 268}>NOTES</Label>
      <Dots x={PAGE.r + 4} y={PAGE.top + 282} w={PAGE.w - 8} h={64} />
    </g>
  )
}

function Monthly() {
  const days = ["M", "T", "W", "T", "F", "S", "S"]
  const cellW = (PAGE.w * 2 + (PAGE.r - PAGE.l - PAGE.w)) / 7
  const top = PAGE.top + 30
  const cellH = (PAGE.bottom - top) / 5
  return (
    <g>
      <Label x={PAGE.l} y={PAGE.top + 8}>MONTH ____________</Label>
      {days.map((d, i) => (
        <Label key={i} x={PAGE.l + i * cellW + 4} y={top - 6}>{d}</Label>
      ))}
      <g stroke={INK} strokeOpacity={0.3} strokeWidth={0.8} fill="none">
        {Array.from({ length: 5 }, (_, r) =>
          Array.from({ length: 7 }, (_, col) => (
            <rect key={`${r}-${col}`} x={PAGE.l + col * cellW} y={top + r * cellH} width={cellW} height={cellH} />
          )),
        )}
      </g>
    </g>
  )
}

function Year() {
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
  const boxW = PAGE.w / 2 - 6
  const boxH = (PAGE.bottom - PAGE.top - 20) / 3
  return (
    <g>
      {months.map((m, i) => {
        const page = i < 6 ? PAGE.l : PAGE.r
        const k = i % 6
        const x = page + (k % 2) * (boxW + 12)
        const y = PAGE.top + 14 + Math.floor(k / 2) * boxH
        return (
          <g key={m}>
            <Label x={x} y={y + 8}>{m}</Label>
            <Dots x={x + 2} y={y + 18} w={boxW - 4} h={boxH - 30} gap={10} />
          </g>
        )
      })}
    </g>
  )
}

function Guided() {
  return (
    <g>
      <Label x={PAGE.l} y={PAGE.top + 8}>DATE ______</Label>
      <text x={PAGE.l} y={PAGE.top + 40} fontSize={15} fontFamily="var(--font-heading)" fontWeight={700} fill={INK}>
        What&apos;s been sitting with you today?
      </text>
      <Lines x={PAGE.l} y={PAGE.top + 52} w={PAGE.w} h={PAGE.bottom - PAGE.top - 60} gap={16} />
      <Label x={PAGE.r} y={PAGE.top + 8}>ONE THING TO LET GO OF</Label>
      <Lines x={PAGE.r} y={PAGE.top + 14} w={PAGE.w} h={110} gap={16} />
      <Label x={PAGE.r} y={PAGE.top + 150}>ONE GOOD THING</Label>
      <Lines x={PAGE.r} y={PAGE.top + 156} w={PAGE.w} h={190} gap={16} />
    </g>
  )
}

function Body({ kind }: { kind: SpreadKind }) {
  const area = { y: PAGE.top, h: PAGE.bottom - PAGE.top }
  switch (kind) {
    case "weekly": return <Weekly />
    case "daily": return <Daily />
    case "monthly": return <Monthly />
    case "year": return <Year />
    case "guided": return <Guided />
    case "dot-grid": return <g><Dots x={PAGE.l} y={area.y} w={PAGE.w} h={area.h} /><Dots x={PAGE.r} y={area.y} w={PAGE.w} h={area.h} /></g>
    case "lined": return <g><Lines x={PAGE.l} y={area.y} w={PAGE.w} h={area.h} gap={16} /><Lines x={PAGE.r} y={area.y} w={PAGE.w} h={area.h} gap={16} /></g>
    case "plain": return null
  }
}

/** Placeholder inside-page render. Replace with renders from the print files. */
export function InsideSpread({ kind, className, title }: { kind: SpreadKind; className?: string; title?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={cn("text-foreground", className)} role="img" aria-label={title ?? `${kind} spread`}>
      <rect x={4} y={4} width={W - 8} height={H - 8} rx={6} fill="var(--surface)" stroke="var(--border)" />
      <line x1={W / 2} x2={W / 2} y1={4} y2={H - 4} stroke={INK} strokeOpacity={0.12} strokeWidth={2} />
      <Body kind={kind} />
    </svg>
  )
}

export function spreadsFor(layout: string): SpreadKind[] {
  switch (layout) {
    case "weekly": return ["weekly", "monthly", "year", "dot-grid"]
    case "daily": return ["daily", "monthly", "dot-grid"]
    case "monthly": return ["monthly", "year", "lined"]
    case "dot-grid": return ["dot-grid"]
    case "lined": return ["lined"]
    case "plain": return ["plain"]
    case "guided": return ["guided", "lined"]
    default: return ["plain"]
  }
}
