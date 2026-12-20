import { Reveal } from "@/components/home/Reveal"
import { Squiggle } from "@/components/art/Doodles"

const WELLS = ["bg-doodle-pink", "bg-doodle-sky", "bg-doodle-lime"]

const PROBLEMS = [
  {
    n: "01",
    title: "The layout fights your week.",
    body: "You only find out how the pages work after it arrives. Too small for your days, or too much space you never use.",
    visual: <WeekTooSmall />,
  },
  {
    n: "02",
    title: "A busy month leaves blank pages.",
    body: "Miss three weeks of a dated planner and those pages stay empty. It's easy to stop there.",
    visual: <BlankWeeks />,
  },
  {
    n: "03",
    title: "Ink shows through the page.",
    body: "Gel pens and fineliners ghost through thin paper, and the back of every page looks messy.",
    visual: <Bleed />,
  },
]

export function ProblemCards() {
  return (
    <section className="container-page py-24">
      <Reveal className="mb-12 flex max-w-3xl flex-col gap-4">
        <p className="font-hand text-lg font-semibold text-accent">why planners get abandoned</p>
        <h2 className="text-4xl font-bold md:text-6xl">Planners get abandoned for the same three reasons.</h2>
        <p className="text-lg text-muted-foreground">The planner reviews we read kept coming back to these. We built around them.</p>
      </Reveal>
      <ul className="grid gap-4 md:grid-cols-3">
        {PROBLEMS.map((p, i) => (
          <li key={p.n}>
            <Reveal delay={i * 90} className={["flex h-full flex-col gap-6 rounded-xl bg-surface p-6 brutal", i === 1 ? "md:translate-y-4 md:rotate-1" : i === 2 ? "md:-rotate-1" : "md:rotate-[-0.6deg]"].join(" ")}>
              <div className="flex items-start justify-between">
                <span className="font-hand text-5xl font-bold">{p.n}</span>
                <Squiggle className="mt-4 w-16 text-accent" />
              </div>
              <div className={`flex h-36 items-center justify-center rounded-lg border-2 border-foreground ${WELLS[i]}`}>{p.visual}</div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.body}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}

function WeekTooSmall() {
  return (
    <div className="grid w-40 grid-cols-7 gap-1">
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
        <div key={i} className="flex h-16 flex-col gap-1 rounded-sm border bg-surface p-1">
          <span className="font-mono text-[8px] text-muted-foreground">{d}</span>
          {i === 1 && <span className="h-1 w-full rounded bg-accent" />}
          {i === 1 && <span className="h-1 w-full rounded bg-accent" />}
          {i === 1 && <span className="h-1 w-full rounded bg-accent" />}
          {i === 1 && <span className="-mr-3 h-1 w-[160%] rounded bg-accent" />}
        </div>
      ))}
    </div>
  )
}

function BlankWeeks() {
  return (
    <div className="flex gap-1.5">
      {[1, 1, 0, 0, 0, 1].map((used, i) => (
        <div key={i} className={used ? "h-20 w-7 rounded-sm bg-foreground" : "h-20 w-7 rounded-sm border border-dashed border-foreground/30"} />
      ))}
    </div>
  )
}

function Bleed() {
  return (
    <div className="relative h-24 w-36 rounded-sm border bg-surface">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="absolute left-3 h-1.5 rounded-full bg-foreground/25 blur-[1px]" style={{ top: 14 + i * 18, width: `${55 + i * 9}%` }} />
      ))}
      <span className="eyebrow absolute right-2 bottom-1.5 text-[9px] text-muted-foreground">back</span>
    </div>
  )
}
