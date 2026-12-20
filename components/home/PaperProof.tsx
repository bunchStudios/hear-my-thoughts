import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/locale"

const PENS = ["Gel 0.5", "Ballpoint", "Fineliner 0.3", "Fountain pen, F", "Highlighter"]

export function PaperProof({ locale }: { locale: Locale }) {
  return (
    <section className="container-page grid gap-12 py-24 lg:grid-cols-[1fr_1.2fr] lg:items-center">
      <div className="flex flex-col items-start gap-5">
        <p className="font-hand text-lg font-semibold text-accent">our paper</p>
        <h2 className="text-4xl font-bold md:text-5xl">The paper weight is on every product. So is the pen test.</h2>
        <p className="max-w-[46ch] text-muted-foreground">
          Each product lists its own paper weight. We test each paper with gel, ballpoint, fineliner and fountain pen and photograph the back of the page.
        </p>
        <Button variant="outline" render={<Link href={`/${locale}/paper`} />} nativeButton={false}>See the pen test</Button>
      </div>
      <figure className="grid grid-cols-2 gap-3">
        <PenSheet side="Front" />
        <PenSheet side="Back" />
        <figcaption className="col-span-2 text-xs text-subtle-foreground">Placeholder. Replaced by photos of the real pen test before launch.</figcaption>
      </figure>
    </section>
  )
}

function PenSheet({ side }: { side: "Front" | "Back" }) {
  const back = side === "Back"
  return (
    <div className="flex flex-col gap-4 rounded-lg bg-surface p-5 brutal">
      <p className="eyebrow text-muted-foreground">{side}</p>
      {PENS.map((pen, i) => (
        <div key={pen} className="flex flex-col gap-1.5">
          <span className="font-mono text-[10px] text-muted-foreground">{pen}</span>
          <span
            className={back ? "h-1.5 rounded-full bg-foreground/5" : "h-1.5 rounded-full bg-foreground"}
            style={{ width: `${60 + ((i * 13) % 35)}%`, transform: back ? "scaleX(-1)" : undefined }}
          />
        </div>
      ))}
    </div>
  )
}
